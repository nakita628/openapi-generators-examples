import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ObjectSchema = Schema.Struct({ type: Schema.String })
  .annotate({
    description:
      "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
  })
  .annotate({ identifier: 'object' })

export type Object = Schema.Schema.Type<typeof ObjectSchema>

export const WebhooksSubscriptionLinkSchema = Schema.Struct({
  href: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
}).annotate({ identifier: 'webhooks_subscription_link' })

export type WebhooksSubscriptionLink = Schema.Schema.Type<typeof WebhooksSubscriptionLinkSchema>

export const WebhooksSubscriptionLinksSchema = Schema.Struct({
  self: Schema.optionalKey(WebhooksSubscriptionLinkSchema),
})
  .annotate({ description: 'A link to a resource related to this object.' })
  .annotate({ identifier: 'webhooks_subscription_links' })

export type WebhooksSubscriptionLinks = Schema.Schema.Type<typeof WebhooksSubscriptionLinksSchema>

export const WebhookSubscriptionSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    uuid: Schema.optionalKey(
      Schema.String.annotate({ description: "The webhook's id.", readOnly: true }),
    ),
    url: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL events get delivered to.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'A user-defined description of the webhook.' }),
    ),
    subject_type: Schema.optionalKey(
      Schema.Literals(['repository', 'workspace']).annotate({
        description:
          'The type of entity. Set to either `repository` or `workspace` based on where the subscription is defined.',
        readOnly: true,
      }),
    ),
    subject: Schema.optionalKey(ObjectSchema),
    active: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether or not the webhook subscription is enabled.',
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The timestamp when the webhook subscription was created.',
        readOnly: true,
      }),
    ),
    events: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
          'issue:comment_created',
          'issue:created',
          'issue:updated',
          'pipeline:span_created',
          'project:updated',
          'pullrequest:approved',
          'pullrequest:changes_request_created',
          'pullrequest:changes_request_removed',
          'pullrequest:comment_created',
          'pullrequest:comment_deleted',
          'pullrequest:comment_reopened',
          'pullrequest:comment_resolved',
          'pullrequest:comment_updated',
          'pullrequest:created',
          'pullrequest:fulfilled',
          'pullrequest:push',
          'pullrequest:rejected',
          'pullrequest:unapproved',
          'pullrequest:updated',
          'repo:commit_comment_created',
          'repo:commit_status_created',
          'repo:commit_status_updated',
          'repo:created',
          'repo:deleted',
          'repo:fork',
          'repo:imported',
          'repo:push',
          'repo:transfer',
          'repo:updated',
        ]),
      )
        .check(Schema.isMinLength(1), Schema.isUnique())
        .annotate({ description: 'The events this webhook is subscribed to.' }),
    ),
    secret_set: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether or not the hook has an associated secret. It is not possible to see the hook's secret. This field is ignored during updates.",
        readOnly: true,
      }),
    ),
    secret: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description:
          'The secret to associate with the hook. The secret is never returned via the API. As such, this field is only used during updates. The secret can be set to `null`` or `""`` to remove the secret (or create a hook with no secret). Leaving out the secret field during updates will leave the secret unchanged. Leaving out the secret during creation will create a hook with no secret.',
      }),
    ),
    links: Schema.optionalKey(WebhooksSubscriptionLinksSchema),
  }).annotate({ description: 'A Webhook subscription.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'webhook_subscription' })

export type WebhookSubscription = Schema.Schema.Type<typeof WebhookSubscriptionSchema>

export const PaginatedWebhookSubscriptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    values: Schema.optionalKey(
      Schema.Array(WebhookSubscriptionSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
    pagelen: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(100),
      ).annotate({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['values', 'pagelen', 'next'].includes(key)),
    ),
  )
  .annotate({ description: 'A paginated list of webhook subscriptions' })
  .annotate({ identifier: 'paginated_webhook_subscriptions' })

export type PaginatedWebhookSubscriptions = Schema.Schema.Type<
  typeof PaginatedWebhookSubscriptionsSchema
>

export const SubjectTypesSchema = Schema.StructWithRest(
  Schema.Struct({
    repository: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          links: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                events: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      href: Schema.optionalKey(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                      name: Schema.optionalKey(Schema.String),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  )
                    .check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                      ),
                    )
                    .annotate({ description: 'A link to a resource related to this object.' }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['events'].includes(key)),
              ),
            ),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['links'].includes(key))),
      ),
    ),
    workspace: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          links: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                events: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      href: Schema.optionalKey(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                      name: Schema.optionalKey(Schema.String),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  )
                    .check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                      ),
                    )
                    .annotate({ description: 'A link to a resource related to this object.' }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['events'].includes(key)),
              ),
            ),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['links'].includes(key))),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['repository', 'workspace'].includes(key)),
    ),
  )
  .annotate({
    description: 'The mapping of resource/subject types pointing to their individual event types.',
  })
  .annotate({ identifier: 'subject_types' })

export type SubjectTypes = Schema.Schema.Type<typeof SubjectTypesSchema>

export const HookEventSchema = Schema.StructWithRest(
  Schema.Struct({
    event: Schema.optionalKey(
      Schema.Literals([
        'issue:comment_created',
        'issue:created',
        'issue:updated',
        'pipeline:span_created',
        'project:updated',
        'pullrequest:approved',
        'pullrequest:changes_request_created',
        'pullrequest:changes_request_removed',
        'pullrequest:comment_created',
        'pullrequest:comment_deleted',
        'pullrequest:comment_reopened',
        'pullrequest:comment_resolved',
        'pullrequest:comment_updated',
        'pullrequest:created',
        'pullrequest:fulfilled',
        'pullrequest:push',
        'pullrequest:rejected',
        'pullrequest:unapproved',
        'pullrequest:updated',
        'repo:commit_comment_created',
        'repo:commit_status_created',
        'repo:commit_status_updated',
        'repo:created',
        'repo:deleted',
        'repo:fork',
        'repo:imported',
        'repo:push',
        'repo:transfer',
        'repo:updated',
      ]).annotate({ description: 'The event identifier.' }),
    ),
    category: Schema.optionalKey(
      Schema.String.annotate({ description: 'The category this event belongs to.' }),
    ),
    label: Schema.optionalKey(
      Schema.String.annotate({ description: 'Summary of the webhook event type.' }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'More detailed description of the webhook event type.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['event', 'category', 'label', 'description'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An event, associated with a resource or subject type.' })
  .annotate({ identifier: 'hook_event' })

export type HookEvent = Schema.Schema.Type<typeof HookEventSchema>

export const PaginatedHookEventsSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          "Link to previous page if it exists. A collection's first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.",
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(HookEventSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['size', 'page', 'pagelen', 'next', 'previous', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of webhook types available to subscribe on.' })
  .annotate({ identifier: 'paginated_hook_events' })

export type PaginatedHookEvents = Schema.Schema.Type<typeof PaginatedHookEventsSchema>

export const ApplicationPropertySchema = Schema.Struct({
  _attributes: Schema.optionalKey(Schema.Array(Schema.Literals(['public', 'read_only']))),
})
  .annotate({
    description:
      'An application property. It is a caller defined JSON object that Bitbucket will store and return. \nThe `_attributes` field at its top level can be used to control who is allowed to read and update the property. \nThe keys of the JSON object must match an allowed pattern. For details, \nsee [Application properties](/cloud/bitbucket/application-properties/).\n',
  })
  .annotate({ identifier: 'application_property' })

export type ApplicationProperty = Schema.Schema.Type<typeof ApplicationPropertySchema>

export const DeploymentEnvironmentSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    uuid: Schema.optionalKey(
      Schema.String.annotate({ description: 'The UUID identifying the environment.' }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the environment.' }),
    ),
  }).annotate({ description: 'A Bitbucket Deployment Environment.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'deployment_environment' })

export type DeploymentEnvironment = Schema.Schema.Type<typeof DeploymentEnvironmentSchema>

export const PaginatedEnvironmentsSchema = Schema.Struct({
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Page number of the current results. This is an optional element that is not provided in all responses.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(DeploymentEnvironmentSchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'The values of the current page.' }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
    }),
  ),
  pagelen: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
})
  .annotate({ description: 'A paged list of environments' })
  .annotate({ identifier: 'paginated_environments' })

export type PaginatedEnvironments = Schema.Schema.Type<typeof PaginatedEnvironmentsSchema>

export const LinkSchema = Schema.StructWithRest(
  Schema.Struct({
    href: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    name: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['href', 'name'].includes(key))),
  )
  .annotate({ description: 'A link to a resource related to this object.' })
  .annotate({ identifier: 'link' })

export type Link = Schema.Schema.Type<typeof LinkSchema>

export const AccountLinksSchema = Schema.Struct({ avatar: Schema.optionalKey(LinkSchema) })
  .annotate({ description: 'Links related to an Account.' })
  .annotate({ identifier: 'account_links' })

export type AccountLinks = Schema.Schema.Type<typeof AccountLinksSchema>

export const AccountSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    links: Schema.optionalKey(AccountLinksSchema),
    created_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    display_name: Schema.optionalKey(Schema.String),
    uuid: Schema.optionalKey(Schema.String),
  }).annotate({ description: 'An account object.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'account' })

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const AuthorSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    raw: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The raw author value from the repository. This may be the only value available if the author does not match a user in Bitbucket.',
      }),
    ),
    user: Schema.optionalKey(AccountSchema),
  }).annotate({ description: 'The author of a change in a repository' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'author' })

export type Author = Schema.Schema.Type<typeof AuthorSchema>

export const CommitterSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    raw: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The raw committer value from the repository. This may be the only value available if the committer does not match a user in Bitbucket.',
      }),
    ),
    user: Schema.optionalKey(AccountSchema),
  }).annotate({ description: 'The committer of a change in a repository' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'committer' })

export type Committer = Schema.Schema.Type<typeof CommitterSchema>

type BaseCommitType = Schema.Schema.Type<typeof ObjectSchema> & {
  hash?: string
  date?: string
  author?: Schema.Schema.Type<typeof AuthorSchema>
  committer?: Schema.Schema.Type<typeof CommitterSchema>
  message?: string
  summary?: { raw?: string; markup?: 'markdown' | 'creole' | 'plaintext'; html?: string }
  parents?: readonly BaseCommitType[]
}

export const BaseCommitSchema: Schema.Codec<BaseCommitType, unknown> = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    hash: Schema.optionalKey(Schema.String.check(Schema.isPattern(/[0-9a-f]{7,}?/))),
    date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    author: Schema.optionalKey(AuthorSchema),
    committer: Schema.optionalKey(CommitterSchema),
    message: Schema.optionalKey(Schema.String),
    summary: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          raw: Schema.optionalKey(
            Schema.String.annotate({ description: 'The text as it was typed by a user.' }),
          ),
          markup: Schema.optionalKey(
            Schema.Literals(['markdown', 'creole', 'plaintext']).annotate({
              description: 'The type of markup language the raw content is to be interpreted in.',
            }),
          ),
          html: Schema.optionalKey(
            Schema.String.annotate({ description: "The user's content rendered as HTML." }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['raw', 'markup', 'html'].includes(key)),
        ),
      ),
    ),
    parents: Schema.optionalKey(
      Schema.Array(Schema.suspend(() => BaseCommitSchema)).check(Schema.isMinLength(0)),
    ),
  }).annotate({ description: 'The common base type for both repository and snippet commits.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'base_commit' })

export type BaseCommit = Schema.Schema.Type<typeof BaseCommitSchema>

export const TeamLinksSchema = (() => {
  const M0 = AccountLinksSchema
  const M1 = Schema.Struct({
    self: Schema.optionalKey(LinkSchema),
    html: Schema.optionalKey(LinkSchema),
    members: Schema.optionalKey(LinkSchema),
    projects: Schema.optionalKey(LinkSchema),
    repositories: Schema.optionalKey(LinkSchema),
  }).annotate({ description: 'Links related to a Team.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'team_links' })

export type TeamLinks = Schema.Schema.Type<typeof TeamLinksSchema>

export const TeamSchema = (() => {
  const M0 = AccountSchema
  const M1 = Schema.Struct({ links: Schema.optionalKey(TeamLinksSchema) }).annotate({
    description: 'A team object.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'team' })

export type Team = Schema.Schema.Type<typeof TeamSchema>

export const ProjectSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    links: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          html: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
          avatar: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['html', 'avatar'].includes(key)),
        ),
      ),
    ),
    uuid: Schema.optionalKey(
      Schema.String.annotate({ description: "The project's immutable id." }),
    ),
    key: Schema.optionalKey(Schema.String.annotate({ description: "The project's key." })),
    owner: Schema.optionalKey(TeamSchema),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the project.' })),
    description: Schema.optionalKey(Schema.String),
    is_private: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '\nIndicates whether the project is publicly accessible, or whether it is\nprivate to the team and consequently only visible to team members.\nNote that private projects cannot contain public repositories.',
      }),
    ),
    created_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updated_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    has_publicly_visible_repos: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '\nIndicates whether the project contains publicly visible repositories.\nNote that private projects cannot contain public repositories.',
      }),
    ),
    enforced_signed_commits: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether signed commits are required for this project:\n\n- true when the workspace is on a Premium plan and enforcement is enabled at the project or the\n  workspace level;\n- otherwise false.',
      }),
    ),
  }).annotate({
    description:
      'A Bitbucket project.\n            Projects are used by teams to organize repositories.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'project' })

export type Project = Schema.Schema.Type<typeof ProjectSchema>

export const ParticipantSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    user: Schema.optionalKey(AccountSchema),
    role: Schema.optionalKey(Schema.Literals(['PARTICIPANT', 'REVIEWER'])),
    approved: Schema.optionalKey(Schema.Boolean),
    state: Schema.optionalKey(Schema.NullOr(Schema.Literals(['approved', 'changes_requested']))),
    participated_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          "The ISO8601 timestamp of the participant's action. For approvers, this is the time of their approval. For commenters and pull request reviewers who are not approvers, this is the time they last commented, or null if they have not commented.",
      }),
    ),
  }).annotate({
    description: "Object describing a user's role on resources like commits or pull requests.",
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'participant' })

export type Participant = Schema.Schema.Type<typeof ParticipantSchema>

type CommitType = Schema.Schema.Type<typeof BaseCommitSchema> & {
  repository?: Schema.Schema.Type<typeof RepositorySchema>
  participants?: readonly Schema.Schema.Type<typeof ParticipantSchema>[]
}

