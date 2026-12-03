import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ObjectSchema = v.pipe(
  v.pipe(
    v.looseObject({ type: v.string() }),
    v.description(
      "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
    ),
  ),
  v.metadata({ ref: 'object' }),
)

export type Object = v.InferOutput<typeof ObjectSchema>

export const WebhooksSubscriptionLinkSchema = v.pipe(
  v.partial(v.object({ href: v.pipe(v.string(), v.url()) })),
  v.metadata({ ref: 'webhooks_subscription_link' }),
)

export type WebhooksSubscriptionLink = v.InferOutput<typeof WebhooksSubscriptionLinkSchema>

export const WebhooksSubscriptionLinksSchema = v.pipe(
  v.pipe(
    v.partial(v.looseObject({ self: WebhooksSubscriptionLinkSchema })),
    v.description('A link to a resource related to this object.'),
  ),
  v.metadata({ ref: 'webhooks_subscription_links' }),
)

export type WebhooksSubscriptionLinks = v.InferOutput<typeof WebhooksSubscriptionLinksSchema>

export const WebhookSubscriptionSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          uuid: v.pipe(
            v.string(),
            v.description("The webhook's id."),
            v.metadata({ readOnly: true }),
          ),
          url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('The URL events get delivered to.'),
          ),
          description: v.pipe(
            v.string(),
            v.description('A user-defined description of the webhook.'),
          ),
          subject_type: v.pipe(
            v.picklist(['repository', 'workspace']),
            v.description(
              'The type of entity. Set to either `repository` or `workspace` based on where the subscription is defined.',
            ),
            v.metadata({ readOnly: true }),
          ),
          subject: ObjectSchema,
          active: v.pipe(
            v.boolean(),
            v.description('Whether or not the webhook subscription is enabled.'),
          ),
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp when the webhook subscription was created.'),
            v.metadata({ readOnly: true }),
          ),
          events: v.pipe(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The events this webhook is subscribed to.'),
          ),
          secret_set: v.pipe(
            v.boolean(),
            v.description(
              "Indicates whether or not the hook has an associated secret. It is not possible to see the hook's secret. This field is ignored during updates.",
            ),
            v.metadata({ readOnly: true }),
          ),
          secret: v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
            v.description(
              'The secret to associate with the hook. The secret is never returned via the API. As such, this field is only used during updates. The secret can be set to `null`` or `""`` to remove the secret (or create a hook with no secret). Leaving out the secret field during updates will leave the secret unchanged. Leaving out the secret during creation will create a hook with no secret.',
            ),
          ),
          links: WebhooksSubscriptionLinksSchema,
        }),
      ),
      v.description('A Webhook subscription.'),
    ),
  ]),
  v.metadata({ ref: 'webhook_subscription' }),
)

export type WebhookSubscription = v.InferOutput<typeof WebhookSubscriptionSchema>

export const PaginatedWebhookSubscriptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        values: v.pipe(
          v.array(WebhookSubscriptionSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
      }),
    ),
    v.description('A paginated list of webhook subscriptions'),
  ),
  v.metadata({ ref: 'paginated_webhook_subscriptions' }),
)

export type PaginatedWebhookSubscriptions = v.InferOutput<
  typeof PaginatedWebhookSubscriptionsSchema
>

export const SubjectTypesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        repository: v.partial(
          v.strictObject({
            links: v.partial(
              v.strictObject({
                events: v.pipe(
                  v.partial(
                    v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() }),
                  ),
                  v.description('A link to a resource related to this object.'),
                ),
              }),
            ),
          }),
        ),
        workspace: v.partial(
          v.strictObject({
            links: v.partial(
              v.strictObject({
                events: v.pipe(
                  v.partial(
                    v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() }),
                  ),
                  v.description('A link to a resource related to this object.'),
                ),
              }),
            ),
          }),
        ),
      }),
    ),
    v.description(
      'The mapping of resource/subject types pointing to their individual event types.',
    ),
  ),
  v.metadata({ ref: 'subject_types' }),
)

export type SubjectTypes = v.InferOutput<typeof SubjectTypesSchema>

export const HookEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        event: v.pipe(
          v.picklist([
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
          v.description('The event identifier.'),
        ),
        category: v.pipe(v.string(), v.description('The category this event belongs to.')),
        label: v.pipe(v.string(), v.description('Summary of the webhook event type.')),
        description: v.pipe(
          v.string(),
          v.description('More detailed description of the webhook event type.'),
        ),
      }),
    ),
    v.description('An event, associated with a resource or subject type.'),
  ),
  v.metadata({ ref: 'hook_event' }),
)

export type HookEvent = v.InferOutput<typeof HookEventSchema>

export const PaginatedHookEventsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            "Link to previous page if it exists. A collection's first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.",
          ),
        ),
        values: v.pipe(
          v.array(HookEventSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of webhook types available to subscribe on.'),
  ),
  v.metadata({ ref: 'paginated_hook_events' }),
)

export type PaginatedHookEvents = v.InferOutput<typeof PaginatedHookEventsSchema>

export const ApplicationPropertySchema = v.pipe(
  v.pipe(
    v.partial(v.looseObject({ _attributes: v.array(v.picklist(['public', 'read_only'])) })),
    v.description(
      'An application property. It is a caller defined JSON object that Bitbucket will store and return. \nThe `_attributes` field at its top level can be used to control who is allowed to read and update the property. \nThe keys of the JSON object must match an allowed pattern. For details, \nsee [Application properties](/cloud/bitbucket/application-properties/).\n',
    ),
  ),
  v.metadata({ ref: 'application_property' }),
)

export type ApplicationProperty = v.InferOutput<typeof ApplicationPropertySchema>

export const DeploymentEnvironmentSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          uuid: v.pipe(v.string(), v.description('The UUID identifying the environment.')),
          name: v.pipe(v.string(), v.description('The name of the environment.')),
        }),
      ),
      v.description('A Bitbucket Deployment Environment.'),
    ),
  ]),
  v.metadata({ ref: 'deployment_environment' }),
)

export type DeploymentEnvironment = v.InferOutput<typeof DeploymentEnvironmentSchema>

export const PaginatedEnvironmentsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        values: v.pipe(
          v.pipe(v.array(DeploymentEnvironmentSchema), v.minLength(0)),
          v.description('The values of the current page.'),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
      }),
    ),
    v.description('A paged list of environments'),
  ),
  v.metadata({ ref: 'paginated_environments' }),
)

export type PaginatedEnvironments = v.InferOutput<typeof PaginatedEnvironmentsSchema>

export const LinkSchema = v.pipe(
  v.pipe(
    v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
    v.description('A link to a resource related to this object.'),
  ),
  v.metadata({ ref: 'link' }),
)

export type Link = v.InferOutput<typeof LinkSchema>

export const AccountLinksSchema = v.pipe(
  v.pipe(
    v.partial(v.looseObject({ avatar: LinkSchema })),
    v.description('Links related to an Account.'),
  ),
  v.metadata({ ref: 'account_links' }),
)

export type AccountLinks = v.InferOutput<typeof AccountLinksSchema>

export const AccountSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          links: AccountLinksSchema,
          created_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          display_name: v.string(),
          uuid: v.string(),
        }),
      ),
      v.description('An account object.'),
    ),
  ]),
  v.metadata({ ref: 'account' }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const AuthorSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          raw: v.pipe(
            v.string(),
            v.description(
              'The raw author value from the repository. This may be the only value available if the author does not match a user in Bitbucket.',
            ),
          ),
          user: AccountSchema,
        }),
      ),
      v.description('The author of a change in a repository'),
    ),
  ]),
  v.metadata({ ref: 'author' }),
)

export type Author = v.InferOutput<typeof AuthorSchema>

export const CommitterSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          raw: v.pipe(
            v.string(),
            v.description(
              'The raw committer value from the repository. This may be the only value available if the committer does not match a user in Bitbucket.',
            ),
          ),
          user: AccountSchema,
        }),
      ),
      v.description('The committer of a change in a repository'),
    ),
  ]),
  v.metadata({ ref: 'committer' }),
)

export type Committer = v.InferOutput<typeof CommitterSchema>

type BaseCommitType = v.InferOutput<typeof ObjectSchema> & {
  hash?: string | undefined
  date?: string | undefined
  author?: v.InferOutput<typeof AuthorSchema> | undefined
  committer?: v.InferOutput<typeof CommitterSchema> | undefined
  message?: string | undefined
  summary?:
    | {
        raw?: string | undefined
        markup?: 'markdown' | 'creole' | 'plaintext' | undefined
        html?: string | undefined
      }
    | undefined
  parents?: BaseCommitType[] | undefined
}

export const BaseCommitSchema: v.GenericSchema<BaseCommitType> = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          hash: v.pipe(v.string(), v.regex(/[0-9a-f]{7,}?/)),
          date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          author: AuthorSchema,
          committer: CommitterSchema,
          message: v.string(),
          summary: v.partial(
            v.strictObject({
              raw: v.pipe(v.string(), v.description('The text as it was typed by a user.')),
              markup: v.pipe(
                v.picklist(['markdown', 'creole', 'plaintext']),
                v.description(
                  'The type of markup language the raw content is to be interpreted in.',
                ),
              ),
              html: v.pipe(v.string(), v.description("The user's content rendered as HTML.")),
            }),
          ),
          parents: v.pipe(v.array(v.lazy(() => BaseCommitSchema)), v.minLength(0)),
        }),
      ),
      v.description('The common base type for both repository and snippet commits.'),
    ),
  ]),
  v.metadata({ ref: 'base_commit' }),
)

export type BaseCommit = v.InferOutput<typeof BaseCommitSchema>

export const TeamLinksSchema = v.pipe(
  v.intersect([
    AccountLinksSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          self: LinkSchema,
          html: LinkSchema,
          members: LinkSchema,
          projects: LinkSchema,
          repositories: LinkSchema,
        }),
      ),
      v.description('Links related to a Team.'),
    ),
  ]),
  v.metadata({ ref: 'team_links' }),
)

export type TeamLinks = v.InferOutput<typeof TeamLinksSchema>

export const TeamSchema = v.pipe(
  v.intersect([
    AccountSchema,
    v.pipe(v.partial(v.looseObject({ links: TeamLinksSchema })), v.description('A team object.')),
  ]),
  v.metadata({ ref: 'team' }),
)

export type Team = v.InferOutput<typeof TeamSchema>

export const ProjectSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          links: v.partial(
            v.strictObject({
              html: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              avatar: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
          uuid: v.pipe(v.string(), v.description("The project's immutable id.")),
          key: v.pipe(v.string(), v.description("The project's key.")),
          owner: TeamSchema,
          name: v.pipe(v.string(), v.description('The name of the project.')),
          description: v.string(),
          is_private: v.pipe(
            v.boolean(),
            v.description(
              '\nIndicates whether the project is publicly accessible, or whether it is\nprivate to the team and consequently only visible to team members.\nNote that private projects cannot contain public repositories.',
            ),
          ),
          created_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updated_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          has_publicly_visible_repos: v.pipe(
            v.boolean(),
            v.description(
              '\nIndicates whether the project contains publicly visible repositories.\nNote that private projects cannot contain public repositories.',
            ),
          ),
          enforced_signed_commits: v.pipe(
            v.boolean(),
            v.description(
              'Whether signed commits are required for this project:\n\n- true when the workspace is on a Premium plan and enforcement is enabled at the project or the\n  workspace level;\n- otherwise false.',
            ),
          ),
        }),
      ),
      v.description(
        'A Bitbucket project.\n            Projects are used by teams to organize repositories.',
      ),
    ),
  ]),
  v.metadata({ ref: 'project' }),
)

export type Project = v.InferOutput<typeof ProjectSchema>

export const ParticipantSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          user: AccountSchema,
          role: v.picklist(['PARTICIPANT', 'REVIEWER']),
          approved: v.boolean(),
          state: v.union([v.literal('approved'), v.literal('changes_requested'), v.null()]),
          participated_on: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "The ISO8601 timestamp of the participant's action. For approvers, this is the time of their approval. For commenters and pull request reviewers who are not approvers, this is the time they last commented, or null if they have not commented.",
            ),
          ),
        }),
      ),
      v.description("Object describing a user's role on resources like commits or pull requests."),
    ),
  ]),
  v.metadata({ ref: 'participant' }),
)

export type Participant = v.InferOutput<typeof ParticipantSchema>

type CommitType = v.InferOutput<typeof BaseCommitSchema> & {
  repository?: v.InferOutput<typeof RepositorySchema> | undefined
  participants?: v.InferOutput<typeof ParticipantSchema>[] | undefined
}

export const CommitSchema: v.GenericSchema<CommitType> = v.pipe(
  v.intersect([
    BaseCommitSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          repository: v.lazy(() => RepositorySchema),
          participants: v.pipe(v.array(ParticipantSchema), v.minLength(0)),
        }),
      ),
      v.description('A repository commit object.'),
    ),
  ]),
  v.metadata({ ref: 'commit' }),
)

export type Commit = v.InferOutput<typeof CommitSchema>

type RepositoryType = v.InferOutput<typeof ObjectSchema> & {
  links?:
    | {
        self?: { href?: string | undefined; name?: string | undefined } | undefined
        html?: { href?: string | undefined; name?: string | undefined } | undefined
        avatar?: { href?: string | undefined; name?: string | undefined } | undefined
        pullrequests?: { href?: string | undefined; name?: string | undefined } | undefined
        commits?: { href?: string | undefined; name?: string | undefined } | undefined
        forks?: { href?: string | undefined; name?: string | undefined } | undefined
        watchers?: { href?: string | undefined; name?: string | undefined } | undefined
        downloads?: { href?: string | undefined; name?: string | undefined } | undefined
        clone?: { href?: string | undefined; name?: string | undefined }[] | undefined
        hooks?: { href?: string | undefined; name?: string | undefined } | undefined
      }
    | undefined
  uuid?: string | undefined
  full_name?: string | undefined
  is_private?: boolean | undefined
  parent?: RepositoryType | undefined
  scm?: 'git' | undefined
  owner?: v.InferOutput<typeof AccountSchema> | undefined
  name?: string | undefined
  description?: string | undefined
  created_on?: string | undefined
  updated_on?: string | undefined
  size?: number | undefined
  language?: string | undefined
  has_issues?: boolean | undefined
  has_wiki?: boolean | undefined
  fork_policy?: 'allow_forks' | 'no_public_forks' | 'no_forks' | undefined
  enforced_signed_commits?: boolean | undefined
  project?: v.InferOutput<typeof ProjectSchema> | undefined
  mainbranch?: v.InferOutput<typeof BranchSchema> | undefined
}

export const RepositorySchema: v.GenericSchema<RepositoryType> = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          links: v.partial(
            v.strictObject({
              self: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              html: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              avatar: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              pullrequests: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              commits: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              forks: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              watchers: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              downloads: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              clone: v.array(
                v.pipe(
                  v.partial(
                    v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() }),
                  ),
                  v.description('A link to a resource related to this object.'),
                ),
              ),
              hooks: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
          uuid: v.pipe(
            v.string(),
            v.description(
              "The repository's immutable id. This can be used as a substitute for the slug segment in URLs. Doing this guarantees your URLs will survive renaming of the repository by its owner, or even transfer of the repository to a different user.",
            ),
          ),
          full_name: v.pipe(
            v.string(),
            v.description(
              'The concatenation of the repository owner\'s username and the slugified name, e.g. "evzijst/interruptingcow". This is the same string used in Bitbucket URLs.',
            ),
          ),
          is_private: v.boolean(),
          parent: v.lazy(() => RepositorySchema),
          scm: v.literal('git'),
          owner: AccountSchema,
          name: v.string(),
          description: v.string(),
          created_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updated_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          size: v.pipe(v.number(), v.integer()),
          language: v.string(),
          has_issues: v.pipe(
            v.boolean(),
            v.description(
              '\nThe issue tracker for this repository is enabled. Issue Tracker\nfeatures are not supported for repositories in workspaces\nadministered through admin.atlassian.com.\n',
            ),
          ),
          has_wiki: v.pipe(
            v.boolean(),
            v.description(
              '\nThe wiki for this repository is enabled. Wiki\nfeatures are not supported for repositories in workspaces\nadministered through admin.atlassian.com.\n',
            ),
          ),
          fork_policy: v.pipe(
            v.picklist(['allow_forks', 'no_public_forks', 'no_forks']),
            v.description(
              '\nControls the rules for forking this repository.\n\n* **allow_forks**: unrestricted forking\n* **no_public_forks**: restrict forking to private forks (forks cannot\n  be made public later)\n* **no_forks**: deny all forking\n',
            ),
          ),
          enforced_signed_commits: v.pipe(
            v.boolean(),
            v.description(
              'Whether signed commits are required for this repository:\n\n- true when the workspace is on a Premium plan and enforcement is enabled at the repository, project,\n  or workspace level;\n- otherwise false.',
            ),
          ),
          project: ProjectSchema,
          mainbranch: v.lazy(() => BranchSchema),
        }),
      ),
      v.description('A Bitbucket repository.'),
    ),
  ]),
  v.metadata({ ref: 'repository' }),
)

