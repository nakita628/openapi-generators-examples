import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ObjectSchema = Schema.Struct({ type: Schema.String })
  .annotate({
    description:
      "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
  })
  .annotate({ identifier: 'object' })

export type Object = Schema.Schema.Type<typeof ObjectSchema>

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
    created_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    display_name: Schema.optionalKey(Schema.String),
    links: Schema.optionalKey(AccountLinksSchema),
    username: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_\-]+$/))),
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

export const ApplicationPropertySchema = Schema.Struct({
  _attributes: Schema.optionalKey(Schema.Array(Schema.Literals(['public', 'read_only']))),
})
  .annotate({
    description:
      'An application property. It is a caller defined JSON object that Bitbucket will store and return. \nThe `_attributes` field at its top level can be used to control who is allowed to read and update the property. \nThe keys of the JSON object must match an allowed pattern. For details, \nsee [Application properties](/cloud/bitbucket/application-properties/).\n',
  })
  .annotate({ identifier: 'application_property' })

export type ApplicationProperty = Schema.Schema.Type<typeof ApplicationPropertySchema>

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

type BaseCommitType = Schema.Schema.Type<typeof ObjectSchema> & {
  author?: Schema.Schema.Type<typeof AuthorSchema>
  date?: string
  hash?: string
  message?: string
  parents?: readonly BaseCommitType[]
  summary?: { html?: string; markup?: 'markdown' | 'creole' | 'plaintext'; raw?: string }
}

export const BaseCommitSchema: Schema.Codec<BaseCommitType, unknown> = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    author: Schema.optionalKey(AuthorSchema),
    date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    hash: Schema.optionalKey(Schema.String.check(Schema.isPattern(/[0-9a-f]{7,}?/))),
    message: Schema.optionalKey(Schema.String),
    parents: Schema.optionalKey(
      Schema.Array(Schema.suspend(() => BaseCommitSchema)).check(Schema.isMinLength(0)),
    ),
    summary: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          html: Schema.optionalKey(
            Schema.String.annotate({ description: "The user's content rendered as HTML." }),
          ),
          markup: Schema.optionalKey(
            Schema.Literals(['markdown', 'creole', 'plaintext']).annotate({
              description: 'The type of markup language the raw content is to be interpreted in.',
            }),
          ),
          raw: Schema.optionalKey(
            Schema.String.annotate({ description: 'The text as it was typed by a user.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['html', 'markup', 'raw'].includes(key)),
        ),
      ),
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

export const ParticipantSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    approved: Schema.optionalKey(Schema.Boolean),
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
    role: Schema.optionalKey(Schema.Literals(['PARTICIPANT', 'REVIEWER'])),
    state: Schema.optionalKey(Schema.NullOr(Schema.Literals(['approved', 'changes_requested']))),
    user: Schema.optionalKey(AccountSchema),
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

export const TeamLinksSchema = (() => {
  const M0 = AccountLinksSchema
  const M1 = Schema.Struct({
    html: Schema.optionalKey(LinkSchema),
    members: Schema.optionalKey(LinkSchema),
    projects: Schema.optionalKey(LinkSchema),
    repositories: Schema.optionalKey(LinkSchema),
    self: Schema.optionalKey(LinkSchema),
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
    created_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    description: Schema.optionalKey(Schema.String),
    has_publicly_visible_repos: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '\nIndicates whether the project contains publicly visible repositories.\nNote that private projects cannot contain public repositories.',
      }),
    ),
    is_private: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '\nIndicates whether the project is publicly accessible, or whether it is\nprivate to the team and consequently only visible to team members.\nNote that private projects cannot contain public repositories.',
      }),
    ),
    key: Schema.optionalKey(Schema.String.annotate({ description: "The project's key." })),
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
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['avatar', 'html'].includes(key)),
        ),
      ),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the project.' })),
    owner: Schema.optionalKey(TeamSchema),
    updated_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    uuid: Schema.optionalKey(
      Schema.String.annotate({ description: "The project's immutable id." }),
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

type BranchType = Schema.Schema.Type<typeof RefSchema> & {
  default_merge_strategy?: string
  merge_strategies?: readonly ('merge_commit' | 'squash' | 'fast_forward')[]
}

export const BranchSchema: Schema.Codec<BranchType, unknown> = (() => {
  const M0 = Schema.suspend(() => RefSchema)
  const M1 = Schema.Struct({
    default_merge_strategy: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The default merge strategy for pull requests targeting this branch.',
      }),
    ),
    merge_strategies: Schema.optionalKey(
      Schema.Array(Schema.Literals(['merge_commit', 'squash', 'fast_forward'])).annotate({
        description: 'Available merge strategies for pull requests targeting this branch.',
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
  links?: {
    commits?: { href?: string; name?: string }
    html?: { href?: string; name?: string }
    self?: { href?: string; name?: string }
  }
  name?: string
  target?: Schema.Schema.Type<typeof CommitSchema>
  type: string
}

export const RefSchema: Schema.Codec<RefType, unknown> = Schema.Struct({
  links: Schema.optionalKey(
    Schema.StructWithRest(
      Schema.Struct({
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
        Object.keys(input).every((key) => ['commits', 'html', 'self'].includes(key)),
      ),
    ),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the ref.' })),
  target: Schema.optionalKey(Schema.suspend(() => CommitSchema)),
  type: Schema.String,
})
  .annotate({ description: 'A ref object, representing a branch or tag in a repository.' })
  .annotate({ identifier: 'ref' })

export type Ref = Schema.Schema.Type<typeof RefSchema>

type CommitType = Schema.Schema.Type<typeof BaseCommitSchema> & {
  participants?: readonly Schema.Schema.Type<typeof ParticipantSchema>[]
  repository?: Schema.Schema.Type<typeof RepositorySchema>
}

export const CommitSchema: Schema.Codec<CommitType, unknown> = (() => {
  const M0 = BaseCommitSchema
  const M1 = Schema.Struct({
    participants: Schema.optionalKey(Schema.Array(ParticipantSchema).check(Schema.isMinLength(0))),
    repository: Schema.optionalKey(Schema.suspend(() => RepositorySchema)),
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
  created_on?: string
  description?: string
  fork_policy?: 'allow_forks' | 'no_public_forks' | 'no_forks'
  full_name?: string
  has_issues?: boolean
  has_wiki?: boolean
  is_private?: boolean
  language?: string
  links?: {
    avatar?: { href?: string; name?: string }
    clone?: readonly { href?: string; name?: string }[]
    commits?: { href?: string; name?: string }
    downloads?: { href?: string; name?: string }
    forks?: { href?: string; name?: string }
    hooks?: { href?: string; name?: string }
    html?: { href?: string; name?: string }
    pullrequests?: { href?: string; name?: string }
    self?: { href?: string; name?: string }
    watchers?: { href?: string; name?: string }
  }
  mainbranch?: Schema.Schema.Type<typeof BranchSchema>
  name?: string
  owner?: Schema.Schema.Type<typeof AccountSchema>
  parent?: RepositoryType
  project?: Schema.Schema.Type<typeof ProjectSchema>
  scm?: 'git'
  size?: number
  updated_on?: string
  uuid?: string
}

export const RepositorySchema: Schema.Codec<RepositoryType, unknown> = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    created_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    description: Schema.optionalKey(Schema.String),
    fork_policy: Schema.optionalKey(
      Schema.Literals(['allow_forks', 'no_public_forks', 'no_forks']).annotate({
        description:
          '\nControls the rules for forking this repository.\n\n* **allow_forks**: unrestricted forking\n* **no_public_forks**: restrict forking to private forks (forks cannot\n  be made public later)\n* **no_forks**: deny all forking\n',
      }),
    ),
    full_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The concatenation of the repository owner\'s username and the slugified name, e.g. "evzijst/interruptingcow". This is the same string used in Bitbucket URLs.',
      }),
    ),
    has_issues: Schema.optionalKey(Schema.Boolean),
    has_wiki: Schema.optionalKey(Schema.Boolean),
    is_private: Schema.optionalKey(Schema.Boolean),
    language: Schema.optionalKey(Schema.String),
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
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'avatar',
              'clone',
              'commits',
              'downloads',
              'forks',
              'hooks',
              'html',
              'pullrequests',
              'self',
              'watchers',
            ].includes(key),
          ),
        ),
      ),
    ),
    mainbranch: Schema.optionalKey(Schema.suspend(() => BranchSchema)),
    name: Schema.optionalKey(Schema.String),
    owner: Schema.optionalKey(AccountSchema),
    parent: Schema.optionalKey(Schema.suspend(() => RepositorySchema)),
    project: Schema.optionalKey(ProjectSchema),
    scm: Schema.optionalKey(Schema.Literal('git')),
    size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    updated_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    uuid: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The repository's immutable id. This can be used as a substitute for the slug segment in URLs. Doing this guarantees your URLs will survive renaming of the repository by its owner, or even transfer of the repository to a different user.",
      }),
    ),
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
    production: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Indicates if branch is enabled or not.' }),
          ),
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
          Object.keys(input).every((key) =>
            ['enabled', 'is_valid', 'name', 'use_mainbranch'].includes(key),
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

export const WorkspaceSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    created_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    is_private: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the workspace is publicly accessible, or whether it is\nprivate to the members and consequently only visible to members.',
      }),
    ),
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
              'self',
              'snippets',
            ].includes(key),
          ),
        ),
      ),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the workspace.' })),
    slug: Schema.optionalKey(
      Schema.String.annotate({ description: 'The short label that identifies this workspace.' }),
    ),
    updated_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    uuid: Schema.optionalKey(
      Schema.String.annotate({ description: "The workspace's immutable id." }),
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
    full_slug: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The concatenation of the workspace's slug and the group's slug,\nseparated with a colon (e.g. `acme:developers`)\n",
      }),
    ),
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
          Object.keys(input).every((key) => ['html', 'self'].includes(key)),
        ),
      ),
    ),
    name: Schema.optionalKey(Schema.String),
    owner: Schema.optionalKey(AccountSchema),
    slug: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The "sluggified" version of the group\'s name. This contains only ASCII\ncharacters and can therefore be slightly different than the name',
      }),
    ),
    workspace: Schema.optionalKey(WorkspaceSchema),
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
    groups: Schema.optionalKey(Schema.Array(GroupSchema).check(Schema.isMinLength(0))),
    users: Schema.optionalKey(Schema.Array(AccountSchema).check(Schema.isMinLength(0))),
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