export const CommitSchema: Schema.Codec<CommitType, unknown> = (() => {
  const M0 = BaseCommitSchema
  const M1 = Schema.Struct({
    repository: Schema.optionalKey(Schema.suspend(() => RepositorySchema)),
    participants: Schema.optionalKey(Schema.Array(ParticipantSchema).check(Schema.isMinLength(0))),
  }).annotate({ description: 'A repository commit object.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'commit' })

export type Commit = Schema.Schema.Type<typeof CommitSchema>

type RepositoryType = Schema.Schema.Type<typeof ObjectSchema> & {
  links?: {
    self?: { href?: string; name?: string }
    html?: { href?: string; name?: string }
    avatar?: { href?: string; name?: string }
    pullrequests?: { href?: string; name?: string }
    commits?: { href?: string; name?: string }
    forks?: { href?: string; name?: string }
    watchers?: { href?: string; name?: string }
    downloads?: { href?: string; name?: string }
    clone?: readonly { href?: string; name?: string }[]
    hooks?: { href?: string; name?: string }
  }
  uuid?: string
  full_name?: string
  is_private?: boolean
  parent?: RepositoryType
  scm?: 'git'
  owner?: Schema.Schema.Type<typeof AccountSchema>
  name?: string
  description?: string
  created_on?: string
  updated_on?: string
  size?: number
  language?: string
  has_issues?: boolean
  has_wiki?: boolean
  fork_policy?: 'allow_forks' | 'no_public_forks' | 'no_forks'
  enforced_signed_commits?: boolean
  project?: Schema.Schema.Type<typeof ProjectSchema>
  mainbranch?: Schema.Schema.Type<typeof BranchSchema>
}

export const RepositorySchema: Schema.Codec<RepositoryType, unknown> = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    links: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          self: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
          html: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
          avatar: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
          pullrequests: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
          commits: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
          forks: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
          watchers: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
          downloads: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
          clone: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  href: Schema.optionalKey(
                    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                  ),
                  name: Schema.optionalKey(Schema.String),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                  ),
                )
                .annotate({ description: 'A link to a resource related to this object.' }),
            ),
          ),
          hooks: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'self',
              'html',
              'avatar',
              'pullrequests',
              'commits',
              'forks',
              'watchers',
              'downloads',
              'clone',
              'hooks',
            ].includes(key),
          ),
        ),
      ),
    ),
    uuid: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The repository's immutable id. This can be used as a substitute for the slug segment in URLs. Doing this guarantees your URLs will survive renaming of the repository by its owner, or even transfer of the repository to a different user.",
      }),
    ),
    full_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The concatenation of the repository owner\'s username and the slugified name, e.g. "evzijst/interruptingcow". This is the same string used in Bitbucket URLs.',
      }),
    ),
    is_private: Schema.optionalKey(Schema.Boolean),
    parent: Schema.optionalKey(Schema.suspend(() => RepositorySchema)),
    scm: Schema.optionalKey(Schema.Literal('git')),
    owner: Schema.optionalKey(AccountSchema),
    name: Schema.optionalKey(Schema.String),
    description: Schema.optionalKey(Schema.String),
    created_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updated_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    language: Schema.optionalKey(Schema.String),
    has_issues: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '\nThe issue tracker for this repository is enabled. Issue Tracker\nfeatures are not supported for repositories in workspaces\nadministered through admin.atlassian.com.\n',
      }),
    ),
    has_wiki: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '\nThe wiki for this repository is enabled. Wiki\nfeatures are not supported for repositories in workspaces\nadministered through admin.atlassian.com.\n',
      }),
    ),
    fork_policy: Schema.optionalKey(
      Schema.Literals(['allow_forks', 'no_public_forks', 'no_forks']).annotate({
        description:
          '\nControls the rules for forking this repository.\n\n* **allow_forks**: unrestricted forking\n* **no_public_forks**: restrict forking to private forks (forks cannot\n  be made public later)\n* **no_forks**: deny all forking\n',
      }),
    ),
    enforced_signed_commits: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether signed commits are required for this repository:\n\n- true when the workspace is on a Premium plan and enforcement is enabled at the repository, project,\n  or workspace level;\n- otherwise false.',
      }),
    ),
    project: Schema.optionalKey(ProjectSchema),
    mainbranch: Schema.optionalKey(Schema.suspend(() => BranchSchema)),
  }).annotate({ description: 'A Bitbucket repository.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'repository' })

export type Repository = Schema.Schema.Type<typeof RepositorySchema>

type BranchType = Schema.Schema.Type<typeof RefSchema> & {
  merge_strategies?: readonly (
    | 'merge_commit'
    | 'squash'
    | 'fast_forward'
    | 'squash_fast_forward'
    | 'rebase_fast_forward'
    | 'rebase_merge'
  )[]
  default_merge_strategy?: string
}

export const BranchSchema: Schema.Codec<BranchType, unknown> = (() => {
  const M0 = Schema.suspend(() => RefSchema)
  const M1 = Schema.Struct({
    merge_strategies: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
          'merge_commit',
          'squash',
          'fast_forward',
          'squash_fast_forward',
          'rebase_fast_forward',
          'rebase_merge',
        ]),
      ).annotate({
        description: 'Available merge strategies for pull requests targeting this branch.',
      }),
    ),
    default_merge_strategy: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The default merge strategy for pull requests targeting this branch.',
      }),
    ),
  }).annotate({ description: 'A branch object, representing a branch in a repository.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'branch' })

export type Branch = Schema.Schema.Type<typeof BranchSchema>

type RefType = {
  type: string
  links?: {
    self?: { href?: string; name?: string }
    commits?: { href?: string; name?: string }
    html?: { href?: string; name?: string }
  }
  name?: string
  target?: Schema.Schema.Type<typeof CommitSchema>
}

export const RefSchema: Schema.Codec<RefType, unknown> = Schema.Struct({
  type: Schema.String,
  links: Schema.optionalKey(
    Schema.StructWithRest(
      Schema.Struct({
        self: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ),
              name: Schema.optionalKey(Schema.String),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['href', 'name'].includes(key)),
              ),
            )
            .annotate({ description: 'A link to a resource related to this object.' }),
        ),
        commits: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ),
              name: Schema.optionalKey(Schema.String),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['href', 'name'].includes(key)),
              ),
            )
            .annotate({ description: 'A link to a resource related to this object.' }),
        ),
        html: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ),
              name: Schema.optionalKey(Schema.String),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['href', 'name'].includes(key)),
              ),
            )
            .annotate({ description: 'A link to a resource related to this object.' }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['self', 'commits', 'html'].includes(key)),
      ),
    ),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the ref.' })),
  target: Schema.optionalKey(Schema.suspend(() => CommitSchema)),
})
  .annotate({ description: 'A ref object, representing a branch or tag in a repository.' })
  .annotate({ identifier: 'ref' })

export type Ref = Schema.Schema.Type<typeof RefSchema>

export const DeploymentReleaseSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    uuid: Schema.optionalKey(
      Schema.String.annotate({ description: 'The UUID identifying the release.' }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the release.' })),
    url: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'Link to the pipeline that produced the release.',
      }),
    ),
    commit: Schema.optionalKey(CommitSchema),
    created_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The timestamp when the release was created.' }),
    ),
  }).annotate({ description: 'A Bitbucket Deployment Release.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'deployment_release' })

export type DeploymentRelease = Schema.Schema.Type<typeof DeploymentReleaseSchema>

export const DeploymentStateSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({}).annotate({
    description: 'The representation of the progress state of a deployment.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'deployment_state' })

export type DeploymentState = Schema.Schema.Type<typeof DeploymentStateSchema>

export const DeploymentSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    uuid: Schema.optionalKey(
      Schema.String.annotate({ description: 'The UUID identifying the deployment.' }),
    ),
    state: Schema.optionalKey(DeploymentStateSchema),
    environment: Schema.optionalKey(DeploymentEnvironmentSchema),
    release: Schema.optionalKey(DeploymentReleaseSchema),
  }).annotate({ description: 'A Bitbucket Deployment.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'deployment' })

export type Deployment = Schema.Schema.Type<typeof DeploymentSchema>

export const DeploymentStateUndeployedSchema = (() => {
  const M0 = DeploymentStateSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.Literal('UNDEPLOYED').annotate({
        description: 'The name of deployment state (UNDEPLOYED).',
      }),
    ),
    trigger_url: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'Link to trigger the deployment.',
      }),
    ),
  }).annotate({ description: 'A Bitbucket Deployment UNDEPLOYED deployment state.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'deployment_state_undeployed' })

export type DeploymentStateUndeployed = Schema.Schema.Type<typeof DeploymentStateUndeployedSchema>

export const DeploymentStateInProgressSchema = (() => {
  const M0 = DeploymentStateSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.Literal('IN_PROGRESS').annotate({
        description: 'The name of deployment state (IN_PROGRESS).',
      }),
    ),
    url: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'Link to the deployment result.',
      }),
    ),
    deployer: Schema.optionalKey(AccountSchema),
    start_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The timestamp when the deployment was started.' }),
    ),
  }).annotate({ description: 'A Bitbucket Deployment IN_PROGRESS deployment state.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'deployment_state_in_progress' })

export type DeploymentStateInProgress = Schema.Schema.Type<typeof DeploymentStateInProgressSchema>

export const DeploymentStateCompletedStatusSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({}).annotate({ description: 'The status of a completed deployment.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'deployment_state_completed_status' })

export type DeploymentStateCompletedStatus = Schema.Schema.Type<
  typeof DeploymentStateCompletedStatusSchema
>

export const DeploymentStateCompletedSchema = (() => {
  const M0 = DeploymentStateSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.Literal('COMPLETED').annotate({
        description: 'The name of deployment state (COMPLETED).',
      }),
    ),
    url: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'Link to the deployment result.',
      }),
    ),
    deployer: Schema.optionalKey(AccountSchema),
    status: Schema.optionalKey(DeploymentStateCompletedStatusSchema),
    start_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The timestamp when the deployment was started.' }),
    ),
    completion_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The timestamp when the deployment completed.' }),
    ),
  }).annotate({ description: 'A Bitbucket Deployment COMPLETED deployment state.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'deployment_state_completed' })

export type DeploymentStateCompleted = Schema.Schema.Type<typeof DeploymentStateCompletedSchema>

export const DeploymentStateCompletedStatusSuccessfulSchema = (() => {
  const M0 = DeploymentStateCompletedStatusSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.Literal('SUCCESSFUL').annotate({
        description: 'The name of the completed deployment status (SUCCESSFUL).',
      }),
    ),
  }).annotate({ description: 'A SUCCESSFUL completed deployment status.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'deployment_state_completed_status_successful' })

export type DeploymentStateCompletedStatusSuccessful = Schema.Schema.Type<
  typeof DeploymentStateCompletedStatusSuccessfulSchema
>

export const DeploymentStateCompletedStatusFailedSchema = (() => {
  const M0 = DeploymentStateCompletedStatusSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.Literal('FAILED').annotate({
        description: 'The name of the completed deployment status (FAILED).',
      }),
    ),
  }).annotate({ description: 'A FAILED completed deployment status.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'deployment_state_completed_status_failed' })

export type DeploymentStateCompletedStatusFailed = Schema.Schema.Type<
  typeof DeploymentStateCompletedStatusFailedSchema
>

export const DeploymentStateCompletedStatusStoppedSchema = (() => {
  const M0 = DeploymentStateCompletedStatusSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.Literal('STOPPED').annotate({
        description: 'The name of the completed deployment status (STOPPED).',
      }),
    ),
  }).annotate({ description: 'A STOPPED completed deployment status.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'deployment_state_completed_status_stopped' })

export type DeploymentStateCompletedStatusStopped = Schema.Schema.Type<
  typeof DeploymentStateCompletedStatusStoppedSchema
>

export const PaginatedDeploymentsSchema = Schema.Struct({
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Page number of the current results. This is an optional element that is not provided in all responses.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(DeploymentSchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'The values of the current page.' }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
    }),
  ),
  pagelen: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
})
  .annotate({ description: 'A paged list of deployments' })
  .annotate({ identifier: 'paginated_deployments' })

export type PaginatedDeployments = Schema.Schema.Type<typeof PaginatedDeploymentsSchema>

export const DeploymentVariableSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    uuid: Schema.optionalKey(
      Schema.String.annotate({ description: 'The UUID identifying the variable.' }),
    ),
    key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique name of the variable.' }),
    ),
    value: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The value of the variable. If the variable is secured, this will be empty.',
      }),
    ),
    secured: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If true, this variable will be treated as secured. The value will never be exposed in the logs or the REST API.',
      }),
    ),
  }).annotate({ description: 'A Pipelines deployment variable.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'deployment_variable' })

export type DeploymentVariable = Schema.Schema.Type<typeof DeploymentVariableSchema>

export const PaginatedDeploymentVariableSchema = Schema.Struct({
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Page number of the current results. This is an optional element that is not provided in all responses.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(DeploymentVariableSchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'The values of the current page.' }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
    }),
  ),
  pagelen: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
})
  .annotate({ description: 'A paged list of deployment variables.' })
  .annotate({ identifier: 'paginated_deployment_variable' })

export type PaginatedDeploymentVariable = Schema.Schema.Type<
  typeof PaginatedDeploymentVariableSchema
>

export const ReportDataSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals([
      'BOOLEAN',
      'DATE',
      'DURATION',
      'LINK',
      'NUMBER',
      'PERCENTAGE',
      'TEXT',
    ]).annotate({
      description:
        'The type of data contained in the value field. If not provided, then the value will be detected as a boolean, number or string.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'A string describing what this data field represents.' }),
  ),
  value: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The value of the data element.' }),
  ),
})
  .annotate({ description: 'A key-value element that will be displayed along with the report.' })
  .annotate({ identifier: 'report_data' })

export type ReportData = Schema.Schema.Type<typeof ReportDataSchema>

export const ReportSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    uuid: Schema.optionalKey(
      Schema.String.annotate({ description: 'The UUID that can be used to identify the report.' }),
    ),
    title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of the report.' })),
    details: Schema.optionalKey(
      Schema.String.annotate({ description: 'A string to describe the purpose of the report.' }),
    ),
    external_id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ID of the report provided by the report creator. It can be used to identify the report as an alternative to it's generated uuid. It is not used by Bitbucket, but only by the report creator for updating or deleting this specific report. Needs to be unique.",
      }),
    ),
    reporter: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A string to describe the tool or company who created the report.',
      }),
    ),
    link: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'A URL linking to the results of the report in an external tool.',
      }),
    ),
    remote_link_enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If enabled, a remote link is created in Jira for the work item associated with the commit the report belongs to.',
      }),
    ),
    logo_url: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'A URL to the report logo. If none is provided, the default insights logo will be used.',
      }),
    ),
    report_type: Schema.optionalKey(
      Schema.Literals(['SECURITY', 'COVERAGE', 'TEST', 'BUG']).annotate({
        description: 'The type of the report.',
      }),
    ),
    result: Schema.optionalKey(
      Schema.Literals(['PASSED', 'FAILED', 'PENDING']).annotate({
        description: 'The state of the report. May be set to PENDING and later updated.',
      }),
    ),
    data: Schema.optionalKey(
      Schema.Array(ReportDataSchema).annotate({
        description: 'An array of data fields to display information on the report. Maximum 10.',
      }),
    ),
    created_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The timestamp when the report was created.' }),
    ),
    updated_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The timestamp when the report was updated.' }),
    ),
  }).annotate({ description: 'A report for a commit.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'report' })

export type Report = Schema.Schema.Type<typeof ReportSchema>

export const ReportAnnotationSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    external_id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ID of the annotation provided by the annotation creator. It can be used to identify the annotation as an alternative to it's generated uuid. It is not used by Bitbucket, but only by the annotation creator for updating or deleting this specific annotation. Needs to be unique.",
      }),
    ),
    uuid: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The UUID that can be used to identify the annotation.',
      }),
    ),
    annotation_type: Schema.optionalKey(
      Schema.Literals(['VULNERABILITY', 'CODE_SMELL', 'BUG']).annotate({
        description: 'The type of the report.',
      }),
    ),
    path: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The path of the file on which this annotation should be placed. This is the path of the file relative to the git repository. If no path is provided, then it will appear in the overview modal on all pull requests where the tip of the branch is the given commit, regardless of which files were modified.',
      }),
    ),
    line: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'The line number that the annotation should belong to. If no line number is provided, then it will default to 0 and in a pull request it will appear at the top of the file specified by the path field.',
      }),
    ),
    summary: Schema.optionalKey(
      Schema.String.annotate({ description: 'The message to display to users.' }),
    ),
    details: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The details to show to users when clicking on the annotation.',
      }),
    ),
    result: Schema.optionalKey(
      Schema.Literals(['PASSED', 'FAILED', 'SKIPPED', 'IGNORED']).annotate({
        description: 'The state of the report. May be set to PENDING and later updated.',
      }),
    ),
    severity: Schema.optionalKey(
      Schema.Literals(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW']).annotate({
        description: 'The severity of the annotation.',
      }),
    ),
    link: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'A URL linking to the annotation in an external tool.',
      }),
    ),
    created_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The timestamp when the report was created.' }),
    ),
    updated_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The timestamp when the report was updated.' }),
    ),
  }).annotate({ description: 'A report for a commit.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'report_annotation' })

export type ReportAnnotation = Schema.Schema.Type<typeof ReportAnnotationSchema>

export const PaginatedReportsSchema = Schema.Struct({
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Page number of the current results. This is an optional element that is not provided in all responses.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(ReportSchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'The values of the current page.' }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
    }),
  ),
  pagelen: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
})
  .annotate({ description: 'A paginated list of reports.' })
  .annotate({ identifier: 'paginated_reports' })

export type PaginatedReports = Schema.Schema.Type<typeof PaginatedReportsSchema>

export const PaginatedAnnotationsSchema = Schema.Struct({
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Page number of the current results. This is an optional element that is not provided in all responses.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(ReportAnnotationSchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'The values of the current page.' }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
    }),
  ),
  pagelen: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
})
  .annotate({ description: 'A paginated list of annotations.' })
  .annotate({ identifier: 'paginated_annotations' })

export type PaginatedAnnotations = Schema.Schema.Type<typeof PaginatedAnnotationsSchema>

export const PipelinesConfigSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether Pipelines is enabled for the repository.' }),
    ),
    repository: Schema.optionalKey(RepositorySchema),
  }).annotate({ description: 'The Pipelines configuration for a repository.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipelines_config' })

export type PipelinesConfig = Schema.Schema.Type<typeof PipelinesConfigSchema>

export const PipelineTargetSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({}).annotate({
    description: 'A representation of the target that a pipeline executes on.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_target' })

export type PipelineTarget = Schema.Schema.Type<typeof PipelineTargetSchema>

export const PipelineTriggerSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({}).annotate({
    description: 'A representation of the trigger used for a pipeline.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_trigger' })

export type PipelineTrigger = Schema.Schema.Type<typeof PipelineTriggerSchema>

export const PipelineStateSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({}).annotate({
    description: 'The representation of the progress state of a pipeline.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_state' })

export type PipelineState = Schema.Schema.Type<typeof PipelineStateSchema>

export const PipelineVariableSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    uuid: Schema.optionalKey(
      Schema.String.annotate({ description: 'The UUID identifying the variable.' }),
    ),
    key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique name of the variable.' }),
    ),
    value: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The value of the variable. If the variable is secured, this will be empty.',
      }),
    ),
    secured: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If true, this variable will be treated as secured. The value will never be exposed in the logs or the REST API.',
      }),
    ),
  }).annotate({ description: 'A Pipelines variable.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_variable' })