export type Repository = v.InferOutput<typeof RepositorySchema>

type BranchType = v.InferOutput<typeof RefSchema> & {
  merge_strategies?:
    | (
        | 'merge_commit'
        | 'squash'
        | 'fast_forward'
        | 'squash_fast_forward'
        | 'rebase_fast_forward'
        | 'rebase_merge'
      )[]
    | undefined
  default_merge_strategy?: string | undefined
}

export const BranchSchema: v.GenericSchema<BranchType> = v.pipe(
  v.intersect([
    v.lazy(() => RefSchema),
    v.pipe(
      v.partial(
        v.looseObject({
          merge_strategies: v.pipe(
            v.array(
              v.picklist([
                'merge_commit',
                'squash',
                'fast_forward',
                'squash_fast_forward',
                'rebase_fast_forward',
                'rebase_merge',
              ]),
            ),
            v.description('Available merge strategies for pull requests targeting this branch.'),
          ),
          default_merge_strategy: v.pipe(
            v.string(),
            v.description('The default merge strategy for pull requests targeting this branch.'),
          ),
        }),
      ),
      v.description('A branch object, representing a branch in a repository.'),
    ),
  ]),
  v.metadata({ ref: 'branch' }),
)

export type Branch = v.InferOutput<typeof BranchSchema>

type RefType = {
  type: string
  links?:
    | {
        self?: { href?: string | undefined; name?: string | undefined } | undefined
        commits?: { href?: string | undefined; name?: string | undefined } | undefined
        html?: { href?: string | undefined; name?: string | undefined } | undefined
      }
    | undefined
  name?: string | undefined
  target?: v.InferOutput<typeof CommitSchema> | undefined
}

export const RefSchema: v.GenericSchema<RefType> = v.pipe(
  v.pipe(
    v.looseObject({
      type: v.string(),
      links: v.optional(
        v.partial(
          v.strictObject({
            self: v.pipe(
              v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
              v.description('A link to a resource related to this object.'),
            ),
            commits: v.pipe(
              v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
              v.description('A link to a resource related to this object.'),
            ),
            html: v.pipe(
              v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
              v.description('A link to a resource related to this object.'),
            ),
          }),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.description('The name of the ref.'))),
      target: v.optional(v.lazy(() => CommitSchema)),
    }),
    v.description('A ref object, representing a branch or tag in a repository.'),
  ),
  v.metadata({ ref: 'ref' }),
)

export type Ref = v.InferOutput<typeof RefSchema>

export const DeploymentReleaseSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          uuid: v.pipe(v.string(), v.description('The UUID identifying the release.')),
          name: v.pipe(v.string(), v.description('The name of the release.')),
          url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('Link to the pipeline that produced the release.'),
          ),
          commit: CommitSchema,
          created_on: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp when the release was created.'),
          ),
        }),
      ),
      v.description('A Bitbucket Deployment Release.'),
    ),
  ]),
  v.metadata({ ref: 'deployment_release' }),
)

export type DeploymentRelease = v.InferOutput<typeof DeploymentReleaseSchema>

export const DeploymentStateSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(v.looseObject({})),
      v.description('The representation of the progress state of a deployment.'),
    ),
  ]),
  v.metadata({ ref: 'deployment_state' }),
)

export type DeploymentState = v.InferOutput<typeof DeploymentStateSchema>

export const DeploymentSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          uuid: v.pipe(v.string(), v.description('The UUID identifying the deployment.')),
          state: DeploymentStateSchema,
          environment: DeploymentEnvironmentSchema,
          release: DeploymentReleaseSchema,
        }),
      ),
      v.description('A Bitbucket Deployment.'),
    ),
  ]),
  v.metadata({ ref: 'deployment' }),
)

export type Deployment = v.InferOutput<typeof DeploymentSchema>

export const DeploymentStateUndeployedSchema = v.pipe(
  v.intersect([
    DeploymentStateSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(
            v.literal('UNDEPLOYED'),
            v.description('The name of deployment state (UNDEPLOYED).'),
          ),
          trigger_url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('Link to trigger the deployment.'),
          ),
        }),
      ),
      v.description('A Bitbucket Deployment UNDEPLOYED deployment state.'),
    ),
  ]),
  v.metadata({ ref: 'deployment_state_undeployed' }),
)

export type DeploymentStateUndeployed = v.InferOutput<typeof DeploymentStateUndeployedSchema>

export const DeploymentStateInProgressSchema = v.pipe(
  v.intersect([
    DeploymentStateSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(
            v.literal('IN_PROGRESS'),
            v.description('The name of deployment state (IN_PROGRESS).'),
          ),
          url: v.pipe(v.pipe(v.string(), v.url()), v.description('Link to the deployment result.')),
          deployer: AccountSchema,
          start_date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp when the deployment was started.'),
          ),
        }),
      ),
      v.description('A Bitbucket Deployment IN_PROGRESS deployment state.'),
    ),
  ]),
  v.metadata({ ref: 'deployment_state_in_progress' }),
)

export type DeploymentStateInProgress = v.InferOutput<typeof DeploymentStateInProgressSchema>

export const DeploymentStateCompletedStatusSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(v.partial(v.looseObject({})), v.description('The status of a completed deployment.')),
  ]),
  v.metadata({ ref: 'deployment_state_completed_status' }),
)

export type DeploymentStateCompletedStatus = v.InferOutput<
  typeof DeploymentStateCompletedStatusSchema
>

export const DeploymentStateCompletedSchema = v.pipe(
  v.intersect([
    DeploymentStateSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(
            v.literal('COMPLETED'),
            v.description('The name of deployment state (COMPLETED).'),
          ),
          url: v.pipe(v.pipe(v.string(), v.url()), v.description('Link to the deployment result.')),
          deployer: AccountSchema,
          status: DeploymentStateCompletedStatusSchema,
          start_date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp when the deployment was started.'),
          ),
          completion_date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp when the deployment completed.'),
          ),
        }),
      ),
      v.description('A Bitbucket Deployment COMPLETED deployment state.'),
    ),
  ]),
  v.metadata({ ref: 'deployment_state_completed' }),
)

export type DeploymentStateCompleted = v.InferOutput<typeof DeploymentStateCompletedSchema>

export const DeploymentStateCompletedStatusSuccessfulSchema = v.pipe(
  v.intersect([
    DeploymentStateCompletedStatusSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(
            v.literal('SUCCESSFUL'),
            v.description('The name of the completed deployment status (SUCCESSFUL).'),
          ),
        }),
      ),
      v.description('A SUCCESSFUL completed deployment status.'),
    ),
  ]),
  v.metadata({ ref: 'deployment_state_completed_status_successful' }),
)

export type DeploymentStateCompletedStatusSuccessful = v.InferOutput<
  typeof DeploymentStateCompletedStatusSuccessfulSchema
>

export const DeploymentStateCompletedStatusFailedSchema = v.pipe(
  v.intersect([
    DeploymentStateCompletedStatusSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(
            v.literal('FAILED'),
            v.description('The name of the completed deployment status (FAILED).'),
          ),
        }),
      ),
      v.description('A FAILED completed deployment status.'),
    ),
  ]),
  v.metadata({ ref: 'deployment_state_completed_status_failed' }),
)

export type DeploymentStateCompletedStatusFailed = v.InferOutput<
  typeof DeploymentStateCompletedStatusFailedSchema
>

export const DeploymentStateCompletedStatusStoppedSchema = v.pipe(
  v.intersect([
    DeploymentStateCompletedStatusSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(
            v.literal('STOPPED'),
            v.description('The name of the completed deployment status (STOPPED).'),
          ),
        }),
      ),
      v.description('A STOPPED completed deployment status.'),
    ),
  ]),
  v.metadata({ ref: 'deployment_state_completed_status_stopped' }),
)

export type DeploymentStateCompletedStatusStopped = v.InferOutput<
  typeof DeploymentStateCompletedStatusStoppedSchema
>

export const PaginatedDeploymentsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        values: v.pipe(
          v.pipe(v.array(DeploymentSchema), v.minLength(0)),
          v.description('The values of the current page.'),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
      }),
    ),
    v.description('A paged list of deployments'),
  ),
  v.metadata({ ref: 'paginated_deployments' }),
)

export type PaginatedDeployments = v.InferOutput<typeof PaginatedDeploymentsSchema>

export const DeploymentVariableSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          uuid: v.pipe(v.string(), v.description('The UUID identifying the variable.')),
          key: v.pipe(v.string(), v.description('The unique name of the variable.')),
          value: v.pipe(
            v.string(),
            v.description(
              'The value of the variable. If the variable is secured, this will be empty.',
            ),
          ),
          secured: v.pipe(
            v.boolean(),
            v.description(
              'If true, this variable will be treated as secured. The value will never be exposed in the logs or the REST API.',
            ),
          ),
        }),
      ),
      v.description('A Pipelines deployment variable.'),
    ),
  ]),
  v.metadata({ ref: 'deployment_variable' }),
)

export type DeploymentVariable = v.InferOutput<typeof DeploymentVariableSchema>

export const PaginatedDeploymentVariableSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        values: v.pipe(
          v.pipe(v.array(DeploymentVariableSchema), v.minLength(0)),
          v.description('The values of the current page.'),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
      }),
    ),
    v.description('A paged list of deployment variables.'),
  ),
  v.metadata({ ref: 'paginated_deployment_variable' }),
)

export type PaginatedDeploymentVariable = v.InferOutput<typeof PaginatedDeploymentVariableSchema>

export const ReportDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.picklist(['BOOLEAN', 'DATE', 'DURATION', 'LINK', 'NUMBER', 'PERCENTAGE', 'TEXT']),
          v.description(
            'The type of data contained in the value field. If not provided, then the value will be detected as a boolean, number or string.',
          ),
        ),
        title: v.pipe(
          v.string(),
          v.description('A string describing what this data field represents.'),
        ),
        value: v.pipe(v.object({}), v.description('The value of the data element.')),
      }),
    ),
    v.description('A key-value element that will be displayed along with the report.'),
  ),
  v.metadata({ ref: 'report_data' }),
)

export type ReportData = v.InferOutput<typeof ReportDataSchema>

export const ReportSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          uuid: v.pipe(
            v.string(),
            v.description('The UUID that can be used to identify the report.'),
          ),
          title: v.pipe(v.string(), v.description('The title of the report.')),
          details: v.pipe(
            v.string(),
            v.description('A string to describe the purpose of the report.'),
          ),
          external_id: v.pipe(
            v.string(),
            v.description(
              "ID of the report provided by the report creator. It can be used to identify the report as an alternative to it's generated uuid. It is not used by Bitbucket, but only by the report creator for updating or deleting this specific report. Needs to be unique.",
            ),
          ),
          reporter: v.pipe(
            v.string(),
            v.description('A string to describe the tool or company who created the report.'),
          ),
          link: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('A URL linking to the results of the report in an external tool.'),
          ),
          remote_link_enabled: v.pipe(
            v.boolean(),
            v.description(
              'If enabled, a remote link is created in Jira for the work item associated with the commit the report belongs to.',
            ),
          ),
          logo_url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'A URL to the report logo. If none is provided, the default insights logo will be used.',
            ),
          ),
          report_type: v.pipe(
            v.picklist(['SECURITY', 'COVERAGE', 'TEST', 'BUG']),
            v.description('The type of the report.'),
          ),
          result: v.pipe(
            v.picklist(['PASSED', 'FAILED', 'PENDING']),
            v.description('The state of the report. May be set to PENDING and later updated.'),
          ),
          data: v.pipe(
            v.array(ReportDataSchema),
            v.description(
              'An array of data fields to display information on the report. Maximum 10.',
            ),
          ),
          created_on: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp when the report was created.'),
          ),
          updated_on: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp when the report was updated.'),
          ),
        }),
      ),
      v.description('A report for a commit.'),
    ),
  ]),
  v.metadata({ ref: 'report' }),
)

export type Report = v.InferOutput<typeof ReportSchema>

export const ReportAnnotationSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          external_id: v.pipe(
            v.string(),
            v.description(
              "ID of the annotation provided by the annotation creator. It can be used to identify the annotation as an alternative to it's generated uuid. It is not used by Bitbucket, but only by the annotation creator for updating or deleting this specific annotation. Needs to be unique.",
            ),
          ),
          uuid: v.pipe(
            v.string(),
            v.description('The UUID that can be used to identify the annotation.'),
          ),
          annotation_type: v.pipe(
            v.picklist(['VULNERABILITY', 'CODE_SMELL', 'BUG']),
            v.description('The type of the report.'),
          ),
          path: v.pipe(
            v.string(),
            v.description(
              'The path of the file on which this annotation should be placed. This is the path of the file relative to the git repository. If no path is provided, then it will appear in the overview modal on all pull requests where the tip of the branch is the given commit, regardless of which files were modified.',
            ),
          ),
          line: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description(
              'The line number that the annotation should belong to. If no line number is provided, then it will default to 0 and in a pull request it will appear at the top of the file specified by the path field.',
            ),
          ),
          summary: v.pipe(v.string(), v.description('The message to display to users.')),
          details: v.pipe(
            v.string(),
            v.description('The details to show to users when clicking on the annotation.'),
          ),
          result: v.pipe(
            v.picklist(['PASSED', 'FAILED', 'SKIPPED', 'IGNORED']),
            v.description('The state of the report. May be set to PENDING and later updated.'),
          ),
          severity: v.pipe(
            v.picklist(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW']),
            v.description('The severity of the annotation.'),
          ),
          link: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('A URL linking to the annotation in an external tool.'),
          ),
          created_on: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp when the report was created.'),
          ),
          updated_on: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp when the report was updated.'),
          ),
        }),
      ),
      v.description('A report for a commit.'),
    ),
  ]),
  v.metadata({ ref: 'report_annotation' }),
)

export type ReportAnnotation = v.InferOutput<typeof ReportAnnotationSchema>

export const PaginatedReportsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        values: v.pipe(
          v.pipe(v.array(ReportSchema), v.minLength(0)),
          v.description('The values of the current page.'),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
      }),
    ),
    v.description('A paginated list of reports.'),
  ),
  v.metadata({ ref: 'paginated_reports' }),
)

export type PaginatedReports = v.InferOutput<typeof PaginatedReportsSchema>

export const PaginatedAnnotationsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        values: v.pipe(
          v.pipe(v.array(ReportAnnotationSchema), v.minLength(0)),
          v.description('The values of the current page.'),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
      }),
    ),
    v.description('A paginated list of annotations.'),
  ),
  v.metadata({ ref: 'paginated_annotations' }),
)

export type PaginatedAnnotations = v.InferOutput<typeof PaginatedAnnotationsSchema>

export const PipelinesConfigSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          enabled: v.pipe(
            v.boolean(),
            v.description('Whether Pipelines is enabled for the repository.'),
          ),
          repository: RepositorySchema,
        }),
      ),
      v.description('The Pipelines configuration for a repository.'),
    ),
  ]),
  v.metadata({ ref: 'pipelines_config' }),
)

export type PipelinesConfig = v.InferOutput<typeof PipelinesConfigSchema>

export const PipelineTargetSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(v.looseObject({})),
      v.description('A representation of the target that a pipeline executes on.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_target' }),
)

export type PipelineTarget = v.InferOutput<typeof PipelineTargetSchema>

export const PipelineTriggerSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(v.looseObject({})),
      v.description('A representation of the trigger used for a pipeline.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_trigger' }),
)

export type PipelineTrigger = v.InferOutput<typeof PipelineTriggerSchema>

export const PipelineStateSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(v.looseObject({})),
      v.description('The representation of the progress state of a pipeline.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_state' }),
)

export type PipelineState = v.InferOutput<typeof PipelineStateSchema>