type CommentType = Schema.Schema.Type<typeof ObjectSchema> & {
  content?: { html?: string; markup?: 'markdown' | 'creole' | 'plaintext'; raw?: string }
  created_on?: string
  deleted?: boolean
  id?: number
  inline?: { from?: number; path: string; to?: number }
  links?: {
    code?: { href?: string; name?: string }
    html?: { href?: string; name?: string }
    self?: { href?: string; name?: string }
  }
  parent?: CommentType
  updated_on?: string
  user?: Schema.Schema.Type<typeof AccountSchema>
}

export const CommentSchema: Schema.Codec<CommentType, unknown> = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    content: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          html: Schema.optionalKey(
            Schema.String.annotate({ description: "The user's content rendered as HTML." }),
          ),
          markup: Schema.optionalKey(
            Schema.Literals(['markdown', 'creole', 'plaintext']).annotate({
              description: 'The type of markup language the raw content is to be interpreted in.',
            }),
          ),
          raw: Schema.optionalKey(
            Schema.String.annotate({ description: 'The text as it was typed by a user.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['html', 'markup', 'raw'].includes(key)),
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
    deleted: Schema.optionalKey(Schema.Boolean),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    inline: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description: "The comment's anchor line in the old version of the file.",
            }),
          ),
          path: Schema.String.annotate({
            description: 'The path of the file this comment is anchored to.',
          }),
          to: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description:
                "The comment's anchor line in the new version of the file. If the 'from' line is also provided, this value will be removed.",
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['from', 'path', 'to'].includes(key)),
        ),
      ),
    ),
    links: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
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
          Object.keys(input).every((key) => ['code', 'html', 'self'].includes(key)),
        ),
      ),
    ),
    parent: Schema.optionalKey(Schema.suspend(() => CommentSchema)),
    updated_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    user: Schema.optionalKey(AccountSchema),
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

export const CommitFileSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Literals(['link', 'executable', 'subrepository', 'binary', 'lfs']),
  ),
  commit: Schema.optionalKey(CommitSchema),
  escaped_path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The escaped version of the path as it appears in a diff. If the path does not require escaping this will be the same as path.',
    }),
  ),
  path: Schema.optionalKey(Schema.String.annotate({ description: 'The path in the repository' })),
  type: Schema.String,
})
  .annotate({ description: 'A file object, representing a file at a commit in a repository' })
  .annotate({ identifier: 'commit_file' })

export type CommitFile = Schema.Schema.Type<typeof CommitFileSchema>

export const CommitstatusSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    created_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A description of the build (e.g. "Unit tests in Bamboo")',
      }),
    ),
    key: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'An identifier for the status that\'s unique to\n        its type (current "build" is the only supported type) and the vendor,\n        e.g. BB-DEPLOY',
      }),
    ),
    links: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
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
          Object.keys(input).every((key) => ['commit', 'self'].includes(key)),
        ),
      ),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'An identifier for the build itself, e.g. BB-DEPLOY-1',
      }),
    ),
    refname: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '\nThe name of the ref that pointed to this commit at the time the status\nobject was created. Note that this the ref may since have moved off of\nthe commit. This optional field can be useful for build systems whose\nbuild triggers and configuration are branch-dependent (e.g. a Pipeline\nbuild).\nIt is legitimate for this field to not be set, or even apply (e.g. a\nstatic linting job).',
      }),
    ),
    state: Schema.optionalKey(
      Schema.Literals(['INPROGRESS', 'SUCCESSFUL', 'STOPPED', 'FAILED']).annotate({
        description: 'Provides some indication of the status of this commit',
      }),
    ),
    updated_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A URL linking back to the vendor or build system, for providing more information about whatever process produced this status. Accepts context variables `repository` and `commit` that Bitbucket will evaluate at runtime whenever at runtime. For example, one could use https://foo.com/builds/{repository.full_name} which Bitbucket will turn into https://foo.com/builds/foo/bar at render time.',
      }),
    ),
    uuid: Schema.optionalKey(Schema.String.annotate({ description: "The commit status' id." })),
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

export const ComponentSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
    name: Schema.optionalKey(Schema.String),
  }).annotate({ description: "A component as defined in a repository's issue tracker." })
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
})().annotate({ identifier: 'component' })

export type Component = Schema.Schema.Type<typeof ComponentSchema>

export const DdevReportSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Unknown.annotate({ description: 'A report for a commit.' })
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
})().annotate({ identifier: 'ddev_report' })

export type DdevReport = Schema.Schema.Type<typeof DdevReportSchema>

export const UserLinksSchema = (() => {
  const M0 = AccountLinksSchema
  const M1 = Schema.Struct({
    html: Schema.optionalKey(LinkSchema),
    repositories: Schema.optionalKey(LinkSchema),
    self: Schema.optionalKey(LinkSchema),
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
    is_staff: Schema.optionalKey(Schema.Boolean),
    links: Schema.optionalKey(UserLinksSchema),
    nickname: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Account name defined by the owner. Should be used instead of the "username" field. Note that "nickname" cannot be used in place of "username" in URLs and queries, as "nickname" is not guaranteed to be unique.',
      }),
    ),
    website: Schema.optionalKey(Schema.String),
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

export const DefaultReviewerAndTypeSchema = Schema.Struct({
  reviewer_type: Schema.optionalKey(Schema.String),
  type: Schema.String,
  user: Schema.optionalKey(UserSchema),
})
  .annotate({
    description: 'Object containing a user that is a default reviewer and the type of reviewer',
  })
  .annotate({ identifier: 'default_reviewer_and_type' })

export type DefaultReviewerAndType = Schema.Schema.Type<typeof DefaultReviewerAndTypeSchema>

export const DeployKeySchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    added_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    comment: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The comment parsed from the deploy key (if present)',
      }),
    ),
    key: Schema.optionalKey(Schema.String.annotate({ description: 'The deploy key value.' })),
    label: Schema.optionalKey(
      Schema.String.annotate({ description: 'The user-defined label for the deploy key' }),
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
    repository: Schema.optionalKey(RepositorySchema),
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

export const DeploymentEnvironmentSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the environment.' }),
    ),
    uuid: Schema.optionalKey(
      Schema.String.annotate({ description: 'The UUID identifying the environment.' }),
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

export const DeploymentReleaseSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    commit: Schema.optionalKey(CommitSchema),
    created_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The timestamp when the release was created.' }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the release.' })),
    url: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'Link to the pipeline that produced the release.',
      }),
    ),
    uuid: Schema.optionalKey(
      Schema.String.annotate({ description: 'The UUID identifying the release.' }),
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
    environment: Schema.optionalKey(DeploymentEnvironmentSchema),
    release: Schema.optionalKey(DeploymentReleaseSchema),
    state: Schema.optionalKey(DeploymentStateSchema),
    uuid: Schema.optionalKey(
      Schema.String.annotate({ description: 'The UUID identifying the deployment.' }),
    ),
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

export const DeploymentEnvironmentLockSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    environmentUuid: Schema.optionalKey(
      Schema.String.annotate({ description: 'The UUID identifying the environment.' }),
    ),
  }).annotate({ description: 'A Bitbucket Deployment Environment Lock.' })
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
})().annotate({ identifier: 'deployment_environment_lock' })

export type DeploymentEnvironmentLock = Schema.Schema.Type<typeof DeploymentEnvironmentLockSchema>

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
    completion_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The timestamp when the deployment completed.' }),
    ),
    deployer: Schema.optionalKey(AccountSchema),
    name: Schema.optionalKey(
      Schema.Literal('COMPLETED').annotate({
        description: 'The name of deployment state (COMPLETED).',
      }),
    ),
    start_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The timestamp when the deployment was started.' }),
    ),
    status: Schema.optionalKey(DeploymentStateCompletedStatusSchema),
    url: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'Link to the deployment result.',
      }),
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

export const DeploymentStateInProgressSchema = (() => {
  const M0 = DeploymentStateSchema
  const M1 = Schema.Struct({
    deployer: Schema.optionalKey(AccountSchema),
    name: Schema.optionalKey(
      Schema.Literal('IN_PROGRESS').annotate({
        description: 'The name of deployment state (IN_PROGRESS).',
      }),
    ),
    start_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The timestamp when the deployment was started.' }),
    ),
    url: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'Link to the deployment result.',
      }),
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

export const DeploymentVariableSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique name of the variable.' }),
    ),
    secured: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If true, this variable will be treated as secured. The value will never be exposed in the logs or the REST API.',
      }),
    ),
    uuid: Schema.optionalKey(
      Schema.String.annotate({ description: 'The UUID identifying the variable.' }),
    ),
    value: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The value of the variable. If the variable is secured, this will be empty.',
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