export type PipelineVariable = Schema.Schema.Type<typeof PipelineVariableSchema>

export const PipelineConfigurationSourceSchema = Schema.Struct({
  source: Schema.String.annotate({ description: 'Identifier of the configuration source' }),
  uri: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'Link to the configuration source view or its immediate content',
  }),
})
  .annotate({ description: 'Information about the source of the pipeline configuration' })
  .annotate({ identifier: 'pipeline_configuration_source' })

export type PipelineConfigurationSource = Schema.Schema.Type<
  typeof PipelineConfigurationSourceSchema
>

export const PipelinesLinksSectionHrefSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    href: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'A link',
      }),
    ),
  }).annotate({ description: 'A links section href' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipelines_links_section_href' })

export type PipelinesLinksSectionHref = Schema.Schema.Type<typeof PipelinesLinksSectionHrefSchema>

export const PipelinesPipelineLinksSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    self: Schema.optionalKey(PipelinesLinksSectionHrefSchema),
    steps: Schema.optionalKey(PipelinesLinksSectionHrefSchema),
  }).annotate({ description: 'Links section for a Pipeline.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipelines_pipeline_links' })

export type PipelinesPipelineLinks = Schema.Schema.Type<typeof PipelinesPipelineLinksSchema>

export const PipelineSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    uuid: Schema.optionalKey(
      Schema.String.annotate({ description: 'The UUID identifying the pipeline.' }),
    ),
    build_number: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The build number of the pipeline.',
      }),
    ),
    creator: Schema.optionalKey(AccountSchema),
    repository: Schema.optionalKey(RepositorySchema),
    target: Schema.optionalKey(PipelineTargetSchema),
    trigger: Schema.optionalKey(PipelineTriggerSchema),
    state: Schema.optionalKey(PipelineStateSchema),
    variables: Schema.optionalKey(
      Schema.Array(PipelineVariableSchema)
        .check(Schema.isMinLength(0))
        .annotate({ description: 'The variables for the pipeline.' }),
    ),
    created_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The timestamp when the pipeline was created.' }),
    ),
    completed_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The timestamp when the Pipeline was completed. This is not set if the pipeline is still in progress.',
      }),
    ),
    build_seconds_used: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of build seconds used by this pipeline.',
      }),
    ),
    configuration_sources: Schema.optionalKey(
      Schema.Array(PipelineConfigurationSourceSchema)
        .check(Schema.isMinLength(0))
        .annotate({ description: 'An ordered list of sources of the pipeline configuration' }),
    ),
    links: Schema.optionalKey(PipelinesPipelineLinksSchema),
  }).annotate({ description: 'A Bitbucket Pipeline. This represents an actual pipeline result.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline' })

export type Pipeline = Schema.Schema.Type<typeof PipelineSchema>

export const PipelineCacheSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    uuid: Schema.optionalKey(
      Schema.String.annotate({ description: 'The UUID identifying the pipeline cache.' }),
    ),
    pipeline_uuid: Schema.optionalKey(
      Schema.String.annotate({ description: 'The UUID of the pipeline that created the cache.' }),
    ),
    step_uuid: Schema.optionalKey(
      Schema.String.annotate({ description: 'The uuid of the step that created the cache.' }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the cache.' })),
    key_hash: Schema.optionalKey(
      Schema.String.annotate({ description: 'The key hash of the cache version.' }),
    ),
    path: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The path where the cache contents were retrieved from.',
      }),
    ),
    file_size_bytes: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The size of the file containing the archive of the cache.',
      }),
    ),
    created_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The timestamp when the cache was created.' }),
    ),
  }).annotate({
    description: 'A representation of metadata for a pipeline cache for given repository.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_cache' })

export type PipelineCache = Schema.Schema.Type<typeof PipelineCacheSchema>

export const PaginatedPipelineCachesSchema = Schema.Struct({
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Page number of the current results. This is an optional element that is not provided in all responses.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(PipelineCacheSchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'The values of the current page.' }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
    }),
  ),
  pagelen: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
})
  .annotate({ description: 'A paged list of pipeline caches' })
  .annotate({ identifier: 'paginated_pipeline_caches' })

export type PaginatedPipelineCaches = Schema.Schema.Type<typeof PaginatedPipelineCachesSchema>

export const PipelineCacheContentUriSchema = Schema.Struct({
  uri: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The uri for pipeline cache content.',
    }),
  ),
})
  .annotate({ description: 'A representation of the location of pipeline cache content.' })
  .annotate({ identifier: 'pipeline_cache_content_uri' })

export type PipelineCacheContentUri = Schema.Schema.Type<typeof PipelineCacheContentUriSchema>

export const PipelineSelectorSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(
      Schema.Literals(['branches', 'tags', 'bookmarks', 'default', 'custom']).annotate({
        description: 'The type of selector.',
      }),
    ),
    pattern: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the matching pipeline definition.' }),
    ),
  }).annotate({
    description:
      'A representation of the selector that was used to identify the pipeline in the YML file.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_selector' })

export type PipelineSelector = Schema.Schema.Type<typeof PipelineSelectorSchema>

export const PipelineRefTargetSchema = (() => {
  const M0 = PipelineTargetSchema
  const M1 = Schema.Struct({
    ref_type: Schema.optionalKey(
      Schema.Literals(['branch', 'tag', 'named_branch', 'bookmark']).annotate({
        description: 'The type of reference (branch/tag).',
      }),
    ),
    ref_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the reference.' }),
    ),
    commit: Schema.optionalKey(CommitSchema),
    selector: Schema.optionalKey(PipelineSelectorSchema),
  }).annotate({ description: 'A Bitbucket Pipelines reference target.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_ref_target' })

export type PipelineRefTarget = Schema.Schema.Type<typeof PipelineRefTargetSchema>

export const PipelineCommitTargetSchema = (() => {
  const M0 = PipelineTargetSchema
  const M1 = Schema.Struct({
    commit: Schema.optionalKey(CommitSchema),
    selector: Schema.optionalKey(PipelineSelectorSchema),
  }).annotate({ description: 'A Bitbucket Pipelines commit target.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_commit_target' })

export type PipelineCommitTarget = Schema.Schema.Type<typeof PipelineCommitTargetSchema>

export const PipelineTriggerPushSchema = (() => {
  const M0 = PipelineTriggerSchema
  const M1 = Schema.Struct({}).annotate({ description: 'A Bitbucket Pipelines PUSH trigger.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_trigger_push' })

export type PipelineTriggerPush = Schema.Schema.Type<typeof PipelineTriggerPushSchema>

export const PipelineTriggerManualSchema = (() => {
  const M0 = PipelineTriggerSchema
  const M1 = Schema.Struct({}).annotate({ description: 'A Bitbucket Pipelines MANUAL trigger.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_trigger_manual' })

export type PipelineTriggerManual = Schema.Schema.Type<typeof PipelineTriggerManualSchema>

export const PipelineStatePendingSchema = (() => {
  const M0 = PipelineStateSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.Literal('PENDING').annotate({ description: 'The name of pipeline state (PENDING).' }),
    ),
  }).annotate({ description: 'A Bitbucket Pipelines PENDING pipeline state.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_state_pending' })

export type PipelineStatePending = Schema.Schema.Type<typeof PipelineStatePendingSchema>

export const PipelineStateInProgressStageSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({}).annotate({
    description: 'A result of an in progress pipeline state.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_state_in_progress_stage' })

export type PipelineStateInProgressStage = Schema.Schema.Type<
  typeof PipelineStateInProgressStageSchema
>

export const PipelineStateInProgressSchema = (() => {
  const M0 = PipelineStateSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.Literal('IN_PROGRESS').annotate({
        description: 'The name of pipeline state (IN_PROGRESS).',
      }),
    ),
    stage: Schema.optionalKey(PipelineStateInProgressStageSchema),
  }).annotate({ description: 'A Bitbucket Pipelines IN_PROGRESS pipeline state.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_state_in_progress' })

export type PipelineStateInProgress = Schema.Schema.Type<typeof PipelineStateInProgressSchema>

export const PipelineStateInProgressRunningSchema = (() => {
  const M0 = PipelineStateInProgressStageSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.Literal('RUNNING').annotate({ description: 'The name of the stage (RUNNING)' }),
    ),
  }).annotate({
    description: 'A Bitbucket Pipelines RUNNING stage of a pipeline that is in progress.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_state_in_progress_running' })

export type PipelineStateInProgressRunning = Schema.Schema.Type<
  typeof PipelineStateInProgressRunningSchema
>

export const PipelineStateInProgressPausedSchema = (() => {
  const M0 = PipelineStateInProgressStageSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.Literal('PAUSED').annotate({ description: 'The name of the stage (PAUSED)' }),
    ),
  }).annotate({
    description: 'A Bitbucket Pipelines PAUSED stage of a pipeline that is in progress.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_state_in_progress_paused' })

export type PipelineStateInProgressPaused = Schema.Schema.Type<
  typeof PipelineStateInProgressPausedSchema
>

export const PipelineStateCompletedResultSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({}).annotate({ description: 'A result of a completed pipeline state.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_state_completed_result' })

export type PipelineStateCompletedResult = Schema.Schema.Type<
  typeof PipelineStateCompletedResultSchema
>

export const PipelineStateCompletedSchema = (() => {
  const M0 = PipelineStateSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.Literal('COMPLETED').annotate({
        description: 'The name of pipeline state (COMPLETED).',
      }),
    ),
    result: Schema.optionalKey(PipelineStateCompletedResultSchema),
  }).annotate({ description: 'A Bitbucket Pipelines COMPLETED pipeline state.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_state_completed' })

export type PipelineStateCompleted = Schema.Schema.Type<typeof PipelineStateCompletedSchema>

export const PipelineErrorSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    key: Schema.optionalKey(Schema.String.annotate({ description: 'The error key.' })),
    message: Schema.optionalKey(Schema.String.annotate({ description: 'The error message.' })),
  }).annotate({ description: 'An error causing a pipeline failure.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_error' })

export type PipelineError = Schema.Schema.Type<typeof PipelineErrorSchema>

export const PipelineStateCompletedErrorSchema = (() => {
  const M0 = PipelineStateCompletedResultSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.Literal('ERROR').annotate({ description: 'The name of the result (ERROR)' }),
    ),
    error: Schema.optionalKey(PipelineErrorSchema),
  }).annotate({ description: 'A Bitbucket Pipelines ERROR pipeline result.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_state_completed_error' })

export type PipelineStateCompletedError = Schema.Schema.Type<
  typeof PipelineStateCompletedErrorSchema
>

export const PipelineStateCompletedFailedSchema = (() => {
  const M0 = PipelineStateCompletedResultSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.Literal('FAILED').annotate({ description: 'The name of the failed result (FAILED).' }),
    ),
  }).annotate({ description: 'A Bitbucket Pipelines FAILED pipeline result.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_state_completed_failed' })

export type PipelineStateCompletedFailed = Schema.Schema.Type<
  typeof PipelineStateCompletedFailedSchema
>

export const PipelineStateCompletedStoppedSchema = (() => {
  const M0 = PipelineStateCompletedResultSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.Literal('STOPPED').annotate({
        description: 'The name of the stopped result (STOPPED).',
      }),
    ),
  }).annotate({ description: 'A Bitbucket Pipelines STOPPED pipeline result.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_state_completed_stopped' })

export type PipelineStateCompletedStopped = Schema.Schema.Type<
  typeof PipelineStateCompletedStoppedSchema
>

export const PipelineStateCompletedExpiredSchema = (() => {
  const M0 = PipelineStateCompletedResultSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.Literal('EXPIRED').annotate({
        description: 'The name of the stopped result (EXPIRED).',
      }),
    ),
  }).annotate({ description: 'A Bitbucket Pipelines EXPIRED pipeline result.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_state_completed_expired' })

export type PipelineStateCompletedExpired = Schema.Schema.Type<
  typeof PipelineStateCompletedExpiredSchema
>

export const PipelineStateCompletedSuccessfulSchema = (() => {
  const M0 = PipelineStateCompletedResultSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.Literal('SUCCESSFUL').annotate({
        description: 'The name of the successful result (SUCCESSFUL).',
      }),
    ),
  }).annotate({ description: 'A Bitbucket Pipelines SUCCESSFUL pipeline result.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_state_completed_successful' })

export type PipelineStateCompletedSuccessful = Schema.Schema.Type<
  typeof PipelineStateCompletedSuccessfulSchema
>

export const PipelineSshPublicKeySchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    key_type: Schema.optionalKey(
      Schema.String.annotate({ description: 'The type of the public key.' }),
    ),
    key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The base64 encoded public key.' }),
    ),
    md5_fingerprint: Schema.optionalKey(
      Schema.String.annotate({ description: 'The MD5 fingerprint of the public key.' }),
    ),
    sha256_fingerprint: Schema.optionalKey(
      Schema.String.annotate({ description: 'The SHA-256 fingerprint of the public key.' }),
    ),
  }).annotate({ description: 'A Pipelines known host public key.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_ssh_public_key' })

export type PipelineSshPublicKey = Schema.Schema.Type<typeof PipelineSshPublicKeySchema>

export const PipelineKnownHostSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    uuid: Schema.optionalKey(
      Schema.String.annotate({ description: 'The UUID identifying the known host.' }),
    ),
    hostname: Schema.optionalKey(
      Schema.String.annotate({ description: 'The hostname of the known host.' }),
    ),
    public_key: Schema.optionalKey(PipelineSshPublicKeySchema),
  }).annotate({ description: 'A Pipelines known host.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_known_host' })

export type PipelineKnownHost = Schema.Schema.Type<typeof PipelineKnownHostSchema>

export const PipelineSshKeyPairSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    private_key: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The SSH private key. This value will be empty when retrieving the SSH key pair.',
      }),
    ),
    public_key: Schema.optionalKey(Schema.String.annotate({ description: 'The SSH public key.' })),
  }).annotate({ description: 'A Pipelines SSH key pair.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_ssh_key_pair' })

export type PipelineSshKeyPair = Schema.Schema.Type<typeof PipelineSshKeyPairSchema>

export const PipelineScheduleSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    uuid: Schema.optionalKey(
      Schema.String.annotate({ description: 'The UUID identifying the schedule.' }),
    ),
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the schedule is enabled.' }),
    ),
    target: Schema.optionalKey(PipelineRefTargetSchema),
    cron_pattern: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The cron expression with second precision (7 fields) that the schedule applies. For example, for expression: 0 0 12 * * ? *, will execute at 12pm UTC every day.',
      }),
    ),
    created_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The timestamp when the schedule was created.' }),
    ),
    updated_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The timestamp when the schedule was updated.' }),
    ),
  }).annotate({ description: 'A Pipelines schedule.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_schedule' })

export type PipelineSchedule = Schema.Schema.Type<typeof PipelineScheduleSchema>

export const PipelineSchedulePostRequestBodySchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    target: Schema.Struct({
      selector: PipelineSelectorSchema,
      ref_name: Schema.String.annotate({ description: 'The name of the reference.' }),
      ref_type: Schema.Literal('branch').annotate({
        description: 'The type of reference (branch only).',
      }),
    }).annotate({ description: 'The target on which the schedule will be executed.' }),
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the schedule is enabled.' }),
    ),
    cron_pattern: Schema.String.annotate({
      description:
        'The cron expression with second precision (7 fields) that the schedule applies. For example, for expression: 0 0 12 * * ? *, will execute at 12pm UTC every day.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_schedule_post_request_body' })

export type PipelineSchedulePostRequestBody = Schema.Schema.Type<
  typeof PipelineSchedulePostRequestBodySchema
>

export const PipelineSchedulePutRequestBodySchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the schedule is enabled.' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_schedule_put_request_body' })

export type PipelineSchedulePutRequestBody = Schema.Schema.Type<
  typeof PipelineSchedulePutRequestBodySchema
>

export const PaginatedPipelineSchedulesSchema = Schema.Struct({
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Page number of the current results. This is an optional element that is not provided in all responses.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(PipelineScheduleSchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'The values of the current page.' }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
    }),
  ),
  pagelen: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
})
  .annotate({ description: 'A paged list of schedules' })
  .annotate({ identifier: 'paginated_pipeline_schedules' })

export type PaginatedPipelineSchedules = Schema.Schema.Type<typeof PaginatedPipelineSchedulesSchema>

export const PipelineScheduleExecutionSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({}).annotate({ description: 'A Pipelines schedule execution.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_schedule_execution' })

export type PipelineScheduleExecution = Schema.Schema.Type<typeof PipelineScheduleExecutionSchema>