export const PipelineVariableSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          uuid: v.pipe(v.string(), v.description('The UUID identifying the variable.')),
          key: v.pipe(v.string(), v.description('The unique name of the variable.')),
          value: v.pipe(
            v.string(),
            v.description(
              'The value of the variable. If the variable is secured, this will be empty.',
            ),
          ),
          secured: v.pipe(
            v.boolean(),
            v.description(
              'If true, this variable will be treated as secured. The value will never be exposed in the logs or the REST API.',
            ),
          ),
        }),
      ),
      v.description('A Pipelines variable.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_variable' }),
)

export type PipelineVariable = v.InferOutput<typeof PipelineVariableSchema>

export const PipelineConfigurationSourceSchema = v.pipe(
  v.pipe(
    v.object({
      source: v.pipe(v.string(), v.description('Identifier of the configuration source')),
      uri: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('Link to the configuration source view or its immediate content'),
      ),
    }),
    v.description('Information about the source of the pipeline configuration'),
  ),
  v.metadata({ ref: 'pipeline_configuration_source' }),
)

export type PipelineConfigurationSource = v.InferOutput<typeof PipelineConfigurationSourceSchema>

export const PipelinesLinksSectionHrefSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({ href: v.pipe(v.pipe(v.string(), v.url()), v.description('A link')) }),
      ),
      v.description('A links section href'),
    ),
  ]),
  v.metadata({ ref: 'pipelines_links_section_href' }),
)

export type PipelinesLinksSectionHref = v.InferOutput<typeof PipelinesLinksSectionHrefSchema>

export const PipelinesPipelineLinksSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          self: PipelinesLinksSectionHrefSchema,
          steps: PipelinesLinksSectionHrefSchema,
        }),
      ),
      v.description('Links section for a Pipeline.'),
    ),
  ]),
  v.metadata({ ref: 'pipelines_pipeline_links' }),
)

export type PipelinesPipelineLinks = v.InferOutput<typeof PipelinesPipelineLinksSchema>

export const PipelineSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          uuid: v.pipe(v.string(), v.description('The UUID identifying the pipeline.')),
          build_number: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The build number of the pipeline.'),
          ),
          creator: AccountSchema,
          repository: RepositorySchema,
          target: PipelineTargetSchema,
          trigger: PipelineTriggerSchema,
          state: PipelineStateSchema,
          variables: v.pipe(
            v.pipe(v.array(PipelineVariableSchema), v.minLength(0)),
            v.description('The variables for the pipeline.'),
          ),
          created_on: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp when the pipeline was created.'),
          ),
          completed_on: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The timestamp when the Pipeline was completed. This is not set if the pipeline is still in progress.',
            ),
          ),
          build_seconds_used: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of build seconds used by this pipeline.'),
          ),
          configuration_sources: v.pipe(
            v.pipe(v.array(PipelineConfigurationSourceSchema), v.minLength(0)),
            v.description('An ordered list of sources of the pipeline configuration'),
          ),
          links: PipelinesPipelineLinksSchema,
        }),
      ),
      v.description('A Bitbucket Pipeline. This represents an actual pipeline result.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline' }),
)

export type Pipeline = v.InferOutput<typeof PipelineSchema>

export const PipelineCacheSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          uuid: v.pipe(v.string(), v.description('The UUID identifying the pipeline cache.')),
          pipeline_uuid: v.pipe(
            v.string(),
            v.description('The UUID of the pipeline that created the cache.'),
          ),
          step_uuid: v.pipe(
            v.string(),
            v.description('The uuid of the step that created the cache.'),
          ),
          name: v.pipe(v.string(), v.description('The name of the cache.')),
          key_hash: v.pipe(v.string(), v.description('The key hash of the cache version.')),
          path: v.pipe(
            v.string(),
            v.description('The path where the cache contents were retrieved from.'),
          ),
          file_size_bytes: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The size of the file containing the archive of the cache.'),
          ),
          created_on: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp when the cache was created.'),
          ),
        }),
      ),
      v.description('A representation of metadata for a pipeline cache for given repository.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_cache' }),
)

export type PipelineCache = v.InferOutput<typeof PipelineCacheSchema>

export const PaginatedPipelineCachesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        values: v.pipe(
          v.pipe(v.array(PipelineCacheSchema), v.minLength(0)),
          v.description('The values of the current page.'),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
      }),
    ),
    v.description('A paged list of pipeline caches'),
  ),
  v.metadata({ ref: 'paginated_pipeline_caches' }),
)

export type PaginatedPipelineCaches = v.InferOutput<typeof PaginatedPipelineCachesSchema>

export const PipelineCacheContentUriSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        uri: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('The uri for pipeline cache content.'),
        ),
      }),
    ),
    v.description('A representation of the location of pipeline cache content.'),
  ),
  v.metadata({ ref: 'pipeline_cache_content_uri' }),
)

export type PipelineCacheContentUri = v.InferOutput<typeof PipelineCacheContentUriSchema>

export const PipelineSelectorSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          type: v.pipe(
            v.picklist(['branches', 'tags', 'bookmarks', 'default', 'custom']),
            v.description('The type of selector.'),
          ),
          pattern: v.pipe(
            v.string(),
            v.description('The name of the matching pipeline definition.'),
          ),
        }),
      ),
      v.description(
        'A representation of the selector that was used to identify the pipeline in the YML file.',
      ),
    ),
  ]),
  v.metadata({ ref: 'pipeline_selector' }),
)

export type PipelineSelector = v.InferOutput<typeof PipelineSelectorSchema>

export const PipelineRefTargetSchema = v.pipe(
  v.intersect([
    PipelineTargetSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          ref_type: v.pipe(
            v.picklist(['branch', 'tag', 'named_branch', 'bookmark']),
            v.description('The type of reference (branch/tag).'),
          ),
          ref_name: v.pipe(v.string(), v.description('The name of the reference.')),
          commit: CommitSchema,
          selector: PipelineSelectorSchema,
        }),
      ),
      v.description('A Bitbucket Pipelines reference target.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_ref_target' }),
)

export type PipelineRefTarget = v.InferOutput<typeof PipelineRefTargetSchema>

export const PipelineCommitTargetSchema = v.pipe(
  v.intersect([
    PipelineTargetSchema,
    v.pipe(
      v.partial(v.looseObject({ commit: CommitSchema, selector: PipelineSelectorSchema })),
      v.description('A Bitbucket Pipelines commit target.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_commit_target' }),
)

export type PipelineCommitTarget = v.InferOutput<typeof PipelineCommitTargetSchema>

export const PipelineTriggerPushSchema = v.pipe(
  v.intersect([
    PipelineTriggerSchema,
    v.pipe(v.partial(v.looseObject({})), v.description('A Bitbucket Pipelines PUSH trigger.')),
  ]),
  v.metadata({ ref: 'pipeline_trigger_push' }),
)

export type PipelineTriggerPush = v.InferOutput<typeof PipelineTriggerPushSchema>

export const PipelineTriggerManualSchema = v.pipe(
  v.intersect([
    PipelineTriggerSchema,
    v.pipe(v.partial(v.looseObject({})), v.description('A Bitbucket Pipelines MANUAL trigger.')),
  ]),
  v.metadata({ ref: 'pipeline_trigger_manual' }),
)

export type PipelineTriggerManual = v.InferOutput<typeof PipelineTriggerManualSchema>

export const PipelineStatePendingSchema = v.pipe(
  v.intersect([
    PipelineStateSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(
            v.literal('PENDING'),
            v.description('The name of pipeline state (PENDING).'),
          ),
        }),
      ),
      v.description('A Bitbucket Pipelines PENDING pipeline state.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_state_pending' }),
)

export type PipelineStatePending = v.InferOutput<typeof PipelineStatePendingSchema>

export const PipelineStateInProgressStageSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(v.looseObject({})),
      v.description('A result of an in progress pipeline state.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_state_in_progress_stage' }),
)

export type PipelineStateInProgressStage = v.InferOutput<typeof PipelineStateInProgressStageSchema>

export const PipelineStateInProgressSchema = v.pipe(
  v.intersect([
    PipelineStateSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(
            v.literal('IN_PROGRESS'),
            v.description('The name of pipeline state (IN_PROGRESS).'),
          ),
          stage: PipelineStateInProgressStageSchema,
        }),
      ),
      v.description('A Bitbucket Pipelines IN_PROGRESS pipeline state.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_state_in_progress' }),
)

export type PipelineStateInProgress = v.InferOutput<typeof PipelineStateInProgressSchema>

export const PipelineStateInProgressRunningSchema = v.pipe(
  v.intersect([
    PipelineStateInProgressStageSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(v.literal('RUNNING'), v.description('The name of the stage (RUNNING)')),
        }),
      ),
      v.description('A Bitbucket Pipelines RUNNING stage of a pipeline that is in progress.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_state_in_progress_running' }),
)

export type PipelineStateInProgressRunning = v.InferOutput<
  typeof PipelineStateInProgressRunningSchema
>

export const PipelineStateInProgressPausedSchema = v.pipe(
  v.intersect([
    PipelineStateInProgressStageSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(v.literal('PAUSED'), v.description('The name of the stage (PAUSED)')),
        }),
      ),
      v.description('A Bitbucket Pipelines PAUSED stage of a pipeline that is in progress.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_state_in_progress_paused' }),
)

export type PipelineStateInProgressPaused = v.InferOutput<
  typeof PipelineStateInProgressPausedSchema
>

export const PipelineStateCompletedResultSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(v.partial(v.looseObject({})), v.description('A result of a completed pipeline state.')),
  ]),
  v.metadata({ ref: 'pipeline_state_completed_result' }),
)

export type PipelineStateCompletedResult = v.InferOutput<typeof PipelineStateCompletedResultSchema>

export const PipelineStateCompletedSchema = v.pipe(
  v.intersect([
    PipelineStateSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(
            v.literal('COMPLETED'),
            v.description('The name of pipeline state (COMPLETED).'),
          ),
          result: PipelineStateCompletedResultSchema,
        }),
      ),
      v.description('A Bitbucket Pipelines COMPLETED pipeline state.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_state_completed' }),
)

export type PipelineStateCompleted = v.InferOutput<typeof PipelineStateCompletedSchema>

export const PipelineErrorSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          key: v.pipe(v.string(), v.description('The error key.')),
          message: v.pipe(v.string(), v.description('The error message.')),
        }),
      ),
      v.description('An error causing a pipeline failure.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_error' }),
)

export type PipelineError = v.InferOutput<typeof PipelineErrorSchema>

export const PipelineStateCompletedErrorSchema = v.pipe(
  v.intersect([
    PipelineStateCompletedResultSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(v.literal('ERROR'), v.description('The name of the result (ERROR)')),
          error: PipelineErrorSchema,
        }),
      ),
      v.description('A Bitbucket Pipelines ERROR pipeline result.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_state_completed_error' }),
)

export type PipelineStateCompletedError = v.InferOutput<typeof PipelineStateCompletedErrorSchema>

export const PipelineStateCompletedFailedSchema = v.pipe(
  v.intersect([
    PipelineStateCompletedResultSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(
            v.literal('FAILED'),
            v.description('The name of the failed result (FAILED).'),
          ),
        }),
      ),
      v.description('A Bitbucket Pipelines FAILED pipeline result.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_state_completed_failed' }),
)

export type PipelineStateCompletedFailed = v.InferOutput<typeof PipelineStateCompletedFailedSchema>

export const PipelineStateCompletedStoppedSchema = v.pipe(
  v.intersect([
    PipelineStateCompletedResultSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(
            v.literal('STOPPED'),
            v.description('The name of the stopped result (STOPPED).'),
          ),
        }),
      ),
      v.description('A Bitbucket Pipelines STOPPED pipeline result.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_state_completed_stopped' }),
)

export type PipelineStateCompletedStopped = v.InferOutput<
  typeof PipelineStateCompletedStoppedSchema
>

export const PipelineStateCompletedExpiredSchema = v.pipe(
  v.intersect([
    PipelineStateCompletedResultSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(
            v.literal('EXPIRED'),
            v.description('The name of the stopped result (EXPIRED).'),
          ),
        }),
      ),
      v.description('A Bitbucket Pipelines EXPIRED pipeline result.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_state_completed_expired' }),
)

export type PipelineStateCompletedExpired = v.InferOutput<
  typeof PipelineStateCompletedExpiredSchema
>

export const PipelineStateCompletedSuccessfulSchema = v.pipe(
  v.intersect([
    PipelineStateCompletedResultSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(
            v.literal('SUCCESSFUL'),
            v.description('The name of the successful result (SUCCESSFUL).'),
          ),
        }),
      ),
      v.description('A Bitbucket Pipelines SUCCESSFUL pipeline result.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_state_completed_successful' }),
)

export type PipelineStateCompletedSuccessful = v.InferOutput<
  typeof PipelineStateCompletedSuccessfulSchema
>

export const PipelineSshPublicKeySchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          key_type: v.pipe(v.string(), v.description('The type of the public key.')),
          key: v.pipe(v.string(), v.description('The base64 encoded public key.')),
          md5_fingerprint: v.pipe(
            v.string(),
            v.description('The MD5 fingerprint of the public key.'),
          ),
          sha256_fingerprint: v.pipe(
            v.string(),
            v.description('The SHA-256 fingerprint of the public key.'),
          ),
        }),
      ),
      v.description('A Pipelines known host public key.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_ssh_public_key' }),
)

export type PipelineSshPublicKey = v.InferOutput<typeof PipelineSshPublicKeySchema>

export const PipelineKnownHostSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          uuid: v.pipe(v.string(), v.description('The UUID identifying the known host.')),
          hostname: v.pipe(v.string(), v.description('The hostname of the known host.')),
          public_key: PipelineSshPublicKeySchema,
        }),
      ),
      v.description('A Pipelines known host.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_known_host' }),
)

export type PipelineKnownHost = v.InferOutput<typeof PipelineKnownHostSchema>

export const PipelineSshKeyPairSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          private_key: v.pipe(
            v.string(),
            v.description(
              'The SSH private key. This value will be empty when retrieving the SSH key pair.',
            ),
          ),
          public_key: v.pipe(v.string(), v.description('The SSH public key.')),
        }),
      ),
      v.description('A Pipelines SSH key pair.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_ssh_key_pair' }),
)

export type PipelineSshKeyPair = v.InferOutput<typeof PipelineSshKeyPairSchema>

export const PipelineScheduleSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          uuid: v.pipe(v.string(), v.description('The UUID identifying the schedule.')),
          enabled: v.pipe(v.boolean(), v.description('Whether the schedule is enabled.')),
          target: PipelineRefTargetSchema,
          cron_pattern: v.pipe(
            v.string(),
            v.description(
              'The cron expression with second precision (7 fields) that the schedule applies. For example, for expression: 0 0 12 * * ? *, will execute at 12pm UTC every day.',
            ),
          ),
          created_on: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp when the schedule was created.'),
          ),
          updated_on: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp when the schedule was updated.'),
          ),
        }),
      ),
      v.description('A Pipelines schedule.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_schedule' }),
)

export type PipelineSchedule = v.InferOutput<typeof PipelineScheduleSchema>

export const PipelineSchedulePostRequestBodySchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.looseObject({
      target: v.pipe(
        v.object({
          selector: PipelineSelectorSchema,
          ref_name: v.pipe(v.string(), v.description('The name of the reference.')),
          ref_type: v.pipe(
            v.literal('branch'),
            v.description('The type of reference (branch only).'),
          ),
        }),
        v.description('The target on which the schedule will be executed.'),
      ),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Whether the schedule is enabled.'))),
      cron_pattern: v.pipe(
        v.string(),
        v.description(
          'The cron expression with second precision (7 fields) that the schedule applies. For example, for expression: 0 0 12 * * ? *, will execute at 12pm UTC every day.',
        ),
      ),
    }),
  ]),
  v.metadata({ ref: 'pipeline_schedule_post_request_body' }),
)

export type PipelineSchedulePostRequestBody = v.InferOutput<
  typeof PipelineSchedulePostRequestBodySchema
>

export const PipelineSchedulePutRequestBodySchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.partial(
      v.looseObject({
        enabled: v.pipe(v.boolean(), v.description('Whether the schedule is enabled.')),
      }),
    ),
  ]),
  v.metadata({ ref: 'pipeline_schedule_put_request_body' }),
)

export type PipelineSchedulePutRequestBody = v.InferOutput<
  typeof PipelineSchedulePutRequestBodySchema
>

export const PaginatedPipelineSchedulesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        values: v.pipe(
          v.pipe(v.array(PipelineScheduleSchema), v.minLength(0)),
          v.description('The values of the current page.'),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
      }),
    ),
    v.description('A paged list of schedules'),
  ),
  v.metadata({ ref: 'paginated_pipeline_schedules' }),
)

export type PaginatedPipelineSchedules = v.InferOutput<typeof PaginatedPipelineSchedulesSchema>

export const PipelineScheduleExecutionSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(v.partial(v.looseObject({})), v.description('A Pipelines schedule execution.')),
  ]),
  v.metadata({ ref: 'pipeline_schedule_execution' }),
)

export type PipelineScheduleExecution = v.InferOutput<typeof PipelineScheduleExecutionSchema>

export const PipelineScheduleExecutionExecutedSchema = v.pipe(
  v.intersect([
    PipelineScheduleExecutionSchema,
    v.pipe(
      v.partial(v.looseObject({ pipeline: PipelineSchema })),
      v.description('A Pipelines executed schedule execution.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_schedule_execution_executed' }),
)

export type PipelineScheduleExecutionExecuted = v.InferOutput<
  typeof PipelineScheduleExecutionExecutedSchema
>

export const PipelineScheduleExecutionErroredSchema = v.pipe(
  v.intersect([
    PipelineScheduleExecutionSchema,
    v.pipe(
      v.partial(v.looseObject({ error: PipelineErrorSchema })),
      v.description('A Pipelines schedule execution that failed to be executed.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_schedule_execution_errored' }),
)

export type PipelineScheduleExecutionErrored = v.InferOutput<
  typeof PipelineScheduleExecutionErroredSchema
>

export const PaginatedPipelineScheduleExecutionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        values: v.pipe(
          v.pipe(v.array(PipelineScheduleExecutionSchema), v.minLength(0)),
          v.description('The values of the current page.'),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
      }),
    ),
    v.description('A paged list of the executions of a schedule.'),
  ),
  v.metadata({ ref: 'paginated_pipeline_schedule_executions' }),
)

export type PaginatedPipelineScheduleExecutions = v.InferOutput<
  typeof PaginatedPipelineScheduleExecutionsSchema
>

export const PipelineBuildNumberSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          next: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The next number that will be used as build number.'),
          ),
        }),
      ),
      v.description('A Pipelines build number.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_build_number' }),
)

export type PipelineBuildNumber = v.InferOutput<typeof PipelineBuildNumberSchema>

export const PipelineStepStateSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(v.looseObject({})),
      v.description('The representation of the progress state of a pipeline step.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_step_state' }),
)

export type PipelineStepState = v.InferOutput<typeof PipelineStepStateSchema>

export const PipelineImageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the image. If the image is hosted on DockerHub the short name can be used, otherwise the fully qualified name is required here.',
          ),
        ),
        username: v.pipe(
          v.string(),
          v.description(
            'The username needed to authenticate with the Docker registry. Only required when using a private Docker image.',
          ),
        ),
        password: v.pipe(
          v.string(),
          v.description(
            'The password needed to authenticate with the Docker registry. Only required when using a private Docker image.',
          ),
        ),
        email: v.pipe(
          v.string(),
          v.description(
            'The email needed to authenticate with the Docker registry. Only required when using a private Docker image.',
          ),
        ),
      }),
    ),
    v.description(
      'The definition of a Docker image that can be used for a Bitbucket Pipelines step execution context.',
    ),
  ),
  v.metadata({ ref: 'pipeline_image' }),
)

export type PipelineImage = v.InferOutput<typeof PipelineImageSchema>

export const PipelineCommandSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('The name of the command.')),
        command: v.pipe(v.string(), v.description('The executable command.')),
      }),
    ),
    v.description('An executable pipeline command.'),
  ),
  v.metadata({ ref: 'pipeline_command' }),
)

export type PipelineCommand = v.InferOutput<typeof PipelineCommandSchema>

export const PipelineStepSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          uuid: v.pipe(v.string(), v.description('The UUID identifying the step.')),
          started_on: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "The timestamp when the step execution was started. This is not set when the step hasn't executed yet.",
            ),
          ),
          completed_on: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The timestamp when the step execution was completed. This is not set if the step is still in progress.',
            ),
          ),
          state: PipelineStepStateSchema,
          image: PipelineImageSchema,
          setup_commands: v.pipe(
            v.array(PipelineCommandSchema),
            v.description(
              'The list of commands that are executed as part of the setup phase of the build. These commands are executed outside the build container.',
            ),
          ),
          script_commands: v.pipe(
            v.array(PipelineCommandSchema),
            v.description(
              'The list of build commands. These commands are executed in the build container.',
            ),
          ),
        }),
      ),
      v.description(
        'A step of a Bitbucket pipeline. This represents the actual result of the step execution.',
      ),
    ),
  ]),
  v.metadata({ ref: 'pipeline_step' }),
)

export type PipelineStep = v.InferOutput<typeof PipelineStepSchema>

export const PipelineStepStatePendingSchema = v.pipe(
  v.intersect([
    PipelineStepStateSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(
            v.literal('PENDING'),
            v.description('The name of pipeline step state (PENDING).'),
          ),
        }),
      ),
      v.description('A Bitbucket Pipelines PENDING pipeline step state.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_step_state_pending' }),
)

export type PipelineStepStatePending = v.InferOutput<typeof PipelineStepStatePendingSchema>

export const PipelineStepStateReadySchema = v.pipe(
  v.intersect([
    PipelineStepStateSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(
            v.literal('READY'),
            v.description('The name of pipeline step state (READY).'),
          ),
        }),
      ),
      v.description('A Bitbucket Pipelines READY pipeline step state.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_step_state_ready' }),
)

export type PipelineStepStateReady = v.InferOutput<typeof PipelineStepStateReadySchema>

export const PipelineStepStateInProgressSchema = v.pipe(
  v.intersect([
    PipelineStepStateSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(
            v.literal('IN_PROGRESS'),
            v.description('The name of pipeline step state (IN_PROGRESS).'),
          ),
        }),
      ),
      v.description('A Bitbucket Pipelines IN_PROGRESS pipeline step state.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_step_state_in_progress' }),
)

export type PipelineStepStateInProgress = v.InferOutput<typeof PipelineStepStateInProgressSchema>

export const PipelineStepStateCompletedResultSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(v.looseObject({})),
      v.description('A result of a completed pipeline step state.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_step_state_completed_result' }),
)

export type PipelineStepStateCompletedResult = v.InferOutput<
  typeof PipelineStepStateCompletedResultSchema
>

export const PipelineStepStateCompletedSchema = v.pipe(
  v.intersect([
    PipelineStepStateSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(
            v.literal('COMPLETED'),
            v.description('The name of pipeline step state (COMPLETED).'),
          ),
          result: PipelineStepStateCompletedResultSchema,
        }),
      ),
      v.description('A Bitbucket Pipelines COMPLETED pipeline step state.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_step_state_completed' }),
)

export type PipelineStepStateCompleted = v.InferOutput<typeof PipelineStepStateCompletedSchema>

export const PipelineStepErrorSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          key: v.pipe(v.string(), v.description('The error key.')),
          message: v.pipe(v.string(), v.description('The error message.')),
        }),
      ),
      v.description('An error causing a step failure.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_step_error' }),
)

export type PipelineStepError = v.InferOutput<typeof PipelineStepErrorSchema>

export const PipelineStepStateCompletedErrorSchema = v.pipe(
  v.intersect([
    PipelineStepStateCompletedResultSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(v.literal('ERROR'), v.description('The name of the result (ERROR)')),
          error: PipelineStepErrorSchema,
        }),
      ),
      v.description('A Bitbucket Pipelines ERROR pipeline step result.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_step_state_completed_error' }),
)

export type PipelineStepStateCompletedError = v.InferOutput<
  typeof PipelineStepStateCompletedErrorSchema
>

export const PipelineStepStateCompletedFailedSchema = v.pipe(
  v.intersect([
    PipelineStepStateCompletedResultSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(v.literal('FAILED'), v.description('The name of the result (FAILED)')),
        }),
      ),
      v.description('A Bitbucket Pipelines FAILED pipeline step result.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_step_state_completed_failed' }),
)

export type PipelineStepStateCompletedFailed = v.InferOutput<
  typeof PipelineStepStateCompletedFailedSchema
>

export const PipelineStepStateCompletedStoppedSchema = v.pipe(
  v.intersect([
    PipelineStepStateCompletedResultSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(v.literal('STOPPED'), v.description('The name of the result (STOPPED)')),
        }),
      ),
      v.description('A Bitbucket Pipelines STOPPED pipeline step result.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_step_state_completed_stopped' }),
)

export type PipelineStepStateCompletedStopped = v.InferOutput<
  typeof PipelineStepStateCompletedStoppedSchema
>

export const PipelineStepStateCompletedNotRunSchema = v.pipe(
  v.intersect([
    PipelineStepStateCompletedResultSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(v.literal('NOT_RUN'), v.description('The name of the result (NOT_RUN)')),
        }),
      ),
      v.description('A Bitbucket Pipelines NOT_RUN pipeline step result.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_step_state_completed_not_run' }),
)

export type PipelineStepStateCompletedNotRun = v.InferOutput<
  typeof PipelineStepStateCompletedNotRunSchema
>

export const PipelineStepStateCompletedExpiredSchema = v.pipe(
  v.intersect([
    PipelineStepStateCompletedResultSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(v.literal('EXPIRED'), v.description('The name of the result (EXPIRED)')),
        }),
      ),
      v.description('A Bitbucket Pipelines EXPIRED pipeline step result.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_step_state_completed_expired' }),
)

export type PipelineStepStateCompletedExpired = v.InferOutput<
  typeof PipelineStepStateCompletedExpiredSchema
>

export const PipelineStepStateCompletedSuccessfulSchema = v.pipe(
  v.intersect([
    PipelineStepStateCompletedResultSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(
            v.literal('SUCCESSFUL'),
            v.description('The name of the result (SUCCESSFUL)'),
          ),
        }),
      ),
      v.description('A Bitbucket Pipelines SUCCESSFUL pipeline step result.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_step_state_completed_successful' }),
)

export type PipelineStepStateCompletedSuccessful = v.InferOutput<
  typeof PipelineStepStateCompletedSuccessfulSchema
>

export const PaginatedPipelinesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        values: v.pipe(
          v.pipe(v.array(PipelineSchema), v.minLength(0)),
          v.description('The values of the current page.'),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
      }),
    ),
    v.description('A paged list of pipelines'),
  ),
  v.metadata({ ref: 'paginated_pipelines' }),
)

export type PaginatedPipelines = v.InferOutput<typeof PaginatedPipelinesSchema>

export const PaginatedPipelineKnownHostsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        values: v.pipe(
          v.pipe(v.array(PipelineKnownHostSchema), v.minLength(0)),
          v.description('The values of the current page.'),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
      }),
    ),
    v.description('A paged list of known hosts.'),
  ),
  v.metadata({ ref: 'paginated_pipeline_known_hosts' }),
)

export type PaginatedPipelineKnownHosts = v.InferOutput<typeof PaginatedPipelineKnownHostsSchema>

export const PaginatedPipelineVariablesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        values: v.pipe(
          v.pipe(v.array(PipelineVariableSchema), v.minLength(0)),
          v.description('The values of the current page.'),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
      }),
    ),
    v.description('A paged list of variables.'),
  ),
  v.metadata({ ref: 'paginated_pipeline_variables' }),
)

export type PaginatedPipelineVariables = v.InferOutput<typeof PaginatedPipelineVariablesSchema>

export const PaginatedPipelineStepsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        values: v.pipe(
          v.pipe(v.array(PipelineStepSchema), v.minLength(0)),
          v.description('The values of the current page.'),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
      }),
    ),
    v.description('A paged list of pipeline steps.'),
  ),
  v.metadata({ ref: 'paginated_pipeline_steps' }),
)

export type PaginatedPipelineSteps = v.InferOutput<typeof PaginatedPipelineStepsSchema>

export const PipelineRunnerVersionSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          version: v.pipe(
            v.string(),
            v.description('The currently installed version of the runner.'),
          ),
          current: v.pipe(
            v.string(),
            v.description('The current recommended version of the runner.'),
          ),
        }),
      ),
      v.description('Version information for a runner.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_runner_version' }),
)

export type PipelineRunnerVersion = v.InferOutput<typeof PipelineRunnerVersionSchema>

export const PipelineRunnerStateSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          status: v.pipe(
            v.picklist(['UNREGISTERED', 'ONLINE', 'OFFLINE', 'DISABLED', 'ENABLED', 'UNHEALTHY']),
            v.description('The current status of the runner.'),
          ),
          version: PipelineRunnerVersionSchema,
          updated_on: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp when the runner state was last updated.'),
          ),
          cordoned: v.pipe(
            v.boolean(),
            v.description('Whether the runner is cordoned (prevented from accepting new steps).'),
          ),
        }),
      ),
      v.description('The state information of a runner.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_runner_state' }),
)

export type PipelineRunnerState = v.InferOutput<typeof PipelineRunnerStateSchema>

export const PipelineRunnerOauthClientSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          id: v.pipe(v.string(), v.description('The OAuth client ID.')),
          secret: v.pipe(
            v.string(),
            v.description(
              'The OAuth client secret. This is an optional element that is only provided once.',
            ),
          ),
          token_endpoint: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('The OAuth token endpoint URL.'),
          ),
          audience: v.pipe(v.string(), v.description('The intended audience for the OAuth token.')),
        }),
      ),
      v.description('OAuth client configuration for runner authentication.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_runner_oauth_client' }),
)

export type PipelineRunnerOauthClient = v.InferOutput<typeof PipelineRunnerOauthClientSchema>

export const PipelineRunnerSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          uuid: v.pipe(v.string(), v.description('The UUID identifying the runner.')),
          name: v.pipe(v.string(), v.description('The name of the runner.')),
          labels: v.pipe(
            v.array(v.string()),
            v.description('Labels assigned to the runner for identification and routing.'),
          ),
          state: PipelineRunnerStateSchema,
          created_on: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp when the runner was created.'),
          ),
          updated_on: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp when the runner was last updated.'),
          ),
          oauth_client: PipelineRunnerOauthClientSchema,
        }),
      ),
      v.description('A Bitbucket Pipelines runner for self-hosted builds.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_runner' }),
)

export type PipelineRunner = v.InferOutput<typeof PipelineRunnerSchema>

export const PaginatedPipelineRunnersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        values: v.pipe(
          v.pipe(v.array(PipelineRunnerSchema), v.minLength(0)),
          v.description('The values of the current page.'),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.string(),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.string(),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
      }),
    ),
    v.description('A paged list of runners.'),
  ),
  v.metadata({ ref: 'paginated_pipeline_runners' }),
)

export type PaginatedPipelineRunners = v.InferOutput<typeof PaginatedPipelineRunnersSchema>

export const MergeQueueSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.looseObject({
        uuid: v.pipe(v.string(), v.description('The merge queue UUID.')),
        name: v.pipe(v.string(), v.description('The merge queue name.')),
        state: v.pipe(
          v.string(),
          v.description(
            'The configuration state returned by the merge queue service. Known values are `ACTIVE`, `PAUSED`, `DRAINING`, `SUSPENDED`, `INACTIVE`, and `UNKNOWN`. `ACTIVE` accepts entries; `PAUSED` accepts entries but pauses landing; `DRAINING` and `SUSPENDED` block entry; `INACTIVE` does not require queueing. Unknown values are returned unchanged and follow the existing queue behavior: only `DRAINING` and `SUSPENDED` block entry.',
          ),
        ),
      }),
      v.description('Identity and state of the merge queue configured for the destination branch.'),
    ),
  ]),
  v.metadata({ ref: 'merge_queue' }),
)

export type MergeQueue = v.InferOutput<typeof MergeQueueSchema>

export const MergeQueueReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.literal('merge_queue'),
        uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    v.description('A reference to the merge queue holding a pullrequest.'),
  ),
  v.metadata({ ref: 'merge_queue_reference' }),
)

export type MergeQueueReference = v.InferOutput<typeof MergeQueueReferenceSchema>

export const PaginatedMergeQueuesSchema = v.pipe(
  v.partial(
    v.object({
      page: v.pipe(v.number(), v.integer()),
      size: v.pipe(v.number(), v.integer()),
      pagelen: v.pipe(v.number(), v.integer()),
      values: v.array(MergeQueueSchema),
    }),
  ),
  v.metadata({ ref: 'paginated_merge_queues' }),
)