export const DeploymentsDdevDeploymentEnvironmentSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the environment.' }),
    ),
    uuid: Schema.optionalKey(
      Schema.String.annotate({ description: 'The UUID identifying the environment.' }),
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
})().annotate({ identifier: 'deployments_ddev_deployment_environment' })

export type DeploymentsDdevDeploymentEnvironment = Schema.Schema.Type<
  typeof DeploymentsDdevDeploymentEnvironmentSchema
>

export const DeploymentsDdevDeploymentEnvironmentLockSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    environmentUuid: Schema.optionalKey(
      Schema.String.annotate({ description: 'The UUID identifying the environment.' }),
    ),
  }).annotate({ description: 'A Bitbucket Deployment Environment Lock.' })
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
})().annotate({ identifier: 'deployments_ddev_deployment_environment_lock' })

export type DeploymentsDdevDeploymentEnvironmentLock = Schema.Schema.Type<
  typeof DeploymentsDdevDeploymentEnvironmentLockSchema
>

export const DeploymentsDdevPaginatedEnvironmentsSchema = Schema.Struct({
  next: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Page number of the current results. This is an optional element that is not provided in all responses.',
    }),
  ),
  pagelen: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(DeploymentsDdevDeploymentEnvironmentSchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'The values of the current page.' }),
  ),
})
  .annotate({ description: 'A paged list of environments' })
  .annotate({ identifier: 'deployments_ddev_paginated_environments' })

export type DeploymentsDdevPaginatedEnvironments = Schema.Schema.Type<
  typeof DeploymentsDdevPaginatedEnvironmentsSchema
>

export const DeploymentsStgWestDeploymentEnvironmentSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the environment.' }),
    ),
    uuid: Schema.optionalKey(
      Schema.String.annotate({ description: 'The UUID identifying the environment.' }),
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
})().annotate({ identifier: 'deployments_stg_west_deployment_environment' })

export type DeploymentsStgWestDeploymentEnvironment = Schema.Schema.Type<
  typeof DeploymentsStgWestDeploymentEnvironmentSchema
>

export const DeploymentsStgWestDeploymentEnvironmentLockSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    environmentUuid: Schema.optionalKey(
      Schema.String.annotate({ description: 'The UUID identifying the environment.' }),
    ),
  }).annotate({ description: 'A Bitbucket Deployment Environment Lock.' })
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
})().annotate({ identifier: 'deployments_stg_west_deployment_environment_lock' })

export type DeploymentsStgWestDeploymentEnvironmentLock = Schema.Schema.Type<
  typeof DeploymentsStgWestDeploymentEnvironmentLockSchema
>

export const DeploymentsStgWestPaginatedEnvironmentsSchema = Schema.Struct({
  next: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Page number of the current results. This is an optional element that is not provided in all responses.',
    }),
  ),
  pagelen: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(DeploymentsStgWestDeploymentEnvironmentSchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'The values of the current page.' }),
  ),
})
  .annotate({ description: 'A paged list of environments' })
  .annotate({ identifier: 'deployments_stg_west_paginated_environments' })

export type DeploymentsStgWestPaginatedEnvironments = Schema.Schema.Type<
  typeof DeploymentsStgWestPaginatedEnvironmentsSchema
>

export const DiffstatSchema = Schema.Struct({
  lines_added: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  lines_removed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  new: Schema.optionalKey(CommitFileSchema),
  old: Schema.optionalKey(CommitFileSchema),
  status: Schema.optionalKey(Schema.Literals(['added', 'removed', 'modified', 'renamed'])),
  type: Schema.String,
})
  .annotate({
    description:
      'A diffstat object that includes a summary of changes made to a file between two commits.',
  })
  .annotate({ identifier: 'diffstat' })

export type Diffstat = Schema.Schema.Type<typeof DiffstatSchema>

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

export const ErrorSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: 'Optional structured data that is endpoint-specific.',
          }),
        ),
        detail: Schema.optionalKey(Schema.String),
        message: Schema.String,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['data', 'detail', 'message'].includes(key)),
      ),
    ),
  ),
  type: Schema.String,
})
  .annotate({
    description:
      "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
  })
  .annotate({ identifier: 'error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ExportOptionsSchema = Schema.Struct({
  include_attachments: Schema.optionalKey(Schema.Boolean),
  project_key: Schema.optionalKey(Schema.String),
  project_name: Schema.optionalKey(Schema.String),
  send_email: Schema.optionalKey(Schema.Boolean),
  type: Schema.String,
})
  .annotate({ description: 'Options for issue export.' })
  .annotate({ identifier: 'export_options' })

export type ExportOptions = Schema.Schema.Type<typeof ExportOptionsSchema>

export const HookEventSchema = Schema.StructWithRest(
  Schema.Struct({
    category: Schema.optionalKey(
      Schema.String.annotate({ description: 'The category this event belongs to.' }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'More detailed description of the webhook event type.',
      }),
    ),
    event: Schema.optionalKey(
      Schema.Literals([
        'pullrequest:changes_request_created',
        'pullrequest:rejected',
        'issue:updated',
        'pullrequest:unapproved',
        'pullrequest:comment_deleted',
        'repo:commit_status_updated',
        'pullrequest:changes_request_removed',
        'pullrequest:comment_created',
        'repo:transfer',
        'pullrequest:fulfilled',
        'repo:commit_comment_created',
        'issue:comment_created',
        'project:updated',
        'pullrequest:comment_updated',
        'repo:created',
        'repo:fork',
        'repo:updated',
        'repo:push',
        'pullrequest:approved',
        'repo:deleted',
        'repo:commit_status_created',
        'repo:imported',
        'issue:created',
        'pullrequest:updated',
        'pullrequest:created',
      ]).annotate({ description: 'The event identifier.' }),
    ),
    label: Schema.optionalKey(
      Schema.String.annotate({ description: 'Summary of the webhook event type.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['category', 'description', 'event', 'label'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An event, associated with a resource or subject type.' })
  .annotate({ identifier: 'hook_event' })

export type HookEvent = Schema.Schema.Type<typeof HookEventSchema>

export const MilestoneSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
    name: Schema.optionalKey(Schema.String),
  }).annotate({ description: "A milestone as defined in a repository's issue tracker." })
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
})().annotate({ identifier: 'milestone' })

export type Milestone = Schema.Schema.Type<typeof MilestoneSchema>

export const VersionSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
    name: Schema.optionalKey(Schema.String),
  }).annotate({ description: "A version as defined in a repository's issue tracker." })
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
})().annotate({ identifier: 'version' })

export type Version = Schema.Schema.Type<typeof VersionSchema>

export const IssueSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    assignee: Schema.optionalKey(AccountSchema),
    component: Schema.optionalKey(ComponentSchema),
    content: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          html: Schema.optionalKey(
            Schema.String.annotate({ description: "The user's content rendered as HTML." }),
          ),
          markup: Schema.optionalKey(
            Schema.Literals(['markdown', 'creole', 'plaintext']).annotate({
              description: 'The type of markup language the raw content is to be interpreted in.',
            }),
          ),
          raw: Schema.optionalKey(
            Schema.String.annotate({ description: 'The text as it was typed by a user.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['html', 'markup', 'raw'].includes(key)),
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
    edited_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    kind: Schema.optionalKey(Schema.Literals(['bug', 'enhancement', 'proposal', 'task'])),
    links: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          attachments: Schema.optionalKey(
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
          vote: Schema.optionalKey(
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
          watch: Schema.optionalKey(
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
            ['attachments', 'comments', 'html', 'self', 'vote', 'watch'].includes(key),
          ),
        ),
      ),
    ),
    milestone: Schema.optionalKey(MilestoneSchema),
    priority: Schema.optionalKey(
      Schema.Literals(['trivial', 'minor', 'major', 'critical', 'blocker']),
    ),
    reporter: Schema.optionalKey(AccountSchema),
    repository: Schema.optionalKey(RepositorySchema),
    state: Schema.optionalKey(
      Schema.Literals([
        'new',
        'open',
        'resolved',
        'on hold',
        'invalid',
        'duplicate',
        'wontfix',
        'closed',
      ]),
    ),
    title: Schema.optionalKey(Schema.String),
    updated_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    version: Schema.optionalKey(VersionSchema),
    votes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  }).annotate({ description: 'An issue.' })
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
})().annotate({ identifier: 'issue' })

export type Issue = Schema.Schema.Type<typeof IssueSchema>

export const IssueAttachmentSchema = (() => {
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
    name: Schema.optionalKey(Schema.String),
  }).annotate({
    description:
      "An issue file attachment's meta data. Note this does not contain the file's actual contents.",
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
})().annotate({ identifier: 'issue_attachment' })

export type IssueAttachment = Schema.Schema.Type<typeof IssueAttachmentSchema>