export const PipelineScheduleExecutionExecutedSchema = (() => {
  const M0 = PipelineScheduleExecutionSchema
  const M1 = Schema.Struct({ pipeline: Schema.optionalKey(PipelineSchema) }).annotate({
    description: 'A Pipelines executed schedule execution.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_schedule_execution_executed' })

export type PipelineScheduleExecutionExecuted = Schema.Schema.Type<
  typeof PipelineScheduleExecutionExecutedSchema
>

export const PipelineScheduleExecutionErroredSchema = (() => {
  const M0 = PipelineScheduleExecutionSchema
  const M1 = Schema.Struct({ error: Schema.optionalKey(PipelineErrorSchema) }).annotate({
    description: 'A Pipelines schedule execution that failed to be executed.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_schedule_execution_errored' })

export type PipelineScheduleExecutionErrored = Schema.Schema.Type<
  typeof PipelineScheduleExecutionErroredSchema
>

export const PaginatedPipelineScheduleExecutionsSchema = Schema.Struct({
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Page number of the current results. This is an optional element that is not provided in all responses.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(PipelineScheduleExecutionSchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'The values of the current page.' }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
    }),
  ),
  pagelen: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
})
  .annotate({ description: 'A paged list of the executions of a schedule.' })
  .annotate({ identifier: 'paginated_pipeline_schedule_executions' })

export type PaginatedPipelineScheduleExecutions = Schema.Schema.Type<
  typeof PaginatedPipelineScheduleExecutionsSchema
>

export const PipelineBuildNumberSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    next: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The next number that will be used as build number.',
      }),
    ),
  }).annotate({ description: 'A Pipelines build number.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_build_number' })

export type PipelineBuildNumber = Schema.Schema.Type<typeof PipelineBuildNumberSchema>

export const PipelineStepStateSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({}).annotate({
    description: 'The representation of the progress state of a pipeline step.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_step_state' })

export type PipelineStepState = Schema.Schema.Type<typeof PipelineStepStateSchema>

export const PipelineImageSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the image. If the image is hosted on DockerHub the short name can be used, otherwise the fully qualified name is required here.',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The username needed to authenticate with the Docker registry. Only required when using a private Docker image.',
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The password needed to authenticate with the Docker registry. Only required when using a private Docker image.',
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The email needed to authenticate with the Docker registry. Only required when using a private Docker image.',
    }),
  ),
})
  .annotate({
    description:
      'The definition of a Docker image that can be used for a Bitbucket Pipelines step execution context.',
  })
  .annotate({ identifier: 'pipeline_image' })

export type PipelineImage = Schema.Schema.Type<typeof PipelineImageSchema>

export const PipelineCommandSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the command.' })),
  command: Schema.optionalKey(Schema.String.annotate({ description: 'The executable command.' })),
})
  .annotate({ description: 'An executable pipeline command.' })
  .annotate({ identifier: 'pipeline_command' })

export type PipelineCommand = Schema.Schema.Type<typeof PipelineCommandSchema>

export const PipelineStepSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    uuid: Schema.optionalKey(
      Schema.String.annotate({ description: 'The UUID identifying the step.' }),
    ),
    started_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          "The timestamp when the step execution was started. This is not set when the step hasn't executed yet.",
      }),
    ),
    completed_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The timestamp when the step execution was completed. This is not set if the step is still in progress.',
      }),
    ),
    state: Schema.optionalKey(PipelineStepStateSchema),
    image: Schema.optionalKey(PipelineImageSchema),
    setup_commands: Schema.optionalKey(
      Schema.Array(PipelineCommandSchema).annotate({
        description:
          'The list of commands that are executed as part of the setup phase of the build. These commands are executed outside the build container.',
      }),
    ),
    script_commands: Schema.optionalKey(
      Schema.Array(PipelineCommandSchema).annotate({
        description:
          'The list of build commands. These commands are executed in the build container.',
      }),
    ),
  }).annotate({
    description:
      'A step of a Bitbucket pipeline. This represents the actual result of the step execution.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_step' })

export type PipelineStep = Schema.Schema.Type<typeof PipelineStepSchema>

export const PipelineStepStatePendingSchema = (() => {
  const M0 = PipelineStepStateSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.Literal('PENDING').annotate({
        description: 'The name of pipeline step state (PENDING).',
      }),
    ),
  }).annotate({ description: 'A Bitbucket Pipelines PENDING pipeline step state.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_step_state_pending' })

export type PipelineStepStatePending = Schema.Schema.Type<typeof PipelineStepStatePendingSchema>

export const PipelineStepStateReadySchema = (() => {
  const M0 = PipelineStepStateSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.Literal('READY').annotate({ description: 'The name of pipeline step state (READY).' }),
    ),
  }).annotate({ description: 'A Bitbucket Pipelines READY pipeline step state.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_step_state_ready' })

export type PipelineStepStateReady = Schema.Schema.Type<typeof PipelineStepStateReadySchema>

export const PipelineStepStateInProgressSchema = (() => {
  const M0 = PipelineStepStateSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.Literal('IN_PROGRESS').annotate({
        description: 'The name of pipeline step state (IN_PROGRESS).',
      }),
    ),
  }).annotate({ description: 'A Bitbucket Pipelines IN_PROGRESS pipeline step state.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_step_state_in_progress' })

export type PipelineStepStateInProgress = Schema.Schema.Type<
  typeof PipelineStepStateInProgressSchema
>

export const PipelineStepStateCompletedResultSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({}).annotate({
    description: 'A result of a completed pipeline step state.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_step_state_completed_result' })

export type PipelineStepStateCompletedResult = Schema.Schema.Type<
  typeof PipelineStepStateCompletedResultSchema
>

export const PipelineStepStateCompletedSchema = (() => {
  const M0 = PipelineStepStateSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.Literal('COMPLETED').annotate({
        description: 'The name of pipeline step state (COMPLETED).',
      }),
    ),
    result: Schema.optionalKey(PipelineStepStateCompletedResultSchema),
  }).annotate({ description: 'A Bitbucket Pipelines COMPLETED pipeline step state.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_step_state_completed' })

export type PipelineStepStateCompleted = Schema.Schema.Type<typeof PipelineStepStateCompletedSchema>

export const PipelineStepErrorSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    key: Schema.optionalKey(Schema.String.annotate({ description: 'The error key.' })),
    message: Schema.optionalKey(Schema.String.annotate({ description: 'The error message.' })),
  }).annotate({ description: 'An error causing a step failure.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_step_error' })

export type PipelineStepError = Schema.Schema.Type<typeof PipelineStepErrorSchema>

export const PipelineStepStateCompletedErrorSchema = (() => {
  const M0 = PipelineStepStateCompletedResultSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.Literal('ERROR').annotate({ description: 'The name of the result (ERROR)' }),
    ),
    error: Schema.optionalKey(PipelineStepErrorSchema),
  }).annotate({ description: 'A Bitbucket Pipelines ERROR pipeline step result.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_step_state_completed_error' })

export type PipelineStepStateCompletedError = Schema.Schema.Type<
  typeof PipelineStepStateCompletedErrorSchema
>

export const PipelineStepStateCompletedFailedSchema = (() => {
  const M0 = PipelineStepStateCompletedResultSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.Literal('FAILED').annotate({ description: 'The name of the result (FAILED)' }),
    ),
  }).annotate({ description: 'A Bitbucket Pipelines FAILED pipeline step result.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_step_state_completed_failed' })

export type PipelineStepStateCompletedFailed = Schema.Schema.Type<
  typeof PipelineStepStateCompletedFailedSchema
>

export const PipelineStepStateCompletedStoppedSchema = (() => {
  const M0 = PipelineStepStateCompletedResultSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.Literal('STOPPED').annotate({ description: 'The name of the result (STOPPED)' }),
    ),
  }).annotate({ description: 'A Bitbucket Pipelines STOPPED pipeline step result.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_step_state_completed_stopped' })

export type PipelineStepStateCompletedStopped = Schema.Schema.Type<
  typeof PipelineStepStateCompletedStoppedSchema
>

export const PipelineStepStateCompletedNotRunSchema = (() => {
  const M0 = PipelineStepStateCompletedResultSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.Literal('NOT_RUN').annotate({ description: 'The name of the result (NOT_RUN)' }),
    ),
  }).annotate({ description: 'A Bitbucket Pipelines NOT_RUN pipeline step result.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_step_state_completed_not_run' })

export type PipelineStepStateCompletedNotRun = Schema.Schema.Type<
  typeof PipelineStepStateCompletedNotRunSchema
>

export const PipelineStepStateCompletedExpiredSchema = (() => {
  const M0 = PipelineStepStateCompletedResultSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.Literal('EXPIRED').annotate({ description: 'The name of the result (EXPIRED)' }),
    ),
  }).annotate({ description: 'A Bitbucket Pipelines EXPIRED pipeline step result.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_step_state_completed_expired' })

export type PipelineStepStateCompletedExpired = Schema.Schema.Type<
  typeof PipelineStepStateCompletedExpiredSchema
>

export const PipelineStepStateCompletedSuccessfulSchema = (() => {
  const M0 = PipelineStepStateCompletedResultSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.Literal('SUCCESSFUL').annotate({ description: 'The name of the result (SUCCESSFUL)' }),
    ),
  }).annotate({ description: 'A Bitbucket Pipelines SUCCESSFUL pipeline step result.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_step_state_completed_successful' })

export type PipelineStepStateCompletedSuccessful = Schema.Schema.Type<
  typeof PipelineStepStateCompletedSuccessfulSchema
>

export const PaginatedPipelinesSchema = Schema.Struct({
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Page number of the current results. This is an optional element that is not provided in all responses.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(PipelineSchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'The values of the current page.' }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
    }),
  ),
  pagelen: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
})
  .annotate({ description: 'A paged list of pipelines' })
  .annotate({ identifier: 'paginated_pipelines' })

export type PaginatedPipelines = Schema.Schema.Type<typeof PaginatedPipelinesSchema>

export const PaginatedPipelineKnownHostsSchema = Schema.Struct({
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Page number of the current results. This is an optional element that is not provided in all responses.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(PipelineKnownHostSchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'The values of the current page.' }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
    }),
  ),
  pagelen: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
})
  .annotate({ description: 'A paged list of known hosts.' })
  .annotate({ identifier: 'paginated_pipeline_known_hosts' })

export type PaginatedPipelineKnownHosts = Schema.Schema.Type<
  typeof PaginatedPipelineKnownHostsSchema
>

export const PaginatedPipelineVariablesSchema = Schema.Struct({
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Page number of the current results. This is an optional element that is not provided in all responses.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(PipelineVariableSchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'The values of the current page.' }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
    }),
  ),
  pagelen: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
})
  .annotate({ description: 'A paged list of variables.' })
  .annotate({ identifier: 'paginated_pipeline_variables' })

export type PaginatedPipelineVariables = Schema.Schema.Type<typeof PaginatedPipelineVariablesSchema>

export const PaginatedPipelineStepsSchema = Schema.Struct({
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Page number of the current results. This is an optional element that is not provided in all responses.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(PipelineStepSchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'The values of the current page.' }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
    }),
  ),
  pagelen: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
})
  .annotate({ description: 'A paged list of pipeline steps.' })
  .annotate({ identifier: 'paginated_pipeline_steps' })

export type PaginatedPipelineSteps = Schema.Schema.Type<typeof PaginatedPipelineStepsSchema>

export const PipelineRunnerVersionSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    version: Schema.optionalKey(
      Schema.String.annotate({ description: 'The currently installed version of the runner.' }),
    ),
    current: Schema.optionalKey(
      Schema.String.annotate({ description: 'The current recommended version of the runner.' }),
    ),
  }).annotate({ description: 'Version information for a runner.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_runner_version' })

export type PipelineRunnerVersion = Schema.Schema.Type<typeof PipelineRunnerVersionSchema>

export const PipelineRunnerStateSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    status: Schema.optionalKey(
      Schema.Literals([
        'UNREGISTERED',
        'ONLINE',
        'OFFLINE',
        'DISABLED',
        'ENABLED',
        'UNHEALTHY',
      ]).annotate({ description: 'The current status of the runner.' }),
    ),
    version: Schema.optionalKey(PipelineRunnerVersionSchema),
    updated_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The timestamp when the runner state was last updated.' }),
    ),
    cordoned: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the runner is cordoned (prevented from accepting new steps).',
      }),
    ),
  }).annotate({ description: 'The state information of a runner.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_runner_state' })

export type PipelineRunnerState = Schema.Schema.Type<typeof PipelineRunnerStateSchema>

export const PipelineRunnerOauthClientSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    id: Schema.optionalKey(Schema.String.annotate({ description: 'The OAuth client ID.' })),
    secret: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The OAuth client secret. This is an optional element that is only provided once.',
      }),
    ),
    token_endpoint: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The OAuth token endpoint URL.',
      }),
    ),
    audience: Schema.optionalKey(
      Schema.String.annotate({ description: 'The intended audience for the OAuth token.' }),
    ),
  }).annotate({ description: 'OAuth client configuration for runner authentication.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_runner_oauth_client' })

export type PipelineRunnerOauthClient = Schema.Schema.Type<typeof PipelineRunnerOauthClientSchema>

export const PipelineRunnerSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    uuid: Schema.optionalKey(
      Schema.String.annotate({ description: 'The UUID identifying the runner.' }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the runner.' })),
    labels: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Labels assigned to the runner for identification and routing.',
      }),
    ),
    state: Schema.optionalKey(PipelineRunnerStateSchema),
    created_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The timestamp when the runner was created.' }),
    ),
    updated_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The timestamp when the runner was last updated.' }),
    ),
    oauth_client: Schema.optionalKey(PipelineRunnerOauthClientSchema),
  }).annotate({ description: 'A Bitbucket Pipelines runner for self-hosted builds.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pipeline_runner' })

export type PipelineRunner = Schema.Schema.Type<typeof PipelineRunnerSchema>

export const PaginatedPipelineRunnersSchema = Schema.Struct({
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Page number of the current results. This is an optional element that is not provided in all responses.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(PipelineRunnerSchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'The values of the current page.' }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
    }),
  ),
  pagelen: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
})
  .annotate({ description: 'A paged list of runners.' })
  .annotate({ identifier: 'paginated_pipeline_runners' })

export type PaginatedPipelineRunners = Schema.Schema.Type<typeof PaginatedPipelineRunnersSchema>

export const MergeQueueSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    uuid: Schema.String.annotate({ description: 'The merge queue UUID.' }),
    name: Schema.String.annotate({ description: 'The merge queue name.' }),
    state: Schema.String.annotate({
      description:
        'The configuration state returned by the merge queue service. Known values are `ACTIVE`, `PAUSED`, `DRAINING`, `SUSPENDED`, `INACTIVE`, and `UNKNOWN`. `ACTIVE` accepts entries; `PAUSED` accepts entries but pauses landing; `DRAINING` and `SUSPENDED` block entry; `INACTIVE` does not require queueing. Unknown values are returned unchanged and follow the existing queue behavior: only `DRAINING` and `SUSPENDED` block entry.',
    }),
  }).annotate({
    description: 'Identity and state of the merge queue configured for the destination branch.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'merge_queue' })

export type MergeQueue = Schema.Schema.Type<typeof MergeQueueSchema>

export const MergeQueueReferenceSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.Literal('merge_queue')),
  uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})
  .annotate({ description: 'A reference to the merge queue holding a pullrequest.' })
  .annotate({ identifier: 'merge_queue_reference' })

export type MergeQueueReference = Schema.Schema.Type<typeof MergeQueueReferenceSchema>

export const PaginatedMergeQueuesSchema = Schema.Struct({
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  pagelen: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  values: Schema.optionalKey(Schema.Array(MergeQueueSchema)),
}).annotate({ identifier: 'paginated_merge_queues' })

export type PaginatedMergeQueues = Schema.Schema.Type<typeof PaginatedMergeQueuesSchema>

export const PullrequestEndpointSchema = Schema.StructWithRest(
  Schema.Struct({
    repository: Schema.optionalKey(RepositorySchema),
    branch: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          merge_strategies: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'merge_commit',
                'squash',
                'fast_forward',
                'squash_fast_forward',
                'rebase_fast_forward',
                'rebase_merge',
              ]),
            ).annotate({
              description:
                'Available merge strategies, when this endpoint is the destination of the pull request.',
            }),
          ),
          default_merge_strategy: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The default merge strategy, when this endpoint is the destination of the pull request.',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['name', 'merge_strategies', 'default_merge_strategy'].includes(key),
          ),
        ),
      ),
    ),
    commit: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          hash: Schema.optionalKey(Schema.String.check(Schema.isPattern(/[0-9a-f]{7,}?/))),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['hash'].includes(key))),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['repository', 'branch', 'commit'].includes(key)),
    ),
  )
  .annotate({ identifier: 'pullrequest_endpoint' })

export type PullrequestEndpoint = Schema.Schema.Type<typeof PullrequestEndpointSchema>