export type PaginatedMergeQueues = v.InferOutput<typeof PaginatedMergeQueuesSchema>

export const PullrequestEndpointSchema = v.pipe(
  v.partial(
    v.strictObject({
      repository: RepositorySchema,
      branch: v.partial(
        v.strictObject({
          name: v.string(),
          merge_strategies: v.pipe(
            v.array(
              v.picklist([
                'merge_commit',
                'squash',
                'fast_forward',
                'squash_fast_forward',
                'rebase_fast_forward',
                'rebase_merge',
              ]),
            ),
            v.description(
              'Available merge strategies, when this endpoint is the destination of the pull request.',
            ),
          ),
          default_merge_strategy: v.pipe(
            v.string(),
            v.description(
              'The default merge strategy, when this endpoint is the destination of the pull request.',
            ),
          ),
        }),
      ),
      commit: v.partial(v.strictObject({ hash: v.pipe(v.string(), v.regex(/[0-9a-f]{7,}?/)) })),
    }),
  ),
  v.metadata({ ref: 'pullrequest_endpoint' }),
)

export type PullrequestEndpoint = v.InferOutput<typeof PullrequestEndpointSchema>

export const PullrequestSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          links: v.partial(
            v.strictObject({
              self: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              html: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              commits: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              approve: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              diff: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              diffstat: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              comments: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              activity: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              merge: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              decline: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              mergeability_checks: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
          id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "The pull request's unique ID. Note that pull request IDs are only unique within their associated repository.",
            ),
          ),
          title: v.pipe(v.string(), v.description('Title of the pull request.')),
          rendered: v.pipe(
            v.partial(
              v.strictObject({
                title: v.partial(
                  v.strictObject({
                    raw: v.pipe(v.string(), v.description('The text as it was typed by a user.')),
                    markup: v.pipe(
                      v.picklist(['markdown', 'creole', 'plaintext']),
                      v.description(
                        'The type of markup language the raw content is to be interpreted in.',
                      ),
                    ),
                    html: v.pipe(v.string(), v.description("The user's content rendered as HTML.")),
                  }),
                ),
                description: v.partial(
                  v.strictObject({
                    raw: v.pipe(v.string(), v.description('The text as it was typed by a user.')),
                    markup: v.pipe(
                      v.picklist(['markdown', 'creole', 'plaintext']),
                      v.description(
                        'The type of markup language the raw content is to be interpreted in.',
                      ),
                    ),
                    html: v.pipe(v.string(), v.description("The user's content rendered as HTML.")),
                  }),
                ),
                reason: v.partial(
                  v.strictObject({
                    raw: v.pipe(v.string(), v.description('The text as it was typed by a user.')),
                    markup: v.pipe(
                      v.picklist(['markdown', 'creole', 'plaintext']),
                      v.description(
                        'The type of markup language the raw content is to be interpreted in.',
                      ),
                    ),
                    html: v.pipe(v.string(), v.description("The user's content rendered as HTML.")),
                  }),
                ),
              }),
            ),
            v.description(
              'User provided pull request text, interpreted in a markup language and rendered in HTML',
            ),
          ),
          summary: v.partial(
            v.strictObject({
              raw: v.pipe(v.string(), v.description('The text as it was typed by a user.')),
              markup: v.pipe(
                v.picklist(['markdown', 'creole', 'plaintext']),
                v.description(
                  'The type of markup language the raw content is to be interpreted in.',
                ),
              ),
              html: v.pipe(v.string(), v.description("The user's content rendered as HTML.")),
            }),
          ),
          state: v.pipe(
            v.picklist(['OPEN', 'MERGED', 'DECLINED', 'SUPERSEDED']),
            v.description("The pull request's current status."),
          ),
          author: AccountSchema,
          source: PullrequestEndpointSchema,
          destination: PullrequestEndpointSchema,
          merge_commit: v.partial(
            v.strictObject({ hash: v.pipe(v.string(), v.regex(/[0-9a-f]{7,}?/)) }),
          ),
          comment_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('The number of comments for a specific pull request.'),
          ),
          task_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('The number of open tasks for a specific pull request.'),
          ),
          close_source_branch: v.pipe(
            v.boolean(),
            v.description(
              'A boolean flag indicating if merging the pull request closes the source branch.',
            ),
          ),
          closed_by: AccountSchema,
          reason: v.pipe(
            v.string(),
            v.description(
              'Explains why a pull request was declined. This field is only applicable to pull requests in rejected state.',
            ),
          ),
          created_on: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The ISO8601 timestamp the request was created.'),
          ),
          updated_on: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The ISO8601 timestamp the request was last updated.'),
          ),
          reviewers: v.pipe(
            v.array(AccountSchema),
            v.description(
              "The list of users that were added as reviewers on this pull request when it was created. For performance reasons, the API only includes this list on a pull request's `self` URL.",
            ),
          ),
          participants: v.pipe(
            v.array(ParticipantSchema),
            v.description(
              "        The list of users that are collaborating on this pull request.\n        Collaborators are user that:\n\n        * are added to the pull request as a reviewer (part of the reviewers\n          list)\n        * are not explicit reviewers, but have commented on the pull request\n        * are not explicit reviewers, but have approved the pull request\n\n        Each user is wrapped in an object that indicates the user's role and\n        whether they have approved the pull request. For performance reasons,\n        the API only returns this list when an API requests a pull request by\n        id.\n        ",
            ),
          ),
          draft: v.pipe(
            v.boolean(),
            v.description('A boolean flag indicating whether the pull request is a draft.'),
          ),
          queued: v.pipe(
            v.boolean(),
            v.description('A boolean flag indicating whether the pull request is queued'),
          ),
        }),
      ),
      v.description('A pull request object.'),
    ),
  ]),
  v.metadata({ ref: 'pullrequest' }),
)

export type Pullrequest = v.InferOutput<typeof PullrequestSchema>

export const MergeQueuePullrequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.literal('queued_pullrequest'),
        status: v.picklist([
          'QUEUED',
          'PROCESSING',
          'AWAITING_MERGE',
          'MERGE_IN_PROGRESS',
          'REMOVING',
          'UNKNOWN',
        ]),
        rank: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The one-based position of the pullrequest in the merge queue.'),
        ),
        queued_on: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        last_activity_on: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        merge_queue: MergeQueueReferenceSchema,
        pipeline: PipelineSchema,
        pullrequest: PullrequestSchema,
      }),
    ),
    v.description('The pullrequest object in a merge queue.'),
  ),
  v.metadata({ ref: 'merge_queue_pullrequest' }),
)

export type MergeQueuePullrequest = v.InferOutput<typeof MergeQueuePullrequestSchema>

export const PaginatedMergeQueuePullrequestsSchema = v.pipe(
  v.partial(
    v.object({
      page: v.pipe(v.number(), v.integer()),
      size: v.pipe(v.number(), v.integer()),
      pagelen: v.pipe(v.number(), v.integer()),
      values: v.array(MergeQueuePullrequestSchema),
    }),
  ),
  v.metadata({ ref: 'paginated_merge_queue_pullrequests' }),
)

export type PaginatedMergeQueuePullrequests = v.InferOutput<
  typeof PaginatedMergeQueuePullrequestsSchema
>

export const PaginatedPullrequestsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        values: v.pipe(
          v.array(PullrequestSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of pullrequests.'),
  ),
  v.metadata({ ref: 'paginated_pullrequests' }),
)

export type PaginatedPullrequests = v.InferOutput<typeof PaginatedPullrequestsSchema>

export const BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchemaSchema = v.pipe(
  v.strictObject({ permission: v.picklist(['read', 'write', 'create-repo', 'admin']) }),
  v.metadata({ ref: 'bitbucket.apps.permissions.serializers.ProjectPermissionUpdateSchema' }),
)

export type BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchema = v.InferOutput<
  typeof BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchemaSchema
>

export const BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchemaSchema = v.pipe(
  v.strictObject({ permission: v.picklist(['read', 'write', 'admin']) }),
  v.metadata({ ref: 'bitbucket.apps.permissions.serializers.RepoPermissionUpdateSchema' }),
)

export type BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchema = v.InferOutput<
  typeof BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchemaSchema
>

export const PullrequestMergeabilityCheckSchema = v.pipe(
  v.pipe(
    v.looseObject({
      type: v.picklist([
        'pullrequest_state_check',
        'current_user_permission_check',
        'git_mergeability_check',
        'standard_merge_check',
        'custom_pre_merge_check',
        'custom_on_merge_check',
        'merge_queue_check',
      ]),
      status: v.pipe(
        v.picklist(['PASSED', 'FAILED', 'PENDING', 'SKIPPED', 'UNKNOWN']),
        v.description(
          'Whether this check passed. `UNKNOWN` means the check could not be evaluated; it does not establish that the pull request is mergeable.',
        ),
      ),
      required: v.pipe(
        v.boolean(),
        v.description('Whether this check must pass for the pull request to be mergeable.'),
      ),
      blocking: v.pipe(
        v.boolean(),
        v.description(
          'Whether this check is currently preventing the pull request from being merged.',
        ),
      ),
    }),
    v.description(
      'A mergeability check. The `type` identifies the concrete check and its additional fields.',
    ),
  ),
  v.metadata({ ref: 'pullrequest_mergeability_check' }),
)

export type PullrequestMergeabilityCheck = v.InferOutput<typeof PullrequestMergeabilityCheckSchema>

export const PullrequestStateCheckSchema = v.pipe(
  v.intersect([
    PullrequestMergeabilityCheckSchema,
    v.pipe(
      v.looseObject({
        type: v.literal('pullrequest_state_check'),
        state: v.pipe(
          v.picklist(['OPEN', 'DRAFT', 'MERGED', 'DECLINED', 'SUPERSEDED', 'UNKNOWN']),
          v.description(
            'The public state of the pull request. Note that a queued pull request is reported as `OPEN` here but as `blocking: true`, since it cannot be merged again while a merge is already in progress.',
          ),
        ),
      }),
      v.description('Whether the pull request is in a mergeable state (open).'),
    ),
  ]),
  v.metadata({ ref: 'pullrequest_state_check' }),
)

export type PullrequestStateCheck = v.InferOutput<typeof PullrequestStateCheckSchema>

export const CurrentUserPermissionCheckSchema = v.pipe(
  v.intersect([
    PullrequestMergeabilityCheckSchema,
    v.pipe(
      v.looseObject({ type: v.literal('current_user_permission_check') }),
      v.description(
        "Whether the requesting user has write access to the destination repository, is allowed to merge into the destination branch under any branch restrictions, and that the pull request's source repository still exists.",
      ),
    ),
  ]),
  v.metadata({ ref: 'current_user_permission_check' }),
)

export type CurrentUserPermissionCheck = v.InferOutput<typeof CurrentUserPermissionCheckSchema>

export const GitMergeabilityCheckSchema = v.pipe(
  v.intersect([
    PullrequestMergeabilityCheckSchema,
    v.pipe(
      v.looseObject({
        type: v.literal('git_mergeability_check'),
        reason: v.optional(
          v.pipe(
            v.picklist(['clean', 'conflicts', 'merge_impossible']),
            v.description(
              "Present when `status` is `PASSED` or `FAILED`: the Git-level outcome for the selected source and destination heads. Omitted when `status` is `UNKNOWN` (Bitbucket could not evaluate Git mergeability, e.g. due to a timeout); this doesn't imply the pull request is conflict-free.",
            ),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "Present when this check is blocking: `{'details': {'href': '...'}}`, linking to this pull request's `conflicts` endpoint.",
            ),
          ),
        ),
      }),
      v.description("The Git-level evaluation of the pull request's source and destination heads."),
    ),
  ]),
  v.metadata({ ref: 'git_mergeability_check' }),
)

export type GitMergeabilityCheck = v.InferOutput<typeof GitMergeabilityCheckSchema>

export const StandardMergeCheckSchema = v.pipe(
  v.intersect([
    PullrequestMergeabilityCheckSchema,
    v.pipe(
      v.looseObject({
        type: v.literal('standard_merge_check'),
        required: v.pipe(
          v.boolean(),
          v.description(
            'Whether merge-check enforcement is currently active for the pull request (a repository-wide setting), not a property of the individual check.',
          ),
        ),
        blocking: v.pipe(
          v.boolean(),
          v.description(
            'Whether this check is currently preventing the pull request from being merged.',
          ),
        ),
        check: v.pipe(
          v.any(),
          v.description(
            "Identifies which branch-restriction-backed check this is, as `{'type': 'standard_merge_check_definition', 'kind': '...'}`. See `check.kind` in the endpoint documentation for the full list of supported kinds.",
          ),
        ),
        requirement: v.pipe(
          v.any(),
          v.description(
            "The configured threshold for this check, keyed by a check.kind-specific field name (e.g. `{'minimum_approvals': 2}`). The shape varies per `check.kind`.",
          ),
        ),
        observed: v.pipe(
          v.any(),
          v.description(
            "The current observed value for this check, keyed by a check.kind-specific field name (e.g. `{'approval_count': 1}`). The shape varies per `check.kind`.",
          ),
        ),
      }),
      v.description(
        "One per configured branch/merge restriction that applies to this pull request, identified by its `check.kind` (e.g. `minimum_approvals`, `minimum_successful_builds`, `resolved_tasks`). A restriction that isn't configured for this pull request is omitted entirely rather than reported as passing.",
      ),
    ),
  ]),
  v.metadata({ ref: 'standard_merge_check' }),
)

export type StandardMergeCheck = v.InferOutput<typeof StandardMergeCheckSchema>

export const CustomMergeCheckSchema = v.pipe(
  v.intersect([
    PullrequestMergeabilityCheckSchema,
    v.pipe(
      v.looseObject({
        type: v.picklist(['custom_pre_merge_check', 'custom_on_merge_check']),
        check: v.pipe(
          v.any(),
          v.description(
            "Identifies which custom check this is, as `{'type': 'custom_merge_check_definition', 'id': '...', 'name': '...'}`, where `id` is the ARI of the custom check extension.",
          ),
        ),
        uuid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Present when a persisted result exists: the persisted custom check result UUID. Omitted for on-merge checks known but not yet triggered.',
            ),
          ),
        ),
        message: v.optional(
          v.pipe(
            v.string(),
            v.description('Present when the custom check provides one; omitted when absent.'),
          ),
        ),
      }),
      v.description(
        "One per configured custom merge check, if the workspace has activated custom merge checks - omitted entirely otherwise. `type` is `custom_pre_merge_check` for a persisted result of a check that already ran before the merge action, or `custom_on_merge_check` for a check that runs as part of the merge action itself (which may be known but not yet triggered). This endpoint never triggers or retries a custom check, it only reports results. If custom checks are activated but their results cannot currently be retrieved, the whole request fails with `500` instead of omitting them or fabricating a placeholder - merging already requires custom checks to be retrievable, so this endpoint can't accurately report mergeability either.",
      ),
    ),
  ]),
  v.metadata({ ref: 'custom_merge_check' }),
)

export type CustomMergeCheck = v.InferOutput<typeof CustomMergeCheckSchema>

export const CustomPreMergeCheckSchema = v.pipe(
  v.intersect([
    CustomMergeCheckSchema,
    v.pipe(
      v.looseObject({ type: v.literal('custom_pre_merge_check') }),
      v.description('The persisted result of a custom check that ran before the merge action.'),
    ),
  ]),
  v.metadata({ ref: 'custom_pre_merge_check' }),
)

export type CustomPreMergeCheck = v.InferOutput<typeof CustomPreMergeCheckSchema>

export const CustomOnMergeCheckSchema = v.pipe(
  v.intersect([
    CustomMergeCheckSchema,
    v.pipe(
      v.looseObject({ type: v.literal('custom_on_merge_check') }),
      v.description(
        'A custom check that runs as part of the merge action and may not have been triggered yet.',
      ),
    ),
  ]),
  v.metadata({ ref: 'custom_on_merge_check' }),
)

export type CustomOnMergeCheck = v.InferOutput<typeof CustomOnMergeCheckSchema>