export const IssueChangeSchema = Schema.Struct({
  changes: Schema.optionalKey(
    Schema.StructWithRest(
      Schema.Struct({
        assignee: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              new: Schema.optionalKey(Schema.String),
              old: Schema.optionalKey(Schema.String),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['new', 'old'].includes(key)),
            ),
          ),
        ),
        component: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              new: Schema.optionalKey(Schema.String),
              old: Schema.optionalKey(Schema.String),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['new', 'old'].includes(key)),
            ),
          ),
        ),
        content: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              new: Schema.optionalKey(Schema.String),
              old: Schema.optionalKey(Schema.String),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['new', 'old'].includes(key)),
            ),
          ),
        ),
        kind: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              new: Schema.optionalKey(Schema.String),
              old: Schema.optionalKey(Schema.String),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['new', 'old'].includes(key)),
            ),
          ),
        ),
        milestone: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              new: Schema.optionalKey(Schema.String),
              old: Schema.optionalKey(Schema.String),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['new', 'old'].includes(key)),
            ),
          ),
        ),
        priority: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              new: Schema.optionalKey(Schema.String),
              old: Schema.optionalKey(Schema.String),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['new', 'old'].includes(key)),
            ),
          ),
        ),
        state: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              new: Schema.optionalKey(Schema.String),
              old: Schema.optionalKey(Schema.String),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['new', 'old'].includes(key)),
            ),
          ),
        ),
        title: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              new: Schema.optionalKey(Schema.String),
              old: Schema.optionalKey(Schema.String),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['new', 'old'].includes(key)),
            ),
          ),
        ),
        version: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              new: Schema.optionalKey(Schema.String),
              old: Schema.optionalKey(Schema.String),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['new', 'old'].includes(key)),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'assignee',
            'component',
            'content',
            'kind',
            'milestone',
            'priority',
            'state',
            'title',
            'version',
          ].includes(key),
        ),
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
  issue: Schema.optionalKey(IssueSchema),
  links: Schema.optionalKey(
    Schema.StructWithRest(
      Schema.Struct({
        issue: Schema.optionalKey(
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
        Object.keys(input).every((key) => ['issue', 'self'].includes(key)),
      ),
    ),
  ),
  message: Schema.optionalKey(
    Schema.StructWithRest(
      Schema.Struct({
        html: Schema.optionalKey(
          Schema.String.annotate({ description: "The user's content rendered as HTML." }),
        ),
        markup: Schema.optionalKey(
          Schema.Literals(['markdown', 'creole', 'plaintext']).annotate({
            description: 'The type of markup language the raw content is to be interpreted in.',
          }),
        ),
        raw: Schema.optionalKey(
          Schema.String.annotate({ description: 'The text as it was typed by a user.' }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['html', 'markup', 'raw'].includes(key)),
      ),
    ),
  ),
  name: Schema.optionalKey(Schema.String),
  type: Schema.String,
  user: Schema.optionalKey(AccountSchema),
})
  .annotate({ description: 'An issue change.' })
  .annotate({ identifier: 'issue_change' })

export type IssueChange = Schema.Schema.Type<typeof IssueChangeSchema>

export const IssueCommentSchema = (() => {
  const M0 = CommentSchema
  const M1 = Schema.Struct({ issue: Schema.optionalKey(IssueSchema) }).annotate({
    description: 'A issue comment.',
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
})().annotate({ identifier: 'issue_comment' })

export type IssueComment = Schema.Schema.Type<typeof IssueCommentSchema>

export const IssueJobStatusSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The total number of issues already imported/exported',
      }),
    ),
    pct: Schema.optionalKey(
      Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(100),
      ).annotate({ description: 'The percentage of issues already imported/exported' }),
    ),
    phase: Schema.optionalKey(
      Schema.String.annotate({ description: 'The phase of the import/export job' }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['ACCEPTED', 'STARTED', 'RUNNING', 'FAILURE']).annotate({
        description: 'The status of the import/export job',
      }),
    ),
    total: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The total number of issues being imported/exported',
      }),
    ),
    type: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['count', 'pct', 'phase', 'status', 'total', 'type'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The status of an import or export job' })
  .annotate({ identifier: 'issue_job_status' })

export type IssueJobStatus = Schema.Schema.Type<typeof IssueJobStatusSchema>

export const JiraProjectSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Unknown.annotate({ description: 'A Jira Project.' })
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
})().annotate({ identifier: 'jira_project' })

export type JiraProject = Schema.Schema.Type<typeof JiraProjectSchema>

export const JiraSiteSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Unknown.annotate({ description: 'A Jira Site.' })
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
})().annotate({ identifier: 'jira_site' })

export type JiraSite = Schema.Schema.Type<typeof JiraSiteSchema>

export const PageSchema = Schema.StructWithRest(
  Schema.Struct({
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['next', 'page', 'pagelen', 'previous', 'size'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'page' })

export type Page = Schema.Schema.Type<typeof PageSchema>

export const PaginatedAccountsSchema = Schema.StructWithRest(
  Schema.Struct({
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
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
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of accounts.' })
  .annotate({ identifier: 'paginated_accounts' })

export type PaginatedAccounts = Schema.Schema.Type<typeof PaginatedAccountsSchema>

export const ReportAnnotationSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    annotation_type: Schema.optionalKey(
      Schema.Literals(['VULNERABILITY', 'CODE_SMELL', 'BUG']).annotate({
        description: 'The type of the report.',
      }),
    ),
    created_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The timestamp when the report was created.' }),
    ),
    details: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The details to show to users when clicking on the annotation.',
      }),
    ),
    external_id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ID of the annotation provided by the annotation creator. It can be used to identify the annotation as an alternative to it's generated uuid. It is not used by Bitbucket, but only by the annotation creator for updating or deleting this specific annotation. Needs to be unique.",
      }),
    ),
    line: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'The line number that the annotation should belong to. If no line number is provided, then it will default to 0 and in a pull request it will appear at the top of the file specified by the path field.',
      }),
    ),
    link: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'A URL linking to the annotation in an external tool.',
      }),
    ),
    path: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The path of the file on which this annotation should be placed. This is the path of the file relative to the git repository. If no path is provided, then it will appear in the overview modal on all pull requests where the tip of the branch is the given commit, regardless of which files were modified.',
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
    summary: Schema.optionalKey(
      Schema.String.annotate({ description: 'The message to display to users.' }),
    ),
    updated_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The timestamp when the report was updated.' }),
    ),
    uuid: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The UUID that can be used to identify the annotation.',
      }),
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

export const PaginatedAnnotationsSchema = Schema.Struct({
  next: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Page number of the current results. This is an optional element that is not provided in all responses.',
    }),
  ),
  pagelen: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(ReportAnnotationSchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'The values of the current page.' }),
  ),
})
  .annotate({ description: 'A paginated list of annotations.' })
  .annotate({ identifier: 'paginated_annotations' })

export type PaginatedAnnotations = Schema.Schema.Type<typeof PaginatedAnnotationsSchema>