export const PullrequestSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    links: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          self: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
          html: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
          commits: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
          approve: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
          diff: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
          diffstat: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
          comments: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
          activity: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
          merge: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
          decline: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
          mergeability_checks: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'self',
              'html',
              'commits',
              'approve',
              'diff',
              'diffstat',
              'comments',
              'activity',
              'merge',
              'decline',
              'mergeability_checks',
            ].includes(key),
          ),
        ),
      ),
    ),
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          "The pull request's unique ID. Note that pull request IDs are only unique within their associated repository.",
      }),
    ),
    title: Schema.optionalKey(
      Schema.String.annotate({ description: 'Title of the pull request.' }),
    ),
    rendered: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          title: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                raw: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The text as it was typed by a user.' }),
                ),
                markup: Schema.optionalKey(
                  Schema.Literals(['markdown', 'creole', 'plaintext']).annotate({
                    description:
                      'The type of markup language the raw content is to be interpreted in.',
                  }),
                ),
                html: Schema.optionalKey(
                  Schema.String.annotate({ description: "The user's content rendered as HTML." }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['raw', 'markup', 'html'].includes(key)),
              ),
            ),
          ),
          description: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                raw: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The text as it was typed by a user.' }),
                ),
                markup: Schema.optionalKey(
                  Schema.Literals(['markdown', 'creole', 'plaintext']).annotate({
                    description:
                      'The type of markup language the raw content is to be interpreted in.',
                  }),
                ),
                html: Schema.optionalKey(
                  Schema.String.annotate({ description: "The user's content rendered as HTML." }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['raw', 'markup', 'html'].includes(key)),
              ),
            ),
          ),
          reason: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                raw: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The text as it was typed by a user.' }),
                ),
                markup: Schema.optionalKey(
                  Schema.Literals(['markdown', 'creole', 'plaintext']).annotate({
                    description:
                      'The type of markup language the raw content is to be interpreted in.',
                  }),
                ),
                html: Schema.optionalKey(
                  Schema.String.annotate({ description: "The user's content rendered as HTML." }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['raw', 'markup', 'html'].includes(key)),
              ),
            ),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['title', 'description', 'reason'].includes(key)),
          ),
        )
        .annotate({
          description:
            'User provided pull request text, interpreted in a markup language and rendered in HTML',
        }),
    ),
    summary: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          raw: Schema.optionalKey(
            Schema.String.annotate({ description: 'The text as it was typed by a user.' }),
          ),
          markup: Schema.optionalKey(
            Schema.Literals(['markdown', 'creole', 'plaintext']).annotate({
              description: 'The type of markup language the raw content is to be interpreted in.',
            }),
          ),
          html: Schema.optionalKey(
            Schema.String.annotate({ description: "The user's content rendered as HTML." }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['raw', 'markup', 'html'].includes(key)),
        ),
      ),
    ),
    state: Schema.optionalKey(
      Schema.Literals(['OPEN', 'MERGED', 'DECLINED', 'SUPERSEDED']).annotate({
        description: "The pull request's current status.",
      }),
    ),
    author: Schema.optionalKey(AccountSchema),
    source: Schema.optionalKey(PullrequestEndpointSchema),
    destination: Schema.optionalKey(PullrequestEndpointSchema),
    merge_commit: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          hash: Schema.optionalKey(Schema.String.check(Schema.isPattern(/[0-9a-f]{7,}?/))),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['hash'].includes(key))),
      ),
    ),
    comment_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'The number of comments for a specific pull request.',
      }),
    ),
    task_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'The number of open tasks for a specific pull request.',
      }),
    ),
    close_source_branch: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'A boolean flag indicating if merging the pull request closes the source branch.',
      }),
    ),
    closed_by: Schema.optionalKey(AccountSchema),
    reason: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Explains why a pull request was declined. This field is only applicable to pull requests in rejected state.',
      }),
    ),
    created_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The ISO8601 timestamp the request was created.' }),
    ),
    updated_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The ISO8601 timestamp the request was last updated.' }),
    ),
    reviewers: Schema.optionalKey(
      Schema.Array(AccountSchema).annotate({
        description:
          "The list of users that were added as reviewers on this pull request when it was created. For performance reasons, the API only includes this list on a pull request's `self` URL.",
      }),
    ),
    participants: Schema.optionalKey(
      Schema.Array(ParticipantSchema).annotate({
        description:
          "        The list of users that are collaborating on this pull request.\n        Collaborators are user that:\n\n        * are added to the pull request as a reviewer (part of the reviewers\n          list)\n        * are not explicit reviewers, but have commented on the pull request\n        * are not explicit reviewers, but have approved the pull request\n\n        Each user is wrapped in an object that indicates the user's role and\n        whether they have approved the pull request. For performance reasons,\n        the API only returns this list when an API requests a pull request by\n        id.\n        ",
      }),
    ),
    draft: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'A boolean flag indicating whether the pull request is a draft.',
      }),
    ),
    queued: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'A boolean flag indicating whether the pull request is queued',
      }),
    ),
  }).annotate({ description: 'A pull request object.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pullrequest' })

export type Pullrequest = Schema.Schema.Type<typeof PullrequestSchema>

export const MergeQueuePullrequestSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.Literal('queued_pullrequest')),
  status: Schema.optionalKey(
    Schema.Literals([
      'QUEUED',
      'PROCESSING',
      'AWAITING_MERGE',
      'MERGE_IN_PROGRESS',
      'REMOVING',
      'UNKNOWN',
    ]),
  ),
  rank: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The one-based position of the pullrequest in the merge queue.',
    }),
  ),
  queued_on: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  last_activity_on: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  merge_queue: Schema.optionalKey(MergeQueueReferenceSchema),
  pipeline: Schema.optionalKey(PipelineSchema),
  pullrequest: Schema.optionalKey(PullrequestSchema),
})
  .annotate({ description: 'The pullrequest object in a merge queue.' })
  .annotate({ identifier: 'merge_queue_pullrequest' })

export type MergeQueuePullrequest = Schema.Schema.Type<typeof MergeQueuePullrequestSchema>

export const PaginatedMergeQueuePullrequestsSchema = Schema.Struct({
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  pagelen: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  values: Schema.optionalKey(Schema.Array(MergeQueuePullrequestSchema)),
}).annotate({ identifier: 'paginated_merge_queue_pullrequests' })

export type PaginatedMergeQueuePullrequests = Schema.Schema.Type<
  typeof PaginatedMergeQueuePullrequestsSchema
>

export const PaginatedPullrequestsSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(PullrequestSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['size', 'page', 'pagelen', 'next', 'previous', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of pullrequests.' })
  .annotate({ identifier: 'paginated_pullrequests' })

export type PaginatedPullrequests = Schema.Schema.Type<typeof PaginatedPullrequestsSchema>

export const BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchemaSchema =
  Schema.StructWithRest(
    Schema.Struct({ permission: Schema.Literals(['read', 'write', 'create-repo', 'admin']) }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['permission'].includes(key))),
    )
    .annotate({
      identifier: 'bitbucket.apps.permissions.serializers.ProjectPermissionUpdateSchema',
    })

export type BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchema = Schema.Schema.Type<
  typeof BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchemaSchema
>

export const BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchemaSchema =
  Schema.StructWithRest(
    Schema.Struct({ permission: Schema.Literals(['read', 'write', 'admin']) }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['permission'].includes(key))),
    )
    .annotate({ identifier: 'bitbucket.apps.permissions.serializers.RepoPermissionUpdateSchema' })

export type BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchema = Schema.Schema.Type<
  typeof BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchemaSchema
>

export const PullrequestMergeabilityCheckSchema = Schema.Struct({
  type: Schema.Literals([
    'pullrequest_state_check',
    'current_user_permission_check',
    'git_mergeability_check',
    'standard_merge_check',
    'custom_pre_merge_check',
    'custom_on_merge_check',
    'merge_queue_check',
  ]),
  status: Schema.Literals(['PASSED', 'FAILED', 'PENDING', 'SKIPPED', 'UNKNOWN']).annotate({
    description:
      'Whether this check passed. `UNKNOWN` means the check could not be evaluated; it does not establish that the pull request is mergeable.',
  }),
  required: Schema.Boolean.annotate({
    description: 'Whether this check must pass for the pull request to be mergeable.',
  }),
  blocking: Schema.Boolean.annotate({
    description: 'Whether this check is currently preventing the pull request from being merged.',
  }),
})
  .annotate({
    description:
      'A mergeability check. The `type` identifies the concrete check and its additional fields.',
  })
  .annotate({ identifier: 'pullrequest_mergeability_check' })

export type PullrequestMergeabilityCheck = Schema.Schema.Type<
  typeof PullrequestMergeabilityCheckSchema
>

export const PullrequestStateCheckSchema = (() => {
  const M0 = PullrequestMergeabilityCheckSchema
  const M1 = Schema.Struct({
    type: Schema.Literal('pullrequest_state_check'),
    state: Schema.Literals([
      'OPEN',
      'DRAFT',
      'MERGED',
      'DECLINED',
      'SUPERSEDED',
      'UNKNOWN',
    ]).annotate({
      description:
        'The public state of the pull request. Note that a queued pull request is reported as `OPEN` here but as `blocking: true`, since it cannot be merged again while a merge is already in progress.',
    }),
  }).annotate({ description: 'Whether the pull request is in a mergeable state (open).' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pullrequest_state_check' })

export type PullrequestStateCheck = Schema.Schema.Type<typeof PullrequestStateCheckSchema>

export const CurrentUserPermissionCheckSchema = (() => {
  const M0 = PullrequestMergeabilityCheckSchema
  const M1 = Schema.Struct({ type: Schema.Literal('current_user_permission_check') }).annotate({
    description:
      "Whether the requesting user has write access to the destination repository, is allowed to merge into the destination branch under any branch restrictions, and that the pull request's source repository still exists.",
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'current_user_permission_check' })

export type CurrentUserPermissionCheck = Schema.Schema.Type<typeof CurrentUserPermissionCheckSchema>

export const GitMergeabilityCheckSchema = (() => {
  const M0 = PullrequestMergeabilityCheckSchema
  const M1 = Schema.Struct({
    type: Schema.Literal('git_mergeability_check'),
    reason: Schema.optionalKey(
      Schema.Literals(['clean', 'conflicts', 'merge_impossible']).annotate({
        description:
          "Present when `status` is `PASSED` or `FAILED`: the Git-level outcome for the selected source and destination heads. Omitted when `status` is `UNKNOWN` (Bitbucket could not evaluate Git mergeability, e.g. due to a timeout); this doesn't imply the pull request is conflict-free.",
      }),
    ),
    links: Schema.optionalKey(
      Schema.Unknown.annotate({
        description:
          "Present when this check is blocking: `{'details': {'href': '...'}}`, linking to this pull request's `conflicts` endpoint.",
      }),
    ),
  }).annotate({
    description: "The Git-level evaluation of the pull request's source and destination heads.",
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'git_mergeability_check' })

export type GitMergeabilityCheck = Schema.Schema.Type<typeof GitMergeabilityCheckSchema>

export const StandardMergeCheckSchema = (() => {
  const M0 = PullrequestMergeabilityCheckSchema
  const M1 = Schema.Struct({
    type: Schema.Literal('standard_merge_check'),
    required: Schema.Boolean.annotate({
      description:
        'Whether merge-check enforcement is currently active for the pull request (a repository-wide setting), not a property of the individual check.',
    }),
    blocking: Schema.Boolean.annotate({
      description: 'Whether this check is currently preventing the pull request from being merged.',
    }),
    check: Schema.Unknown.annotate({
      description:
        "Identifies which branch-restriction-backed check this is, as `{'type': 'standard_merge_check_definition', 'kind': '...'}`. See `check.kind` in the endpoint documentation for the full list of supported kinds.",
    }),
    requirement: Schema.Unknown.annotate({
      description:
        "The configured threshold for this check, keyed by a check.kind-specific field name (e.g. `{'minimum_approvals': 2}`). The shape varies per `check.kind`.",
    }),
    observed: Schema.Unknown.annotate({
      description:
        "The current observed value for this check, keyed by a check.kind-specific field name (e.g. `{'approval_count': 1}`). The shape varies per `check.kind`.",
    }),
  }).annotate({
    description:
      "One per configured branch/merge restriction that applies to this pull request, identified by its `check.kind` (e.g. `minimum_approvals`, `minimum_successful_builds`, `resolved_tasks`). A restriction that isn't configured for this pull request is omitted entirely rather than reported as passing.",
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'standard_merge_check' })

export type StandardMergeCheck = Schema.Schema.Type<typeof StandardMergeCheckSchema>

export const CustomMergeCheckSchema = (() => {
  const M0 = PullrequestMergeabilityCheckSchema
  const M1 = Schema.Struct({
    type: Schema.Literals(['custom_pre_merge_check', 'custom_on_merge_check']),
    check: Schema.Unknown.annotate({
      description:
        "Identifies which custom check this is, as `{'type': 'custom_merge_check_definition', 'id': '...', 'name': '...'}`, where `id` is the ARI of the custom check extension.",
    }),
    uuid: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Present when a persisted result exists: the persisted custom check result UUID. Omitted for on-merge checks known but not yet triggered.',
      }),
    ),
    message: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Present when the custom check provides one; omitted when absent.',
      }),
    ),
  }).annotate({
    description:
      "One per configured custom merge check, if the workspace has activated custom merge checks - omitted entirely otherwise. `type` is `custom_pre_merge_check` for a persisted result of a check that already ran before the merge action, or `custom_on_merge_check` for a check that runs as part of the merge action itself (which may be known but not yet triggered). This endpoint never triggers or retries a custom check, it only reports results. If custom checks are activated but their results cannot currently be retrieved, the whole request fails with `500` instead of omitting them or fabricating a placeholder - merging already requires custom checks to be retrievable, so this endpoint can't accurately report mergeability either.",
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'custom_merge_check' })

export type CustomMergeCheck = Schema.Schema.Type<typeof CustomMergeCheckSchema>

export const CustomPreMergeCheckSchema = (() => {
  const M0 = CustomMergeCheckSchema
  const M1 = Schema.Struct({ type: Schema.Literal('custom_pre_merge_check') }).annotate({
    description: 'The persisted result of a custom check that ran before the merge action.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'custom_pre_merge_check' })

export type CustomPreMergeCheck = Schema.Schema.Type<typeof CustomPreMergeCheckSchema>

export const CustomOnMergeCheckSchema = (() => {
  const M0 = CustomMergeCheckSchema
  const M1 = Schema.Struct({ type: Schema.Literal('custom_on_merge_check') }).annotate({
    description:
      'A custom check that runs as part of the merge action and may not have been triggered yet.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'custom_on_merge_check' })

export type CustomOnMergeCheck = Schema.Schema.Type<typeof CustomOnMergeCheckSchema>

export const MergeQueueCheckSchema = (() => {
  const M0 = PullrequestMergeabilityCheckSchema
  const M1 = Schema.Struct({
    type: Schema.Literal('merge_queue_check'),
    required: Schema.Boolean.annotate({
      description: 'Whether the destination branch currently requires queueing.',
    }),
    blocking: Schema.Boolean.annotate({
      description: 'Whether this check is currently preventing the pull request from being merged.',
    }),
    queued: Schema.Boolean.annotate({
      description:
        'Whether the pull request is already queued, according to its current lifecycle state.',
    }),
    merge_queue: MergeQueueSchema,
  }).annotate({
    description:
      'Whether the destination branch requires queueing and its merge queue accepts pull requests. Only `DRAINING` and `SUSPENDED` queues block entry; `INACTIVE` queues do not require queueing. Omitted when no queue is configured for the destination branch, or when no queue is required and the pull request is not already queued. A failed queue configuration read fails the whole request with `500`.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'merge_queue_check' })

export type MergeQueueCheck = Schema.Schema.Type<typeof MergeQueueCheckSchema>

export const PullrequestMergeabilityChecksSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    values: Schema.Array(PullrequestMergeabilityCheckSchema).check(Schema.isMinLength(0)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['size', 'values'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The collection of checks that determine whether the specified pull request can be merged. Every check has a `type` identifying its shape - see `pullrequest_state_check`, `current_user_permission_check`, `git_mergeability_check`, `standard_merge_check`, `custom_merge_check`, and `merge_queue_check` for what each type covers.',
  })
  .annotate({ identifier: 'pullrequest_mergeability_checks' })

export type PullrequestMergeabilityChecks = Schema.Schema.Type<
  typeof PullrequestMergeabilityChecksSchema
>

type CommentType = Schema.Schema.Type<typeof ObjectSchema> & {
  id?: number
  created_on?: string
  updated_on?: string
  content?: { raw?: string; markup?: 'markdown' | 'creole' | 'plaintext'; html?: string }
  user?: Schema.Schema.Type<typeof AccountSchema>
  deleted?: boolean
  parent?: CommentType
  inline?: { from?: number; to?: number; start_from?: number; start_to?: number; path: string }
  links?: {
    self?: { href?: string; name?: string }
    html?: { href?: string; name?: string }
    code?: { href?: string; name?: string }
  }
}

export const CommentSchema: Schema.Codec<CommentType, unknown> = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    created_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updated_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    content: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          raw: Schema.optionalKey(
            Schema.String.annotate({ description: 'The text as it was typed by a user.' }),
          ),
          markup: Schema.optionalKey(
            Schema.Literals(['markdown', 'creole', 'plaintext']).annotate({
              description: 'The type of markup language the raw content is to be interpreted in.',
            }),
          ),
          html: Schema.optionalKey(
            Schema.String.annotate({ description: "The user's content rendered as HTML." }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['raw', 'markup', 'html'].includes(key)),
        ),
      ),
    ),
    user: Schema.optionalKey(AccountSchema),
    deleted: Schema.optionalKey(Schema.Boolean),
    parent: Schema.optionalKey(Schema.suspend(() => CommentSchema)),
    inline: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description:
                "The comment's anchor line in the old version of the file. If the comment is a multi-line comment, this is the ending line number in the old version of the file.",
            }),
          ),
          to: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description:
                "The comment's anchor line in the new version of the file. If the comment is a multi-line comment, this is the ending line number in the new version of the file.",
            }),
          ),
          start_from: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description:
                'The starting line number in the old version of the file, if the comment is a multi-line comment. This is null otherwise.',
            }),
          ),
          start_to: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description:
                'The starting line number in the new version of the file, if the comment is a multi-line comment. This is null otherwise.',
            }),
          ),
          path: Schema.String.annotate({
            description: 'The path of the file this comment is anchored to.',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['from', 'to', 'start_from', 'start_to', 'path'].includes(key),
          ),
        ),
      ),
    ),
    links: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          self: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
          html: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
          code: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['self', 'html', 'code'].includes(key)),
        ),
      ),
    ),
  }).annotate({
    description:
      'The base type for all comments. This type should be considered abstract. Each of the "commentable" resources defines its own subtypes (e.g. `issue_comment`).',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'comment' })