export const MergeQueueCheckSchema = v.pipe(
  v.intersect([
    PullrequestMergeabilityCheckSchema,
    v.pipe(
      v.looseObject({
        type: v.literal('merge_queue_check'),
        required: v.pipe(
          v.boolean(),
          v.description('Whether the destination branch currently requires queueing.'),
        ),
        blocking: v.pipe(
          v.boolean(),
          v.description(
            'Whether this check is currently preventing the pull request from being merged.',
          ),
        ),
        queued: v.pipe(
          v.boolean(),
          v.description(
            'Whether the pull request is already queued, according to its current lifecycle state.',
          ),
        ),
        merge_queue: MergeQueueSchema,
      }),
      v.description(
        'Whether the destination branch requires queueing and its merge queue accepts pull requests. Only `DRAINING` and `SUSPENDED` queues block entry; `INACTIVE` queues do not require queueing. Omitted when no queue is configured for the destination branch, or when no queue is required and the pull request is not already queued. A failed queue configuration read fails the whole request with `500`.',
      ),
    ),
  ]),
  v.metadata({ ref: 'merge_queue_check' }),
)

export type MergeQueueCheck = v.InferOutput<typeof MergeQueueCheckSchema>

export const PullrequestMergeabilityChecksSchema = v.pipe(
  v.pipe(
    v.strictObject({
      size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
      values: v.pipe(v.array(PullrequestMergeabilityCheckSchema), v.minLength(0)),
    }),
    v.description(
      'The collection of checks that determine whether the specified pull request can be merged. Every check has a `type` identifying its shape - see `pullrequest_state_check`, `current_user_permission_check`, `git_mergeability_check`, `standard_merge_check`, `custom_merge_check`, and `merge_queue_check` for what each type covers.',
    ),
  ),
  v.metadata({ ref: 'pullrequest_mergeability_checks' }),
)

export type PullrequestMergeabilityChecks = v.InferOutput<
  typeof PullrequestMergeabilityChecksSchema
>

type CommentType = v.InferOutput<typeof ObjectSchema> & {
  id?: number | undefined
  created_on?: string | undefined
  updated_on?: string | undefined
  content?:
    | {
        raw?: string | undefined
        markup?: 'markdown' | 'creole' | 'plaintext' | undefined
        html?: string | undefined
      }
    | undefined
  user?: v.InferOutput<typeof AccountSchema> | undefined
  deleted?: boolean | undefined
  parent?: CommentType | undefined
  inline?:
    | {
        from?: number | undefined
        to?: number | undefined
        start_from?: number | undefined
        start_to?: number | undefined
        path: string
      }
    | undefined
  links?:
    | {
        self?: { href?: string | undefined; name?: string | undefined } | undefined
        html?: { href?: string | undefined; name?: string | undefined } | undefined
        code?: { href?: string | undefined; name?: string | undefined } | undefined
      }
    | undefined
}

export const CommentSchema: v.GenericSchema<CommentType> = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          id: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          created_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updated_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          content: v.partial(
            v.strictObject({
              raw: v.pipe(v.string(), v.description('The text as it was typed by a user.')),
              markup: v.pipe(
                v.picklist(['markdown', 'creole', 'plaintext']),
                v.description(
                  'The type of markup language the raw content is to be interpreted in.',
                ),
              ),
              html: v.pipe(v.string(), v.description("The user's content rendered as HTML.")),
            }),
          ),
          user: AccountSchema,
          deleted: v.boolean(),
          parent: v.lazy(() => CommentSchema),
          inline: v.strictObject({
            from: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1)),
                v.description(
                  "The comment's anchor line in the old version of the file. If the comment is a multi-line comment, this is the ending line number in the old version of the file.",
                ),
              ),
            ),
            to: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1)),
                v.description(
                  "The comment's anchor line in the new version of the file. If the comment is a multi-line comment, this is the ending line number in the new version of the file.",
                ),
              ),
            ),
            start_from: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1)),
                v.description(
                  'The starting line number in the old version of the file, if the comment is a multi-line comment. This is null otherwise.',
                ),
              ),
            ),
            start_to: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1)),
                v.description(
                  'The starting line number in the new version of the file, if the comment is a multi-line comment. This is null otherwise.',
                ),
              ),
            ),
            path: v.pipe(
              v.string(),
              v.description('The path of the file this comment is anchored to.'),
            ),
          }),
          links: v.partial(
            v.strictObject({
              self: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              html: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              code: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
        }),
      ),
      v.description(
        'The base type for all comments. This type should be considered abstract. Each of the "commentable" resources defines its own subtypes (e.g. `issue_comment`).',
      ),
    ),
  ]),
  v.metadata({ ref: 'comment' }),
)

export type Comment = v.InferOutput<typeof CommentSchema>

export const PullrequestTaskCreateSchema = v.pipe(
  v.pipe(
    v.strictObject({
      content: v.pipe(
        v.strictObject({ raw: v.pipe(v.string(), v.description('The task contents')) }),
        v.description('task raw content'),
      ),
      comment: v.optional(CommentSchema),
      pending: v.optional(v.boolean()),
    }),
    v.description('A pullrequest task create'),
  ),
  v.metadata({ ref: 'pullrequest_task_create' }),
)

export type PullrequestTaskCreate = v.InferOutput<typeof PullrequestTaskCreateSchema>

export const PullrequestTaskUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        content: v.pipe(
          v.strictObject({ raw: v.pipe(v.string(), v.description('The task contents')) }),
          v.description('task raw content'),
        ),
        state: v.picklist(['RESOLVED', 'UNRESOLVED']),
      }),
    ),
    v.description('A pullrequest task update'),
  ),
  v.metadata({ ref: 'pullrequest_task_update' }),
)

export type PullrequestTaskUpdate = v.InferOutput<typeof PullrequestTaskUpdateSchema>

export const TaskSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      created_on: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      updated_on: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      state: v.picklist(['RESOLVED', 'UNRESOLVED']),
      content: v.partial(
        v.strictObject({
          raw: v.pipe(v.string(), v.description('The text as it was typed by a user.')),
          markup: v.pipe(
            v.picklist(['markdown', 'creole', 'plaintext']),
            v.description('The type of markup language the raw content is to be interpreted in.'),
          ),
          html: v.pipe(v.string(), v.description("The user's content rendered as HTML.")),
        }),
      ),
      creator: AccountSchema,
      pending: v.optional(v.boolean()),
      resolved_on: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The ISO8601 timestamp for when the task was resolved.'),
        ),
      ),
      resolved_by: v.optional(AccountSchema),
    }),
    v.description('A task object.'),
  ),
  v.metadata({ ref: 'task' }),
)

export type Task = v.InferOutput<typeof TaskSchema>

export const ErrorSchema = v.pipe(
  v.pipe(
    v.looseObject({
      type: v.string(),
      error: v.optional(
        v.strictObject({
          message: v.string(),
          detail: v.optional(v.string()),
          data: v.optional(
            v.pipe(
              v.partial(v.looseObject({})),
              v.description('Optional structured data that is endpoint-specific.'),
            ),
          ),
        }),
      ),
    }),
    v.description(
      "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
    ),
  ),
  v.metadata({ ref: 'error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const PaginatedAccountsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        values: v.pipe(
          v.array(AccountSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of accounts.'),
  ),
  v.metadata({ ref: 'paginated_accounts' }),
)

export type PaginatedAccounts = v.InferOutput<typeof PaginatedAccountsSchema>

export const PaginatedRepositoriesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        values: v.pipe(
          v.array(RepositorySchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of repositories.'),
  ),
  v.metadata({ ref: 'paginated_repositories' }),
)

export type PaginatedRepositories = v.InferOutput<typeof PaginatedRepositoriesSchema>

export const RepositoryInheritanceStateSchema = v.pipe(
  v.pipe(
    v.looseObject({ type: v.string(), override_settings: v.optional(v.object({})) }),
    v.description("A json object representing the repository's inheritance state values"),
  ),
  v.metadata({ ref: 'repository_inheritance_state' }),
)

export type RepositoryInheritanceState = v.InferOutput<typeof RepositoryInheritanceStateSchema>

export const ProjectBranchingModelSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          branch_types: v.pipe(
            v.pipe(
              v.array(
                v.strictObject({
                  kind: v.pipe(
                    v.picklist(['feature', 'bugfix', 'release', 'hotfix']),
                    v.description('The kind of branch.'),
                  ),
                  prefix: v.pipe(
                    v.string(),
                    v.description(
                      'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The prefix must be a valid prefix for a branch and must always exist. It cannot be blank, empty or `null`.',
                    ),
                  ),
                }),
              ),
              v.minLength(0),
              v.maxLength(4),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The active branch types.'),
          ),
          development: v.strictObject({
            name: v.pipe(
              v.string(),
              v.description(
                'Name of the target branch. If inherited by a repository, it will default to the main branch if the specified branch does not exist.',
              ),
            ),
            use_mainbranch: v.pipe(
              v.boolean(),
              v.description(
                'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
              ),
            ),
          }),
          production: v.strictObject({
            name: v.pipe(
              v.string(),
              v.description(
                'Name of the target branch. If inherited by a repository, it will default to the main branch if the specified branch does not exist.',
              ),
            ),
            use_mainbranch: v.pipe(
              v.boolean(),
              v.description(
                'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
              ),
            ),
          }),
        }),
      ),
      v.description("A project's branching model"),
    ),
  ]),
  v.metadata({ ref: 'project_branching_model' }),
)

export type ProjectBranchingModel = v.InferOutput<typeof ProjectBranchingModelSchema>

export const BranchingModelSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          branch_types: v.pipe(
            v.pipe(
              v.array(
                v.strictObject({
                  kind: v.pipe(
                    v.picklist(['feature', 'bugfix', 'release', 'hotfix']),
                    v.description('The kind of branch.'),
                  ),
                  prefix: v.pipe(
                    v.string(),
                    v.description(
                      'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The prefix must be a valid prefix for a branch and must always exist. It cannot be blank, empty or `null`.',
                    ),
                  ),
                }),
              ),
              v.minLength(0),
              v.maxLength(4),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The active branch types.'),
          ),
          development: v.strictObject({
            branch: v.optional(BranchSchema),
            name: v.pipe(
              v.string(),
              v.description(
                'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
              ),
            ),
            use_mainbranch: v.pipe(
              v.boolean(),
              v.description(
                'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
              ),
            ),
          }),
          production: v.strictObject({
            branch: v.optional(BranchSchema),
            name: v.pipe(
              v.string(),
              v.description(
                'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
              ),
            ),
            use_mainbranch: v.pipe(
              v.boolean(),
              v.description(
                'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
              ),
            ),
          }),
        }),
      ),
      v.description("A repository's branching model"),
    ),
  ]),
  v.metadata({ ref: 'branching_model' }),
)

export type BranchingModel = v.InferOutput<typeof BranchingModelSchema>

export const BranchingModelSettingsSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          links: v.partial(
            v.strictObject({
              self: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
          branch_types: v.pipe(
            v.array(
              v.strictObject({
                enabled: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether the branch type is enabled or not. A disabled branch type may contain an invalid `prefix`.',
                    ),
                  ),
                ),
                kind: v.pipe(
                  v.picklist(['feature', 'bugfix', 'release', 'hotfix']),
                  v.description('The kind of the branch type.'),
                ),
                prefix: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The `prefix` of an enabled branch type must be a valid branch prefix.Additionally, it cannot be blank, empty or `null`. The `prefix` for a disabled branch type can be empty or invalid.',
                    ),
                  ),
                ),
              }),
            ),
            v.minLength(0),
            v.maxLength(4),
            v.check((input) => new Set(input).size === input.length),
          ),
          development: v.partial(
            v.strictObject({
              is_valid: v.pipe(
                v.boolean(),
                v.description(
                  'Indicates if the configured branch is valid, that is, if the configured branch actually exists currently. Is always `true` when `use_mainbranch` is `true` (even if the main branch does not exist). This field is read-only. This field is ignored when updating/creating settings.',
                ),
              ),
              name: v.pipe(
                v.string(),
                v.description(
                  'The configured branch. It must be `null` when `use_mainbranch` is `true`. Otherwise it must be a non-empty value. It is possible for the configured branch to not exist (e.g. it was deleted after the settings are set). In this case `is_valid` will be `false`. The branch must exist when updating/setting the `name` or an error will occur.',
                ),
              ),
              use_mainbranch: v.pipe(
                v.boolean(),
                v.description(
                  'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`). When `true` the `name` must be `null` or not provided. When `false` the `name` must contain a non-empty branch name.',
                ),
              ),
            }),
          ),
          production: v.partial(
            v.strictObject({
              is_valid: v.pipe(
                v.boolean(),
                v.description(
                  'Indicates if the configured branch is valid, that is, if the configured branch actually exists currently. Is always `true` when `use_mainbranch` is `true` (even if the main branch does not exist). This field is read-only. This field is ignored when updating/creating settings.',
                ),
              ),
              name: v.pipe(
                v.string(),
                v.description(
                  'The configured branch. It must be `null` when `use_mainbranch` is `true`. Otherwise it must be a non-empty value. It is possible for the configured branch to not exist (e.g. it was deleted after the settings are set). In this case `is_valid` will be `false`. The branch must exist when updating/setting the `name` or an error will occur.',
                ),
              ),
              use_mainbranch: v.pipe(
                v.boolean(),
                v.description(
                  'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`). When `true` the `name` must be `null` or not provided. When `false` the `name` must contain a non-empty branch name.',
                ),
              ),
              enabled: v.pipe(v.boolean(), v.description('Indicates if branch is enabled or not.')),
            }),
          ),
        }),
      ),
      v.description("A repository's branching model settings"),
    ),
  ]),
  v.metadata({ ref: 'branching_model_settings' }),
)

export type BranchingModelSettings = v.InferOutput<typeof BranchingModelSettingsSchema>

export const EffectiveRepoBranchingModelSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          branch_types: v.pipe(
            v.pipe(
              v.array(
                v.strictObject({
                  kind: v.pipe(
                    v.picklist(['feature', 'bugfix', 'release', 'hotfix']),
                    v.description('The kind of branch.'),
                  ),
                  prefix: v.pipe(
                    v.string(),
                    v.description(
                      'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The prefix must be a valid prefix for a branch and must always exist. It cannot be blank, empty or `null`.',
                    ),
                  ),
                }),
              ),
              v.minLength(0),
              v.maxLength(4),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The active branch types.'),
          ),
          development: v.strictObject({
            branch: v.optional(BranchSchema),
            name: v.pipe(
              v.string(),
              v.description(
                'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
              ),
            ),
            use_mainbranch: v.pipe(
              v.boolean(),
              v.description(
                'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
              ),
            ),
          }),
          production: v.strictObject({
            branch: v.optional(BranchSchema),
            name: v.pipe(
              v.string(),
              v.description(
                'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
              ),
            ),
            use_mainbranch: v.pipe(
              v.boolean(),
              v.description(
                'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
              ),
            ),
          }),
        }),
      ),
      v.description("A repository's effective branching model"),
    ),
  ]),
  v.metadata({ ref: 'effective_repo_branching_model' }),
)

export type EffectiveRepoBranchingModel = v.InferOutput<typeof EffectiveRepoBranchingModelSchema>

export const WorkspaceSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          links: v.partial(
            v.strictObject({
              avatar: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              html: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              members: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              owners: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              projects: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              repositories: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              snippets: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              self: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
          uuid: v.pipe(v.string(), v.description("The workspace's immutable id.")),
          name: v.pipe(v.string(), v.description('The name of the workspace.')),
          slug: v.pipe(
            v.string(),
            v.description('The short label that identifies this workspace.'),
          ),
          is_private: v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether the workspace is publicly accessible, or whether it is\nprivate to the members and consequently only visible to members.',
            ),
          ),
          is_personal: v.pipe(
            v.boolean(),
            v.description('Indicates whether the workspace belongs to an individual user.'),
          ),
          enforced_signed_commits: v.pipe(
            v.boolean(),
            v.description(
              'Whether signed commits are required for this workspace:\n\n- true when enforcement is enabled at the workspace level, even if the workspace is no longer on a\n  Premium plan. Signed commits are only enforced on a Premium plan;\n- otherwise false.',
            ),
          ),
          is_privacy_enforced: v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether the workspace enforces private content, or whether it allows public content.',
            ),
          ),
          forking_mode: v.pipe(
            v.picklist(['allow_forks', 'internal_only']),
            v.description(
              'Controls the rules for forking repositories within this workspace.\n\n* **allow_forks**: unrestricted forking\n* **internal_only**: prevents forking of private repositories outside the workspace or to public repositories\n',
            ),
          ),
          created_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updated_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
      v.description(
        'A Bitbucket workspace.\n            Workspaces are used to organize repositories.',
      ),
    ),
  ]),
  v.metadata({ ref: 'workspace' }),
)