export const PaginatedBranchesSchema = Schema.StructWithRest(
  Schema.Struct({
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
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
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of branches.' })
  .annotate({ identifier: 'paginated_branches' })

export type PaginatedBranches = Schema.Schema.Type<typeof PaginatedBranchesSchema>

export const PaginatedBranchrestrictionsSchema = Schema.StructWithRest(
  Schema.Struct({
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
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
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of branch restriction rules.' })
  .annotate({ identifier: 'paginated_branchrestrictions' })

export type PaginatedBranchrestrictions = Schema.Schema.Type<
  typeof PaginatedBranchrestrictionsSchema
>

export const PaginatedChangesetSchema = Schema.StructWithRest(
  Schema.Struct({
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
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
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of commits.' })
  .annotate({ identifier: 'paginated_changeset' })

export type PaginatedChangeset = Schema.Schema.Type<typeof PaginatedChangesetSchema>

export const PaginatedCommitCommentsSchema = Schema.StructWithRest(
  Schema.Struct({
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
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
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of commit comments.' })
  .annotate({ identifier: 'paginated_commit_comments' })

export type PaginatedCommitComments = Schema.Schema.Type<typeof PaginatedCommitCommentsSchema>

export const PaginatedCommitstatusesSchema = Schema.StructWithRest(
  Schema.Struct({
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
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
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of commit status objects.' })
  .annotate({ identifier: 'paginated_commitstatuses' })

export type PaginatedCommitstatuses = Schema.Schema.Type<typeof PaginatedCommitstatusesSchema>

export const PaginatedComponentsSchema = Schema.StructWithRest(
  Schema.Struct({
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(ComponentSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of issue tracker components.' })
  .annotate({ identifier: 'paginated_components' })

export type PaginatedComponents = Schema.Schema.Type<typeof PaginatedComponentsSchema>

export const PaginatedDefaultReviewerAndTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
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
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of default reviewers with reviewer type.' })
  .annotate({ identifier: 'paginated_default_reviewer_and_type' })

export type PaginatedDefaultReviewerAndType = Schema.Schema.Type<
  typeof PaginatedDefaultReviewerAndTypeSchema
>

export const PaginatedDeployKeysSchema = Schema.StructWithRest(
  Schema.Struct({
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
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
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of deploy keys.' })
  .annotate({ identifier: 'paginated_deploy_keys' })

export type PaginatedDeployKeys = Schema.Schema.Type<typeof PaginatedDeployKeysSchema>

export const PaginatedDeploymentVariableSchema = Schema.Struct({
  next: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Page number of the current results. This is an optional element that is not provided in all responses.',
    }),
  ),
  pagelen: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(DeploymentVariableSchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'The values of the current page.' }),
  ),
})
  .annotate({ description: 'A paged list of deployment variables.' })
  .annotate({ identifier: 'paginated_deployment_variable' })

export type PaginatedDeploymentVariable = Schema.Schema.Type<
  typeof PaginatedDeploymentVariableSchema
>

export const PaginatedDeploymentsSchema = Schema.Struct({
  next: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Page number of the current results. This is an optional element that is not provided in all responses.',
    }),
  ),
  pagelen: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(DeploymentSchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'The values of the current page.' }),
  ),
})
  .annotate({ description: 'A paged list of deployments' })
  .annotate({ identifier: 'paginated_deployments' })

export type PaginatedDeployments = Schema.Schema.Type<typeof PaginatedDeploymentsSchema>

export const PaginatedDiffstatsSchema = Schema.StructWithRest(
  Schema.Struct({
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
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
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of diffstats.' })
  .annotate({ identifier: 'paginated_diffstats' })

export type PaginatedDiffstats = Schema.Schema.Type<typeof PaginatedDiffstatsSchema>

export const PaginatedEnvironmentsSchema = Schema.Struct({
  next: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Page number of the current results. This is an optional element that is not provided in all responses.',
    }),
  ),
  pagelen: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(DeploymentEnvironmentSchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'The values of the current page.' }),
  ),
})
  .annotate({ description: 'A paged list of environments' })
  .annotate({ identifier: 'paginated_environments' })

export type PaginatedEnvironments = Schema.Schema.Type<typeof PaginatedEnvironmentsSchema>

export const PaginatedFilesSchema = Schema.StructWithRest(
  Schema.Struct({
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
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
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of commit_file objects.' })
  .annotate({ identifier: 'paginated_files' })

export type PaginatedFiles = Schema.Schema.Type<typeof PaginatedFilesSchema>

export const PaginatedHookEventsSchema = Schema.StructWithRest(
  Schema.Struct({
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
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
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of webhook types available to subscribe on.' })
  .annotate({ identifier: 'paginated_hook_events' })

export type PaginatedHookEvents = Schema.Schema.Type<typeof PaginatedHookEventsSchema>

export const PaginatedIssueAttachmentsSchema = Schema.StructWithRest(
  Schema.Struct({
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Schema.optionalKey(Schema.Array(IssueAttachmentSchema).check(Schema.isMinLength(0))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of issue attachments.' })
  .annotate({ identifier: 'paginated_issue_attachments' })

export type PaginatedIssueAttachments = Schema.Schema.Type<typeof PaginatedIssueAttachmentsSchema>

export const PaginatedIssueCommentsSchema = Schema.StructWithRest(
  Schema.Struct({
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(IssueCommentSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of issue comments.' })
  .annotate({ identifier: 'paginated_issue_comments' })

export type PaginatedIssueComments = Schema.Schema.Type<typeof PaginatedIssueCommentsSchema>

export const PaginatedIssuesSchema = Schema.StructWithRest(
  Schema.Struct({
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(IssueSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of issues.' })
  .annotate({ identifier: 'paginated_issues' })

export type PaginatedIssues = Schema.Schema.Type<typeof PaginatedIssuesSchema>

export const PaginatedLogEntriesSchema = Schema.StructWithRest(
  Schema.Struct({
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Schema.optionalKey(Schema.Array(IssueChangeSchema).check(Schema.isMinLength(0))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of issue changes.' })
  .annotate({ identifier: 'paginated_log_entries' })

export type PaginatedLogEntries = Schema.Schema.Type<typeof PaginatedLogEntriesSchema>

export const PaginatedMilestonesSchema = Schema.StructWithRest(
  Schema.Struct({
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(MilestoneSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of issue tracker milestones.' })
  .annotate({ identifier: 'paginated_milestones' })

export type PaginatedMilestones = Schema.Schema.Type<typeof PaginatedMilestonesSchema>

export const PipelineCacheSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    created_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The timestamp when the cache was created.' }),
    ),
    file_size_bytes: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The size of the file containing the archive of the cache.',
      }),
    ),
    key_hash: Schema.optionalKey(
      Schema.String.annotate({ description: 'The key hash of the cache version.' }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the cache.' })),
    path: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The path where the cache contents were retrieved from.',
      }),
    ),
    pipeline_uuid: Schema.optionalKey(
      Schema.String.annotate({ description: 'The UUID of the pipeline that created the cache.' }),
    ),
    step_uuid: Schema.optionalKey(
      Schema.String.annotate({ description: 'The uuid of the step that created the cache.' }),
    ),
    uuid: Schema.optionalKey(
      Schema.String.annotate({ description: 'The UUID identifying the pipeline cache.' }),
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
  next: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Page number of the current results. This is an optional element that is not provided in all responses.',
    }),
  ),
  pagelen: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(PipelineCacheSchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'The values of the current page.' }),
  ),
})
  .annotate({ description: 'A paged list of pipeline caches' })
  .annotate({ identifier: 'paginated_pipeline_caches' })

export type PaginatedPipelineCaches = Schema.Schema.Type<typeof PaginatedPipelineCachesSchema>

export const PipelineSshPublicKeySchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The base64 encoded public key.' }),
    ),
    key_type: Schema.optionalKey(
      Schema.String.annotate({ description: 'The type of the public key.' }),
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
    hostname: Schema.optionalKey(
      Schema.String.annotate({ description: 'The hostname of the known host.' }),
    ),
    public_key: Schema.optionalKey(PipelineSshPublicKeySchema),
    uuid: Schema.optionalKey(
      Schema.String.annotate({ description: 'The UUID identifying the known host.' }),
    ),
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

export const PaginatedPipelineKnownHostsSchema = Schema.Struct({
  next: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Page number of the current results. This is an optional element that is not provided in all responses.',
    }),
  ),
  pagelen: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(PipelineKnownHostSchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'The values of the current page.' }),
  ),
})
  .annotate({ description: 'A paged list of known hosts.' })
  .annotate({ identifier: 'paginated_pipeline_known_hosts' })

export type PaginatedPipelineKnownHosts = Schema.Schema.Type<
  typeof PaginatedPipelineKnownHostsSchema
>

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

export const PaginatedPipelineScheduleExecutionsSchema = Schema.Struct({
  next: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Page number of the current results. This is an optional element that is not provided in all responses.',
    }),
  ),
  pagelen: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(PipelineScheduleExecutionSchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'The values of the current page.' }),
  ),
})
  .annotate({ description: 'A paged list of the executions of a schedule.' })
  .annotate({ identifier: 'paginated_pipeline_schedule_executions' })

export type PaginatedPipelineScheduleExecutions = Schema.Schema.Type<
  typeof PaginatedPipelineScheduleExecutionsSchema
>

export const PipelineSelectorSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    pattern: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the matching pipeline definition.' }),
    ),
    type: Schema.optionalKey(
      Schema.Literals(['branches', 'tags', 'bookmarks', 'default', 'custom']).annotate({
        description: 'The type of selector.',
      }),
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

export const PipelineScheduleSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    created_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The timestamp when the schedule was created.' }),
    ),
    cron_pattern: Schema.optionalKey(
      Schema.String.annotate({ description: 'The cron expression that the schedule applies.' }),
    ),
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the schedule is enabled.' }),
    ),
    selector: Schema.optionalKey(PipelineSelectorSchema),
    target: Schema.optionalKey(PipelineTargetSchema),
    updated_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The timestamp when the schedule was updated.' }),
    ),
    uuid: Schema.optionalKey(
      Schema.String.annotate({ description: 'The UUID identifying the schedule.' }),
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

export const PaginatedPipelineSchedulesSchema = Schema.Struct({
  next: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Page number of the current results. This is an optional element that is not provided in all responses.',
    }),
  ),
  pagelen: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(PipelineScheduleSchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'The values of the current page.' }),
  ),
})
  .annotate({ description: 'A paged list of schedules' })
  .annotate({ identifier: 'paginated_pipeline_schedules' })

export type PaginatedPipelineSchedules = Schema.Schema.Type<typeof PaginatedPipelineSchedulesSchema>

export const PipelineImageSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The email needed to authenticate with the Docker registry. Only required when using a private Docker image.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the image. If the image is hosted on DockerHub the short name can be used, otherwise the fully qualified name is required here.',
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The password needed to authenticate with the Docker registry. Only required when using a private Docker image.',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The username needed to authenticate with the Docker registry. Only required when using a private Docker image.',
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
  command: Schema.optionalKey(Schema.String.annotate({ description: 'The executable command.' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the command.' })),
})
  .annotate({ description: 'An executable pipeline command.' })
  .annotate({ identifier: 'pipeline_command' })

export type PipelineCommand = Schema.Schema.Type<typeof PipelineCommandSchema>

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

export const PipelineStepSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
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
    image: Schema.optionalKey(PipelineImageSchema),
    script_commands: Schema.optionalKey(
      Schema.Array(PipelineCommandSchema).annotate({
        description:
          'The list of build commands. These commands are executed in the build container.',
      }),
    ),
    setup_commands: Schema.optionalKey(
      Schema.Array(PipelineCommandSchema).annotate({
        description:
          'The list of commands that are executed as part of the setup phase of the build. These commands are executed outside the build container.',
      }),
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
    state: Schema.optionalKey(PipelineStepStateSchema),
    uuid: Schema.optionalKey(
      Schema.String.annotate({ description: 'The UUID identifying the step.' }),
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

export const PaginatedPipelineStepsSchema = Schema.Struct({
  next: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Page number of the current results. This is an optional element that is not provided in all responses.',
    }),
  ),
  pagelen: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(PipelineStepSchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'The values of the current page.' }),
  ),
})
  .annotate({ description: 'A paged list of pipeline steps.' })
  .annotate({ identifier: 'paginated_pipeline_steps' })

export type PaginatedPipelineSteps = Schema.Schema.Type<typeof PaginatedPipelineStepsSchema>

export const PipelineVariableSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique name of the variable.' }),
    ),
    secured: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If true, this variable will be treated as secured. The value will never be exposed in the logs or the REST API.',
      }),
    ),
    uuid: Schema.optionalKey(
      Schema.String.annotate({ description: 'The UUID identifying the variable.' }),
    ),
    value: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The value of the variable. If the variable is secured, this will be empty.',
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

export const PaginatedPipelineVariablesSchema = Schema.Struct({
  next: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Page number of the current results. This is an optional element that is not provided in all responses.',
    }),
  ),
  pagelen: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(PipelineVariableSchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'The values of the current page.' }),
  ),
})
  .annotate({ description: 'A paged list of variables.' })
  .annotate({ identifier: 'paginated_pipeline_variables' })