export type Comment = Schema.Schema.Type<typeof CommentSchema>

export const PullrequestTaskCreateSchema = Schema.StructWithRest(
  Schema.Struct({
    content: Schema.StructWithRest(
      Schema.Struct({ raw: Schema.String.annotate({ description: 'The task contents' }) }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['raw'].includes(key))))
      .annotate({ description: 'task raw content' }),
    comment: Schema.optionalKey(CommentSchema),
    pending: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['content', 'comment', 'pending'].includes(key)),
    ),
  )
  .annotate({ description: 'A pullrequest task create' })
  .annotate({ identifier: 'pullrequest_task_create' })

export type PullrequestTaskCreate = Schema.Schema.Type<typeof PullrequestTaskCreateSchema>

export const PullrequestTaskUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    content: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({ raw: Schema.String.annotate({ description: 'The task contents' }) }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['raw'].includes(key))),
        )
        .annotate({ description: 'task raw content' }),
    ),
    state: Schema.optionalKey(Schema.Literals(['RESOLVED', 'UNRESOLVED'])),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['content', 'state'].includes(key)),
    ),
  )
  .annotate({ description: 'A pullrequest task update' })
  .annotate({ identifier: 'pullrequest_task_update' })

export type PullrequestTaskUpdate = Schema.Schema.Type<typeof PullrequestTaskUpdateSchema>

export const TaskSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    created_on: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_on: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    state: Schema.Literals(['RESOLVED', 'UNRESOLVED']),
    content: Schema.StructWithRest(
      Schema.Struct({
        raw: Schema.optionalKey(
          Schema.String.annotate({ description: 'The text as it was typed by a user.' }),
        ),
        markup: Schema.optionalKey(
          Schema.Literals(['markdown', 'creole', 'plaintext']).annotate({
            description: 'The type of markup language the raw content is to be interpreted in.',
          }),
        ),
        html: Schema.optionalKey(
          Schema.String.annotate({ description: "The user's content rendered as HTML." }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['raw', 'markup', 'html'].includes(key)),
      ),
    ),
    creator: AccountSchema,
    pending: Schema.optionalKey(Schema.Boolean),
    resolved_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The ISO8601 timestamp for when the task was resolved.' }),
    ),
    resolved_by: Schema.optionalKey(AccountSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'created_on',
          'updated_on',
          'state',
          'content',
          'creator',
          'pending',
          'resolved_on',
          'resolved_by',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A task object.' })
  .annotate({ identifier: 'task' })

export type Task = Schema.Schema.Type<typeof TaskSchema>

export const ErrorSchema = Schema.Struct({
  type: Schema.String,
  error: Schema.optionalKey(
    Schema.StructWithRest(
      Schema.Struct({
        message: Schema.String,
        detail: Schema.optionalKey(Schema.String),
        data: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: 'Optional structured data that is endpoint-specific.',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['message', 'detail', 'data'].includes(key)),
      ),
    ),
  ),
})
  .annotate({
    description:
      "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
  })
  .annotate({ identifier: 'error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const PaginatedAccountsSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(AccountSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['size', 'page', 'pagelen', 'next', 'previous', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of accounts.' })
  .annotate({ identifier: 'paginated_accounts' })

export type PaginatedAccounts = Schema.Schema.Type<typeof PaginatedAccountsSchema>

export const PaginatedRepositoriesSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(RepositorySchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['size', 'page', 'pagelen', 'next', 'previous', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of repositories.' })
  .annotate({ identifier: 'paginated_repositories' })

export type PaginatedRepositories = Schema.Schema.Type<typeof PaginatedRepositoriesSchema>

export const RepositoryInheritanceStateSchema = Schema.Struct({
  type: Schema.String,
  override_settings: Schema.optionalKey(Schema.Struct({})),
})
  .annotate({ description: "A json object representing the repository's inheritance state values" })
  .annotate({ identifier: 'repository_inheritance_state' })

export type RepositoryInheritanceState = Schema.Schema.Type<typeof RepositoryInheritanceStateSchema>

export const ProjectBranchingModelSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    branch_types: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            kind: Schema.Literals(['feature', 'bugfix', 'release', 'hotfix']).annotate({
              description: 'The kind of branch.',
            }),
            prefix: Schema.String.annotate({
              description:
                'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The prefix must be a valid prefix for a branch and must always exist. It cannot be blank, empty or `null`.',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['kind', 'prefix'].includes(key)),
          ),
        ),
      )
        .check(Schema.isMinLength(0), Schema.isMaxLength(4), Schema.isUnique())
        .annotate({ description: 'The active branch types.' }),
    ),
    development: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          name: Schema.String.annotate({
            description:
              'Name of the target branch. If inherited by a repository, it will default to the main branch if the specified branch does not exist.',
          }),
          use_mainbranch: Schema.Boolean.annotate({
            description:
              'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['name', 'use_mainbranch'].includes(key)),
        ),
      ),
    ),
    production: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          name: Schema.String.annotate({
            description:
              'Name of the target branch. If inherited by a repository, it will default to the main branch if the specified branch does not exist.',
          }),
          use_mainbranch: Schema.Boolean.annotate({
            description:
              'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['name', 'use_mainbranch'].includes(key)),
        ),
      ),
    ),
  }).annotate({ description: "A project's branching model" })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'project_branching_model' })

export type ProjectBranchingModel = Schema.Schema.Type<typeof ProjectBranchingModelSchema>

export const BranchingModelSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    branch_types: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            kind: Schema.Literals(['feature', 'bugfix', 'release', 'hotfix']).annotate({
              description: 'The kind of branch.',
            }),
            prefix: Schema.String.annotate({
              description:
                'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The prefix must be a valid prefix for a branch and must always exist. It cannot be blank, empty or `null`.',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['kind', 'prefix'].includes(key)),
          ),
        ),
      )
        .check(Schema.isMinLength(0), Schema.isMaxLength(4), Schema.isUnique())
        .annotate({ description: 'The active branch types.' }),
    ),
    development: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          branch: Schema.optionalKey(BranchSchema),
          name: Schema.String.annotate({
            description:
              'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
          }),
          use_mainbranch: Schema.Boolean.annotate({
            description:
              'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['branch', 'name', 'use_mainbranch'].includes(key)),
        ),
      ),
    ),
    production: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          branch: Schema.optionalKey(BranchSchema),
          name: Schema.String.annotate({
            description:
              'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
          }),
          use_mainbranch: Schema.Boolean.annotate({
            description:
              'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['branch', 'name', 'use_mainbranch'].includes(key)),
        ),
      ),
    ),
  }).annotate({ description: "A repository's branching model" })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'branching_model' })

export type BranchingModel = Schema.Schema.Type<typeof BranchingModelSchema>

export const BranchingModelSettingsSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    links: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          self: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['self'].includes(key))),
      ),
    ),
    branch_types: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            enabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether the branch type is enabled or not. A disabled branch type may contain an invalid `prefix`.',
              }),
            ),
            kind: Schema.Literals(['feature', 'bugfix', 'release', 'hotfix']).annotate({
              description: 'The kind of the branch type.',
            }),
            prefix: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The `prefix` of an enabled branch type must be a valid branch prefix.Additionally, it cannot be blank, empty or `null`. The `prefix` for a disabled branch type can be empty or invalid.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['enabled', 'kind', 'prefix'].includes(key)),
          ),
        ),
      ).check(Schema.isMinLength(0), Schema.isMaxLength(4), Schema.isUnique()),
    ),
    development: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          is_valid: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if the configured branch is valid, that is, if the configured branch actually exists currently. Is always `true` when `use_mainbranch` is `true` (even if the main branch does not exist). This field is read-only. This field is ignored when updating/creating settings.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The configured branch. It must be `null` when `use_mainbranch` is `true`. Otherwise it must be a non-empty value. It is possible for the configured branch to not exist (e.g. it was deleted after the settings are set). In this case `is_valid` will be `false`. The branch must exist when updating/setting the `name` or an error will occur.',
            }),
          ),
          use_mainbranch: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`). When `true` the `name` must be `null` or not provided. When `false` the `name` must contain a non-empty branch name.',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['is_valid', 'name', 'use_mainbranch'].includes(key)),
        ),
      ),
    ),
    production: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          is_valid: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if the configured branch is valid, that is, if the configured branch actually exists currently. Is always `true` when `use_mainbranch` is `true` (even if the main branch does not exist). This field is read-only. This field is ignored when updating/creating settings.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The configured branch. It must be `null` when `use_mainbranch` is `true`. Otherwise it must be a non-empty value. It is possible for the configured branch to not exist (e.g. it was deleted after the settings are set). In this case `is_valid` will be `false`. The branch must exist when updating/setting the `name` or an error will occur.',
            }),
          ),
          use_mainbranch: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`). When `true` the `name` must be `null` or not provided. When `false` the `name` must contain a non-empty branch name.',
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Indicates if branch is enabled or not.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['is_valid', 'name', 'use_mainbranch', 'enabled'].includes(key),
          ),
        ),
      ),
    ),
  }).annotate({ description: "A repository's branching model settings" })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'branching_model_settings' })

export type BranchingModelSettings = Schema.Schema.Type<typeof BranchingModelSettingsSchema>

export const EffectiveRepoBranchingModelSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    branch_types: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            kind: Schema.Literals(['feature', 'bugfix', 'release', 'hotfix']).annotate({
              description: 'The kind of branch.',
            }),
            prefix: Schema.String.annotate({
              description:
                'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The prefix must be a valid prefix for a branch and must always exist. It cannot be blank, empty or `null`.',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['kind', 'prefix'].includes(key)),
          ),
        ),
      )
        .check(Schema.isMinLength(0), Schema.isMaxLength(4), Schema.isUnique())
        .annotate({ description: 'The active branch types.' }),
    ),
    development: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          branch: Schema.optionalKey(BranchSchema),
          name: Schema.String.annotate({
            description:
              'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
          }),
          use_mainbranch: Schema.Boolean.annotate({
            description:
              'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['branch', 'name', 'use_mainbranch'].includes(key)),
        ),
      ),
    ),
    production: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          branch: Schema.optionalKey(BranchSchema),
          name: Schema.String.annotate({
            description:
              'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
          }),
          use_mainbranch: Schema.Boolean.annotate({
            description:
              'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['branch', 'name', 'use_mainbranch'].includes(key)),
        ),
      ),
    ),
  }).annotate({ description: "A repository's effective branching model" })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'effective_repo_branching_model' })

export type EffectiveRepoBranchingModel = Schema.Schema.Type<
  typeof EffectiveRepoBranchingModelSchema
>

export const WorkspaceSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    links: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          avatar: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
          html: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
          members: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
          owners: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
          projects: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
          repositories: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
          snippets: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
          self: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'avatar',
              'html',
              'members',
              'owners',
              'projects',
              'repositories',
              'snippets',
              'self',
            ].includes(key),
          ),
        ),
      ),
    ),
    uuid: Schema.optionalKey(
      Schema.String.annotate({ description: "The workspace's immutable id." }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the workspace.' })),
    slug: Schema.optionalKey(
      Schema.String.annotate({ description: 'The short label that identifies this workspace.' }),
    ),
    is_private: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the workspace is publicly accessible, or whether it is\nprivate to the members and consequently only visible to members.',
      }),
    ),
    is_personal: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether the workspace belongs to an individual user.',
      }),
    ),
    enforced_signed_commits: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether signed commits are required for this workspace:\n\n- true when enforcement is enabled at the workspace level, even if the workspace is no longer on a\n  Premium plan. Signed commits are only enforced on a Premium plan;\n- otherwise false.',
      }),
    ),
    is_privacy_enforced: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the workspace enforces private content, or whether it allows public content.',
      }),
    ),
    forking_mode: Schema.optionalKey(
      Schema.Literals(['allow_forks', 'internal_only']).annotate({
        description:
          'Controls the rules for forking repositories within this workspace.\n\n* **allow_forks**: unrestricted forking\n* **internal_only**: prevents forking of private repositories outside the workspace or to public repositories\n',
      }),
    ),
    created_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updated_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }).annotate({
    description:
      'A Bitbucket workspace.\n            Workspaces are used to organize repositories.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'workspace' })

export type Workspace = Schema.Schema.Type<typeof WorkspaceSchema>

export const GroupSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    links: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          self: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
          html: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['self', 'html'].includes(key)),
        ),
      ),
    ),
    owner: Schema.optionalKey(AccountSchema),
    workspace: Schema.optionalKey(WorkspaceSchema),
    name: Schema.optionalKey(Schema.String),
    slug: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The "sluggified" version of the group\'s name. This contains only ASCII\ncharacters and can therefore be slightly different than the name',
      }),
    ),
    full_slug: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The concatenation of the workspace's slug and the group's slug,\nseparated with a colon (e.g. `acme:developers`)\n",
      }),
    ),
  }).annotate({ description: 'A group object' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'group' })

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const BranchrestrictionSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    links: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          self: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['self'].includes(key))),
      ),
    ),
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: "The branch restriction status' id.",
      }),
    ),
    kind: Schema.Literals([
      'push',
      'delete',
      'force',
      'restrict_merges',
      'require_tasks_to_be_completed',
      'require_approvals_to_merge',
      'require_review_group_approvals_to_merge',
      'require_default_reviewer_approvals_to_merge',
      'require_no_changes_requested',
      'require_passing_builds_to_merge',
      'require_commits_behind',
      'reset_pullrequest_approvals_on_change',
      'smart_reset_pullrequest_approvals',
      'reset_pullrequest_changes_requested_on_change',
      'require_all_dependencies_merged',
      'enforce_merge_checks',
      'allow_auto_merge_when_builds_pass',
      'require_all_comments_resolved',
    ]).annotate({ description: 'The type of restriction that is being applied.' }),
    branch_match_kind: Schema.Literals(['branching_model', 'glob']).annotate({
      description:
        'Indicates how the restriction is matched against a branch. The default is `glob`.',
    }),
    branch_type: Schema.optionalKey(
      Schema.Literals([
        'feature',
        'bugfix',
        'release',
        'hotfix',
        'development',
        'production',
      ]).annotate({
        description:
          'Apply the restriction to branches of this type. Active when `branch_match_kind` is `branching_model`. The branch type will be calculated using the branching model configured for the repository.',
      }),
    ),
    pattern: Schema.String.annotate({
      description:
        'Apply the restriction to branches that match this pattern. Active when `branch_match_kind` is `glob`. Will be empty when `branch_match_kind` is `branching_model`.',
    }),
    pipelines_source_branches: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'List of source branch names allowed to push back to the restricted branch. Used in conjunction with pipeline-based restrictions.',
      }),
    ),
    value: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Value with kind-specific semantics:\n\n* `require_approvals_to_merge` uses it to require a minimum number of approvals on a PR.\n\n* `require_default_reviewer_approvals_to_merge` uses it to require a minimum number of approvals from default reviewers on a PR.\n\n* `require_passing_builds_to_merge` uses it to require a minimum number of passing builds.\n\n* `require_commits_behind` uses it to require the current branch is up to a maximum number of commits behind it destination.',
      }),
    ),
    users: Schema.optionalKey(Schema.Array(AccountSchema).check(Schema.isMinLength(0))),
    groups: Schema.optionalKey(Schema.Array(GroupSchema).check(Schema.isMinLength(0))),
  }).annotate({ description: 'A branch restriction rule.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'branchrestriction' })

export type Branchrestriction = Schema.Schema.Type<typeof BranchrestrictionSchema>

export const PaginatedBranchrestrictionsSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(BranchrestrictionSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['size', 'page', 'pagelen', 'next', 'previous', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of branch restriction rules.' })
  .annotate({ identifier: 'paginated_branchrestrictions' })

export type PaginatedBranchrestrictions = Schema.Schema.Type<
  typeof PaginatedBranchrestrictionsSchema
>

export const CommitstatusSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    links: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          self: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
          commit: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['self', 'commit'].includes(key)),
        ),
      ),
    ),
    key: Schema.String.annotate({
      description:
        'An identifier for the status that\'s unique to\n        its type (current "build" is the only supported type) and the vendor,\n        e.g. BB-DEPLOY',
    }),
    refname: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '\nThe name of the ref that pointed to this commit at the time the status\nobject was created. Note that this the ref may since have moved off of\nthe commit. This optional field can be useful for build systems whose\nbuild triggers and configuration are branch-dependent (e.g. a Pipeline\nbuild).\nIt is legitimate for this field to not be set, or even apply (e.g. a\nstatic linting job).',
      }),
    ),
    url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A URL linking back to the vendor or build system, for providing more information about whatever process produced this status. Accepts context variables `repository` and `commit` that Bitbucket will evaluate at runtime whenever at runtime. For example, one could use https://foo.com/builds/{repository.full_name} which Bitbucket will turn into https://foo.com/builds/foo/bar at render time.',
      }),
    ),
    state: Schema.Literals(['FAILED', 'INPROGRESS', 'STOPPED', 'SUCCESSFUL']).annotate({
      description: 'Provides some indication of the status of this commit',
    }),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'An identifier for the build itself, e.g. BB-DEPLOY-1',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A description of the build (e.g. "Unit tests in Bamboo")',
      }),
    ),
    created_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updated_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }).annotate({ description: 'A commit status object.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'commitstatus' })

export type Commitstatus = Schema.Schema.Type<typeof CommitstatusSchema>

export const PaginatedCommitstatusesSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(CommitstatusSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['size', 'page', 'pagelen', 'next', 'previous', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of commit status objects.' })
  .annotate({ identifier: 'paginated_commitstatuses' })

export type PaginatedCommitstatuses = Schema.Schema.Type<typeof PaginatedCommitstatusesSchema>

export const ProjectGroupPermissionSchema = Schema.Struct({
  type: Schema.String,
  links: Schema.optionalKey(
    Schema.StructWithRest(
      Schema.Struct({
        self: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ),
              name: Schema.optionalKey(Schema.String),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['href', 'name'].includes(key)),
              ),
            )
            .annotate({ description: 'A link to a resource related to this object.' }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['self'].includes(key))),
    ),
  ),
  permission: Schema.optionalKey(
    Schema.Literals(['read', 'write', 'create-repo', 'admin', 'none']),
  ),
  group: Schema.optionalKey(GroupSchema),
  project: Schema.optionalKey(ProjectSchema),
})
  .annotate({ description: "A group's permission for a given project." })
  .annotate({ identifier: 'project_group_permission' })

export type ProjectGroupPermission = Schema.Schema.Type<typeof ProjectGroupPermissionSchema>

export const RepositoryGroupPermissionSchema = Schema.Struct({
  type: Schema.String,
  links: Schema.optionalKey(
    Schema.StructWithRest(
      Schema.Struct({
        self: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ),
              name: Schema.optionalKey(Schema.String),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['href', 'name'].includes(key)),
              ),
            )
            .annotate({ description: 'A link to a resource related to this object.' }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['self'].includes(key))),
    ),
  ),
  permission: Schema.optionalKey(Schema.Literals(['read', 'write', 'admin', 'none'])),
  group: Schema.optionalKey(GroupSchema),
  repository: Schema.optionalKey(RepositorySchema),
})
  .annotate({ description: "A group's permission for a given repository." })
  .annotate({ identifier: 'repository_group_permission' })