export type Workspace = v.InferOutput<typeof WorkspaceSchema>

export const GroupSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          links: v.partial(
            v.strictObject({
              self: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              html: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
          owner: AccountSchema,
          workspace: WorkspaceSchema,
          name: v.string(),
          slug: v.pipe(
            v.string(),
            v.description(
              'The "sluggified" version of the group\'s name. This contains only ASCII\ncharacters and can therefore be slightly different than the name',
            ),
          ),
          full_slug: v.pipe(
            v.string(),
            v.description(
              "The concatenation of the workspace's slug and the group's slug,\nseparated with a colon (e.g. `acme:developers`)\n",
            ),
          ),
        }),
      ),
      v.description('A group object'),
    ),
  ]),
  v.metadata({ ref: 'group' }),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const BranchrestrictionSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.looseObject({
        links: v.optional(
          v.partial(
            v.strictObject({
              self: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description("The branch restriction status' id."),
          ),
        ),
        kind: v.pipe(
          v.picklist([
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
          ]),
          v.description('The type of restriction that is being applied.'),
        ),
        branch_match_kind: v.pipe(
          v.picklist(['branching_model', 'glob']),
          v.description(
            'Indicates how the restriction is matched against a branch. The default is `glob`.',
          ),
        ),
        branch_type: v.optional(
          v.pipe(
            v.picklist(['feature', 'bugfix', 'release', 'hotfix', 'development', 'production']),
            v.description(
              'Apply the restriction to branches of this type. Active when `branch_match_kind` is `branching_model`. The branch type will be calculated using the branching model configured for the repository.',
            ),
          ),
        ),
        pattern: v.pipe(
          v.string(),
          v.description(
            'Apply the restriction to branches that match this pattern. Active when `branch_match_kind` is `glob`. Will be empty when `branch_match_kind` is `branching_model`.',
          ),
        ),
        pipelines_source_branches: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of source branch names allowed to push back to the restricted branch. Used in conjunction with pipeline-based restrictions.',
            ),
          ),
        ),
        value: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Value with kind-specific semantics:\n\n* `require_approvals_to_merge` uses it to require a minimum number of approvals on a PR.\n\n* `require_default_reviewer_approvals_to_merge` uses it to require a minimum number of approvals from default reviewers on a PR.\n\n* `require_passing_builds_to_merge` uses it to require a minimum number of passing builds.\n\n* `require_commits_behind` uses it to require the current branch is up to a maximum number of commits behind it destination.',
            ),
          ),
        ),
        users: v.optional(v.pipe(v.array(AccountSchema), v.minLength(0))),
        groups: v.optional(v.pipe(v.array(GroupSchema), v.minLength(0))),
      }),
      v.description('A branch restriction rule.'),
    ),
  ]),
  v.metadata({ ref: 'branchrestriction' }),
)

export type Branchrestriction = v.InferOutput<typeof BranchrestrictionSchema>

export const PaginatedBranchrestrictionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        values: v.pipe(
          v.array(BranchrestrictionSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of branch restriction rules.'),
  ),
  v.metadata({ ref: 'paginated_branchrestrictions' }),
)

export type PaginatedBranchrestrictions = v.InferOutput<typeof PaginatedBranchrestrictionsSchema>

export const CommitstatusSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.looseObject({
        links: v.optional(
          v.partial(
            v.strictObject({
              self: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              commit: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
        ),
        key: v.pipe(
          v.string(),
          v.description(
            'An identifier for the status that\'s unique to\n        its type (current "build" is the only supported type) and the vendor,\n        e.g. BB-DEPLOY',
          ),
        ),
        refname: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '\nThe name of the ref that pointed to this commit at the time the status\nobject was created. Note that this the ref may since have moved off of\nthe commit. This optional field can be useful for build systems whose\nbuild triggers and configuration are branch-dependent (e.g. a Pipeline\nbuild).\nIt is legitimate for this field to not be set, or even apply (e.g. a\nstatic linting job).',
            ),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A URL linking back to the vendor or build system, for providing more information about whatever process produced this status. Accepts context variables `repository` and `commit` that Bitbucket will evaluate at runtime whenever at runtime. For example, one could use https://foo.com/builds/{repository.full_name} which Bitbucket will turn into https://foo.com/builds/foo/bar at render time.',
            ),
          ),
        ),
        state: v.pipe(
          v.picklist(['FAILED', 'INPROGRESS', 'STOPPED', 'SUCCESSFUL']),
          v.description('Provides some indication of the status of this commit'),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('An identifier for the build itself, e.g. BB-DEPLOY-1')),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A description of the build (e.g. "Unit tests in Bamboo")'),
          ),
        ),
        created_on: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updated_on: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
      v.description('A commit status object.'),
    ),
  ]),
  v.metadata({ ref: 'commitstatus' }),
)

export type Commitstatus = v.InferOutput<typeof CommitstatusSchema>

export const PaginatedCommitstatusesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        values: v.pipe(
          v.array(CommitstatusSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of commit status objects.'),
  ),
  v.metadata({ ref: 'paginated_commitstatuses' }),
)

export type PaginatedCommitstatuses = v.InferOutput<typeof PaginatedCommitstatusesSchema>

export const ProjectGroupPermissionSchema = v.pipe(
  v.pipe(
    v.looseObject({
      type: v.string(),
      links: v.optional(
        v.partial(
          v.strictObject({
            self: v.pipe(
              v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
              v.description('A link to a resource related to this object.'),
            ),
          }),
        ),
      ),
      permission: v.optional(v.picklist(['read', 'write', 'create-repo', 'admin', 'none'])),
      group: v.optional(GroupSchema),
      project: v.optional(ProjectSchema),
    }),
    v.description("A group's permission for a given project."),
  ),
  v.metadata({ ref: 'project_group_permission' }),
)

export type ProjectGroupPermission = v.InferOutput<typeof ProjectGroupPermissionSchema>

export const RepositoryGroupPermissionSchema = v.pipe(
  v.pipe(
    v.looseObject({
      type: v.string(),
      links: v.optional(
        v.partial(
          v.strictObject({
            self: v.pipe(
              v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
              v.description('A link to a resource related to this object.'),
            ),
          }),
        ),
      ),
      permission: v.optional(v.picklist(['read', 'write', 'admin', 'none'])),
      group: v.optional(GroupSchema),
      repository: v.optional(RepositorySchema),
    }),
    v.description("A group's permission for a given repository."),
  ),
  v.metadata({ ref: 'repository_group_permission' }),
)

export type RepositoryGroupPermission = v.InferOutput<typeof RepositoryGroupPermissionSchema>

export const PaginatedProjectGroupPermissionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        values: v.pipe(
          v.array(ProjectGroupPermissionSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of project group permissions.'),
  ),
  v.metadata({ ref: 'paginated_project_group_permissions' }),
)

export type PaginatedProjectGroupPermissions = v.InferOutput<
  typeof PaginatedProjectGroupPermissionsSchema
>

export const UserLinksSchema = v.pipe(
  v.intersect([
    AccountLinksSchema,
    v.pipe(
      v.partial(v.looseObject({ self: LinkSchema, html: LinkSchema, repositories: LinkSchema })),
      v.description('Links related to a User.'),
    ),
  ]),
  v.metadata({ ref: 'user_links' }),
)

export type UserLinks = v.InferOutput<typeof UserLinksSchema>

export const UserSchema = v.pipe(
  v.intersect([
    AccountSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          links: UserLinksSchema,
          account_id: v.pipe(v.string(), v.description("The user's Atlassian account ID.")),
          account_status: v.pipe(
            v.string(),
            v.description(
              'The status of the account. Currently the only possible value is "active", but more values may be added in the future.',
            ),
          ),
          has_2fa_enabled: v.boolean(),
          nickname: v.pipe(
            v.string(),
            v.description(
              'Account name defined by the owner. Should be used instead of the "username" field. Note that "nickname" cannot be used in place of "username" in URLs and queries, as "nickname" is not guaranteed to be unique.',
            ),
          ),
          is_staff: v.boolean(),
        }),
      ),
      v.description('A user object.'),
    ),
  ]),
  v.metadata({ ref: 'user' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const ProjectUserPermissionSchema = v.pipe(
  v.pipe(
    v.looseObject({
      type: v.string(),
      links: v.optional(
        v.partial(
          v.strictObject({
            self: v.pipe(
              v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
              v.description('A link to a resource related to this object.'),
            ),
          }),
        ),
      ),
      permission: v.optional(v.picklist(['read', 'write', 'create-repo', 'admin', 'none'])),
      user: v.optional(UserSchema),
      project: v.optional(ProjectSchema),
    }),
    v.description("A user's direct permission for a given project."),
  ),
  v.metadata({ ref: 'project_user_permission' }),
)

export type ProjectUserPermission = v.InferOutput<typeof ProjectUserPermissionSchema>

export const PaginatedProjectUserPermissionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        values: v.pipe(
          v.array(ProjectUserPermissionSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of project user permissions.'),
  ),
  v.metadata({ ref: 'paginated_project_user_permissions' }),
)

export type PaginatedProjectUserPermissions = v.InferOutput<
  typeof PaginatedProjectUserPermissionsSchema
>

export const PaginatedRepositoryGroupPermissionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        values: v.pipe(
          v.array(RepositoryGroupPermissionSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of repository group permissions.'),
  ),
  v.metadata({ ref: 'paginated_repository_group_permissions' }),
)

export type PaginatedRepositoryGroupPermissions = v.InferOutput<
  typeof PaginatedRepositoryGroupPermissionsSchema
>

export const RepositoryPermissionSchema = v.pipe(
  v.pipe(
    v.looseObject({
      type: v.string(),
      permission: v.optional(v.picklist(['read', 'write', 'admin', 'none'])),
      user: v.optional(UserSchema),
      repository: v.optional(RepositorySchema),
    }),
    v.description("A user's permission for a given repository."),
  ),
  v.metadata({ ref: 'repository_permission' }),
)

export type RepositoryPermission = v.InferOutput<typeof RepositoryPermissionSchema>

export const PaginatedRepositoryPermissionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        values: v.pipe(
          v.array(RepositoryPermissionSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of repository permissions.'),
  ),
  v.metadata({ ref: 'paginated_repository_permissions' }),
)

export type PaginatedRepositoryPermissions = v.InferOutput<
  typeof PaginatedRepositoryPermissionsSchema
>

export const RepositoryUserPermissionSchema = v.pipe(
  v.pipe(
    v.looseObject({
      type: v.string(),
      permission: v.optional(v.picklist(['read', 'write', 'admin', 'none'])),
      user: v.optional(UserSchema),
      repository: v.optional(RepositorySchema),
      links: v.optional(
        v.partial(
          v.strictObject({
            self: v.pipe(
              v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
              v.description('A link to a resource related to this object.'),
            ),
          }),
        ),
      ),
    }),
    v.description("A user's direct permission for a given repository."),
  ),
  v.metadata({ ref: 'repository_user_permission' }),
)

export type RepositoryUserPermission = v.InferOutput<typeof RepositoryUserPermissionSchema>

export const PaginatedRepositoryUserPermissionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        values: v.pipe(
          v.array(RepositoryUserPermissionSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of repository user permissions.'),
  ),
  v.metadata({ ref: 'paginated_repository_user_permissions' }),
)

export type PaginatedRepositoryUserPermissions = v.InferOutput<
  typeof PaginatedRepositoryUserPermissionsSchema
>

export const PaginatedProjectsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        values: v.pipe(
          v.array(ProjectSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of projects'),
  ),
  v.metadata({ ref: 'paginated_projects' }),
)

export type PaginatedProjects = v.InferOutput<typeof PaginatedProjectsSchema>

export const CommentResolutionSchema = v.pipe(
  v.pipe(
    v.looseObject({
      type: v.string(),
      user: v.optional(AccountSchema),
      created_on: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The ISO8601 timestamp the resolution was created.'),
        ),
      ),
    }),
    v.description('The resolution object for a Comment.'),
  ),
  v.metadata({ ref: 'comment_resolution' }),
)

export type CommentResolution = v.InferOutput<typeof CommentResolutionSchema>

export const DefaultReviewerAndTypeSchema = v.pipe(
  v.pipe(
    v.looseObject({
      type: v.string(),
      reviewer_type: v.optional(v.string()),
      user: v.optional(UserSchema),
    }),
    v.description('Object containing a user that is a default reviewer and the type of reviewer'),
  ),
  v.metadata({ ref: 'default_reviewer_and_type' }),
)

export type DefaultReviewerAndType = v.InferOutput<typeof DefaultReviewerAndTypeSchema>

export const PaginatedDefaultReviewerAndTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        values: v.pipe(
          v.array(DefaultReviewerAndTypeSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of default reviewers with reviewer type.'),
  ),
  v.metadata({ ref: 'paginated_default_reviewer_and_type' }),
)

export type PaginatedDefaultReviewerAndType = v.InferOutput<
  typeof PaginatedDefaultReviewerAndTypeSchema
>

export const PullrequestCommentSchema = v.pipe(
  v.intersect([
    CommentSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          pullrequest: PullrequestSchema,
          resolution: CommentResolutionSchema,
          pending: v.boolean(),
        }),
      ),
      v.description('A pullrequest comment.'),
    ),
  ]),
  v.metadata({ ref: 'pullrequest_comment' }),
)

export type PullrequestComment = v.InferOutput<typeof PullrequestCommentSchema>

export const PaginatedPullrequestCommentsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        values: v.pipe(
          v.array(PullrequestCommentSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of pullrequest comments.'),
  ),
  v.metadata({ ref: 'paginated_pullrequest_comments' }),
)

export type PaginatedPullrequestComments = v.InferOutput<typeof PaginatedPullrequestCommentsSchema>

export const PullrequestTaskSchema = v.pipe(
  v.intersect([
    TaskSchema,
    v.pipe(
      v.partial(
        v.strictObject({
          links: v.partial(
            v.strictObject({
              self: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              html: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
        }),
      ),
      v.description('A pull request task.'),
    ),
  ]),
  v.metadata({ ref: 'pullrequest_task' }),
)

export type PullrequestTask = v.InferOutput<typeof PullrequestTaskSchema>

export const PullrequestCommentTaskSchema = v.pipe(
  v.intersect([
    PullrequestTaskSchema,
    v.pipe(
      v.partial(v.strictObject({ comment: CommentSchema })),
      v.description('A pullrequest comment task'),
    ),
  ]),
  v.metadata({ ref: 'pullrequest_comment_task' }),
)

export type PullrequestCommentTask = v.InferOutput<typeof PullrequestCommentTaskSchema>

export const PaginatedTasksSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        values: v.pipe(
          v.array(PullrequestCommentTaskSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of tasks.'),
  ),
  v.metadata({ ref: 'paginated_tasks' }),
)

export type PaginatedTasks = v.InferOutput<typeof PaginatedTasksSchema>

export const PullrequestMergeParametersSchema = v.pipe(
  v.pipe(
    v.looseObject({
      type: v.string(),
      message: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The commit message that will be used on the resulting commit. Note that the size of the message is limited to 128 KiB.',
          ),
        ),
      ),
      close_source_branch: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether the source branch should be deleted. If this is not provided, we fallback to the value used when the pull request was created, which defaults to False',
          ),
        ),
      ),
      merge_strategy: v.pipe(
        v.optional(
          v.picklist([
            'merge_commit',
            'squash',
            'fast_forward',
            'squash_fast_forward',
            'rebase_fast_forward',
            'rebase_merge',
          ]),
          'merge_commit',
        ),
        v.description('The merge strategy that will be used to merge the pull request.'),
      ),
    }),
    v.description('The metadata that describes a pull request merge.'),
  ),
  v.metadata({ ref: 'pullrequest_merge_parameters' }),
)

export type PullrequestMergeParameters = v.InferOutput<typeof PullrequestMergeParametersSchema>