export type PaginatedPipelineVariables = Schema.Schema.Type<typeof PaginatedPipelineVariablesSchema>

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

export const PipelineSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    build_number: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The build number of the pipeline.',
      }),
    ),
    build_seconds_used: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of build seconds used by this pipeline.',
      }),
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
    created_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The timestamp when the pipeline was created.' }),
    ),
    creator: Schema.optionalKey(AccountSchema),
    repository: Schema.optionalKey(RepositorySchema),
    state: Schema.optionalKey(PipelineStateSchema),
    target: Schema.optionalKey(PipelineTargetSchema),
    trigger: Schema.optionalKey(PipelineTriggerSchema),
    uuid: Schema.optionalKey(
      Schema.String.annotate({ description: 'The UUID identifying the pipeline.' }),
    ),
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

export const PaginatedPipelinesSchema = Schema.Struct({
  next: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Page number of the current results. This is an optional element that is not provided in all responses.',
    }),
  ),
  pagelen: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(PipelineSchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'The values of the current page.' }),
  ),
})
  .annotate({ description: 'A paged list of pipelines' })
  .annotate({ identifier: 'paginated_pipelines' })

export type PaginatedPipelines = Schema.Schema.Type<typeof PaginatedPipelinesSchema>

export const ProjectDeployKeySchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    added_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    comment: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The comment parsed from the deploy key (if present)',
      }),
    ),
    created_by: Schema.optionalKey(AccountSchema),
    key: Schema.optionalKey(Schema.String.annotate({ description: 'The deploy key value.' })),
    label: Schema.optionalKey(
      Schema.String.annotate({ description: 'The user-defined label for the deploy key' }),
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
    project: Schema.optionalKey(ProjectSchema),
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
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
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
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of project deploy keys.' })
  .annotate({ identifier: 'paginated_project_deploy_keys' })

export type PaginatedProjectDeployKeys = Schema.Schema.Type<typeof PaginatedProjectDeployKeysSchema>

export const PaginatedProjectsSchema = Schema.StructWithRest(
  Schema.Struct({
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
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
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of projects' })
  .annotate({ identifier: 'paginated_projects' })

export type PaginatedProjects = Schema.Schema.Type<typeof PaginatedProjectsSchema>

export const PullrequestEndpointSchema = Schema.StructWithRest(
  Schema.Struct({
    branch: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          default_merge_strategy: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The default merge strategy, when this endpoint is the destination of the pull request.',
            }),
          ),
          merge_strategies: Schema.optionalKey(
            Schema.Array(Schema.Literals(['merge_commit', 'squash', 'fast_forward'])).annotate({
              description:
                'Available merge strategies, when this endpoint is the destination of the pull request.',
            }),
          ),
          name: Schema.optionalKey(Schema.String),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['default_merge_strategy', 'merge_strategies', 'name'].includes(key),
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
    repository: Schema.optionalKey(RepositorySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['branch', 'commit', 'repository'].includes(key)),
    ),
  )
  .annotate({ identifier: 'pullrequest_endpoint' })

export type PullrequestEndpoint = Schema.Schema.Type<typeof PullrequestEndpointSchema>

export const PullrequestSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    author: Schema.optionalKey(AccountSchema),
    close_source_branch: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'A boolean flag indicating if merging the pull request closes the source branch.',
      }),
    ),
    closed_by: Schema.optionalKey(AccountSchema),
    comment_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'The number of comments for a specific pull request.',
      }),
    ),
    created_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The ISO8601 timestamp the request was created.' }),
    ),
    destination: Schema.optionalKey(PullrequestEndpointSchema),
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          "The pull request's unique ID. Note that pull request IDs are only unique within their associated repository.",
      }),
    ),
    links: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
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
              'activity',
              'approve',
              'comments',
              'commits',
              'decline',
              'diff',
              'diffstat',
              'html',
              'merge',
              'self',
            ].includes(key),
          ),
        ),
      ),
    ),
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
    participants: Schema.optionalKey(
      Schema.Array(ParticipantSchema).annotate({
        description:
          "        The list of users that are collaborating on this pull request.\n        Collaborators are user that:\n\n        * are added to the pull request as a reviewer (part of the reviewers\n          list)\n        * are not explicit reviewers, but have commented on the pull request\n        * are not explicit reviewers, but have approved the pull request\n\n        Each user is wrapped in an object that indicates the user's role and\n        whether they have approved the pull request. For performance reasons,\n        the API only returns this list when an API requests a pull request by\n        id.\n        ",
      }),
    ),
    reason: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Explains why a pull request was declined. This field is only applicable to pull requests in rejected state.',
      }),
    ),
    rendered: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                html: Schema.optionalKey(
                  Schema.String.annotate({ description: "The user's content rendered as HTML." }),
                ),
                markup: Schema.optionalKey(
                  Schema.Literals(['markdown', 'creole', 'plaintext']).annotate({
                    description:
                      'The type of markup language the raw content is to be interpreted in.',
                  }),
                ),
                raw: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The text as it was typed by a user.' }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['html', 'markup', 'raw'].includes(key)),
              ),
            ),
          ),
          reason: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                html: Schema.optionalKey(
                  Schema.String.annotate({ description: "The user's content rendered as HTML." }),
                ),
                markup: Schema.optionalKey(
                  Schema.Literals(['markdown', 'creole', 'plaintext']).annotate({
                    description:
                      'The type of markup language the raw content is to be interpreted in.',
                  }),
                ),
                raw: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The text as it was typed by a user.' }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['html', 'markup', 'raw'].includes(key)),
              ),
            ),
          ),
          title: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                html: Schema.optionalKey(
                  Schema.String.annotate({ description: "The user's content rendered as HTML." }),
                ),
                markup: Schema.optionalKey(
                  Schema.Literals(['markdown', 'creole', 'plaintext']).annotate({
                    description:
                      'The type of markup language the raw content is to be interpreted in.',
                  }),
                ),
                raw: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The text as it was typed by a user.' }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['html', 'markup', 'raw'].includes(key)),
              ),
            ),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['description', 'reason', 'title'].includes(key)),
          ),
        )
        .annotate({
          description:
            'User provided pull request text, interpreted in a markup language and rendered in HTML',
        }),
    ),
    reviewers: Schema.optionalKey(
      Schema.Array(AccountSchema).annotate({
        description:
          "The list of users that were added as reviewers on this pull request when it was created. For performance reasons, the API only includes this list on a pull request's `self` URL.",
      }),
    ),
    source: Schema.optionalKey(PullrequestEndpointSchema),
    state: Schema.optionalKey(
      Schema.Literals(['OPEN', 'MERGED', 'DECLINED', 'SUPERSEDED']).annotate({
        description: "The pull request's current status.",
      }),
    ),
    summary: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          html: Schema.optionalKey(
            Schema.String.annotate({ description: "The user's content rendered as HTML." }),
          ),
          markup: Schema.optionalKey(
            Schema.Literals(['markdown', 'creole', 'plaintext']).annotate({
              description: 'The type of markup language the raw content is to be interpreted in.',
            }),
          ),
          raw: Schema.optionalKey(
            Schema.String.annotate({ description: 'The text as it was typed by a user.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['html', 'markup', 'raw'].includes(key)),
        ),
      ),
    ),
    task_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'The number of open tasks for a specific pull request.',
      }),
    ),
    title: Schema.optionalKey(
      Schema.String.annotate({ description: 'Title of the pull request.' }),
    ),
    updated_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The ISO8601 timestamp the request was last updated.' }),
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