export type RepositoryGroupPermission = Schema.Schema.Type<typeof RepositoryGroupPermissionSchema>

export const PaginatedProjectGroupPermissionsSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(ProjectGroupPermissionSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['size', 'page', 'pagelen', 'next', 'previous', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of project group permissions.' })
  .annotate({ identifier: 'paginated_project_group_permissions' })

export type PaginatedProjectGroupPermissions = Schema.Schema.Type<
  typeof PaginatedProjectGroupPermissionsSchema
>

export const UserLinksSchema = (() => {
  const M0 = AccountLinksSchema
  const M1 = Schema.Struct({
    self: Schema.optionalKey(LinkSchema),
    html: Schema.optionalKey(LinkSchema),
    repositories: Schema.optionalKey(LinkSchema),
  }).annotate({ description: 'Links related to a User.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'user_links' })

export type UserLinks = Schema.Schema.Type<typeof UserLinksSchema>

export const UserSchema = (() => {
  const M0 = AccountSchema
  const M1 = Schema.Struct({
    links: Schema.optionalKey(UserLinksSchema),
    account_id: Schema.optionalKey(
      Schema.String.annotate({ description: "The user's Atlassian account ID." }),
    ),
    account_status: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The status of the account. Currently the only possible value is "active", but more values may be added in the future.',
      }),
    ),
    has_2fa_enabled: Schema.optionalKey(Schema.Boolean),
    nickname: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Account name defined by the owner. Should be used instead of the "username" field. Note that "nickname" cannot be used in place of "username" in URLs and queries, as "nickname" is not guaranteed to be unique.',
      }),
    ),
    is_staff: Schema.optionalKey(Schema.Boolean),
  }).annotate({ description: 'A user object.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'user' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const ProjectUserPermissionSchema = Schema.Struct({
  type: Schema.String,
  links: Schema.optionalKey(
    Schema.StructWithRest(
      Schema.Struct({
        self: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ),
              name: Schema.optionalKey(Schema.String),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['href', 'name'].includes(key)),
              ),
            )
            .annotate({ description: 'A link to a resource related to this object.' }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['self'].includes(key))),
    ),
  ),
  permission: Schema.optionalKey(
    Schema.Literals(['read', 'write', 'create-repo', 'admin', 'none']),
  ),
  user: Schema.optionalKey(UserSchema),
  project: Schema.optionalKey(ProjectSchema),
})
  .annotate({ description: "A user's direct permission for a given project." })
  .annotate({ identifier: 'project_user_permission' })

export type ProjectUserPermission = Schema.Schema.Type<typeof ProjectUserPermissionSchema>

export const PaginatedProjectUserPermissionsSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(ProjectUserPermissionSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['size', 'page', 'pagelen', 'next', 'previous', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of project user permissions.' })
  .annotate({ identifier: 'paginated_project_user_permissions' })

export type PaginatedProjectUserPermissions = Schema.Schema.Type<
  typeof PaginatedProjectUserPermissionsSchema
>

export const PaginatedRepositoryGroupPermissionsSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(RepositoryGroupPermissionSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['size', 'page', 'pagelen', 'next', 'previous', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of repository group permissions.' })
  .annotate({ identifier: 'paginated_repository_group_permissions' })

export type PaginatedRepositoryGroupPermissions = Schema.Schema.Type<
  typeof PaginatedRepositoryGroupPermissionsSchema
>

export const RepositoryPermissionSchema = Schema.Struct({
  type: Schema.String,
  permission: Schema.optionalKey(Schema.Literals(['read', 'write', 'admin', 'none'])),
  user: Schema.optionalKey(UserSchema),
  repository: Schema.optionalKey(RepositorySchema),
})
  .annotate({ description: "A user's permission for a given repository." })
  .annotate({ identifier: 'repository_permission' })

export type RepositoryPermission = Schema.Schema.Type<typeof RepositoryPermissionSchema>

export const PaginatedRepositoryPermissionsSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(RepositoryPermissionSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['size', 'page', 'pagelen', 'next', 'previous', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of repository permissions.' })
  .annotate({ identifier: 'paginated_repository_permissions' })

export type PaginatedRepositoryPermissions = Schema.Schema.Type<
  typeof PaginatedRepositoryPermissionsSchema
>

export const RepositoryUserPermissionSchema = Schema.Struct({
  type: Schema.String,
  permission: Schema.optionalKey(Schema.Literals(['read', 'write', 'admin', 'none'])),
  user: Schema.optionalKey(UserSchema),
  repository: Schema.optionalKey(RepositorySchema),
  links: Schema.optionalKey(
    Schema.StructWithRest(
      Schema.Struct({
        self: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ),
              name: Schema.optionalKey(Schema.String),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['href', 'name'].includes(key)),
              ),
            )
            .annotate({ description: 'A link to a resource related to this object.' }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['self'].includes(key))),
    ),
  ),
})
  .annotate({ description: "A user's direct permission for a given repository." })
  .annotate({ identifier: 'repository_user_permission' })

export type RepositoryUserPermission = Schema.Schema.Type<typeof RepositoryUserPermissionSchema>

export const PaginatedRepositoryUserPermissionsSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(RepositoryUserPermissionSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['size', 'page', 'pagelen', 'next', 'previous', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of repository user permissions.' })
  .annotate({ identifier: 'paginated_repository_user_permissions' })

export type PaginatedRepositoryUserPermissions = Schema.Schema.Type<
  typeof PaginatedRepositoryUserPermissionsSchema
>

export const PaginatedProjectsSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(ProjectSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['size', 'page', 'pagelen', 'next', 'previous', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of projects' })
  .annotate({ identifier: 'paginated_projects' })

export type PaginatedProjects = Schema.Schema.Type<typeof PaginatedProjectsSchema>

export const CommentResolutionSchema = Schema.Struct({
  type: Schema.String,
  user: Schema.optionalKey(AccountSchema),
  created_on: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The ISO8601 timestamp the resolution was created.' }),
  ),
})
  .annotate({ description: 'The resolution object for a Comment.' })
  .annotate({ identifier: 'comment_resolution' })

export type CommentResolution = Schema.Schema.Type<typeof CommentResolutionSchema>

export const DefaultReviewerAndTypeSchema = Schema.Struct({
  type: Schema.String,
  reviewer_type: Schema.optionalKey(Schema.String),
  user: Schema.optionalKey(UserSchema),
})
  .annotate({
    description: 'Object containing a user that is a default reviewer and the type of reviewer',
  })
  .annotate({ identifier: 'default_reviewer_and_type' })

export type DefaultReviewerAndType = Schema.Schema.Type<typeof DefaultReviewerAndTypeSchema>

export const PaginatedDefaultReviewerAndTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(DefaultReviewerAndTypeSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['size', 'page', 'pagelen', 'next', 'previous', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of default reviewers with reviewer type.' })
  .annotate({ identifier: 'paginated_default_reviewer_and_type' })

export type PaginatedDefaultReviewerAndType = Schema.Schema.Type<
  typeof PaginatedDefaultReviewerAndTypeSchema
>

export const PullrequestCommentSchema = (() => {
  const M0 = CommentSchema
  const M1 = Schema.Struct({
    pullrequest: Schema.optionalKey(PullrequestSchema),
    resolution: Schema.optionalKey(CommentResolutionSchema),
    pending: Schema.optionalKey(Schema.Boolean),
  }).annotate({ description: 'A pullrequest comment.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pullrequest_comment' })

export type PullrequestComment = Schema.Schema.Type<typeof PullrequestCommentSchema>

export const PaginatedPullrequestCommentsSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(PullrequestCommentSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['size', 'page', 'pagelen', 'next', 'previous', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of pullrequest comments.' })
  .annotate({ identifier: 'paginated_pullrequest_comments' })

export type PaginatedPullrequestComments = Schema.Schema.Type<
  typeof PaginatedPullrequestCommentsSchema
>

export const PullrequestTaskSchema = (() => {
  const M0 = TaskSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      links: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            self: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  href: Schema.optionalKey(
                    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                  ),
                  name: Schema.optionalKey(Schema.String),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                  ),
                )
                .annotate({ description: 'A link to a resource related to this object.' }),
            ),
            html: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  href: Schema.optionalKey(
                    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                  ),
                  name: Schema.optionalKey(Schema.String),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                  ),
                )
                .annotate({ description: 'A link to a resource related to this object.' }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['self', 'html'].includes(key)),
          ),
        ),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['links'].includes(key))))
    .annotate({ description: 'A pull request task.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pullrequest_task' })

export type PullrequestTask = Schema.Schema.Type<typeof PullrequestTaskSchema>

export const PullrequestCommentTaskSchema = (() => {
  const M0 = PullrequestTaskSchema
  const M1 = Schema.StructWithRest(Schema.Struct({ comment: Schema.optionalKey(CommentSchema) }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ])
    .check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['comment'].includes(key))),
    )
    .annotate({ description: 'A pullrequest comment task' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'pullrequest_comment_task' })

export type PullrequestCommentTask = Schema.Schema.Type<typeof PullrequestCommentTaskSchema>

export const PaginatedTasksSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(PullrequestCommentTaskSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['size', 'page', 'pagelen', 'next', 'previous', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of tasks.' })
  .annotate({ identifier: 'paginated_tasks' })

export type PaginatedTasks = Schema.Schema.Type<typeof PaginatedTasksSchema>

export const PullrequestMergeParametersSchema = Schema.Struct({
  type: Schema.String,
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The commit message that will be used on the resulting commit. Note that the size of the message is limited to 128 KiB.',
    }),
  ),
  close_source_branch: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the source branch should be deleted. If this is not provided, we fallback to the value used when the pull request was created, which defaults to False',
    }),
  ),
  merge_strategy: Schema.Literals([
    'merge_commit',
    'squash',
    'fast_forward',
    'squash_fast_forward',
    'rebase_fast_forward',
    'rebase_merge',
  ])
    .pipe(Schema.withDecodingDefault(Effect.succeed('merge_commit')))
    .annotate({ description: 'The merge strategy that will be used to merge the pull request.' }),
})
  .annotate({ description: 'The metadata that describes a pull request merge.' })
  .annotate({ identifier: 'pullrequest_merge_parameters' })

export type PullrequestMergeParameters = Schema.Schema.Type<typeof PullrequestMergeParametersSchema>

export const FileConflictSchema = Schema.Struct({
  type: Schema.String,
  path: Schema.optionalKey(Schema.String),
  scenario: Schema.optionalKey(
    Schema.Literals([
      'delete_modify',
      'modify_delete',
      'content',
      'binary',
      'flags',
      'mode',
      'type',
      'symlink',
      'directory_file',
      'file_directory',
      'add_rename',
      'rename_add',
      'delete_rename',
      'rename_delete',
      'rename',
      'subrepo',
      'unknown',
    ]),
  ),
  message: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'A file conflict object.' })
  .annotate({ identifier: 'file_conflict' })

export type FileConflict = Schema.Schema.Type<typeof FileConflictSchema>