export const FileConflictSchema = v.pipe(
  v.pipe(
    v.looseObject({
      type: v.string(),
      path: v.optional(v.string()),
      scenario: v.optional(
        v.picklist([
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
      message: v.optional(v.string()),
    }),
    v.description('A file conflict object.'),
  ),
  v.metadata({ ref: 'file_conflict' }),
)

export type FileConflict = v.InferOutput<typeof FileConflictSchema>

export const PaginatedFileConflictsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        values: v.pipe(
          v.array(FileConflictSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of file conflicts.'),
  ),
  v.metadata({ ref: 'paginated_file_conflicts' }),
)

export type PaginatedFileConflicts = v.InferOutput<typeof PaginatedFileConflictsSchema>

export const PaginatedChangesetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        values: v.pipe(
          v.array(BaseCommitSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of commits.'),
  ),
  v.metadata({ ref: 'paginated_changeset' }),
)

export type PaginatedChangeset = v.InferOutput<typeof PaginatedChangesetSchema>

export const CommitCommentSchema = v.pipe(
  v.intersect([
    CommentSchema,
    v.pipe(v.partial(v.looseObject({ commit: CommitSchema })), v.description('A commit comment.')),
  ]),
  v.metadata({ ref: 'commit_comment' }),
)

export type CommitComment = v.InferOutput<typeof CommitCommentSchema>

export const PaginatedCommitCommentsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        values: v.pipe(
          v.array(CommitCommentSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of commit comments.'),
  ),
  v.metadata({ ref: 'paginated_commit_comments' }),
)

export type PaginatedCommitComments = v.InferOutput<typeof PaginatedCommitCommentsSchema>

export const CommitFileSchema = v.pipe(
  v.pipe(
    v.looseObject({
      type: v.string(),
      path: v.optional(v.pipe(v.string(), v.description('The path in the repository'))),
      commit: v.optional(CommitSchema),
      attributes: v.optional(v.picklist(['link', 'executable', 'subrepository', 'binary', 'lfs'])),
      escaped_path: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The escaped version of the path as it appears in a diff. If the path does not require escaping this will be the same as path.',
          ),
        ),
      ),
    }),
    v.description('A file object, representing a file at a commit in a repository'),
  ),
  v.metadata({ ref: 'commit_file' }),
)

export type CommitFile = v.InferOutput<typeof CommitFileSchema>

export const DiffstatSchema = v.pipe(
  v.pipe(
    v.looseObject({
      type: v.string(),
      status: v.optional(v.picklist(['added', 'removed', 'modified', 'renamed'])),
      lines_added: v.optional(v.pipe(v.number(), v.integer())),
      lines_removed: v.optional(v.pipe(v.number(), v.integer())),
      old: v.optional(CommitFileSchema),
      new: v.optional(CommitFileSchema),
    }),
    v.description(
      'A diffstat object that includes a summary of changes made to a file between two commits.',
    ),
  ),
  v.metadata({ ref: 'diffstat' }),
)

export type Diffstat = v.InferOutput<typeof DiffstatSchema>

export const PaginatedDiffstatsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 500 with 5000 being the maximum allowed value.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        values: v.pipe(
          v.array(DiffstatSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of diffstats.'),
  ),
  v.metadata({ ref: 'paginated_diffstats' }),
)

export type PaginatedDiffstats = v.InferOutput<typeof PaginatedDiffstatsSchema>

export const PaginatedFilesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        values: v.pipe(
          v.array(CommitFileSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of commit_file objects.'),
  ),
  v.metadata({ ref: 'paginated_files' }),
)

export type PaginatedFiles = v.InferOutput<typeof PaginatedFilesSchema>

export const PaginatedRefsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        values: v.pipe(
          v.array(RefSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of refs.'),
  ),
  v.metadata({ ref: 'paginated_refs' }),
)

export type PaginatedRefs = v.InferOutput<typeof PaginatedRefsSchema>

export const TreeentrySchema = v.pipe(
  v.pipe(
    v.looseObject({
      type: v.string(),
      path: v.optional(v.pipe(v.string(), v.description('The path in the repository'))),
      commit: v.optional(CommitSchema),
    }),
    v.description(
      "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
    ),
  ),
  v.metadata({ ref: 'treeentry' }),
)

export type Treeentry = v.InferOutput<typeof TreeentrySchema>

export const PaginatedTreeentriesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        values: v.pipe(
          v.array(TreeentrySchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of commit_file and/or commit_directory objects.'),
  ),
  v.metadata({ ref: 'paginated_treeentries' }),
)

export type PaginatedTreeentries = v.InferOutput<typeof PaginatedTreeentriesSchema>

export const SnippetSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          id: v.pipe(v.number(), v.integer(), v.minValue(0)),
          title: v.string(),
          scm: v.pipe(v.literal('git'), v.description('The DVCS used to store the snippet.')),
          created_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updated_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          owner: AccountSchema,
          creator: AccountSchema,
          is_private: v.boolean(),
        }),
      ),
      v.description('A snippet object.'),
    ),
  ]),
  v.metadata({ ref: 'snippet' }),
)

export type Snippet = v.InferOutput<typeof SnippetSchema>

export const SnippetCommitSchema = v.pipe(
  v.intersect([
    BaseCommitSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          links: v.partial(
            v.strictObject({
              self: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              html: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              diff: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
          snippet: SnippetSchema,
        }),
      ),
      v.description(''),
    ),
  ]),
  v.metadata({ ref: 'snippet_commit' }),
)

export type SnippetCommit = v.InferOutput<typeof SnippetCommitSchema>

export const PaginatedSnippetCommitSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        values: v.pipe(v.array(SnippetCommitSchema), v.minLength(0)),
      }),
    ),
    v.description('A paginated list of snippet commits.'),
  ),
  v.metadata({ ref: 'paginated_snippet_commit' }),
)

export type PaginatedSnippetCommit = v.InferOutput<typeof PaginatedSnippetCommitSchema>

export const SnippetCommentSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          links: v.partial(
            v.strictObject({
              self: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              html: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
          snippet: SnippetSchema,
        }),
      ),
      v.description('A comment on a snippet.'),
    ),
  ]),
  v.metadata({ ref: 'snippet_comment' }),
)

export type SnippetComment = v.InferOutput<typeof SnippetCommentSchema>

export const PaginatedSnippetCommentsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        values: v.pipe(
          v.array(SnippetCommentSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of snippet comments.'),
  ),
  v.metadata({ ref: 'paginated_snippet_comments' }),
)

export type PaginatedSnippetComments = v.InferOutput<typeof PaginatedSnippetCommentsSchema>

export const PaginatedSnippetsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        values: v.pipe(
          v.array(SnippetSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of snippets.'),
  ),
  v.metadata({ ref: 'paginated_snippets' }),
)

export type PaginatedSnippets = v.InferOutput<typeof PaginatedSnippetsSchema>

export const DeployKeySchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          key: v.pipe(v.string(), v.description('The deploy key value.')),
          repository: RepositorySchema,
          comment: v.pipe(
            v.string(),
            v.description('The comment parsed from the deploy key (if present)'),
          ),
          label: v.pipe(v.string(), v.description('The user-defined label for the deploy key')),
          added_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          last_used: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          links: v.partial(
            v.strictObject({
              self: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
          owner: AccountSchema,
        }),
      ),
      v.description('Represents deploy key for a repository.'),
    ),
  ]),
  v.metadata({ ref: 'deploy_key' }),
)

export type DeployKey = v.InferOutput<typeof DeployKeySchema>

type GPGAccountKeyType = v.InferOutput<typeof ObjectSchema> & {
  owner?: v.InferOutput<typeof AccountSchema> | undefined
  key?: string | undefined
  key_id?: string | undefined
  fingerprint?: string | undefined
  parent_fingerprint?: string | undefined
  name?: string | undefined
  expires_on?: string | undefined
  created_on?: string | undefined
  added_on?: string | undefined
  last_used?: string | undefined
  subkeys?: GPGAccountKeyType[] | undefined
  links?:
    | { self?: { href?: string | undefined; name?: string | undefined } | undefined }
    | undefined
}

export const GPGAccountKeySchema: v.GenericSchema<GPGAccountKeyType> = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          owner: AccountSchema,
          key: v.pipe(v.string(), v.description('The GPG key value in X format.')),
          key_id: v.pipe(v.string(), v.description('The unique identifier for the GPG key')),
          fingerprint: v.pipe(v.string(), v.description('The GPG key fingerprint.')),
          parent_fingerprint: v.pipe(
            v.string(),
            v.description(
              'The fingerprint of the parent key. This value is null unless the current key is a subkey.',
            ),
          ),
          name: v.pipe(v.string(), v.description('The user-defined label for the GPG key')),
          expires_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          created_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          added_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          last_used: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          subkeys: v.pipe(
            v.array(v.lazy(() => GPGAccountKeySchema)),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
          links: v.partial(
            v.strictObject({
              self: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
        }),
      ),
      v.description('Represents a GPG public key for a user.'),
    ),
  ]),
  v.metadata({ ref: 'GPG_account_key' }),
)

export type GPGAccountKey = v.InferOutput<typeof GPGAccountKeySchema>

export const PaginatedDeployKeysSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        values: v.pipe(
          v.array(DeployKeySchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of deploy keys.'),
  ),
  v.metadata({ ref: 'paginated_deploy_keys' }),
)

export type PaginatedDeployKeys = v.InferOutput<typeof PaginatedDeployKeysSchema>

export const PaginatedGpgUserKeysSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        values: v.pipe(
          v.array(GPGAccountKeySchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of GPG keys.'),
  ),
  v.metadata({ ref: 'paginated_gpg_user_keys' }),
)

export type PaginatedGpgUserKeys = v.InferOutput<typeof PaginatedGpgUserKeysSchema>

export const ProjectDeployKeySchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          key: v.pipe(v.string(), v.description('The deploy key value.')),
          project: ProjectSchema,
          comment: v.pipe(
            v.string(),
            v.description('The comment parsed from the deploy key (if present)'),
          ),
          label: v.pipe(v.string(), v.description('The user-defined label for the deploy key')),
          added_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          last_used: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          links: v.partial(
            v.strictObject({
              self: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
          created_by: AccountSchema,
        }),
      ),
      v.description('Represents deploy key for a project.'),
    ),
  ]),
  v.metadata({ ref: 'project_deploy_key' }),
)

export type ProjectDeployKey = v.InferOutput<typeof ProjectDeployKeySchema>

export const PaginatedProjectDeployKeysSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        values: v.pipe(
          v.array(ProjectDeployKeySchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of project deploy keys.'),
  ),
  v.metadata({ ref: 'paginated_project_deploy_keys' }),
)

export type PaginatedProjectDeployKeys = v.InferOutput<typeof PaginatedProjectDeployKeysSchema>

export const SshKeySchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          uuid: v.pipe(v.string(), v.description("The SSH key's immutable ID.")),
          key: v.pipe(v.string(), v.description('The SSH public key value in OpenSSH format.')),
          comment: v.pipe(
            v.string(),
            v.description('The comment parsed from the SSH key (if present)'),
          ),
          label: v.pipe(v.string(), v.description('The user-defined label for the SSH key')),
          created_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          last_used: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          links: v.partial(
            v.strictObject({
              self: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
        }),
      ),
      v.description('Base type for representing SSH public keys.'),
    ),
  ]),
  v.metadata({ ref: 'ssh_key' }),
)

export type SshKey = v.InferOutput<typeof SshKeySchema>

export const SshAccountKeySchema = v.pipe(
  v.intersect([
    SshKeySchema,
    v.pipe(
      v.partial(
        v.looseObject({
          owner: AccountSchema,
          expires_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          fingerprint: v.pipe(
            v.string(),
            v.description('The SSH key fingerprint in SHA-256 format.'),
          ),
        }),
      ),
      v.description('Represents an SSH public key for a user.'),
    ),
  ]),
  v.metadata({ ref: 'ssh_account_key' }),
)

export type SshAccountKey = v.InferOutput<typeof SshAccountKeySchema>

export const PaginatedSshUserKeysSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        values: v.pipe(
          v.array(SshAccountKeySchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of SSH keys.'),
  ),
  v.metadata({ ref: 'paginated_ssh_user_keys' }),
)

export type PaginatedSshUserKeys = v.InferOutput<typeof PaginatedSshUserKeysSchema>

export const WorkspaceBaseSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          links: v.partial(
            v.strictObject({
              avatar: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              self: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
          uuid: v.pipe(v.string(), v.description("The workspace's immutable id.")),
          slug: v.pipe(
            v.string(),
            v.description('The short label that identifies this workspace.'),
          ),
        }),
      ),
      v.description(
        'A Bitbucket workspace.\n            Workspaces are used to organize repositories.',
      ),
    ),
  ]),
  v.metadata({ ref: 'workspace_base' }),
)

export type WorkspaceBase = v.InferOutput<typeof WorkspaceBaseSchema>

export const WorkspaceAccessSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          administrator: v.pipe(
            v.boolean(),
            v.description(
              'The permission level the user has for the workspace. True if the user is an administrator, otherwise False.',
            ),
          ),
          workspace: WorkspaceBaseSchema,
        }),
      ),
      v.description('A Bitbucket workspace permission for a user.'),
    ),
  ]),
  v.metadata({ ref: 'workspace_access' }),
)

export type WorkspaceAccess = v.InferOutput<typeof WorkspaceAccessSchema>

export const PaginatedWorkspaceAccessSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        values: v.pipe(
          v.array(WorkspaceAccessSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of workspace permissions.'),
  ),
  v.metadata({ ref: 'paginated_workspace_access' }),
)

export type PaginatedWorkspaceAccess = v.InferOutput<typeof PaginatedWorkspaceAccessSchema>

export const WorkspaceMembershipSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          links: v.partial(
            v.strictObject({
              self: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
          user: AccountSchema,
          workspace: WorkspaceSchema,
        }),
      ),
      v.description('A Bitbucket workspace membership.\n            Links a user to a workspace.'),
    ),
  ]),
  v.metadata({ ref: 'workspace_membership' }),
)

export type WorkspaceMembership = v.InferOutput<typeof WorkspaceMembershipSchema>

export const PaginatedWorkspaceMembershipsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        values: v.pipe(
          v.array(WorkspaceMembershipSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of workspace memberships.'),
  ),
  v.metadata({ ref: 'paginated_workspace_memberships' }),
)

export type PaginatedWorkspaceMemberships = v.InferOutput<
  typeof PaginatedWorkspaceMembershipsSchema
>

export const AppUserSchema = v.pipe(
  v.intersect([
    AccountSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          account_id: v.pipe(v.string(), v.description("The user's Atlassian account ID.")),
          account_status: v.pipe(
            v.string(),
            v.description(
              'The status of the account. Currently the only possible value is "active", but more values may be added in the future.',
            ),
          ),
          kind: v.pipe(v.string(), v.description('The kind of App User.')),
        }),
      ),
      v.description('An app user object.'),
    ),
  ]),
  v.metadata({ ref: 'app_user' }),
)

export type AppUser = v.InferOutput<typeof AppUserSchema>

export const PaginatedBranchesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        values: v.pipe(
          v.array(BranchSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of branches.'),
  ),
  v.metadata({ ref: 'paginated_branches' }),
)

export type PaginatedBranches = v.InferOutput<typeof PaginatedBranchesSchema>

export const TagSchema = v.pipe(
  v.intersect([
    RefSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          message: v.pipe(
            v.string(),
            v.description('The message associated with the tag, if available.'),
          ),
          date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date that the tag was created, if available'),
          ),
          tagger: AuthorSchema,
        }),
      ),
      v.description('A tag object, representing a tag in a repository.'),
    ),
  ]),
  v.metadata({ ref: 'tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const PaginatedTagsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        values: v.pipe(
          v.array(TagSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of tags.'),
  ),
  v.metadata({ ref: 'paginated_tags' }),
)

export type PaginatedTags = v.InferOutput<typeof PaginatedTagsSchema>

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
      schema: resolver(BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchemaSchema),
    },
  },
  description: 'The permission to grant',
  required: true,
}
export const ApplicationPropertyRequestBody = {
  content: { 'application/json': { schema: resolver(ApplicationPropertySchema) } },
  description: 'The application property to create or update.',
  required: true,
}
export const PipelineVariableRequestBody = {
  content: { 'application/json': { schema: resolver(PipelineVariableSchema) } },
  description: 'The updated variable.',
  required: true,
}
export const SnippetRequestBody = {
  content: { 'application/json': { schema: resolver(SnippetSchema) } },
  description: 'The new snippet object.',
  required: true,
}
export const BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchemaRequestBody = {
  content: {
    'application/json': {
      schema: resolver(BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchemaSchema),
    },
  },
  description: 'The permission to grant',
  required: true,
}
export const PipelineVariable2RequestBody = {
  content: { 'application/json': { schema: resolver(PipelineVariableSchema) } },
  description: 'The variable to create.',
}
export const ProjectRequestBody = {
  content: { 'application/json': { schema: resolver(ProjectSchema) } },
  required: true,
}