export const PullrequestCommentSchema = (() => {
  const M0 = CommentSchema
  const M1 = Schema.Struct({ pullrequest: Schema.optionalKey(PullrequestSchema) }).annotate({
    description: 'A pullrequest comment.',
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
})().annotate({ identifier: 'pullrequest_comment' })

export type PullrequestComment = Schema.Schema.Type<typeof PullrequestCommentSchema>

export const PaginatedPullrequestCommentsSchema = Schema.StructWithRest(
  Schema.Struct({
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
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
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of pullrequest comments.' })
  .annotate({ identifier: 'paginated_pullrequest_comments' })

export type PaginatedPullrequestComments = Schema.Schema.Type<
  typeof PaginatedPullrequestCommentsSchema
>

export const PaginatedPullrequestsSchema = Schema.StructWithRest(
  Schema.Struct({
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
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
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of pullrequests.' })
  .annotate({ identifier: 'paginated_pullrequests' })

export type PaginatedPullrequests = Schema.Schema.Type<typeof PaginatedPullrequestsSchema>

export const PaginatedRefsSchema = Schema.StructWithRest(
  Schema.Struct({
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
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
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of refs.' })
  .annotate({ identifier: 'paginated_refs' })

export type PaginatedRefs = Schema.Schema.Type<typeof PaginatedRefsSchema>

export const ReportDataSchema = Schema.Struct({
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'A string describing what this data field represents.' }),
  ),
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
    created_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The timestamp when the report was created.' }),
    ),
    data: Schema.optionalKey(
      Schema.Array(ReportDataSchema).annotate({
        description: 'An array of data fields to display information on the report. Maximum 10.',
      }),
    ),
    details: Schema.optionalKey(
      Schema.String.annotate({ description: 'A string to describe the purpose of the report.' }),
    ),
    external_id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ID of the report provided by the report creator. It can be used to identify the report as an alternative to it's generated uuid. It is not used by Bitbucket, but only by the report creator for updating or deleting this specific report. Needs to be unique.",
      }),
    ),
    link: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'A URL linking to the results of the report in an external tool.',
      }),
    ),
    logo_url: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'A URL to the report logo. If none is provided, the default insights logo will be used.',
      }),
    ),
    remote_link_enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If enabled, a remote link is created in Jira for the issue associated with the commit the report belongs to.',
      }),
    ),
    report_type: Schema.optionalKey(
      Schema.Literals(['SECURITY', 'COVERAGE', 'TEST', 'BUG']).annotate({
        description: 'The type of the report.',
      }),
    ),
    reporter: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A string to describe the tool or company who created the report.',
      }),
    ),
    result: Schema.optionalKey(
      Schema.Literals(['PASSED', 'FAILED', 'PENDING']).annotate({
        description: 'The state of the report. May be set to PENDING and later updated.',
      }),
    ),
    title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of the report.' })),
    updated_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The timestamp when the report was updated.' }),
    ),
    uuid: Schema.optionalKey(
      Schema.String.annotate({ description: 'The UUID that can be used to identify the report.' }),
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

export const PaginatedReportsSchema = Schema.Struct({
  next: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Page number of the current results. This is an optional element that is not provided in all responses.',
    }),
  ),
  pagelen: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(ReportSchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'The values of the current page.' }),
  ),
})
  .annotate({ description: 'A paginated list of reports.' })
  .annotate({ identifier: 'paginated_reports' })

export type PaginatedReports = Schema.Schema.Type<typeof PaginatedReportsSchema>