export const PaginatedFileConflictsSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(FileConflictSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['size', 'page', 'pagelen', 'next', 'previous', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of file conflicts.' })
  .annotate({ identifier: 'paginated_file_conflicts' })

export type PaginatedFileConflicts = Schema.Schema.Type<typeof PaginatedFileConflictsSchema>

export const PaginatedChangesetSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(BaseCommitSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['size', 'page', 'pagelen', 'next', 'previous', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of commits.' })
  .annotate({ identifier: 'paginated_changeset' })

export type PaginatedChangeset = Schema.Schema.Type<typeof PaginatedChangesetSchema>

export const CommitCommentSchema = (() => {
  const M0 = CommentSchema
  const M1 = Schema.Struct({ commit: Schema.optionalKey(CommitSchema) }).annotate({
    description: 'A commit comment.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'commit_comment' })

export type CommitComment = Schema.Schema.Type<typeof CommitCommentSchema>

export const PaginatedCommitCommentsSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(CommitCommentSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['size', 'page', 'pagelen', 'next', 'previous', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of commit comments.' })
  .annotate({ identifier: 'paginated_commit_comments' })

export type PaginatedCommitComments = Schema.Schema.Type<typeof PaginatedCommitCommentsSchema>

export const CommitFileSchema = Schema.Struct({
  type: Schema.String,
  path: Schema.optionalKey(Schema.String.annotate({ description: 'The path in the repository' })),
  commit: Schema.optionalKey(CommitSchema),
  attributes: Schema.optionalKey(
    Schema.Literals(['link', 'executable', 'subrepository', 'binary', 'lfs']),
  ),
  escaped_path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The escaped version of the path as it appears in a diff. If the path does not require escaping this will be the same as path.',
    }),
  ),
})
  .annotate({ description: 'A file object, representing a file at a commit in a repository' })
  .annotate({ identifier: 'commit_file' })

export type CommitFile = Schema.Schema.Type<typeof CommitFileSchema>

export const DiffstatSchema = Schema.Struct({
  type: Schema.String,
  status: Schema.optionalKey(Schema.Literals(['added', 'removed', 'modified', 'renamed'])),
  lines_added: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  lines_removed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  old: Schema.optionalKey(CommitFileSchema),
  new: Schema.optionalKey(CommitFileSchema),
})
  .annotate({
    description:
      'A diffstat object that includes a summary of changes made to a file between two commits.',
  })
  .annotate({ identifier: 'diffstat' })

export type Diffstat = Schema.Schema.Type<typeof DiffstatSchema>

export const PaginatedDiffstatsSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Current number of objects on the existing page. The default value is 500 with 5000 being the maximum allowed value.',
      }),
    ),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(DiffstatSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['size', 'page', 'pagelen', 'next', 'previous', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of diffstats.' })
  .annotate({ identifier: 'paginated_diffstats' })

export type PaginatedDiffstats = Schema.Schema.Type<typeof PaginatedDiffstatsSchema>

export const PaginatedFilesSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(CommitFileSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['size', 'page', 'pagelen', 'next', 'previous', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of commit_file objects.' })
  .annotate({ identifier: 'paginated_files' })

export type PaginatedFiles = Schema.Schema.Type<typeof PaginatedFilesSchema>

export const PaginatedRefsSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(RefSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['size', 'page', 'pagelen', 'next', 'previous', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of refs.' })
  .annotate({ identifier: 'paginated_refs' })

export type PaginatedRefs = Schema.Schema.Type<typeof PaginatedRefsSchema>

export const TreeentrySchema = Schema.Struct({
  type: Schema.String,
  path: Schema.optionalKey(Schema.String.annotate({ description: 'The path in the repository' })),
  commit: Schema.optionalKey(CommitSchema),
})
  .annotate({
    description:
      "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
  })
  .annotate({ identifier: 'treeentry' })

export type Treeentry = Schema.Schema.Type<typeof TreeentrySchema>

export const PaginatedTreeentriesSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(TreeentrySchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['size', 'page', 'pagelen', 'next', 'previous', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of commit_file and/or commit_directory objects.' })
  .annotate({ identifier: 'paginated_treeentries' })

export type PaginatedTreeentries = Schema.Schema.Type<typeof PaginatedTreeentriesSchema>

export const SnippetSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    title: Schema.optionalKey(Schema.String),
    scm: Schema.optionalKey(
      Schema.Literal('git').annotate({ description: 'The DVCS used to store the snippet.' }),
    ),
    created_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updated_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    owner: Schema.optionalKey(AccountSchema),
    creator: Schema.optionalKey(AccountSchema),
    is_private: Schema.optionalKey(Schema.Boolean),
  }).annotate({ description: 'A snippet object.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'snippet' })

export type Snippet = Schema.Schema.Type<typeof SnippetSchema>

export const SnippetCommitSchema = (() => {
  const M0 = BaseCommitSchema
  const M1 = Schema.Struct({
    links: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          self: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
          html: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
          diff: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['self', 'html', 'diff'].includes(key)),
        ),
      ),
    ),
    snippet: Schema.optionalKey(SnippetSchema),
  }).annotate({ description: '' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'snippet_commit' })

export type SnippetCommit = Schema.Schema.Type<typeof SnippetCommitSchema>

export const PaginatedSnippetCommitSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Schema.optionalKey(Schema.Array(SnippetCommitSchema).check(Schema.isMinLength(0))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['size', 'page', 'pagelen', 'next', 'previous', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of snippet commits.' })
  .annotate({ identifier: 'paginated_snippet_commit' })

export type PaginatedSnippetCommit = Schema.Schema.Type<typeof PaginatedSnippetCommitSchema>

export const SnippetCommentSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    links: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          self: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
          html: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['self', 'html'].includes(key)),
        ),
      ),
    ),
    snippet: Schema.optionalKey(SnippetSchema),
  }).annotate({ description: 'A comment on a snippet.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'snippet_comment' })

export type SnippetComment = Schema.Schema.Type<typeof SnippetCommentSchema>

export const PaginatedSnippetCommentsSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(SnippetCommentSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['size', 'page', 'pagelen', 'next', 'previous', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of snippet comments.' })
  .annotate({ identifier: 'paginated_snippet_comments' })

export type PaginatedSnippetComments = Schema.Schema.Type<typeof PaginatedSnippetCommentsSchema>

export const PaginatedSnippetsSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(SnippetSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['size', 'page', 'pagelen', 'next', 'previous', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of snippets.' })
  .annotate({ identifier: 'paginated_snippets' })

export type PaginatedSnippets = Schema.Schema.Type<typeof PaginatedSnippetsSchema>

export const DeployKeySchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    key: Schema.optionalKey(Schema.String.annotate({ description: 'The deploy key value.' })),
    repository: Schema.optionalKey(RepositorySchema),
    comment: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The comment parsed from the deploy key (if present)',
      }),
    ),
    label: Schema.optionalKey(
      Schema.String.annotate({ description: 'The user-defined label for the deploy key' }),
    ),
    added_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    last_used: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    links: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          self: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['self'].includes(key))),
      ),
    ),
    owner: Schema.optionalKey(AccountSchema),
  }).annotate({ description: 'Represents deploy key for a repository.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'deploy_key' })

export type DeployKey = Schema.Schema.Type<typeof DeployKeySchema>

type GPGAccountKeyType = Schema.Schema.Type<typeof ObjectSchema> & {
  owner?: Schema.Schema.Type<typeof AccountSchema>
  key?: string
  key_id?: string
  fingerprint?: string
  parent_fingerprint?: string
  name?: string
  expires_on?: string
  created_on?: string
  added_on?: string
  last_used?: string
  subkeys?: readonly GPGAccountKeyType[]
  links?: { self?: { href?: string; name?: string } }
}

export const GPGAccountKeySchema: Schema.Codec<GPGAccountKeyType, unknown> = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    owner: Schema.optionalKey(AccountSchema),
    key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The GPG key value in X format.' }),
    ),
    key_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier for the GPG key' }),
    ),
    fingerprint: Schema.optionalKey(
      Schema.String.annotate({ description: 'The GPG key fingerprint.' }),
    ),
    parent_fingerprint: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The fingerprint of the parent key. This value is null unless the current key is a subkey.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The user-defined label for the GPG key' }),
    ),
    expires_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    created_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    added_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    last_used: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    subkeys: Schema.optionalKey(
      Schema.Array(Schema.suspend(() => GPGAccountKeySchema)).check(
        Schema.isMinLength(0),
        Schema.isUnique(),
      ),
    ),
    links: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          self: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['self'].includes(key))),
      ),
    ),
  }).annotate({ description: 'Represents a GPG public key for a user.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'GPG_account_key' })

export type GPGAccountKey = Schema.Schema.Type<typeof GPGAccountKeySchema>

export const PaginatedDeployKeysSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(DeployKeySchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['size', 'page', 'pagelen', 'next', 'previous', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of deploy keys.' })
  .annotate({ identifier: 'paginated_deploy_keys' })

export type PaginatedDeployKeys = Schema.Schema.Type<typeof PaginatedDeployKeysSchema>

export const PaginatedGpgUserKeysSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(GPGAccountKeySchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['size', 'page', 'pagelen', 'next', 'previous', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of GPG keys.' })
  .annotate({ identifier: 'paginated_gpg_user_keys' })

export type PaginatedGpgUserKeys = Schema.Schema.Type<typeof PaginatedGpgUserKeysSchema>

export const ProjectDeployKeySchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    key: Schema.optionalKey(Schema.String.annotate({ description: 'The deploy key value.' })),
    project: Schema.optionalKey(ProjectSchema),
    comment: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The comment parsed from the deploy key (if present)',
      }),
    ),
    label: Schema.optionalKey(
      Schema.String.annotate({ description: 'The user-defined label for the deploy key' }),
    ),
    added_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    last_used: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    links: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          self: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['self'].includes(key))),
      ),
    ),
    created_by: Schema.optionalKey(AccountSchema),
  }).annotate({ description: 'Represents deploy key for a project.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'project_deploy_key' })

export type ProjectDeployKey = Schema.Schema.Type<typeof ProjectDeployKeySchema>

export const PaginatedProjectDeployKeysSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(ProjectDeployKeySchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['size', 'page', 'pagelen', 'next', 'previous', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of project deploy keys.' })
  .annotate({ identifier: 'paginated_project_deploy_keys' })

export type PaginatedProjectDeployKeys = Schema.Schema.Type<typeof PaginatedProjectDeployKeysSchema>

export const SshKeySchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    uuid: Schema.optionalKey(
      Schema.String.annotate({ description: "The SSH key's immutable ID." }),
    ),
    key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The SSH public key value in OpenSSH format.' }),
    ),
    comment: Schema.optionalKey(
      Schema.String.annotate({ description: 'The comment parsed from the SSH key (if present)' }),
    ),
    label: Schema.optionalKey(
      Schema.String.annotate({ description: 'The user-defined label for the SSH key' }),
    ),
    created_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    last_used: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    links: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          self: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['self'].includes(key))),
      ),
    ),
  }).annotate({ description: 'Base type for representing SSH public keys.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ssh_key' })

export type SshKey = Schema.Schema.Type<typeof SshKeySchema>

export const SshAccountKeySchema = (() => {
  const M0 = SshKeySchema
  const M1 = Schema.Struct({
    owner: Schema.optionalKey(AccountSchema),
    expires_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    fingerprint: Schema.optionalKey(
      Schema.String.annotate({ description: 'The SSH key fingerprint in SHA-256 format.' }),
    ),
  }).annotate({ description: 'Represents an SSH public key for a user.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ssh_account_key' })

export type SshAccountKey = Schema.Schema.Type<typeof SshAccountKeySchema>

export const PaginatedSshUserKeysSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(SshAccountKeySchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['size', 'page', 'pagelen', 'next', 'previous', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of SSH keys.' })
  .annotate({ identifier: 'paginated_ssh_user_keys' })

export type PaginatedSshUserKeys = Schema.Schema.Type<typeof PaginatedSshUserKeysSchema>

export const WorkspaceBaseSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    links: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          avatar: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
          self: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['avatar', 'self'].includes(key)),
        ),
      ),
    ),
    uuid: Schema.optionalKey(
      Schema.String.annotate({ description: "The workspace's immutable id." }),
    ),
    slug: Schema.optionalKey(
      Schema.String.annotate({ description: 'The short label that identifies this workspace.' }),
    ),
  }).annotate({
    description:
      'A Bitbucket workspace.\n            Workspaces are used to organize repositories.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'workspace_base' })

export type WorkspaceBase = Schema.Schema.Type<typeof WorkspaceBaseSchema>

export const WorkspaceAccessSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    administrator: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'The permission level the user has for the workspace. True if the user is an administrator, otherwise False.',
      }),
    ),
    workspace: Schema.optionalKey(WorkspaceBaseSchema),
  }).annotate({ description: 'A Bitbucket workspace permission for a user.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'workspace_access' })

export type WorkspaceAccess = Schema.Schema.Type<typeof WorkspaceAccessSchema>

export const PaginatedWorkspaceAccessSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(WorkspaceAccessSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['size', 'page', 'pagelen', 'next', 'previous', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of workspace permissions.' })
  .annotate({ identifier: 'paginated_workspace_access' })

export type PaginatedWorkspaceAccess = Schema.Schema.Type<typeof PaginatedWorkspaceAccessSchema>

export const WorkspaceMembershipSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    links: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          self: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                ),
              )
              .annotate({ description: 'A link to a resource related to this object.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['self'].includes(key))),
      ),
    ),
    user: Schema.optionalKey(AccountSchema),
    workspace: Schema.optionalKey(WorkspaceSchema),
  }).annotate({
    description: 'A Bitbucket workspace membership.\n            Links a user to a workspace.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'workspace_membership' })

export type WorkspaceMembership = Schema.Schema.Type<typeof WorkspaceMembershipSchema>

export const PaginatedWorkspaceMembershipsSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(WorkspaceMembershipSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['size', 'page', 'pagelen', 'next', 'previous', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of workspace memberships.' })
  .annotate({ identifier: 'paginated_workspace_memberships' })

export type PaginatedWorkspaceMemberships = Schema.Schema.Type<
  typeof PaginatedWorkspaceMembershipsSchema
>

export const AppUserSchema = (() => {
  const M0 = AccountSchema
  const M1 = Schema.Struct({
    account_id: Schema.optionalKey(
      Schema.String.annotate({ description: "The user's Atlassian account ID." }),
    ),
    account_status: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The status of the account. Currently the only possible value is "active", but more values may be added in the future.',
      }),
    ),
    kind: Schema.optionalKey(Schema.String.annotate({ description: 'The kind of App User.' })),
  }).annotate({ description: 'An app user object.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'app_user' })

export type AppUser = Schema.Schema.Type<typeof AppUserSchema>

export const PaginatedBranchesSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(BranchSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['size', 'page', 'pagelen', 'next', 'previous', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of branches.' })
  .annotate({ identifier: 'paginated_branches' })

export type PaginatedBranches = Schema.Schema.Type<typeof PaginatedBranchesSchema>

export const TagSchema = (() => {
  const M0 = RefSchema
  const M1 = Schema.Struct({
    message: Schema.optionalKey(
      Schema.String.annotate({ description: 'The message associated with the tag, if available.' }),
    ),
    date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date that the tag was created, if available' }),
    ),
    tagger: Schema.optionalKey(AuthorSchema),
  }).annotate({ description: 'A tag object, representing a tag in a repository.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'tag' })

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const PaginatedTagsSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(TagSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['size', 'page', 'pagelen', 'next', 'previous', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of tags.' })
  .annotate({ identifier: 'paginated_tags' })

export type PaginatedTags = Schema.Schema.Type<typeof PaginatedTagsSchema>

export const BasicSecurityScheme = {
  type: 'http',
  description:
    'Basic HTTP Authentication as per [RFC-2617](https://tools.ietf.org/html/rfc2617) (Digest not supported). Note that Basic Auth is available only with username and app password as credentials.',
  scheme: 'basic',
}
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  description: 'OAuth 2 as per [RFC-6749](https://tools.ietf.org/html/rfc6749).',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://bitbucket.org/site/oauth2/authorize',
      tokenUrl: 'https://bitbucket.org/site/oauth2/access_token',
      scopes: {
        repository: 'Read your repositories',
        'repository:write': 'Read and modify your repositories',
        'repository:admin': 'Administer your repositories',
        'repository:delete': 'Delete your repositories',
        project:
          "Read your workspace's project settings and read repositories contained within your workspace's projects",
        'project:admin': 'Read and modify settings for projects in your workspace',
        email: "Read your account's primary email address",
        account: 'Read your account information',
        'account:write': 'Read and modify your account information',
        team: 'Read your team membership information',
        'team:write': 'Read and modify your team membership information',
        pipeline: "Access your repositories' build pipelines",
        'pipeline:write': "Access and rerun your repositories' build pipelines",
        'pipeline:variable':
          "Access your repositories' build pipelines and configure their variables",
        runner: "Access your workspaces/repositories' runners",
        'runner:write': "Access and edit your workspaces/repositories' runners",
        test: "Access your workspaces/repositories' test",
        'test:write': "Access and edit your workspaces/repositories' test",
        issue: "Read your repositories' issues",
        'issue:write': "Read and modify your repositories' issues",
        pullrequest: 'Read your repositories and their pull requests',
        'pullrequest:write': 'Read and modify your repositories and their pull requests',
        snippet: 'Read your snippets',
        'snippet:write': 'Read and modify your snippets',
        webhook: "Read and modify your repositories' webhooks",
        wiki: "Read and modify your repositories' wikis",
      },
    },
  },
}
export const ApiKeySecurityScheme = {
  name: 'Authorization',
  type: 'apiKey',
  description:
    "API Keys can be used as Basic HTTP Authentication credentials and provide a substitute for the account's actual username and password. API Keys are only available to team accounts and there is only 1 key per account. API Keys do not support scopes and have therefore access to all contents of the account.",
  in: 'header',
}

export const BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchemaRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchemaSchema,
        ),
      ),
    },
  },
  description: 'The permission to grant',
  required: true,
}
export const ApplicationPropertyRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApplicationPropertySchema)) },
  },
  description: 'The application property to create or update.',
  required: true,
}
export const PipelineVariableRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(PipelineVariableSchema)) },
  },
  description: 'The updated variable.',
  required: true,
}
export const SnippetRequestBody = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(SnippetSchema)) } },
  description: 'The new snippet object.',
  required: true,
}
export const BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchemaRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchemaSchema,
        ),
      ),
    },
  },
  description: 'The permission to grant',
  required: true,
}
export const PipelineVariable2RequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(PipelineVariableSchema)) },
  },
  description: 'The variable to create.',
}
export const ProjectRequestBody = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)) } },
  required: true,
}