export const PaginatedRepositoriesSchema = Schema.StructWithRest(
  Schema.Struct({
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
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
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of repositories.' })
  .annotate({ identifier: 'paginated_repositories' })

export type PaginatedRepositories = Schema.Schema.Type<typeof PaginatedRepositoriesSchema>

export const RepositoryGroupPermissionSchema = Schema.Struct({
  group: Schema.optionalKey(GroupSchema),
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
  repository: Schema.optionalKey(RepositorySchema),
  type: Schema.String,
})
  .annotate({ description: "A group's permission for a given repository." })
  .annotate({ identifier: 'repository_group_permission' })

export type RepositoryGroupPermission = Schema.Schema.Type<typeof RepositoryGroupPermissionSchema>

export const PaginatedRepositoryGroupPermissionsSchema = Schema.StructWithRest(
  Schema.Struct({
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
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
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of repository group permissions.' })
  .annotate({ identifier: 'paginated_repository_group_permissions' })

export type PaginatedRepositoryGroupPermissions = Schema.Schema.Type<
  typeof PaginatedRepositoryGroupPermissionsSchema
>

export const RepositoryPermissionSchema = Schema.Struct({
  permission: Schema.optionalKey(Schema.Literals(['read', 'write', 'admin', 'none'])),
  repository: Schema.optionalKey(RepositorySchema),
  type: Schema.String,
  user: Schema.optionalKey(UserSchema),
})
  .annotate({ description: "A user's permission for a given repository." })
  .annotate({ identifier: 'repository_permission' })

export type RepositoryPermission = Schema.Schema.Type<typeof RepositoryPermissionSchema>

export const PaginatedRepositoryPermissionsSchema = Schema.StructWithRest(
  Schema.Struct({
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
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
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of repository permissions.' })
  .annotate({ identifier: 'paginated_repository_permissions' })

export type PaginatedRepositoryPermissions = Schema.Schema.Type<
  typeof PaginatedRepositoryPermissionsSchema
>

export const RepositoryUserPermissionSchema = Schema.Struct({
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
  repository: Schema.optionalKey(RepositorySchema),
  type: Schema.String,
  user: Schema.optionalKey(UserSchema),
})
  .annotate({ description: "A user's direct permission for a given repository." })
  .annotate({ identifier: 'repository_user_permission' })

export type RepositoryUserPermission = Schema.Schema.Type<typeof RepositoryUserPermissionSchema>

export const PaginatedRepositoryUserPermissionsSchema = Schema.StructWithRest(
  Schema.Struct({
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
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
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of repository user permissions.' })
  .annotate({ identifier: 'paginated_repository_user_permissions' })

export type PaginatedRepositoryUserPermissions = Schema.Schema.Type<
  typeof PaginatedRepositoryUserPermissionsSchema
>

export const SnippetSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    created_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    creator: Schema.optionalKey(AccountSchema),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    is_private: Schema.optionalKey(Schema.Boolean),
    owner: Schema.optionalKey(AccountSchema),
    scm: Schema.optionalKey(
      Schema.Literal('git').annotate({ description: 'The DVCS used to store the snippet.' }),
    ),
    title: Schema.optionalKey(Schema.String),
    updated_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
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

export const SnippetCommentSchema = (() => {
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
          Object.keys(input).every((key) => ['html', 'self'].includes(key)),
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
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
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
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of snippet comments.' })
  .annotate({ identifier: 'paginated_snippet_comments' })

export type PaginatedSnippetComments = Schema.Schema.Type<typeof PaginatedSnippetCommentsSchema>

export const SnippetCommitSchema = (() => {
  const M0 = BaseCommitSchema
  const M1 = Schema.Struct({
    links: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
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
          Object.keys(input).every((key) => ['diff', 'html', 'self'].includes(key)),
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
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Schema.optionalKey(Schema.Array(SnippetCommitSchema).check(Schema.isMinLength(0))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of snippet commits.' })
  .annotate({ identifier: 'paginated_snippet_commit' })

export type PaginatedSnippetCommit = Schema.Schema.Type<typeof PaginatedSnippetCommitSchema>

export const PaginatedSnippetsSchema = Schema.StructWithRest(
  Schema.Struct({
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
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
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of snippets.' })
  .annotate({ identifier: 'paginated_snippets' })

export type PaginatedSnippets = Schema.Schema.Type<typeof PaginatedSnippetsSchema>

export const SshKeySchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    comment: Schema.optionalKey(
      Schema.String.annotate({ description: 'The comment parsed from the SSH key (if present)' }),
    ),
    created_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The SSH public key value in OpenSSH format.' }),
    ),
    label: Schema.optionalKey(
      Schema.String.annotate({ description: 'The user-defined label for the SSH key' }),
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
    uuid: Schema.optionalKey(
      Schema.String.annotate({ description: "The SSH key's immutable ID." }),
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
  const M1 = Schema.Struct({ owner: Schema.optionalKey(AccountSchema) }).annotate({
    description: 'Represents an SSH public key for a user.',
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
})().annotate({ identifier: 'ssh_account_key' })

export type SshAccountKey = Schema.Schema.Type<typeof SshAccountKeySchema>

export const PaginatedSshUserKeysSchema = Schema.StructWithRest(
  Schema.Struct({
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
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
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of SSH keys.' })
  .annotate({ identifier: 'paginated_ssh_user_keys' })

export type PaginatedSshUserKeys = Schema.Schema.Type<typeof PaginatedSshUserKeysSchema>

export const TagSchema = (() => {
  const M0 = RefSchema
  const M1 = Schema.Struct({
    date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date that the tag was created, if available' }),
    ),
    message: Schema.optionalKey(
      Schema.String.annotate({ description: 'The message associated with the tag, if available.' }),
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
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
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
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of tags.' })
  .annotate({ identifier: 'paginated_tags' })

export type PaginatedTags = Schema.Schema.Type<typeof PaginatedTagsSchema>

export const TreeentrySchema = Schema.Struct({
  commit: Schema.optionalKey(CommitSchema),
  path: Schema.optionalKey(Schema.String.annotate({ description: 'The path in the repository' })),
  type: Schema.String,
})
  .annotate({
    description:
      "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
  })
  .annotate({ identifier: 'treeentry' })

export type Treeentry = Schema.Schema.Type<typeof TreeentrySchema>

export const PaginatedTreeentriesSchema = Schema.StructWithRest(
  Schema.Struct({
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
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
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of commit_file and/or commit_directory objects.' })
  .annotate({ identifier: 'paginated_treeentries' })

export type PaginatedTreeentries = Schema.Schema.Type<typeof PaginatedTreeentriesSchema>

export const PaginatedVersionsSchema = Schema.StructWithRest(
  Schema.Struct({
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(VersionSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of issue tracker versions.' })
  .annotate({ identifier: 'paginated_versions' })

export type PaginatedVersions = Schema.Schema.Type<typeof PaginatedVersionsSchema>

export const WebhookSubscriptionSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    active: Schema.optionalKey(Schema.Boolean),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'A user-defined description of the webhook.' }),
    ),
    events: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
          'pullrequest:changes_request_created',
          'pullrequest:rejected',
          'issue:updated',
          'pullrequest:unapproved',
          'pullrequest:comment_deleted',
          'repo:commit_status_updated',
          'pullrequest:changes_request_removed',
          'pullrequest:comment_created',
          'repo:transfer',
          'pullrequest:fulfilled',
          'repo:commit_comment_created',
          'issue:comment_created',
          'project:updated',
          'pullrequest:comment_updated',
          'repo:created',
          'repo:fork',
          'repo:updated',
          'repo:push',
          'pullrequest:approved',
          'repo:deleted',
          'repo:commit_status_created',
          'repo:imported',
          'issue:created',
          'pullrequest:updated',
          'pullrequest:created',
        ]),
      )
        .check(Schema.isMinLength(1), Schema.isUnique())
        .annotate({ description: 'The events this webhook is subscribed to.' }),
    ),
    subject: Schema.optionalKey(ObjectSchema),
    subject_type: Schema.optionalKey(
      Schema.Literals(['repository', 'workspace']).annotate({
        description:
          'The type of entity. Set to either `repository` or `workspace` based on where the subscription is defined.',
      }),
    ),
    url: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL events get delivered to.',
      }),
    ),
    uuid: Schema.optionalKey(Schema.String.annotate({ description: "The webhook's id" })),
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
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(WebhookSubscriptionSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of webhook subscriptions' })
  .annotate({ identifier: 'paginated_webhook_subscriptions' })

export type PaginatedWebhookSubscriptions = Schema.Schema.Type<
  typeof PaginatedWebhookSubscriptionsSchema
>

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
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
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
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of workspace memberships.' })
  .annotate({ identifier: 'paginated_workspace_memberships' })

export type PaginatedWorkspaceMemberships = Schema.Schema.Type<
  typeof PaginatedWorkspaceMembershipsSchema
>

export const PaginatedWorkspacesSchema = Schema.StructWithRest(
  Schema.Struct({
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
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
    previous: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(WorkspaceSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['next', 'page', 'pagelen', 'previous', 'size', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of workspaces.' })
  .annotate({ identifier: 'paginated_workspaces' })

export type PaginatedWorkspaces = Schema.Schema.Type<typeof PaginatedWorkspacesSchema>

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

export const PipelineRefTargetSchema = (() => {
  const M0 = PipelineTargetSchema
  const M1 = Schema.Struct({
    commit: Schema.optionalKey(CommitSchema),
    ref_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the reference.' }),
    ),
    ref_type: Schema.optionalKey(
      Schema.Literals(['branch', 'tag', 'named_branch', 'bookmark']).annotate({
        description: 'The type of reference (branch/tag).',
      }),
    ),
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

export const PipelineStateCompletedErrorSchema = (() => {
  const M0 = PipelineStateCompletedResultSchema
  const M1 = Schema.Struct({
    error: Schema.optionalKey(PipelineErrorSchema),
    name: Schema.optionalKey(
      Schema.Literal('ERROR').annotate({ description: 'The name of the result (ERROR)' }),
    ),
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

export const PipelineStepStateCompletedErrorSchema = (() => {
  const M0 = PipelineStepStateCompletedResultSchema
  const M1 = Schema.Struct({
    error: Schema.optionalKey(PipelineStepErrorSchema),
    name: Schema.optionalKey(
      Schema.Literal('ERROR').annotate({ description: 'The name of the result (ERROR)' }),
    ),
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

export const PipelinesDdevPipelineStepSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Unknown.annotate({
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
})().annotate({ identifier: 'pipelines_ddev_pipeline_step' })

export type PipelinesDdevPipelineStep = Schema.Schema.Type<typeof PipelinesDdevPipelineStepSchema>

export const PipelinesStgWestPipelineStepSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Unknown.annotate({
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
})().annotate({ identifier: 'pipelines_stg_west_pipeline_step' })

export type PipelinesStgWestPipelineStep = Schema.Schema.Type<
  typeof PipelinesStgWestPipelineStepSchema
>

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

export const PullrequestMergeParametersSchema = Schema.Struct({
  close_source_branch: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the source branch should be deleted. If this is not provided, we fallback to the value used when the pull request was created, which defaults to False',
    }),
  ),
  merge_strategy: Schema.Literals(['merge_commit', 'squash', 'fast_forward'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('merge_commit')))
    .annotate({ description: 'The merge strategy that will be used to merge the pull request.' }),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The commit message that will be used on the resulting commit.',
    }),
  ),
  type: Schema.String,
})
  .annotate({ description: 'The metadata that describes a pull request merge.' })
  .annotate({ identifier: 'pullrequest_merge_parameters' })

export type PullrequestMergeParameters = Schema.Schema.Type<typeof PullrequestMergeParametersSchema>

export const RepositoryInheritanceStateSchema = Schema.Struct({
  override_settings: Schema.optionalKey(Schema.Struct({})),
  type: Schema.String,
})
  .annotate({ description: "A json object representing the repository's inheritance state values" })
  .annotate({ identifier: 'repository_inheritance_state' })

export type RepositoryInheritanceState = Schema.Schema.Type<typeof RepositoryInheritanceStateSchema>

export const SearchSegmentSchema = Schema.Struct({
  match: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  text: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
}).annotate({ identifier: 'search_segment' })

export type SearchSegment = Schema.Schema.Type<typeof SearchSegmentSchema>

export const SearchLineSchema = Schema.Struct({
  line: Schema.optionalKey(Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true })),
  segments: Schema.optionalKey(Schema.Array(SearchSegmentSchema).annotate({ readOnly: true })),
}).annotate({ identifier: 'search_line' })

export type SearchLine = Schema.Schema.Type<typeof SearchLineSchema>

export const SearchContentMatchSchema = Schema.Struct({
  lines: Schema.optionalKey(Schema.Array(SearchLineSchema).annotate({ readOnly: true })),
}).annotate({ identifier: 'search_content_match' })

export type SearchContentMatch = Schema.Schema.Type<typeof SearchContentMatchSchema>

export const SearchCodeSearchResultSchema = Schema.Struct({
  content_match_count: Schema.optionalKey(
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
      )
      .annotate({ readOnly: true }),
  ),
  content_matches: Schema.optionalKey(
    Schema.Array(SearchContentMatchSchema).annotate({ readOnly: true }),
  ),
  file: Schema.optionalKey(CommitFileSchema),
  path_matches: Schema.optionalKey(Schema.Array(SearchSegmentSchema).annotate({ readOnly: true })),
  type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
}).annotate({ identifier: 'search_code_search_result' })

export type SearchCodeSearchResult = Schema.Schema.Type<typeof SearchCodeSearchResultSchema>

export const SearchResultPageSchema = Schema.Struct({
  next: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true })),
  pagelen: Schema.optionalKey(Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true })),
  previous: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  query_substituted: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  size: Schema.optionalKey(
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
      )
      .annotate({ readOnly: true }),
  ),
  values: Schema.optionalKey(
    Schema.Array(SearchCodeSearchResultSchema).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'search_result_page' })

export type SearchResultPage = Schema.Schema.Type<typeof SearchResultPageSchema>

export const StgWestReportSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Unknown.annotate({ description: 'A report for a commit.' })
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
})().annotate({ identifier: 'stg_west_report' })

export type StgWestReport = Schema.Schema.Type<typeof StgWestReportSchema>

export const SubjectTypesSchema = Schema.StructWithRest(
  Schema.Struct({
    repository: Schema.optionalKey(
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
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['events'].includes(key))),
      ),
    ),
    workspace: Schema.optionalKey(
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
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['events'].includes(key))),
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

export const ApiKeySecurityScheme = {
  description:
    "API Keys can be used as Basic HTTP Authentication credentials and provide a substitute for the account's actual username and password. API Keys are only available to team accounts and there is only 1 key per account. API Keys do not support scopes and have therefore access to all contents of the account.",
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}
export const BasicSecurityScheme = {
  description:
    'Basic HTTP Authentication as per [RFC-2617](https://tools.ietf.org/html/rfc2617) (Digest not supported). Note that Basic Auth is available only with username and app password as credentials.',
  scheme: 'basic',
  type: 'http',
}
export const Oauth2SecurityScheme = {
  description: 'OAuth 2 as per [RFC-6749](https://tools.ietf.org/html/rfc6749).',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://bitbucket.org/site/oauth2/authorize',
      scopes: {
        account: 'Read your account information',
        'account:write': 'Read and modify your account information',
        email: "Read your account's primary email address",
        issue: "Read your repositories' issues",
        'issue:write': "Read and modify your repositories' issues",
        pipeline: "Access your repositories' build pipelines",
        'pipeline:variable':
          "Access your repositories' build pipelines and configure their variables",
        'pipeline:write': "Access and rerun your repositories' build pipelines",
        project:
          "Read your workspace's project settings and read repositories contained within your workspace's projects",
        'project:admin': 'Read and modify settings for projects in your workspace',
        pullrequest: 'Read your repositories and their pull requests',
        'pullrequest:write': 'Read and modify your repositories and their pull requests',
        repository: 'Read your repositories',
        'repository:admin': 'Administer your repositories',
        'repository:delete': 'Delete your repositories',
        'repository:write': 'Read and modify your repositories',
        runner: "Access your workspaces/repositories' runners",
        'runner:write': "Access and edit your workspaces/repositories' runners",
        snippet: 'Read your snippets',
        'snippet:write': 'Read and modify your snippets',
        team: 'Read your team membership information',
        'team:write': 'Read and modify your team membership information',
        webhook: "Read and modify your repositories' webhooks",
        wiki: "Read and modify your repositories' wikis",
      },
      tokenUrl: 'https://bitbucket.org/site/oauth2/access_token',
    },
  },
  type: 'oauth2',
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
export const SnippetRequestBody = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(SnippetSchema)) } },
  description: 'The new snippet object.',
  required: true,
}
