import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ObjectSchema = Type.Object(
  { type: Type.String() },
  {
    ref: 'object',
    description:
      "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
  },
)

export type Object = Static<typeof ObjectSchema>

export const WebhooksSubscriptionLinkSchema = Type.Object(
  { href: Type.Optional(Type.String({ format: 'uri' })) },
  { ref: 'webhooks_subscription_link' },
)

export type WebhooksSubscriptionLink = Static<typeof WebhooksSubscriptionLinkSchema>

export const WebhooksSubscriptionLinksSchema = Type.Object(
  { self: Type.Optional(WebhooksSubscriptionLinkSchema) },
  {
    ref: 'webhooks_subscription_links',
    description: 'A link to a resource related to this object.',
  },
)

export type WebhooksSubscriptionLinks = Static<typeof WebhooksSubscriptionLinksSchema>

export const WebhookSubscriptionSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        uuid: Type.Optional(Type.String({ description: "The webhook's id.", readOnly: true })),
        url: Type.Optional(
          Type.String({ format: 'uri', description: 'The URL events get delivered to.' }),
        ),
        description: Type.Optional(
          Type.String({ description: 'A user-defined description of the webhook.' }),
        ),
        subject_type: Type.Optional(
          Type.Union([Type.Literal('repository'), Type.Literal('workspace')], {
            description:
              'The type of entity. Set to either `repository` or `workspace` based on where the subscription is defined.',
            readOnly: true,
          }),
        ),
        subject: Type.Optional(ObjectSchema),
        active: Type.Optional(
          Type.Boolean({ description: 'Whether or not the webhook subscription is enabled.' }),
        ),
        created_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The timestamp when the webhook subscription was created.',
            readOnly: true,
          }),
        ),
        events: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('issue:comment_created'),
              Type.Literal('issue:created'),
              Type.Literal('issue:updated'),
              Type.Literal('pipeline:span_created'),
              Type.Literal('project:updated'),
              Type.Literal('pullrequest:approved'),
              Type.Literal('pullrequest:changes_request_created'),
              Type.Literal('pullrequest:changes_request_removed'),
              Type.Literal('pullrequest:comment_created'),
              Type.Literal('pullrequest:comment_deleted'),
              Type.Literal('pullrequest:comment_reopened'),
              Type.Literal('pullrequest:comment_resolved'),
              Type.Literal('pullrequest:comment_updated'),
              Type.Literal('pullrequest:created'),
              Type.Literal('pullrequest:fulfilled'),
              Type.Literal('pullrequest:push'),
              Type.Literal('pullrequest:rejected'),
              Type.Literal('pullrequest:unapproved'),
              Type.Literal('pullrequest:updated'),
              Type.Literal('repo:commit_comment_created'),
              Type.Literal('repo:commit_status_created'),
              Type.Literal('repo:commit_status_updated'),
              Type.Literal('repo:created'),
              Type.Literal('repo:deleted'),
              Type.Literal('repo:fork'),
              Type.Literal('repo:imported'),
              Type.Literal('repo:push'),
              Type.Literal('repo:transfer'),
              Type.Literal('repo:updated'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The events this webhook is subscribed to.',
            },
          ),
        ),
        secret_set: Type.Optional(
          Type.Boolean({
            description:
              "Indicates whether or not the hook has an associated secret. It is not possible to see the hook's secret. This field is ignored during updates.",
            readOnly: true,
          }),
        ),
        secret: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 128,
            description:
              'The secret to associate with the hook. The secret is never returned via the API. As such, this field is only used during updates. The secret can be set to `null`` or `""`` to remove the secret (or create a hook with no secret). Leaving out the secret field during updates will leave the secret unchanged. Leaving out the secret during creation will create a hook with no secret.',
          }),
        ),
        links: Type.Optional(WebhooksSubscriptionLinksSchema),
      },
      { description: 'A Webhook subscription.' },
    ),
  ],
  { ref: 'webhook_subscription' },
)

export type WebhookSubscription = Static<typeof WebhookSubscriptionSchema>

export const PaginatedWebhookSubscriptionsSchema = Type.Object(
  {
    values: Type.Optional(
      Type.Array(WebhookSubscriptionSchema, { minItems: 0, uniqueItems: true }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 100,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
  },
  {
    ref: 'paginated_webhook_subscriptions',
    additionalProperties: false,
    description: 'A paginated list of webhook subscriptions',
  },
)

export type PaginatedWebhookSubscriptions = Static<typeof PaginatedWebhookSubscriptionsSchema>

export const SubjectTypesSchema = Type.Object(
  {
    repository: Type.Optional(
      Type.Object(
        {
          links: Type.Optional(
            Type.Object(
              {
                events: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
              },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    workspace: Type.Optional(
      Type.Object(
        {
          links: Type.Optional(
            Type.Object(
              {
                events: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
              },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  {
    ref: 'subject_types',
    additionalProperties: false,
    description: 'The mapping of resource/subject types pointing to their individual event types.',
  },
)

export type SubjectTypes = Static<typeof SubjectTypesSchema>

export const HookEventSchema = Type.Object(
  {
    event: Type.Optional(
      Type.Union(
        [
          Type.Literal('issue:comment_created'),
          Type.Literal('issue:created'),
          Type.Literal('issue:updated'),
          Type.Literal('pipeline:span_created'),
          Type.Literal('project:updated'),
          Type.Literal('pullrequest:approved'),
          Type.Literal('pullrequest:changes_request_created'),
          Type.Literal('pullrequest:changes_request_removed'),
          Type.Literal('pullrequest:comment_created'),
          Type.Literal('pullrequest:comment_deleted'),
          Type.Literal('pullrequest:comment_reopened'),
          Type.Literal('pullrequest:comment_resolved'),
          Type.Literal('pullrequest:comment_updated'),
          Type.Literal('pullrequest:created'),
          Type.Literal('pullrequest:fulfilled'),
          Type.Literal('pullrequest:push'),
          Type.Literal('pullrequest:rejected'),
          Type.Literal('pullrequest:unapproved'),
          Type.Literal('pullrequest:updated'),
          Type.Literal('repo:commit_comment_created'),
          Type.Literal('repo:commit_status_created'),
          Type.Literal('repo:commit_status_updated'),
          Type.Literal('repo:created'),
          Type.Literal('repo:deleted'),
          Type.Literal('repo:fork'),
          Type.Literal('repo:imported'),
          Type.Literal('repo:push'),
          Type.Literal('repo:transfer'),
          Type.Literal('repo:updated'),
        ],
        { description: 'The event identifier.' },
      ),
    ),
    category: Type.Optional(Type.String({ description: 'The category this event belongs to.' })),
    label: Type.Optional(Type.String({ description: 'Summary of the webhook event type.' })),
    description: Type.Optional(
      Type.String({ description: 'More detailed description of the webhook event type.' }),
    ),
  },
  {
    ref: 'hook_event',
    additionalProperties: false,
    description: 'An event, associated with a resource or subject type.',
  },
)

export type HookEvent = Static<typeof HookEventSchema>

export const PaginatedHookEventsSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          "Link to previous page if it exists. A collection's first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.",
      }),
    ),
    values: Type.Optional(Type.Array(HookEventSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_hook_events',
    additionalProperties: false,
    description: 'A paginated list of webhook types available to subscribe on.',
  },
)

export type PaginatedHookEvents = Static<typeof PaginatedHookEventsSchema>

export const ApplicationPropertySchema = Type.Object(
  {
    _attributes: Type.Optional(
      Type.Array(Type.Union([Type.Literal('public'), Type.Literal('read_only')])),
    ),
  },
  {
    ref: 'application_property',
    description:
      'An application property. It is a caller defined JSON object that Bitbucket will store and return. \nThe `_attributes` field at its top level can be used to control who is allowed to read and update the property. \nThe keys of the JSON object must match an allowed pattern. For details, \nsee [Application properties](/cloud/bitbucket/application-properties/).\n',
  },
)

export type ApplicationProperty = Static<typeof ApplicationPropertySchema>

export const DeploymentEnvironmentSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        uuid: Type.Optional(Type.String({ description: 'The UUID identifying the environment.' })),
        name: Type.Optional(Type.String({ description: 'The name of the environment.' })),
      },
      { description: 'A Bitbucket Deployment Environment.' },
    ),
  ],
  { ref: 'deployment_environment' },
)

export type DeploymentEnvironment = Static<typeof DeploymentEnvironmentSchema>

export const PaginatedEnvironmentsSchema = Type.Object(
  {
    page: Type.Optional(
      Type.Integer({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    values: Type.Optional(
      Type.Array(DeploymentEnvironmentSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
  },
  { ref: 'paginated_environments', description: 'A paged list of environments' },
)

export type PaginatedEnvironments = Static<typeof PaginatedEnvironmentsSchema>

export const LinkSchema = Type.Object(
  { href: Type.Optional(Type.String({ format: 'uri' })), name: Type.Optional(Type.String()) },
  {
    ref: 'link',
    additionalProperties: false,
    description: 'A link to a resource related to this object.',
  },
)

export type Link = Static<typeof LinkSchema>

export const AccountLinksSchema = Type.Object(
  { avatar: Type.Optional(LinkSchema) },
  { ref: 'account_links', description: 'Links related to an Account.' },
)

export type AccountLinks = Static<typeof AccountLinksSchema>

export const AccountSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        links: Type.Optional(AccountLinksSchema),
        created_on: Type.Optional(Type.String({ format: 'date-time' })),
        display_name: Type.Optional(Type.String()),
        uuid: Type.Optional(Type.String()),
      },
      { description: 'An account object.' },
    ),
  ],
  { ref: 'account' },
)

export type Account = Static<typeof AccountSchema>

export const AuthorSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        raw: Type.Optional(
          Type.String({
            description:
              'The raw author value from the repository. This may be the only value available if the author does not match a user in Bitbucket.',
          }),
        ),
        user: Type.Optional(AccountSchema),
      },
      { description: 'The author of a change in a repository' },
    ),
  ],
  { ref: 'author' },
)

export type Author = Static<typeof AuthorSchema>

export const CommitterSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        raw: Type.Optional(
          Type.String({
            description:
              'The raw committer value from the repository. This may be the only value available if the committer does not match a user in Bitbucket.',
          }),
        ),
        user: Type.Optional(AccountSchema),
      },
      { description: 'The committer of a change in a repository' },
    ),
  ],
  { ref: 'committer' },
)

export type Committer = Static<typeof CommitterSchema>

export const BaseCommitSchema = Type.Cyclic(
  {
    BaseCommitSchema: Type.Intersect([
      ObjectSchema,
      Type.Object(
        {
          hash: Type.Optional(Type.String({ pattern: '[0-9a-f]{7,}?' })),
          date: Type.Optional(Type.String({ format: 'date-time' })),
          author: Type.Optional(AuthorSchema),
          committer: Type.Optional(CommitterSchema),
          message: Type.Optional(Type.String()),
          summary: Type.Optional(
            Type.Object(
              {
                raw: Type.Optional(
                  Type.String({ description: 'The text as it was typed by a user.' }),
                ),
                markup: Type.Optional(
                  Type.Union(
                    [Type.Literal('markdown'), Type.Literal('creole'), Type.Literal('plaintext')],
                    {
                      description:
                        'The type of markup language the raw content is to be interpreted in.',
                    },
                  ),
                ),
                html: Type.Optional(
                  Type.String({ description: "The user's content rendered as HTML." }),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          parents: Type.Optional(Type.Array(Type.Ref('BaseCommitSchema'), { minItems: 0 })),
        },
        { description: 'The common base type for both repository and snippet commits.' },
      ),
    ]),
  },
  'BaseCommitSchema',
  { ref: 'base_commit' },
)

export type BaseCommit = Static<typeof BaseCommitSchema>

export const TeamLinksSchema = Type.Intersect(
  [
    AccountLinksSchema,
    Type.Object(
      {
        self: Type.Optional(LinkSchema),
        html: Type.Optional(LinkSchema),
        members: Type.Optional(LinkSchema),
        projects: Type.Optional(LinkSchema),
        repositories: Type.Optional(LinkSchema),
      },
      { description: 'Links related to a Team.' },
    ),
  ],
  { ref: 'team_links' },
)

export type TeamLinks = Static<typeof TeamLinksSchema>

export const TeamSchema = Type.Intersect(
  [
    AccountSchema,
    Type.Object({ links: Type.Optional(TeamLinksSchema) }, { description: 'A team object.' }),
  ],
  { ref: 'team' },
)

export type Team = Static<typeof TeamSchema>

export const ProjectSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        links: Type.Optional(
          Type.Object(
            {
              html: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              avatar: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        uuid: Type.Optional(Type.String({ description: "The project's immutable id." })),
        key: Type.Optional(Type.String({ description: "The project's key." })),
        owner: Type.Optional(TeamSchema),
        name: Type.Optional(Type.String({ description: 'The name of the project.' })),
        description: Type.Optional(Type.String()),
        is_private: Type.Optional(
          Type.Boolean({
            description:
              '\nIndicates whether the project is publicly accessible, or whether it is\nprivate to the team and consequently only visible to team members.\nNote that private projects cannot contain public repositories.',
          }),
        ),
        created_on: Type.Optional(Type.String({ format: 'date-time' })),
        updated_on: Type.Optional(Type.String({ format: 'date-time' })),
        has_publicly_visible_repos: Type.Optional(
          Type.Boolean({
            description:
              '\nIndicates whether the project contains publicly visible repositories.\nNote that private projects cannot contain public repositories.',
          }),
        ),
        enforced_signed_commits: Type.Optional(
          Type.Boolean({
            description:
              'Whether signed commits are required for this project:\n\n- true when the workspace is on a Premium plan and enforcement is enabled at the project or the\n  workspace level;\n- otherwise false.',
          }),
        ),
      },
      {
        description:
          'A Bitbucket project.\n            Projects are used by teams to organize repositories.',
      },
    ),
  ],
  { ref: 'project' },
)

export type Project = Static<typeof ProjectSchema>

export const ParticipantSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        user: Type.Optional(AccountSchema),
        role: Type.Optional(Type.Union([Type.Literal('PARTICIPANT'), Type.Literal('REVIEWER')])),
        approved: Type.Optional(Type.Boolean()),
        state: Type.Optional(
          Type.Union([Type.Literal('approved'), Type.Literal('changes_requested'), Type.Null()]),
        ),
        participated_on: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              "The ISO8601 timestamp of the participant's action. For approvers, this is the time of their approval. For commenters and pull request reviewers who are not approvers, this is the time they last commented, or null if they have not commented.",
          }),
        ),
      },
      {
        description: "Object describing a user's role on resources like commits or pull requests.",
      },
    ),
  ],
  { ref: 'participant' },
)

export type Participant = Static<typeof ParticipantSchema>

export const CommitSchema = Type.Cyclic(
  {
    RepositorySchema: Type.Intersect([
      ObjectSchema,
      Type.Object(
        {
          links: Type.Optional(
            Type.Object(
              {
                self: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                html: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                avatar: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                pullrequests: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                commits: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                forks: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                watchers: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                downloads: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                clone: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        href: Type.Optional(Type.String({ format: 'uri' })),
                        name: Type.Optional(Type.String()),
                      },
                      {
                        additionalProperties: false,
                        description: 'A link to a resource related to this object.',
                      },
                    ),
                  ),
                ),
                hooks: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          uuid: Type.Optional(
            Type.String({
              description:
                "The repository's immutable id. This can be used as a substitute for the slug segment in URLs. Doing this guarantees your URLs will survive renaming of the repository by its owner, or even transfer of the repository to a different user.",
            }),
          ),
          full_name: Type.Optional(
            Type.String({
              description:
                'The concatenation of the repository owner\'s username and the slugified name, e.g. "evzijst/interruptingcow". This is the same string used in Bitbucket URLs.',
            }),
          ),
          is_private: Type.Optional(Type.Boolean()),
          parent: Type.Optional(Type.Ref('RepositorySchema')),
          scm: Type.Optional(Type.Literal('git')),
          owner: Type.Optional(AccountSchema),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          created_on: Type.Optional(Type.String({ format: 'date-time' })),
          updated_on: Type.Optional(Type.String({ format: 'date-time' })),
          size: Type.Optional(Type.Integer()),
          language: Type.Optional(Type.String()),
          has_issues: Type.Optional(
            Type.Boolean({
              description:
                '\nThe issue tracker for this repository is enabled. Issue Tracker\nfeatures are not supported for repositories in workspaces\nadministered through admin.atlassian.com.\n',
            }),
          ),
          has_wiki: Type.Optional(
            Type.Boolean({
              description:
                '\nThe wiki for this repository is enabled. Wiki\nfeatures are not supported for repositories in workspaces\nadministered through admin.atlassian.com.\n',
            }),
          ),
          fork_policy: Type.Optional(
            Type.Union(
              [
                Type.Literal('allow_forks'),
                Type.Literal('no_public_forks'),
                Type.Literal('no_forks'),
              ],
              {
                description:
                  '\nControls the rules for forking this repository.\n\n* **allow_forks**: unrestricted forking\n* **no_public_forks**: restrict forking to private forks (forks cannot\n  be made public later)\n* **no_forks**: deny all forking\n',
              },
            ),
          ),
          enforced_signed_commits: Type.Optional(
            Type.Boolean({
              description:
                'Whether signed commits are required for this repository:\n\n- true when the workspace is on a Premium plan and enforcement is enabled at the repository, project,\n  or workspace level;\n- otherwise false.',
            }),
          ),
          project: Type.Optional(ProjectSchema),
          mainbranch: Type.Optional(Type.Ref('BranchSchema')),
        },
        { description: 'A Bitbucket repository.' },
      ),
    ]),
    RefSchema: Type.Object(
      {
        type: Type.String(),
        links: Type.Optional(
          Type.Object(
            {
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              commits: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              html: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        name: Type.Optional(Type.String({ description: 'The name of the ref.' })),
        target: Type.Optional(Type.Ref('CommitSchema')),
      },
      { description: 'A ref object, representing a branch or tag in a repository.' },
    ),
    BranchSchema: Type.Intersect([
      Type.Ref('RefSchema'),
      Type.Object(
        {
          merge_strategies: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('merge_commit'),
                Type.Literal('squash'),
                Type.Literal('fast_forward'),
                Type.Literal('squash_fast_forward'),
                Type.Literal('rebase_fast_forward'),
                Type.Literal('rebase_merge'),
              ]),
              {
                description: 'Available merge strategies for pull requests targeting this branch.',
              },
            ),
          ),
          default_merge_strategy: Type.Optional(
            Type.String({
              description: 'The default merge strategy for pull requests targeting this branch.',
            }),
          ),
        },
        { description: 'A branch object, representing a branch in a repository.' },
      ),
    ]),
    CommitSchema: Type.Intersect([
      BaseCommitSchema,
      Type.Object(
        {
          repository: Type.Optional(Type.Ref('RepositorySchema')),
          participants: Type.Optional(Type.Array(ParticipantSchema, { minItems: 0 })),
        },
        { description: 'A repository commit object.' },
      ),
    ]),
  },
  'CommitSchema',
  { ref: 'commit' },
)

export type Commit = Static<typeof CommitSchema>

export const RepositorySchema = Type.Cyclic(
  {
    CommitSchema: Type.Intersect([
      BaseCommitSchema,
      Type.Object(
        {
          repository: Type.Optional(Type.Ref('RepositorySchema')),
          participants: Type.Optional(Type.Array(ParticipantSchema, { minItems: 0 })),
        },
        { description: 'A repository commit object.' },
      ),
    ]),
    RefSchema: Type.Object(
      {
        type: Type.String(),
        links: Type.Optional(
          Type.Object(
            {
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              commits: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              html: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        name: Type.Optional(Type.String({ description: 'The name of the ref.' })),
        target: Type.Optional(Type.Ref('CommitSchema')),
      },
      { description: 'A ref object, representing a branch or tag in a repository.' },
    ),
    BranchSchema: Type.Intersect([
      Type.Ref('RefSchema'),
      Type.Object(
        {
          merge_strategies: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('merge_commit'),
                Type.Literal('squash'),
                Type.Literal('fast_forward'),
                Type.Literal('squash_fast_forward'),
                Type.Literal('rebase_fast_forward'),
                Type.Literal('rebase_merge'),
              ]),
              {
                description: 'Available merge strategies for pull requests targeting this branch.',
              },
            ),
          ),
          default_merge_strategy: Type.Optional(
            Type.String({
              description: 'The default merge strategy for pull requests targeting this branch.',
            }),
          ),
        },
        { description: 'A branch object, representing a branch in a repository.' },
      ),
    ]),
    RepositorySchema: Type.Intersect([
      ObjectSchema,
      Type.Object(
        {
          links: Type.Optional(
            Type.Object(
              {
                self: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                html: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                avatar: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                pullrequests: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                commits: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                forks: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                watchers: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                downloads: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                clone: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        href: Type.Optional(Type.String({ format: 'uri' })),
                        name: Type.Optional(Type.String()),
                      },
                      {
                        additionalProperties: false,
                        description: 'A link to a resource related to this object.',
                      },
                    ),
                  ),
                ),
                hooks: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          uuid: Type.Optional(
            Type.String({
              description:
                "The repository's immutable id. This can be used as a substitute for the slug segment in URLs. Doing this guarantees your URLs will survive renaming of the repository by its owner, or even transfer of the repository to a different user.",
            }),
          ),
          full_name: Type.Optional(
            Type.String({
              description:
                'The concatenation of the repository owner\'s username and the slugified name, e.g. "evzijst/interruptingcow". This is the same string used in Bitbucket URLs.',
            }),
          ),
          is_private: Type.Optional(Type.Boolean()),
          parent: Type.Optional(Type.Ref('RepositorySchema')),
          scm: Type.Optional(Type.Literal('git')),
          owner: Type.Optional(AccountSchema),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          created_on: Type.Optional(Type.String({ format: 'date-time' })),
          updated_on: Type.Optional(Type.String({ format: 'date-time' })),
          size: Type.Optional(Type.Integer()),
          language: Type.Optional(Type.String()),
          has_issues: Type.Optional(
            Type.Boolean({
              description:
                '\nThe issue tracker for this repository is enabled. Issue Tracker\nfeatures are not supported for repositories in workspaces\nadministered through admin.atlassian.com.\n',
            }),
          ),
          has_wiki: Type.Optional(
            Type.Boolean({
              description:
                '\nThe wiki for this repository is enabled. Wiki\nfeatures are not supported for repositories in workspaces\nadministered through admin.atlassian.com.\n',
            }),
          ),
          fork_policy: Type.Optional(
            Type.Union(
              [
                Type.Literal('allow_forks'),
                Type.Literal('no_public_forks'),
                Type.Literal('no_forks'),
              ],
              {
                description:
                  '\nControls the rules for forking this repository.\n\n* **allow_forks**: unrestricted forking\n* **no_public_forks**: restrict forking to private forks (forks cannot\n  be made public later)\n* **no_forks**: deny all forking\n',
              },
            ),
          ),
          enforced_signed_commits: Type.Optional(
            Type.Boolean({
              description:
                'Whether signed commits are required for this repository:\n\n- true when the workspace is on a Premium plan and enforcement is enabled at the repository, project,\n  or workspace level;\n- otherwise false.',
            }),
          ),
          project: Type.Optional(ProjectSchema),
          mainbranch: Type.Optional(Type.Ref('BranchSchema')),
        },
        { description: 'A Bitbucket repository.' },
      ),
    ]),
  },
  'RepositorySchema',
  { ref: 'repository' },
)

export type Repository = Static<typeof RepositorySchema>

export const BranchSchema = Type.Cyclic(
  {
    RepositorySchema: Type.Intersect([
      ObjectSchema,
      Type.Object(
        {
          links: Type.Optional(
            Type.Object(
              {
                self: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                html: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                avatar: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                pullrequests: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                commits: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                forks: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                watchers: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                downloads: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                clone: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        href: Type.Optional(Type.String({ format: 'uri' })),
                        name: Type.Optional(Type.String()),
                      },
                      {
                        additionalProperties: false,
                        description: 'A link to a resource related to this object.',
                      },
                    ),
                  ),
                ),
                hooks: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          uuid: Type.Optional(
            Type.String({
              description:
                "The repository's immutable id. This can be used as a substitute for the slug segment in URLs. Doing this guarantees your URLs will survive renaming of the repository by its owner, or even transfer of the repository to a different user.",
            }),
          ),
          full_name: Type.Optional(
            Type.String({
              description:
                'The concatenation of the repository owner\'s username and the slugified name, e.g. "evzijst/interruptingcow". This is the same string used in Bitbucket URLs.',
            }),
          ),
          is_private: Type.Optional(Type.Boolean()),
          parent: Type.Optional(Type.Ref('RepositorySchema')),
          scm: Type.Optional(Type.Literal('git')),
          owner: Type.Optional(AccountSchema),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          created_on: Type.Optional(Type.String({ format: 'date-time' })),
          updated_on: Type.Optional(Type.String({ format: 'date-time' })),
          size: Type.Optional(Type.Integer()),
          language: Type.Optional(Type.String()),
          has_issues: Type.Optional(
            Type.Boolean({
              description:
                '\nThe issue tracker for this repository is enabled. Issue Tracker\nfeatures are not supported for repositories in workspaces\nadministered through admin.atlassian.com.\n',
            }),
          ),
          has_wiki: Type.Optional(
            Type.Boolean({
              description:
                '\nThe wiki for this repository is enabled. Wiki\nfeatures are not supported for repositories in workspaces\nadministered through admin.atlassian.com.\n',
            }),
          ),
          fork_policy: Type.Optional(
            Type.Union(
              [
                Type.Literal('allow_forks'),
                Type.Literal('no_public_forks'),
                Type.Literal('no_forks'),
              ],
              {
                description:
                  '\nControls the rules for forking this repository.\n\n* **allow_forks**: unrestricted forking\n* **no_public_forks**: restrict forking to private forks (forks cannot\n  be made public later)\n* **no_forks**: deny all forking\n',
              },
            ),
          ),
          enforced_signed_commits: Type.Optional(
            Type.Boolean({
              description:
                'Whether signed commits are required for this repository:\n\n- true when the workspace is on a Premium plan and enforcement is enabled at the repository, project,\n  or workspace level;\n- otherwise false.',
            }),
          ),
          project: Type.Optional(ProjectSchema),
          mainbranch: Type.Optional(Type.Ref('BranchSchema')),
        },
        { description: 'A Bitbucket repository.' },
      ),
    ]),
    CommitSchema: Type.Intersect([
      BaseCommitSchema,
      Type.Object(
        {
          repository: Type.Optional(Type.Ref('RepositorySchema')),
          participants: Type.Optional(Type.Array(ParticipantSchema, { minItems: 0 })),
        },
        { description: 'A repository commit object.' },
      ),
    ]),
    RefSchema: Type.Object(
      {
        type: Type.String(),
        links: Type.Optional(
          Type.Object(
            {
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              commits: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              html: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        name: Type.Optional(Type.String({ description: 'The name of the ref.' })),
        target: Type.Optional(Type.Ref('CommitSchema')),
      },
      { description: 'A ref object, representing a branch or tag in a repository.' },
    ),
    BranchSchema: Type.Intersect([
      Type.Ref('RefSchema'),
      Type.Object(
        {
          merge_strategies: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('merge_commit'),
                Type.Literal('squash'),
                Type.Literal('fast_forward'),
                Type.Literal('squash_fast_forward'),
                Type.Literal('rebase_fast_forward'),
                Type.Literal('rebase_merge'),
              ]),
              {
                description: 'Available merge strategies for pull requests targeting this branch.',
              },
            ),
          ),
          default_merge_strategy: Type.Optional(
            Type.String({
              description: 'The default merge strategy for pull requests targeting this branch.',
            }),
          ),
        },
        { description: 'A branch object, representing a branch in a repository.' },
      ),
    ]),
  },
  'BranchSchema',
  { ref: 'branch' },
)

export type Branch = Static<typeof BranchSchema>

export const RefSchema = Type.Cyclic(
  {
    RepositorySchema: Type.Intersect([
      ObjectSchema,
      Type.Object(
        {
          links: Type.Optional(
            Type.Object(
              {
                self: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                html: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                avatar: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                pullrequests: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                commits: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                forks: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                watchers: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                downloads: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                clone: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        href: Type.Optional(Type.String({ format: 'uri' })),
                        name: Type.Optional(Type.String()),
                      },
                      {
                        additionalProperties: false,
                        description: 'A link to a resource related to this object.',
                      },
                    ),
                  ),
                ),
                hooks: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          uuid: Type.Optional(
            Type.String({
              description:
                "The repository's immutable id. This can be used as a substitute for the slug segment in URLs. Doing this guarantees your URLs will survive renaming of the repository by its owner, or even transfer of the repository to a different user.",
            }),
          ),
          full_name: Type.Optional(
            Type.String({
              description:
                'The concatenation of the repository owner\'s username and the slugified name, e.g. "evzijst/interruptingcow". This is the same string used in Bitbucket URLs.',
            }),
          ),
          is_private: Type.Optional(Type.Boolean()),
          parent: Type.Optional(Type.Ref('RepositorySchema')),
          scm: Type.Optional(Type.Literal('git')),
          owner: Type.Optional(AccountSchema),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          created_on: Type.Optional(Type.String({ format: 'date-time' })),
          updated_on: Type.Optional(Type.String({ format: 'date-time' })),
          size: Type.Optional(Type.Integer()),
          language: Type.Optional(Type.String()),
          has_issues: Type.Optional(
            Type.Boolean({
              description:
                '\nThe issue tracker for this repository is enabled. Issue Tracker\nfeatures are not supported for repositories in workspaces\nadministered through admin.atlassian.com.\n',
            }),
          ),
          has_wiki: Type.Optional(
            Type.Boolean({
              description:
                '\nThe wiki for this repository is enabled. Wiki\nfeatures are not supported for repositories in workspaces\nadministered through admin.atlassian.com.\n',
            }),
          ),
          fork_policy: Type.Optional(
            Type.Union(
              [
                Type.Literal('allow_forks'),
                Type.Literal('no_public_forks'),
                Type.Literal('no_forks'),
              ],
              {
                description:
                  '\nControls the rules for forking this repository.\n\n* **allow_forks**: unrestricted forking\n* **no_public_forks**: restrict forking to private forks (forks cannot\n  be made public later)\n* **no_forks**: deny all forking\n',
              },
            ),
          ),
          enforced_signed_commits: Type.Optional(
            Type.Boolean({
              description:
                'Whether signed commits are required for this repository:\n\n- true when the workspace is on a Premium plan and enforcement is enabled at the repository, project,\n  or workspace level;\n- otherwise false.',
            }),
          ),
          project: Type.Optional(ProjectSchema),
          mainbranch: Type.Optional(Type.Ref('BranchSchema')),
        },
        { description: 'A Bitbucket repository.' },
      ),
    ]),
    CommitSchema: Type.Intersect([
      BaseCommitSchema,
      Type.Object(
        {
          repository: Type.Optional(Type.Ref('RepositorySchema')),
          participants: Type.Optional(Type.Array(ParticipantSchema, { minItems: 0 })),
        },
        { description: 'A repository commit object.' },
      ),
    ]),
    BranchSchema: Type.Intersect([
      Type.Ref('RefSchema'),
      Type.Object(
        {
          merge_strategies: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('merge_commit'),
                Type.Literal('squash'),
                Type.Literal('fast_forward'),
                Type.Literal('squash_fast_forward'),
                Type.Literal('rebase_fast_forward'),
                Type.Literal('rebase_merge'),
              ]),
              {
                description: 'Available merge strategies for pull requests targeting this branch.',
              },
            ),
          ),
          default_merge_strategy: Type.Optional(
            Type.String({
              description: 'The default merge strategy for pull requests targeting this branch.',
            }),
          ),
        },
        { description: 'A branch object, representing a branch in a repository.' },
      ),
    ]),
    RefSchema: Type.Object(
      {
        type: Type.String(),
        links: Type.Optional(
          Type.Object(
            {
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              commits: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              html: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        name: Type.Optional(Type.String({ description: 'The name of the ref.' })),
        target: Type.Optional(Type.Ref('CommitSchema')),
      },
      { description: 'A ref object, representing a branch or tag in a repository.' },
    ),
  },
  'RefSchema',
  { ref: 'ref' },
)

export type Ref = Static<typeof RefSchema>

export const DeploymentReleaseSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        uuid: Type.Optional(Type.String({ description: 'The UUID identifying the release.' })),
        name: Type.Optional(Type.String({ description: 'The name of the release.' })),
        url: Type.Optional(
          Type.String({
            format: 'uri',
            description: 'Link to the pipeline that produced the release.',
          }),
        ),
        commit: Type.Optional(CommitSchema),
        created_on: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The timestamp when the release was created.',
          }),
        ),
      },
      { description: 'A Bitbucket Deployment Release.' },
    ),
  ],
  { ref: 'deployment_release' },
)

export type DeploymentRelease = Static<typeof DeploymentReleaseSchema>

export const DeploymentStateSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object({}, { description: 'The representation of the progress state of a deployment.' }),
  ],
  { ref: 'deployment_state' },
)

export type DeploymentState = Static<typeof DeploymentStateSchema>

export const DeploymentSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        uuid: Type.Optional(Type.String({ description: 'The UUID identifying the deployment.' })),
        state: Type.Optional(DeploymentStateSchema),
        environment: Type.Optional(DeploymentEnvironmentSchema),
        release: Type.Optional(DeploymentReleaseSchema),
      },
      { description: 'A Bitbucket Deployment.' },
    ),
  ],
  { ref: 'deployment' },
)

export type Deployment = Static<typeof DeploymentSchema>

export const DeploymentStateUndeployedSchema = Type.Intersect(
  [
    DeploymentStateSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('UNDEPLOYED', { description: 'The name of deployment state (UNDEPLOYED).' }),
        ),
        trigger_url: Type.Optional(
          Type.String({ format: 'uri', description: 'Link to trigger the deployment.' }),
        ),
      },
      { description: 'A Bitbucket Deployment UNDEPLOYED deployment state.' },
    ),
  ],
  { ref: 'deployment_state_undeployed' },
)

export type DeploymentStateUndeployed = Static<typeof DeploymentStateUndeployedSchema>

export const DeploymentStateInProgressSchema = Type.Intersect(
  [
    DeploymentStateSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('IN_PROGRESS', {
            description: 'The name of deployment state (IN_PROGRESS).',
          }),
        ),
        url: Type.Optional(
          Type.String({ format: 'uri', description: 'Link to the deployment result.' }),
        ),
        deployer: Type.Optional(AccountSchema),
        start_date: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The timestamp when the deployment was started.',
          }),
        ),
      },
      { description: 'A Bitbucket Deployment IN_PROGRESS deployment state.' },
    ),
  ],
  { ref: 'deployment_state_in_progress' },
)

export type DeploymentStateInProgress = Static<typeof DeploymentStateInProgressSchema>

export const DeploymentStateCompletedStatusSchema = Type.Intersect(
  [ObjectSchema, Type.Object({}, { description: 'The status of a completed deployment.' })],
  { ref: 'deployment_state_completed_status' },
)

export type DeploymentStateCompletedStatus = Static<typeof DeploymentStateCompletedStatusSchema>

export const DeploymentStateCompletedSchema = Type.Intersect(
  [
    DeploymentStateSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('COMPLETED', { description: 'The name of deployment state (COMPLETED).' }),
        ),
        url: Type.Optional(
          Type.String({ format: 'uri', description: 'Link to the deployment result.' }),
        ),
        deployer: Type.Optional(AccountSchema),
        status: Type.Optional(DeploymentStateCompletedStatusSchema),
        start_date: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The timestamp when the deployment was started.',
          }),
        ),
        completion_date: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The timestamp when the deployment completed.',
          }),
        ),
      },
      { description: 'A Bitbucket Deployment COMPLETED deployment state.' },
    ),
  ],
  { ref: 'deployment_state_completed' },
)

export type DeploymentStateCompleted = Static<typeof DeploymentStateCompletedSchema>

export const DeploymentStateCompletedStatusSuccessfulSchema = Type.Intersect(
  [
    DeploymentStateCompletedStatusSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('SUCCESSFUL', {
            description: 'The name of the completed deployment status (SUCCESSFUL).',
          }),
        ),
      },
      { description: 'A SUCCESSFUL completed deployment status.' },
    ),
  ],
  { ref: 'deployment_state_completed_status_successful' },
)

export type DeploymentStateCompletedStatusSuccessful = Static<
  typeof DeploymentStateCompletedStatusSuccessfulSchema
>

export const DeploymentStateCompletedStatusFailedSchema = Type.Intersect(
  [
    DeploymentStateCompletedStatusSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('FAILED', {
            description: 'The name of the completed deployment status (FAILED).',
          }),
        ),
      },
      { description: 'A FAILED completed deployment status.' },
    ),
  ],
  { ref: 'deployment_state_completed_status_failed' },
)

export type DeploymentStateCompletedStatusFailed = Static<
  typeof DeploymentStateCompletedStatusFailedSchema
>

export const DeploymentStateCompletedStatusStoppedSchema = Type.Intersect(
  [
    DeploymentStateCompletedStatusSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('STOPPED', {
            description: 'The name of the completed deployment status (STOPPED).',
          }),
        ),
      },
      { description: 'A STOPPED completed deployment status.' },
    ),
  ],
  { ref: 'deployment_state_completed_status_stopped' },
)

export type DeploymentStateCompletedStatusStopped = Static<
  typeof DeploymentStateCompletedStatusStoppedSchema
>

export const PaginatedDeploymentsSchema = Type.Object(
  {
    page: Type.Optional(
      Type.Integer({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    values: Type.Optional(
      Type.Array(DeploymentSchema, { minItems: 0, description: 'The values of the current page.' }),
    ),
    size: Type.Optional(
      Type.Integer({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
  },
  { ref: 'paginated_deployments', description: 'A paged list of deployments' },
)

export type PaginatedDeployments = Static<typeof PaginatedDeploymentsSchema>

export const DeploymentVariableSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        uuid: Type.Optional(Type.String({ description: 'The UUID identifying the variable.' })),
        key: Type.Optional(Type.String({ description: 'The unique name of the variable.' })),
        value: Type.Optional(
          Type.String({
            description:
              'The value of the variable. If the variable is secured, this will be empty.',
          }),
        ),
        secured: Type.Optional(
          Type.Boolean({
            description:
              'If true, this variable will be treated as secured. The value will never be exposed in the logs or the REST API.',
          }),
        ),
      },
      { description: 'A Pipelines deployment variable.' },
    ),
  ],
  { ref: 'deployment_variable' },
)

export type DeploymentVariable = Static<typeof DeploymentVariableSchema>

export const PaginatedDeploymentVariableSchema = Type.Object(
  {
    page: Type.Optional(
      Type.Integer({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    values: Type.Optional(
      Type.Array(DeploymentVariableSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
  },
  { ref: 'paginated_deployment_variable', description: 'A paged list of deployment variables.' },
)

export type PaginatedDeploymentVariable = Static<typeof PaginatedDeploymentVariableSchema>

export const ReportDataSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('BOOLEAN'),
          Type.Literal('DATE'),
          Type.Literal('DURATION'),
          Type.Literal('LINK'),
          Type.Literal('NUMBER'),
          Type.Literal('PERCENTAGE'),
          Type.Literal('TEXT'),
        ],
        {
          description:
            'The type of data contained in the value field. If not provided, then the value will be detected as a boolean, number or string.',
        },
      ),
    ),
    title: Type.Optional(
      Type.String({ description: 'A string describing what this data field represents.' }),
    ),
    value: Type.Optional(Type.Object({}, { description: 'The value of the data element.' })),
  },
  {
    ref: 'report_data',
    description: 'A key-value element that will be displayed along with the report.',
  },
)

export type ReportData = Static<typeof ReportDataSchema>

export const ReportSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        uuid: Type.Optional(
          Type.String({ description: 'The UUID that can be used to identify the report.' }),
        ),
        title: Type.Optional(Type.String({ description: 'The title of the report.' })),
        details: Type.Optional(
          Type.String({ description: 'A string to describe the purpose of the report.' }),
        ),
        external_id: Type.Optional(
          Type.String({
            description:
              "ID of the report provided by the report creator. It can be used to identify the report as an alternative to it's generated uuid. It is not used by Bitbucket, but only by the report creator for updating or deleting this specific report. Needs to be unique.",
          }),
        ),
        reporter: Type.Optional(
          Type.String({
            description: 'A string to describe the tool or company who created the report.',
          }),
        ),
        link: Type.Optional(
          Type.String({
            format: 'uri',
            description: 'A URL linking to the results of the report in an external tool.',
          }),
        ),
        remote_link_enabled: Type.Optional(
          Type.Boolean({
            description:
              'If enabled, a remote link is created in Jira for the work item associated with the commit the report belongs to.',
          }),
        ),
        logo_url: Type.Optional(
          Type.String({
            format: 'uri',
            description:
              'A URL to the report logo. If none is provided, the default insights logo will be used.',
          }),
        ),
        report_type: Type.Optional(
          Type.Union(
            [
              Type.Literal('SECURITY'),
              Type.Literal('COVERAGE'),
              Type.Literal('TEST'),
              Type.Literal('BUG'),
            ],
            { description: 'The type of the report.' },
          ),
        ),
        result: Type.Optional(
          Type.Union([Type.Literal('PASSED'), Type.Literal('FAILED'), Type.Literal('PENDING')], {
            description: 'The state of the report. May be set to PENDING and later updated.',
          }),
        ),
        data: Type.Optional(
          Type.Array(ReportDataSchema, {
            description:
              'An array of data fields to display information on the report. Maximum 10.',
          }),
        ),
        created_on: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The timestamp when the report was created.',
          }),
        ),
        updated_on: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The timestamp when the report was updated.',
          }),
        ),
      },
      { description: 'A report for a commit.' },
    ),
  ],
  { ref: 'report' },
)

export type Report = Static<typeof ReportSchema>

export const ReportAnnotationSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        external_id: Type.Optional(
          Type.String({
            description:
              "ID of the annotation provided by the annotation creator. It can be used to identify the annotation as an alternative to it's generated uuid. It is not used by Bitbucket, but only by the annotation creator for updating or deleting this specific annotation. Needs to be unique.",
          }),
        ),
        uuid: Type.Optional(
          Type.String({ description: 'The UUID that can be used to identify the annotation.' }),
        ),
        annotation_type: Type.Optional(
          Type.Union(
            [Type.Literal('VULNERABILITY'), Type.Literal('CODE_SMELL'), Type.Literal('BUG')],
            { description: 'The type of the report.' },
          ),
        ),
        path: Type.Optional(
          Type.String({
            description:
              'The path of the file on which this annotation should be placed. This is the path of the file relative to the git repository. If no path is provided, then it will appear in the overview modal on all pull requests where the tip of the branch is the given commit, regardless of which files were modified.',
          }),
        ),
        line: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              'The line number that the annotation should belong to. If no line number is provided, then it will default to 0 and in a pull request it will appear at the top of the file specified by the path field.',
          }),
        ),
        summary: Type.Optional(Type.String({ description: 'The message to display to users.' })),
        details: Type.Optional(
          Type.String({
            description: 'The details to show to users when clicking on the annotation.',
          }),
        ),
        result: Type.Optional(
          Type.Union(
            [
              Type.Literal('PASSED'),
              Type.Literal('FAILED'),
              Type.Literal('SKIPPED'),
              Type.Literal('IGNORED'),
            ],
            { description: 'The state of the report. May be set to PENDING and later updated.' },
          ),
        ),
        severity: Type.Optional(
          Type.Union(
            [
              Type.Literal('CRITICAL'),
              Type.Literal('HIGH'),
              Type.Literal('MEDIUM'),
              Type.Literal('LOW'),
            ],
            { description: 'The severity of the annotation.' },
          ),
        ),
        link: Type.Optional(
          Type.String({
            format: 'uri',
            description: 'A URL linking to the annotation in an external tool.',
          }),
        ),
        created_on: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The timestamp when the report was created.',
          }),
        ),
        updated_on: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The timestamp when the report was updated.',
          }),
        ),
      },
      { description: 'A report for a commit.' },
    ),
  ],
  { ref: 'report_annotation' },
)

export type ReportAnnotation = Static<typeof ReportAnnotationSchema>

export const PaginatedReportsSchema = Type.Object(
  {
    page: Type.Optional(
      Type.Integer({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    values: Type.Optional(
      Type.Array(ReportSchema, { minItems: 0, description: 'The values of the current page.' }),
    ),
    size: Type.Optional(
      Type.Integer({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
  },
  { ref: 'paginated_reports', description: 'A paginated list of reports.' },
)

export type PaginatedReports = Static<typeof PaginatedReportsSchema>

export const PaginatedAnnotationsSchema = Type.Object(
  {
    page: Type.Optional(
      Type.Integer({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    values: Type.Optional(
      Type.Array(ReportAnnotationSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
  },
  { ref: 'paginated_annotations', description: 'A paginated list of annotations.' },
)

export type PaginatedAnnotations = Static<typeof PaginatedAnnotationsSchema>

export const PipelinesConfigSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        enabled: Type.Optional(
          Type.Boolean({ description: 'Whether Pipelines is enabled for the repository.' }),
        ),
        repository: Type.Optional(RepositorySchema),
      },
      { description: 'The Pipelines configuration for a repository.' },
    ),
  ],
  { ref: 'pipelines_config' },
)

export type PipelinesConfig = Static<typeof PipelinesConfigSchema>

export const PipelineTargetSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object({}, { description: 'A representation of the target that a pipeline executes on.' }),
  ],
  { ref: 'pipeline_target' },
)

export type PipelineTarget = Static<typeof PipelineTargetSchema>

export const PipelineTriggerSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object({}, { description: 'A representation of the trigger used for a pipeline.' }),
  ],
  { ref: 'pipeline_trigger' },
)

export type PipelineTrigger = Static<typeof PipelineTriggerSchema>

export const PipelineStateSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object({}, { description: 'The representation of the progress state of a pipeline.' }),
  ],
  { ref: 'pipeline_state' },
)

export type PipelineState = Static<typeof PipelineStateSchema>

export const PipelineVariableSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        uuid: Type.Optional(Type.String({ description: 'The UUID identifying the variable.' })),
        key: Type.Optional(Type.String({ description: 'The unique name of the variable.' })),
        value: Type.Optional(
          Type.String({
            description:
              'The value of the variable. If the variable is secured, this will be empty.',
          }),
        ),
        secured: Type.Optional(
          Type.Boolean({
            description:
              'If true, this variable will be treated as secured. The value will never be exposed in the logs or the REST API.',
          }),
        ),
      },
      { description: 'A Pipelines variable.' },
    ),
  ],
  { ref: 'pipeline_variable' },
)

export type PipelineVariable = Static<typeof PipelineVariableSchema>

export const PipelineConfigurationSourceSchema = Type.Object(
  {
    source: Type.String({ description: 'Identifier of the configuration source' }),
    uri: Type.String({
      format: 'uri',
      description: 'Link to the configuration source view or its immediate content',
    }),
  },
  {
    ref: 'pipeline_configuration_source',
    description: 'Information about the source of the pipeline configuration',
  },
)

export type PipelineConfigurationSource = Static<typeof PipelineConfigurationSourceSchema>

export const PipelinesLinksSectionHrefSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      { href: Type.Optional(Type.String({ format: 'uri', description: 'A link' })) },
      { description: 'A links section href' },
    ),
  ],
  { ref: 'pipelines_links_section_href' },
)

export type PipelinesLinksSectionHref = Static<typeof PipelinesLinksSectionHrefSchema>

export const PipelinesPipelineLinksSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        self: Type.Optional(PipelinesLinksSectionHrefSchema),
        steps: Type.Optional(PipelinesLinksSectionHrefSchema),
      },
      { description: 'Links section for a Pipeline.' },
    ),
  ],
  { ref: 'pipelines_pipeline_links' },
)

export type PipelinesPipelineLinks = Static<typeof PipelinesPipelineLinksSchema>

export const PipelineSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        uuid: Type.Optional(Type.String({ description: 'The UUID identifying the pipeline.' })),
        build_number: Type.Optional(
          Type.Integer({ description: 'The build number of the pipeline.' }),
        ),
        creator: Type.Optional(AccountSchema),
        repository: Type.Optional(RepositorySchema),
        target: Type.Optional(PipelineTargetSchema),
        trigger: Type.Optional(PipelineTriggerSchema),
        state: Type.Optional(PipelineStateSchema),
        variables: Type.Optional(
          Type.Array(PipelineVariableSchema, {
            minItems: 0,
            description: 'The variables for the pipeline.',
          }),
        ),
        created_on: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The timestamp when the pipeline was created.',
          }),
        ),
        completed_on: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'The timestamp when the Pipeline was completed. This is not set if the pipeline is still in progress.',
          }),
        ),
        build_seconds_used: Type.Optional(
          Type.Integer({ description: 'The number of build seconds used by this pipeline.' }),
        ),
        configuration_sources: Type.Optional(
          Type.Array(PipelineConfigurationSourceSchema, {
            minItems: 0,
            description: 'An ordered list of sources of the pipeline configuration',
          }),
        ),
        links: Type.Optional(PipelinesPipelineLinksSchema),
      },
      { description: 'A Bitbucket Pipeline. This represents an actual pipeline result.' },
    ),
  ],
  { ref: 'pipeline' },
)

export type Pipeline = Static<typeof PipelineSchema>

export const PipelineCacheSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        uuid: Type.Optional(
          Type.String({ description: 'The UUID identifying the pipeline cache.' }),
        ),
        pipeline_uuid: Type.Optional(
          Type.String({ description: 'The UUID of the pipeline that created the cache.' }),
        ),
        step_uuid: Type.Optional(
          Type.String({ description: 'The uuid of the step that created the cache.' }),
        ),
        name: Type.Optional(Type.String({ description: 'The name of the cache.' })),
        key_hash: Type.Optional(Type.String({ description: 'The key hash of the cache version.' })),
        path: Type.Optional(
          Type.String({ description: 'The path where the cache contents were retrieved from.' }),
        ),
        file_size_bytes: Type.Optional(
          Type.Integer({
            description: 'The size of the file containing the archive of the cache.',
          }),
        ),
        created_on: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The timestamp when the cache was created.',
          }),
        ),
      },
      { description: 'A representation of metadata for a pipeline cache for given repository.' },
    ),
  ],
  { ref: 'pipeline_cache' },
)

export type PipelineCache = Static<typeof PipelineCacheSchema>

export const PaginatedPipelineCachesSchema = Type.Object(
  {
    page: Type.Optional(
      Type.Integer({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    values: Type.Optional(
      Type.Array(PipelineCacheSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
  },
  { ref: 'paginated_pipeline_caches', description: 'A paged list of pipeline caches' },
)

export type PaginatedPipelineCaches = Static<typeof PaginatedPipelineCachesSchema>

export const PipelineCacheContentUriSchema = Type.Object(
  {
    uri: Type.Optional(
      Type.String({ format: 'uri', description: 'The uri for pipeline cache content.' }),
    ),
  },
  {
    ref: 'pipeline_cache_content_uri',
    description: 'A representation of the location of pipeline cache content.',
  },
)

export type PipelineCacheContentUri = Static<typeof PipelineCacheContentUriSchema>

export const PipelineSelectorSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('branches'),
              Type.Literal('tags'),
              Type.Literal('bookmarks'),
              Type.Literal('default'),
              Type.Literal('custom'),
            ],
            { description: 'The type of selector.' },
          ),
        ),
        pattern: Type.Optional(
          Type.String({ description: 'The name of the matching pipeline definition.' }),
        ),
      },
      {
        description:
          'A representation of the selector that was used to identify the pipeline in the YML file.',
      },
    ),
  ],
  { ref: 'pipeline_selector' },
)

export type PipelineSelector = Static<typeof PipelineSelectorSchema>

export const PipelineRefTargetSchema = Type.Intersect(
  [
    PipelineTargetSchema,
    Type.Object(
      {
        ref_type: Type.Optional(
          Type.Union(
            [
              Type.Literal('branch'),
              Type.Literal('tag'),
              Type.Literal('named_branch'),
              Type.Literal('bookmark'),
            ],
            { description: 'The type of reference (branch/tag).' },
          ),
        ),
        ref_name: Type.Optional(Type.String({ description: 'The name of the reference.' })),
        commit: Type.Optional(CommitSchema),
        selector: Type.Optional(PipelineSelectorSchema),
      },
      { description: 'A Bitbucket Pipelines reference target.' },
    ),
  ],
  { ref: 'pipeline_ref_target' },
)

export type PipelineRefTarget = Static<typeof PipelineRefTargetSchema>

export const PipelineCommitTargetSchema = Type.Intersect(
  [
    PipelineTargetSchema,
    Type.Object(
      { commit: Type.Optional(CommitSchema), selector: Type.Optional(PipelineSelectorSchema) },
      { description: 'A Bitbucket Pipelines commit target.' },
    ),
  ],
  { ref: 'pipeline_commit_target' },
)

export type PipelineCommitTarget = Static<typeof PipelineCommitTargetSchema>

export const PipelineTriggerPushSchema = Type.Intersect(
  [PipelineTriggerSchema, Type.Object({}, { description: 'A Bitbucket Pipelines PUSH trigger.' })],
  { ref: 'pipeline_trigger_push' },
)

export type PipelineTriggerPush = Static<typeof PipelineTriggerPushSchema>

export const PipelineTriggerManualSchema = Type.Intersect(
  [
    PipelineTriggerSchema,
    Type.Object({}, { description: 'A Bitbucket Pipelines MANUAL trigger.' }),
  ],
  { ref: 'pipeline_trigger_manual' },
)

export type PipelineTriggerManual = Static<typeof PipelineTriggerManualSchema>

export const PipelineStatePendingSchema = Type.Intersect(
  [
    PipelineStateSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('PENDING', { description: 'The name of pipeline state (PENDING).' }),
        ),
      },
      { description: 'A Bitbucket Pipelines PENDING pipeline state.' },
    ),
  ],
  { ref: 'pipeline_state_pending' },
)

export type PipelineStatePending = Static<typeof PipelineStatePendingSchema>

export const PipelineStateInProgressStageSchema = Type.Intersect(
  [ObjectSchema, Type.Object({}, { description: 'A result of an in progress pipeline state.' })],
  { ref: 'pipeline_state_in_progress_stage' },
)

export type PipelineStateInProgressStage = Static<typeof PipelineStateInProgressStageSchema>

export const PipelineStateInProgressSchema = Type.Intersect(
  [
    PipelineStateSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('IN_PROGRESS', { description: 'The name of pipeline state (IN_PROGRESS).' }),
        ),
        stage: Type.Optional(PipelineStateInProgressStageSchema),
      },
      { description: 'A Bitbucket Pipelines IN_PROGRESS pipeline state.' },
    ),
  ],
  { ref: 'pipeline_state_in_progress' },
)

export type PipelineStateInProgress = Static<typeof PipelineStateInProgressSchema>

export const PipelineStateInProgressRunningSchema = Type.Intersect(
  [
    PipelineStateInProgressStageSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('RUNNING', { description: 'The name of the stage (RUNNING)' }),
        ),
      },
      { description: 'A Bitbucket Pipelines RUNNING stage of a pipeline that is in progress.' },
    ),
  ],
  { ref: 'pipeline_state_in_progress_running' },
)

export type PipelineStateInProgressRunning = Static<typeof PipelineStateInProgressRunningSchema>

export const PipelineStateInProgressPausedSchema = Type.Intersect(
  [
    PipelineStateInProgressStageSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('PAUSED', { description: 'The name of the stage (PAUSED)' }),
        ),
      },
      { description: 'A Bitbucket Pipelines PAUSED stage of a pipeline that is in progress.' },
    ),
  ],
  { ref: 'pipeline_state_in_progress_paused' },
)

export type PipelineStateInProgressPaused = Static<typeof PipelineStateInProgressPausedSchema>

export const PipelineStateCompletedResultSchema = Type.Intersect(
  [ObjectSchema, Type.Object({}, { description: 'A result of a completed pipeline state.' })],
  { ref: 'pipeline_state_completed_result' },
)

export type PipelineStateCompletedResult = Static<typeof PipelineStateCompletedResultSchema>

export const PipelineStateCompletedSchema = Type.Intersect(
  [
    PipelineStateSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('COMPLETED', { description: 'The name of pipeline state (COMPLETED).' }),
        ),
        result: Type.Optional(PipelineStateCompletedResultSchema),
      },
      { description: 'A Bitbucket Pipelines COMPLETED pipeline state.' },
    ),
  ],
  { ref: 'pipeline_state_completed' },
)

export type PipelineStateCompleted = Static<typeof PipelineStateCompletedSchema>

export const PipelineErrorSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        key: Type.Optional(Type.String({ description: 'The error key.' })),
        message: Type.Optional(Type.String({ description: 'The error message.' })),
      },
      { description: 'An error causing a pipeline failure.' },
    ),
  ],
  { ref: 'pipeline_error' },
)

export type PipelineError = Static<typeof PipelineErrorSchema>

export const PipelineStateCompletedErrorSchema = Type.Intersect(
  [
    PipelineStateCompletedResultSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('ERROR', { description: 'The name of the result (ERROR)' }),
        ),
        error: Type.Optional(PipelineErrorSchema),
      },
      { description: 'A Bitbucket Pipelines ERROR pipeline result.' },
    ),
  ],
  { ref: 'pipeline_state_completed_error' },
)

export type PipelineStateCompletedError = Static<typeof PipelineStateCompletedErrorSchema>

export const PipelineStateCompletedFailedSchema = Type.Intersect(
  [
    PipelineStateCompletedResultSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('FAILED', { description: 'The name of the failed result (FAILED).' }),
        ),
      },
      { description: 'A Bitbucket Pipelines FAILED pipeline result.' },
    ),
  ],
  { ref: 'pipeline_state_completed_failed' },
)

export type PipelineStateCompletedFailed = Static<typeof PipelineStateCompletedFailedSchema>

export const PipelineStateCompletedStoppedSchema = Type.Intersect(
  [
    PipelineStateCompletedResultSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('STOPPED', { description: 'The name of the stopped result (STOPPED).' }),
        ),
      },
      { description: 'A Bitbucket Pipelines STOPPED pipeline result.' },
    ),
  ],
  { ref: 'pipeline_state_completed_stopped' },
)

export type PipelineStateCompletedStopped = Static<typeof PipelineStateCompletedStoppedSchema>

export const PipelineStateCompletedExpiredSchema = Type.Intersect(
  [
    PipelineStateCompletedResultSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('EXPIRED', { description: 'The name of the stopped result (EXPIRED).' }),
        ),
      },
      { description: 'A Bitbucket Pipelines EXPIRED pipeline result.' },
    ),
  ],
  { ref: 'pipeline_state_completed_expired' },
)

export type PipelineStateCompletedExpired = Static<typeof PipelineStateCompletedExpiredSchema>

export const PipelineStateCompletedSuccessfulSchema = Type.Intersect(
  [
    PipelineStateCompletedResultSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('SUCCESSFUL', {
            description: 'The name of the successful result (SUCCESSFUL).',
          }),
        ),
      },
      { description: 'A Bitbucket Pipelines SUCCESSFUL pipeline result.' },
    ),
  ],
  { ref: 'pipeline_state_completed_successful' },
)

export type PipelineStateCompletedSuccessful = Static<typeof PipelineStateCompletedSuccessfulSchema>

export const PipelineSshPublicKeySchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        key_type: Type.Optional(Type.String({ description: 'The type of the public key.' })),
        key: Type.Optional(Type.String({ description: 'The base64 encoded public key.' })),
        md5_fingerprint: Type.Optional(
          Type.String({ description: 'The MD5 fingerprint of the public key.' }),
        ),
        sha256_fingerprint: Type.Optional(
          Type.String({ description: 'The SHA-256 fingerprint of the public key.' }),
        ),
      },
      { description: 'A Pipelines known host public key.' },
    ),
  ],
  { ref: 'pipeline_ssh_public_key' },
)

export type PipelineSshPublicKey = Static<typeof PipelineSshPublicKeySchema>

export const PipelineKnownHostSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        uuid: Type.Optional(Type.String({ description: 'The UUID identifying the known host.' })),
        hostname: Type.Optional(Type.String({ description: 'The hostname of the known host.' })),
        public_key: Type.Optional(PipelineSshPublicKeySchema),
      },
      { description: 'A Pipelines known host.' },
    ),
  ],
  { ref: 'pipeline_known_host' },
)

export type PipelineKnownHost = Static<typeof PipelineKnownHostSchema>

export const PipelineSshKeyPairSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        private_key: Type.Optional(
          Type.String({
            description:
              'The SSH private key. This value will be empty when retrieving the SSH key pair.',
          }),
        ),
        public_key: Type.Optional(Type.String({ description: 'The SSH public key.' })),
      },
      { description: 'A Pipelines SSH key pair.' },
    ),
  ],
  { ref: 'pipeline_ssh_key_pair' },
)

export type PipelineSshKeyPair = Static<typeof PipelineSshKeyPairSchema>

export const PipelineScheduleSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        uuid: Type.Optional(Type.String({ description: 'The UUID identifying the schedule.' })),
        enabled: Type.Optional(Type.Boolean({ description: 'Whether the schedule is enabled.' })),
        target: Type.Optional(PipelineRefTargetSchema),
        cron_pattern: Type.Optional(
          Type.String({
            description:
              'The cron expression with second precision (7 fields) that the schedule applies. For example, for expression: 0 0 12 * * ? *, will execute at 12pm UTC every day.',
          }),
        ),
        created_on: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The timestamp when the schedule was created.',
          }),
        ),
        updated_on: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The timestamp when the schedule was updated.',
          }),
        ),
      },
      { description: 'A Pipelines schedule.' },
    ),
  ],
  { ref: 'pipeline_schedule' },
)

export type PipelineSchedule = Static<typeof PipelineScheduleSchema>

export const PipelineSchedulePostRequestBodySchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object({
      target: Type.Object(
        {
          selector: PipelineSelectorSchema,
          ref_name: Type.String({ description: 'The name of the reference.' }),
          ref_type: Type.Literal('branch', { description: 'The type of reference (branch only).' }),
        },
        { description: 'The target on which the schedule will be executed.' },
      ),
      enabled: Type.Optional(Type.Boolean({ description: 'Whether the schedule is enabled.' })),
      cron_pattern: Type.String({
        description:
          'The cron expression with second precision (7 fields) that the schedule applies. For example, for expression: 0 0 12 * * ? *, will execute at 12pm UTC every day.',
      }),
    }),
  ],
  { ref: 'pipeline_schedule_post_request_body' },
)

export type PipelineSchedulePostRequestBody = Static<typeof PipelineSchedulePostRequestBodySchema>

export const PipelineSchedulePutRequestBodySchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object({
      enabled: Type.Optional(Type.Boolean({ description: 'Whether the schedule is enabled.' })),
    }),
  ],
  { ref: 'pipeline_schedule_put_request_body' },
)

export type PipelineSchedulePutRequestBody = Static<typeof PipelineSchedulePutRequestBodySchema>

export const PaginatedPipelineSchedulesSchema = Type.Object(
  {
    page: Type.Optional(
      Type.Integer({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    values: Type.Optional(
      Type.Array(PipelineScheduleSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
  },
  { ref: 'paginated_pipeline_schedules', description: 'A paged list of schedules' },
)

export type PaginatedPipelineSchedules = Static<typeof PaginatedPipelineSchedulesSchema>

export const PipelineScheduleExecutionSchema = Type.Intersect(
  [ObjectSchema, Type.Object({}, { description: 'A Pipelines schedule execution.' })],
  { ref: 'pipeline_schedule_execution' },
)

export type PipelineScheduleExecution = Static<typeof PipelineScheduleExecutionSchema>

export const PipelineScheduleExecutionExecutedSchema = Type.Intersect(
  [
    PipelineScheduleExecutionSchema,
    Type.Object(
      { pipeline: Type.Optional(PipelineSchema) },
      { description: 'A Pipelines executed schedule execution.' },
    ),
  ],
  { ref: 'pipeline_schedule_execution_executed' },
)

export type PipelineScheduleExecutionExecuted = Static<
  typeof PipelineScheduleExecutionExecutedSchema
>

export const PipelineScheduleExecutionErroredSchema = Type.Intersect(
  [
    PipelineScheduleExecutionSchema,
    Type.Object(
      { error: Type.Optional(PipelineErrorSchema) },
      { description: 'A Pipelines schedule execution that failed to be executed.' },
    ),
  ],
  { ref: 'pipeline_schedule_execution_errored' },
)

export type PipelineScheduleExecutionErrored = Static<typeof PipelineScheduleExecutionErroredSchema>

export const PaginatedPipelineScheduleExecutionsSchema = Type.Object(
  {
    page: Type.Optional(
      Type.Integer({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    values: Type.Optional(
      Type.Array(PipelineScheduleExecutionSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
  },
  {
    ref: 'paginated_pipeline_schedule_executions',
    description: 'A paged list of the executions of a schedule.',
  },
)

export type PaginatedPipelineScheduleExecutions = Static<
  typeof PaginatedPipelineScheduleExecutionsSchema
>

export const PipelineBuildNumberSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        next: Type.Optional(
          Type.Integer({ description: 'The next number that will be used as build number.' }),
        ),
      },
      { description: 'A Pipelines build number.' },
    ),
  ],
  { ref: 'pipeline_build_number' },
)

export type PipelineBuildNumber = Static<typeof PipelineBuildNumberSchema>

export const PipelineStepStateSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {},
      { description: 'The representation of the progress state of a pipeline step.' },
    ),
  ],
  { ref: 'pipeline_step_state' },
)

export type PipelineStepState = Static<typeof PipelineStepStateSchema>

export const PipelineImageSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The name of the image. If the image is hosted on DockerHub the short name can be used, otherwise the fully qualified name is required here.',
      }),
    ),
    username: Type.Optional(
      Type.String({
        description:
          'The username needed to authenticate with the Docker registry. Only required when using a private Docker image.',
      }),
    ),
    password: Type.Optional(
      Type.String({
        description:
          'The password needed to authenticate with the Docker registry. Only required when using a private Docker image.',
      }),
    ),
    email: Type.Optional(
      Type.String({
        description:
          'The email needed to authenticate with the Docker registry. Only required when using a private Docker image.',
      }),
    ),
  },
  {
    ref: 'pipeline_image',
    description:
      'The definition of a Docker image that can be used for a Bitbucket Pipelines step execution context.',
  },
)

export type PipelineImage = Static<typeof PipelineImageSchema>

export const PipelineCommandSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The name of the command.' })),
    command: Type.Optional(Type.String({ description: 'The executable command.' })),
  },
  { ref: 'pipeline_command', description: 'An executable pipeline command.' },
)

export type PipelineCommand = Static<typeof PipelineCommandSchema>

export const PipelineStepSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        uuid: Type.Optional(Type.String({ description: 'The UUID identifying the step.' })),
        started_on: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              "The timestamp when the step execution was started. This is not set when the step hasn't executed yet.",
          }),
        ),
        completed_on: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'The timestamp when the step execution was completed. This is not set if the step is still in progress.',
          }),
        ),
        state: Type.Optional(PipelineStepStateSchema),
        image: Type.Optional(PipelineImageSchema),
        setup_commands: Type.Optional(
          Type.Array(PipelineCommandSchema, {
            description:
              'The list of commands that are executed as part of the setup phase of the build. These commands are executed outside the build container.',
          }),
        ),
        script_commands: Type.Optional(
          Type.Array(PipelineCommandSchema, {
            description:
              'The list of build commands. These commands are executed in the build container.',
          }),
        ),
      },
      {
        description:
          'A step of a Bitbucket pipeline. This represents the actual result of the step execution.',
      },
    ),
  ],
  { ref: 'pipeline_step' },
)

export type PipelineStep = Static<typeof PipelineStepSchema>

export const PipelineStepStatePendingSchema = Type.Intersect(
  [
    PipelineStepStateSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('PENDING', { description: 'The name of pipeline step state (PENDING).' }),
        ),
      },
      { description: 'A Bitbucket Pipelines PENDING pipeline step state.' },
    ),
  ],
  { ref: 'pipeline_step_state_pending' },
)

export type PipelineStepStatePending = Static<typeof PipelineStepStatePendingSchema>

export const PipelineStepStateReadySchema = Type.Intersect(
  [
    PipelineStepStateSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('READY', { description: 'The name of pipeline step state (READY).' }),
        ),
      },
      { description: 'A Bitbucket Pipelines READY pipeline step state.' },
    ),
  ],
  { ref: 'pipeline_step_state_ready' },
)

export type PipelineStepStateReady = Static<typeof PipelineStepStateReadySchema>

export const PipelineStepStateInProgressSchema = Type.Intersect(
  [
    PipelineStepStateSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('IN_PROGRESS', {
            description: 'The name of pipeline step state (IN_PROGRESS).',
          }),
        ),
      },
      { description: 'A Bitbucket Pipelines IN_PROGRESS pipeline step state.' },
    ),
  ],
  { ref: 'pipeline_step_state_in_progress' },
)

export type PipelineStepStateInProgress = Static<typeof PipelineStepStateInProgressSchema>

export const PipelineStepStateCompletedResultSchema = Type.Intersect(
  [ObjectSchema, Type.Object({}, { description: 'A result of a completed pipeline step state.' })],
  { ref: 'pipeline_step_state_completed_result' },
)

export type PipelineStepStateCompletedResult = Static<typeof PipelineStepStateCompletedResultSchema>

export const PipelineStepStateCompletedSchema = Type.Intersect(
  [
    PipelineStepStateSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('COMPLETED', {
            description: 'The name of pipeline step state (COMPLETED).',
          }),
        ),
        result: Type.Optional(PipelineStepStateCompletedResultSchema),
      },
      { description: 'A Bitbucket Pipelines COMPLETED pipeline step state.' },
    ),
  ],
  { ref: 'pipeline_step_state_completed' },
)

export type PipelineStepStateCompleted = Static<typeof PipelineStepStateCompletedSchema>

export const PipelineStepErrorSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        key: Type.Optional(Type.String({ description: 'The error key.' })),
        message: Type.Optional(Type.String({ description: 'The error message.' })),
      },
      { description: 'An error causing a step failure.' },
    ),
  ],
  { ref: 'pipeline_step_error' },
)

export type PipelineStepError = Static<typeof PipelineStepErrorSchema>

export const PipelineStepStateCompletedErrorSchema = Type.Intersect(
  [
    PipelineStepStateCompletedResultSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('ERROR', { description: 'The name of the result (ERROR)' }),
        ),
        error: Type.Optional(PipelineStepErrorSchema),
      },
      { description: 'A Bitbucket Pipelines ERROR pipeline step result.' },
    ),
  ],
  { ref: 'pipeline_step_state_completed_error' },
)

export type PipelineStepStateCompletedError = Static<typeof PipelineStepStateCompletedErrorSchema>

export const PipelineStepStateCompletedFailedSchema = Type.Intersect(
  [
    PipelineStepStateCompletedResultSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('FAILED', { description: 'The name of the result (FAILED)' }),
        ),
      },
      { description: 'A Bitbucket Pipelines FAILED pipeline step result.' },
    ),
  ],
  { ref: 'pipeline_step_state_completed_failed' },
)

export type PipelineStepStateCompletedFailed = Static<typeof PipelineStepStateCompletedFailedSchema>

export const PipelineStepStateCompletedStoppedSchema = Type.Intersect(
  [
    PipelineStepStateCompletedResultSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('STOPPED', { description: 'The name of the result (STOPPED)' }),
        ),
      },
      { description: 'A Bitbucket Pipelines STOPPED pipeline step result.' },
    ),
  ],
  { ref: 'pipeline_step_state_completed_stopped' },
)

export type PipelineStepStateCompletedStopped = Static<
  typeof PipelineStepStateCompletedStoppedSchema
>

export const PipelineStepStateCompletedNotRunSchema = Type.Intersect(
  [
    PipelineStepStateCompletedResultSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('NOT_RUN', { description: 'The name of the result (NOT_RUN)' }),
        ),
      },
      { description: 'A Bitbucket Pipelines NOT_RUN pipeline step result.' },
    ),
  ],
  { ref: 'pipeline_step_state_completed_not_run' },
)

export type PipelineStepStateCompletedNotRun = Static<typeof PipelineStepStateCompletedNotRunSchema>

export const PipelineStepStateCompletedExpiredSchema = Type.Intersect(
  [
    PipelineStepStateCompletedResultSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('EXPIRED', { description: 'The name of the result (EXPIRED)' }),
        ),
      },
      { description: 'A Bitbucket Pipelines EXPIRED pipeline step result.' },
    ),
  ],
  { ref: 'pipeline_step_state_completed_expired' },
)

export type PipelineStepStateCompletedExpired = Static<
  typeof PipelineStepStateCompletedExpiredSchema
>

export const PipelineStepStateCompletedSuccessfulSchema = Type.Intersect(
  [
    PipelineStepStateCompletedResultSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('SUCCESSFUL', { description: 'The name of the result (SUCCESSFUL)' }),
        ),
      },
      { description: 'A Bitbucket Pipelines SUCCESSFUL pipeline step result.' },
    ),
  ],
  { ref: 'pipeline_step_state_completed_successful' },
)

export type PipelineStepStateCompletedSuccessful = Static<
  typeof PipelineStepStateCompletedSuccessfulSchema
>

export const PaginatedPipelinesSchema = Type.Object(
  {
    page: Type.Optional(
      Type.Integer({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    values: Type.Optional(
      Type.Array(PipelineSchema, { minItems: 0, description: 'The values of the current page.' }),
    ),
    size: Type.Optional(
      Type.Integer({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
  },
  { ref: 'paginated_pipelines', description: 'A paged list of pipelines' },
)

export type PaginatedPipelines = Static<typeof PaginatedPipelinesSchema>

export const PaginatedPipelineKnownHostsSchema = Type.Object(
  {
    page: Type.Optional(
      Type.Integer({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    values: Type.Optional(
      Type.Array(PipelineKnownHostSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
  },
  { ref: 'paginated_pipeline_known_hosts', description: 'A paged list of known hosts.' },
)

export type PaginatedPipelineKnownHosts = Static<typeof PaginatedPipelineKnownHostsSchema>

export const PaginatedPipelineVariablesSchema = Type.Object(
  {
    page: Type.Optional(
      Type.Integer({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    values: Type.Optional(
      Type.Array(PipelineVariableSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
  },
  { ref: 'paginated_pipeline_variables', description: 'A paged list of variables.' },
)

export type PaginatedPipelineVariables = Static<typeof PaginatedPipelineVariablesSchema>

export const PaginatedPipelineStepsSchema = Type.Object(
  {
    page: Type.Optional(
      Type.Integer({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    values: Type.Optional(
      Type.Array(PipelineStepSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
  },
  { ref: 'paginated_pipeline_steps', description: 'A paged list of pipeline steps.' },
)

export type PaginatedPipelineSteps = Static<typeof PaginatedPipelineStepsSchema>

export const PipelineRunnerVersionSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        version: Type.Optional(
          Type.String({ description: 'The currently installed version of the runner.' }),
        ),
        current: Type.Optional(
          Type.String({ description: 'The current recommended version of the runner.' }),
        ),
      },
      { description: 'Version information for a runner.' },
    ),
  ],
  { ref: 'pipeline_runner_version' },
)

export type PipelineRunnerVersion = Static<typeof PipelineRunnerVersionSchema>

export const PipelineRunnerStateSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        status: Type.Optional(
          Type.Union(
            [
              Type.Literal('UNREGISTERED'),
              Type.Literal('ONLINE'),
              Type.Literal('OFFLINE'),
              Type.Literal('DISABLED'),
              Type.Literal('ENABLED'),
              Type.Literal('UNHEALTHY'),
            ],
            { description: 'The current status of the runner.' },
          ),
        ),
        version: Type.Optional(PipelineRunnerVersionSchema),
        updated_on: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The timestamp when the runner state was last updated.',
          }),
        ),
        cordoned: Type.Optional(
          Type.Boolean({
            description: 'Whether the runner is cordoned (prevented from accepting new steps).',
          }),
        ),
      },
      { description: 'The state information of a runner.' },
    ),
  ],
  { ref: 'pipeline_runner_state' },
)

export type PipelineRunnerState = Static<typeof PipelineRunnerStateSchema>

export const PipelineRunnerOauthClientSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        id: Type.Optional(Type.String({ description: 'The OAuth client ID.' })),
        secret: Type.Optional(
          Type.String({
            description:
              'The OAuth client secret. This is an optional element that is only provided once.',
          }),
        ),
        token_endpoint: Type.Optional(
          Type.String({ format: 'uri', description: 'The OAuth token endpoint URL.' }),
        ),
        audience: Type.Optional(
          Type.String({ description: 'The intended audience for the OAuth token.' }),
        ),
      },
      { description: 'OAuth client configuration for runner authentication.' },
    ),
  ],
  { ref: 'pipeline_runner_oauth_client' },
)

export type PipelineRunnerOauthClient = Static<typeof PipelineRunnerOauthClientSchema>

export const PipelineRunnerSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        uuid: Type.Optional(Type.String({ description: 'The UUID identifying the runner.' })),
        name: Type.Optional(Type.String({ description: 'The name of the runner.' })),
        labels: Type.Optional(
          Type.Array(Type.String(), {
            description: 'Labels assigned to the runner for identification and routing.',
          }),
        ),
        state: Type.Optional(PipelineRunnerStateSchema),
        created_on: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The timestamp when the runner was created.',
          }),
        ),
        updated_on: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The timestamp when the runner was last updated.',
          }),
        ),
        oauth_client: Type.Optional(PipelineRunnerOauthClientSchema),
      },
      { description: 'A Bitbucket Pipelines runner for self-hosted builds.' },
    ),
  ],
  { ref: 'pipeline_runner' },
)

export type PipelineRunner = Static<typeof PipelineRunnerSchema>

export const PaginatedPipelineRunnersSchema = Type.Object(
  {
    page: Type.Optional(
      Type.Integer({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    values: Type.Optional(
      Type.Array(PipelineRunnerSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
  },
  { ref: 'paginated_pipeline_runners', description: 'A paged list of runners.' },
)

export type PaginatedPipelineRunners = Static<typeof PaginatedPipelineRunnersSchema>

export const MergeQueueSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        uuid: Type.String({ description: 'The merge queue UUID.' }),
        name: Type.String({ description: 'The merge queue name.' }),
        state: Type.String({
          description:
            'The configuration state returned by the merge queue service. Known values are `ACTIVE`, `PAUSED`, `DRAINING`, `SUSPENDED`, `INACTIVE`, and `UNKNOWN`. `ACTIVE` accepts entries; `PAUSED` accepts entries but pauses landing; `DRAINING` and `SUSPENDED` block entry; `INACTIVE` does not require queueing. Unknown values are returned unchanged and follow the existing queue behavior: only `DRAINING` and `SUSPENDED` block entry.',
        }),
      },
      {
        description: 'Identity and state of the merge queue configured for the destination branch.',
      },
    ),
  ],
  { ref: 'merge_queue' },
)

export type MergeQueue = Static<typeof MergeQueueSchema>

export const MergeQueueReferenceSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('merge_queue')),
    uuid: Type.Optional(Type.String({ format: 'uuid' })),
  },
  {
    ref: 'merge_queue_reference',
    description: 'A reference to the merge queue holding a pullrequest.',
  },
)

export type MergeQueueReference = Static<typeof MergeQueueReferenceSchema>

export const PaginatedMergeQueuesSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    pagelen: Type.Optional(Type.Integer()),
    values: Type.Optional(Type.Array(MergeQueueSchema)),
  },
  { ref: 'paginated_merge_queues' },
)

export type PaginatedMergeQueues = Static<typeof PaginatedMergeQueuesSchema>

export const PullrequestEndpointSchema = Type.Object(
  {
    repository: Type.Optional(RepositorySchema),
    branch: Type.Optional(
      Type.Object(
        {
          name: Type.Optional(Type.String()),
          merge_strategies: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('merge_commit'),
                Type.Literal('squash'),
                Type.Literal('fast_forward'),
                Type.Literal('squash_fast_forward'),
                Type.Literal('rebase_fast_forward'),
                Type.Literal('rebase_merge'),
              ]),
              {
                description:
                  'Available merge strategies, when this endpoint is the destination of the pull request.',
              },
            ),
          ),
          default_merge_strategy: Type.Optional(
            Type.String({
              description:
                'The default merge strategy, when this endpoint is the destination of the pull request.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    commit: Type.Optional(
      Type.Object(
        { hash: Type.Optional(Type.String({ pattern: '[0-9a-f]{7,}?' })) },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'pullrequest_endpoint', additionalProperties: false },
)

export type PullrequestEndpoint = Static<typeof PullrequestEndpointSchema>

export const PullrequestSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        links: Type.Optional(
          Type.Object(
            {
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              html: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              commits: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              approve: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              diff: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              diffstat: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              comments: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              activity: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              merge: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              decline: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              mergeability_checks: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        id: Type.Optional(
          Type.Integer({
            description:
              "The pull request's unique ID. Note that pull request IDs are only unique within their associated repository.",
          }),
        ),
        title: Type.Optional(Type.String({ description: 'Title of the pull request.' })),
        rendered: Type.Optional(
          Type.Object(
            {
              title: Type.Optional(
                Type.Object(
                  {
                    raw: Type.Optional(
                      Type.String({ description: 'The text as it was typed by a user.' }),
                    ),
                    markup: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('markdown'),
                          Type.Literal('creole'),
                          Type.Literal('plaintext'),
                        ],
                        {
                          description:
                            'The type of markup language the raw content is to be interpreted in.',
                        },
                      ),
                    ),
                    html: Type.Optional(
                      Type.String({ description: "The user's content rendered as HTML." }),
                    ),
                  },
                  { additionalProperties: false },
                ),
              ),
              description: Type.Optional(
                Type.Object(
                  {
                    raw: Type.Optional(
                      Type.String({ description: 'The text as it was typed by a user.' }),
                    ),
                    markup: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('markdown'),
                          Type.Literal('creole'),
                          Type.Literal('plaintext'),
                        ],
                        {
                          description:
                            'The type of markup language the raw content is to be interpreted in.',
                        },
                      ),
                    ),
                    html: Type.Optional(
                      Type.String({ description: "The user's content rendered as HTML." }),
                    ),
                  },
                  { additionalProperties: false },
                ),
              ),
              reason: Type.Optional(
                Type.Object(
                  {
                    raw: Type.Optional(
                      Type.String({ description: 'The text as it was typed by a user.' }),
                    ),
                    markup: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('markdown'),
                          Type.Literal('creole'),
                          Type.Literal('plaintext'),
                        ],
                        {
                          description:
                            'The type of markup language the raw content is to be interpreted in.',
                        },
                      ),
                    ),
                    html: Type.Optional(
                      Type.String({ description: "The user's content rendered as HTML." }),
                    ),
                  },
                  { additionalProperties: false },
                ),
              ),
            },
            {
              additionalProperties: false,
              description:
                'User provided pull request text, interpreted in a markup language and rendered in HTML',
            },
          ),
        ),
        summary: Type.Optional(
          Type.Object(
            {
              raw: Type.Optional(
                Type.String({ description: 'The text as it was typed by a user.' }),
              ),
              markup: Type.Optional(
                Type.Union(
                  [Type.Literal('markdown'), Type.Literal('creole'), Type.Literal('plaintext')],
                  {
                    description:
                      'The type of markup language the raw content is to be interpreted in.',
                  },
                ),
              ),
              html: Type.Optional(
                Type.String({ description: "The user's content rendered as HTML." }),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        state: Type.Optional(
          Type.Union(
            [
              Type.Literal('OPEN'),
              Type.Literal('MERGED'),
              Type.Literal('DECLINED'),
              Type.Literal('SUPERSEDED'),
            ],
            { description: "The pull request's current status." },
          ),
        ),
        author: Type.Optional(AccountSchema),
        source: Type.Optional(PullrequestEndpointSchema),
        destination: Type.Optional(PullrequestEndpointSchema),
        merge_commit: Type.Optional(
          Type.Object(
            { hash: Type.Optional(Type.String({ pattern: '[0-9a-f]{7,}?' })) },
            { additionalProperties: false },
          ),
        ),
        comment_count: Type.Optional(
          Type.Integer({
            minimum: 0,
            description: 'The number of comments for a specific pull request.',
          }),
        ),
        task_count: Type.Optional(
          Type.Integer({
            minimum: 0,
            description: 'The number of open tasks for a specific pull request.',
          }),
        ),
        close_source_branch: Type.Optional(
          Type.Boolean({
            description:
              'A boolean flag indicating if merging the pull request closes the source branch.',
          }),
        ),
        closed_by: Type.Optional(AccountSchema),
        reason: Type.Optional(
          Type.String({
            description:
              'Explains why a pull request was declined. This field is only applicable to pull requests in rejected state.',
          }),
        ),
        created_on: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The ISO8601 timestamp the request was created.',
          }),
        ),
        updated_on: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The ISO8601 timestamp the request was last updated.',
          }),
        ),
        reviewers: Type.Optional(
          Type.Array(AccountSchema, {
            description:
              "The list of users that were added as reviewers on this pull request when it was created. For performance reasons, the API only includes this list on a pull request's `self` URL.",
          }),
        ),
        participants: Type.Optional(
          Type.Array(ParticipantSchema, {
            description:
              "        The list of users that are collaborating on this pull request.\n        Collaborators are user that:\n\n        * are added to the pull request as a reviewer (part of the reviewers\n          list)\n        * are not explicit reviewers, but have commented on the pull request\n        * are not explicit reviewers, but have approved the pull request\n\n        Each user is wrapped in an object that indicates the user's role and\n        whether they have approved the pull request. For performance reasons,\n        the API only returns this list when an API requests a pull request by\n        id.\n        ",
          }),
        ),
        draft: Type.Optional(
          Type.Boolean({
            description: 'A boolean flag indicating whether the pull request is a draft.',
          }),
        ),
        queued: Type.Optional(
          Type.Boolean({
            description: 'A boolean flag indicating whether the pull request is queued',
          }),
        ),
      },
      { description: 'A pull request object.' },
    ),
  ],
  { ref: 'pullrequest' },
)

export type Pullrequest = Static<typeof PullrequestSchema>

export const MergeQueuePullrequestSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('queued_pullrequest')),
    status: Type.Optional(
      Type.Union([
        Type.Literal('QUEUED'),
        Type.Literal('PROCESSING'),
        Type.Literal('AWAITING_MERGE'),
        Type.Literal('MERGE_IN_PROGRESS'),
        Type.Literal('REMOVING'),
        Type.Literal('UNKNOWN'),
      ]),
    ),
    rank: Type.Optional(
      Type.Integer({
        description: 'The one-based position of the pullrequest in the merge queue.',
      }),
    ),
    queued_on: Type.Optional(Type.String({ format: 'date-time' })),
    last_activity_on: Type.Optional(Type.String({ format: 'date-time' })),
    merge_queue: Type.Optional(MergeQueueReferenceSchema),
    pipeline: Type.Optional(PipelineSchema),
    pullrequest: Type.Optional(PullrequestSchema),
  },
  { ref: 'merge_queue_pullrequest', description: 'The pullrequest object in a merge queue.' },
)

export type MergeQueuePullrequest = Static<typeof MergeQueuePullrequestSchema>

export const PaginatedMergeQueuePullrequestsSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    pagelen: Type.Optional(Type.Integer()),
    values: Type.Optional(Type.Array(MergeQueuePullrequestSchema)),
  },
  { ref: 'paginated_merge_queue_pullrequests' },
)

export type PaginatedMergeQueuePullrequests = Static<typeof PaginatedMergeQueuePullrequestsSchema>

export const PaginatedPullrequestsSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Type.Optional(Type.Array(PullrequestSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_pullrequests',
    additionalProperties: false,
    description: 'A paginated list of pullrequests.',
  },
)

export type PaginatedPullrequests = Static<typeof PaginatedPullrequestsSchema>

export const BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchemaSchema = Type.Object(
  {
    permission: Type.Union([
      Type.Literal('read'),
      Type.Literal('write'),
      Type.Literal('create-repo'),
      Type.Literal('admin'),
    ]),
  },
  {
    ref: 'bitbucket.apps.permissions.serializers.ProjectPermissionUpdateSchema',
    additionalProperties: false,
  },
)

export type BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchema = Static<
  typeof BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchemaSchema
>

export const BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchemaSchema = Type.Object(
  { permission: Type.Union([Type.Literal('read'), Type.Literal('write'), Type.Literal('admin')]) },
  {
    ref: 'bitbucket.apps.permissions.serializers.RepoPermissionUpdateSchema',
    additionalProperties: false,
  },
)

export type BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchema = Static<
  typeof BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchemaSchema
>

export const PullrequestMergeabilityCheckSchema = Type.Object(
  {
    type: Type.Union([
      Type.Literal('pullrequest_state_check'),
      Type.Literal('current_user_permission_check'),
      Type.Literal('git_mergeability_check'),
      Type.Literal('standard_merge_check'),
      Type.Literal('custom_pre_merge_check'),
      Type.Literal('custom_on_merge_check'),
      Type.Literal('merge_queue_check'),
    ]),
    status: Type.Union(
      [
        Type.Literal('PASSED'),
        Type.Literal('FAILED'),
        Type.Literal('PENDING'),
        Type.Literal('SKIPPED'),
        Type.Literal('UNKNOWN'),
      ],
      {
        description:
          'Whether this check passed. `UNKNOWN` means the check could not be evaluated; it does not establish that the pull request is mergeable.',
      },
    ),
    required: Type.Boolean({
      description: 'Whether this check must pass for the pull request to be mergeable.',
    }),
    blocking: Type.Boolean({
      description: 'Whether this check is currently preventing the pull request from being merged.',
    }),
  },
  {
    ref: 'pullrequest_mergeability_check',
    description:
      'A mergeability check. The `type` identifies the concrete check and its additional fields.',
  },
)

export type PullrequestMergeabilityCheck = Static<typeof PullrequestMergeabilityCheckSchema>

export const PullrequestStateCheckSchema = Type.Intersect(
  [
    PullrequestMergeabilityCheckSchema,
    Type.Object(
      {
        type: Type.Literal('pullrequest_state_check'),
        state: Type.Union(
          [
            Type.Literal('OPEN'),
            Type.Literal('DRAFT'),
            Type.Literal('MERGED'),
            Type.Literal('DECLINED'),
            Type.Literal('SUPERSEDED'),
            Type.Literal('UNKNOWN'),
          ],
          {
            description:
              'The public state of the pull request. Note that a queued pull request is reported as `OPEN` here but as `blocking: true`, since it cannot be merged again while a merge is already in progress.',
          },
        ),
      },
      { description: 'Whether the pull request is in a mergeable state (open).' },
    ),
  ],
  { ref: 'pullrequest_state_check' },
)

export type PullrequestStateCheck = Static<typeof PullrequestStateCheckSchema>

export const CurrentUserPermissionCheckSchema = Type.Intersect(
  [
    PullrequestMergeabilityCheckSchema,
    Type.Object(
      { type: Type.Literal('current_user_permission_check') },
      {
        description:
          "Whether the requesting user has write access to the destination repository, is allowed to merge into the destination branch under any branch restrictions, and that the pull request's source repository still exists.",
      },
    ),
  ],
  { ref: 'current_user_permission_check' },
)

export type CurrentUserPermissionCheck = Static<typeof CurrentUserPermissionCheckSchema>

export const GitMergeabilityCheckSchema = Type.Intersect(
  [
    PullrequestMergeabilityCheckSchema,
    Type.Object(
      {
        type: Type.Literal('git_mergeability_check'),
        reason: Type.Optional(
          Type.Union(
            [Type.Literal('clean'), Type.Literal('conflicts'), Type.Literal('merge_impossible')],
            {
              description:
                "Present when `status` is `PASSED` or `FAILED`: the Git-level outcome for the selected source and destination heads. Omitted when `status` is `UNKNOWN` (Bitbucket could not evaluate Git mergeability, e.g. due to a timeout); this doesn't imply the pull request is conflict-free.",
            },
          ),
        ),
        links: Type.Optional(
          Type.Any({
            description:
              "Present when this check is blocking: `{'details': {'href': '...'}}`, linking to this pull request's `conflicts` endpoint.",
          }),
        ),
      },
      {
        description: "The Git-level evaluation of the pull request's source and destination heads.",
      },
    ),
  ],
  { ref: 'git_mergeability_check' },
)

export type GitMergeabilityCheck = Static<typeof GitMergeabilityCheckSchema>

export const StandardMergeCheckSchema = Type.Intersect(
  [
    PullrequestMergeabilityCheckSchema,
    Type.Object(
      {
        type: Type.Literal('standard_merge_check'),
        required: Type.Boolean({
          description:
            'Whether merge-check enforcement is currently active for the pull request (a repository-wide setting), not a property of the individual check.',
        }),
        blocking: Type.Boolean({
          description:
            'Whether this check is currently preventing the pull request from being merged.',
        }),
        check: Type.Any({
          description:
            "Identifies which branch-restriction-backed check this is, as `{'type': 'standard_merge_check_definition', 'kind': '...'}`. See `check.kind` in the endpoint documentation for the full list of supported kinds.",
        }),
        requirement: Type.Any({
          description:
            "The configured threshold for this check, keyed by a check.kind-specific field name (e.g. `{'minimum_approvals': 2}`). The shape varies per `check.kind`.",
        }),
        observed: Type.Any({
          description:
            "The current observed value for this check, keyed by a check.kind-specific field name (e.g. `{'approval_count': 1}`). The shape varies per `check.kind`.",
        }),
      },
      {
        description:
          "One per configured branch/merge restriction that applies to this pull request, identified by its `check.kind` (e.g. `minimum_approvals`, `minimum_successful_builds`, `resolved_tasks`). A restriction that isn't configured for this pull request is omitted entirely rather than reported as passing.",
      },
    ),
  ],
  { ref: 'standard_merge_check' },
)

export type StandardMergeCheck = Static<typeof StandardMergeCheckSchema>

export const CustomMergeCheckSchema = Type.Intersect(
  [
    PullrequestMergeabilityCheckSchema,
    Type.Object(
      {
        type: Type.Union([
          Type.Literal('custom_pre_merge_check'),
          Type.Literal('custom_on_merge_check'),
        ]),
        check: Type.Any({
          description:
            "Identifies which custom check this is, as `{'type': 'custom_merge_check_definition', 'id': '...', 'name': '...'}`, where `id` is the ARI of the custom check extension.",
        }),
        uuid: Type.Optional(
          Type.String({
            description:
              'Present when a persisted result exists: the persisted custom check result UUID. Omitted for on-merge checks known but not yet triggered.',
          }),
        ),
        message: Type.Optional(
          Type.String({
            description: 'Present when the custom check provides one; omitted when absent.',
          }),
        ),
      },
      {
        description:
          "One per configured custom merge check, if the workspace has activated custom merge checks - omitted entirely otherwise. `type` is `custom_pre_merge_check` for a persisted result of a check that already ran before the merge action, or `custom_on_merge_check` for a check that runs as part of the merge action itself (which may be known but not yet triggered). This endpoint never triggers or retries a custom check, it only reports results. If custom checks are activated but their results cannot currently be retrieved, the whole request fails with `500` instead of omitting them or fabricating a placeholder - merging already requires custom checks to be retrievable, so this endpoint can't accurately report mergeability either.",
      },
    ),
  ],
  { ref: 'custom_merge_check' },
)

export type CustomMergeCheck = Static<typeof CustomMergeCheckSchema>

export const CustomPreMergeCheckSchema = Type.Intersect(
  [
    CustomMergeCheckSchema,
    Type.Object(
      { type: Type.Literal('custom_pre_merge_check') },
      { description: 'The persisted result of a custom check that ran before the merge action.' },
    ),
  ],
  { ref: 'custom_pre_merge_check' },
)

export type CustomPreMergeCheck = Static<typeof CustomPreMergeCheckSchema>

export const CustomOnMergeCheckSchema = Type.Intersect(
  [
    CustomMergeCheckSchema,
    Type.Object(
      { type: Type.Literal('custom_on_merge_check') },
      {
        description:
          'A custom check that runs as part of the merge action and may not have been triggered yet.',
      },
    ),
  ],
  { ref: 'custom_on_merge_check' },
)

export type CustomOnMergeCheck = Static<typeof CustomOnMergeCheckSchema>

export const MergeQueueCheckSchema = Type.Intersect(
  [
    PullrequestMergeabilityCheckSchema,
    Type.Object(
      {
        type: Type.Literal('merge_queue_check'),
        required: Type.Boolean({
          description: 'Whether the destination branch currently requires queueing.',
        }),
        blocking: Type.Boolean({
          description:
            'Whether this check is currently preventing the pull request from being merged.',
        }),
        queued: Type.Boolean({
          description:
            'Whether the pull request is already queued, according to its current lifecycle state.',
        }),
        merge_queue: MergeQueueSchema,
      },
      {
        description:
          'Whether the destination branch requires queueing and its merge queue accepts pull requests. Only `DRAINING` and `SUSPENDED` queues block entry; `INACTIVE` queues do not require queueing. Omitted when no queue is configured for the destination branch, or when no queue is required and the pull request is not already queued. A failed queue configuration read fails the whole request with `500`.',
      },
    ),
  ],
  { ref: 'merge_queue_check' },
)

export type MergeQueueCheck = Static<typeof MergeQueueCheckSchema>

export const PullrequestMergeabilityChecksSchema = Type.Object(
  {
    size: Type.Optional(Type.Integer({ minimum: 0 })),
    values: Type.Array(PullrequestMergeabilityCheckSchema, { minItems: 0 }),
  },
  {
    ref: 'pullrequest_mergeability_checks',
    additionalProperties: false,
    description:
      'The collection of checks that determine whether the specified pull request can be merged. Every check has a `type` identifying its shape - see `pullrequest_state_check`, `current_user_permission_check`, `git_mergeability_check`, `standard_merge_check`, `custom_merge_check`, and `merge_queue_check` for what each type covers.',
  },
)

export type PullrequestMergeabilityChecks = Static<typeof PullrequestMergeabilityChecksSchema>

export const CommentSchema = Type.Cyclic(
  {
    CommentSchema: Type.Intersect([
      ObjectSchema,
      Type.Object(
        {
          id: Type.Optional(Type.Integer()),
          created_on: Type.Optional(Type.String({ format: 'date-time' })),
          updated_on: Type.Optional(Type.String({ format: 'date-time' })),
          content: Type.Optional(
            Type.Object(
              {
                raw: Type.Optional(
                  Type.String({ description: 'The text as it was typed by a user.' }),
                ),
                markup: Type.Optional(
                  Type.Union(
                    [Type.Literal('markdown'), Type.Literal('creole'), Type.Literal('plaintext')],
                    {
                      description:
                        'The type of markup language the raw content is to be interpreted in.',
                    },
                  ),
                ),
                html: Type.Optional(
                  Type.String({ description: "The user's content rendered as HTML." }),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          user: Type.Optional(AccountSchema),
          deleted: Type.Optional(Type.Boolean()),
          parent: Type.Optional(Type.Ref('CommentSchema')),
          inline: Type.Optional(
            Type.Object(
              {
                from: Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    description:
                      "The comment's anchor line in the old version of the file. If the comment is a multi-line comment, this is the ending line number in the old version of the file.",
                  }),
                ),
                to: Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    description:
                      "The comment's anchor line in the new version of the file. If the comment is a multi-line comment, this is the ending line number in the new version of the file.",
                  }),
                ),
                start_from: Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    description:
                      'The starting line number in the old version of the file, if the comment is a multi-line comment. This is null otherwise.',
                  }),
                ),
                start_to: Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    description:
                      'The starting line number in the new version of the file, if the comment is a multi-line comment. This is null otherwise.',
                  }),
                ),
                path: Type.String({
                  description: 'The path of the file this comment is anchored to.',
                }),
              },
              { additionalProperties: false },
            ),
          ),
          links: Type.Optional(
            Type.Object(
              {
                self: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                html: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                code: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
              },
              { additionalProperties: false },
            ),
          ),
        },
        {
          description:
            'The base type for all comments. This type should be considered abstract. Each of the "commentable" resources defines its own subtypes (e.g. `issue_comment`).',
        },
      ),
    ]),
  },
  'CommentSchema',
  { ref: 'comment' },
)

export type Comment = Static<typeof CommentSchema>

export const PullrequestTaskCreateSchema = Type.Object(
  {
    content: Type.Object(
      { raw: Type.String({ description: 'The task contents' }) },
      { additionalProperties: false, description: 'task raw content' },
    ),
    comment: Type.Optional(CommentSchema),
    pending: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'pullrequest_task_create',
    additionalProperties: false,
    description: 'A pullrequest task create',
  },
)

export type PullrequestTaskCreate = Static<typeof PullrequestTaskCreateSchema>

export const PullrequestTaskUpdateSchema = Type.Object(
  {
    content: Type.Optional(
      Type.Object(
        { raw: Type.String({ description: 'The task contents' }) },
        { additionalProperties: false, description: 'task raw content' },
      ),
    ),
    state: Type.Optional(Type.Union([Type.Literal('RESOLVED'), Type.Literal('UNRESOLVED')])),
  },
  {
    ref: 'pullrequest_task_update',
    additionalProperties: false,
    description: 'A pullrequest task update',
  },
)

export type PullrequestTaskUpdate = Static<typeof PullrequestTaskUpdateSchema>

export const TaskSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    created_on: Type.String({ format: 'date-time' }),
    updated_on: Type.String({ format: 'date-time' }),
    state: Type.Union([Type.Literal('RESOLVED'), Type.Literal('UNRESOLVED')]),
    content: Type.Object(
      {
        raw: Type.Optional(Type.String({ description: 'The text as it was typed by a user.' })),
        markup: Type.Optional(
          Type.Union(
            [Type.Literal('markdown'), Type.Literal('creole'), Type.Literal('plaintext')],
            { description: 'The type of markup language the raw content is to be interpreted in.' },
          ),
        ),
        html: Type.Optional(Type.String({ description: "The user's content rendered as HTML." })),
      },
      { additionalProperties: false },
    ),
    creator: AccountSchema,
    pending: Type.Optional(Type.Boolean()),
    resolved_on: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The ISO8601 timestamp for when the task was resolved.',
      }),
    ),
    resolved_by: Type.Optional(AccountSchema),
  },
  { ref: 'task', additionalProperties: false, description: 'A task object.' },
)

export type Task = Static<typeof TaskSchema>

export const ErrorSchema = Type.Object(
  {
    type: Type.String(),
    error: Type.Optional(
      Type.Object(
        {
          message: Type.String(),
          detail: Type.Optional(Type.String()),
          data: Type.Optional(
            Type.Object({}, { description: 'Optional structured data that is endpoint-specific.' }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  {
    ref: 'error',
    description:
      "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
  },
)

export type Error = Static<typeof ErrorSchema>

export const PaginatedAccountsSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Type.Optional(Type.Array(AccountSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_accounts',
    additionalProperties: false,
    description: 'A paginated list of accounts.',
  },
)

export type PaginatedAccounts = Static<typeof PaginatedAccountsSchema>

export const PaginatedRepositoriesSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Type.Optional(Type.Array(RepositorySchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_repositories',
    additionalProperties: false,
    description: 'A paginated list of repositories.',
  },
)

export type PaginatedRepositories = Static<typeof PaginatedRepositoriesSchema>

export const RepositoryInheritanceStateSchema = Type.Object(
  { type: Type.String(), override_settings: Type.Optional(Type.Object({})) },
  {
    ref: 'repository_inheritance_state',
    description: "A json object representing the repository's inheritance state values",
  },
)

export type RepositoryInheritanceState = Static<typeof RepositoryInheritanceStateSchema>

export const ProjectBranchingModelSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        branch_types: Type.Optional(
          Type.Array(
            Type.Object(
              {
                kind: Type.Union(
                  [
                    Type.Literal('feature'),
                    Type.Literal('bugfix'),
                    Type.Literal('release'),
                    Type.Literal('hotfix'),
                  ],
                  { description: 'The kind of branch.' },
                ),
                prefix: Type.String({
                  description:
                    'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The prefix must be a valid prefix for a branch and must always exist. It cannot be blank, empty or `null`.',
                }),
              },
              { additionalProperties: false },
            ),
            {
              minItems: 0,
              maxItems: 4,
              uniqueItems: true,
              description: 'The active branch types.',
            },
          ),
        ),
        development: Type.Optional(
          Type.Object(
            {
              name: Type.String({
                description:
                  'Name of the target branch. If inherited by a repository, it will default to the main branch if the specified branch does not exist.',
              }),
              use_mainbranch: Type.Boolean({
                description:
                  'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
              }),
            },
            { additionalProperties: false },
          ),
        ),
        production: Type.Optional(
          Type.Object(
            {
              name: Type.String({
                description:
                  'Name of the target branch. If inherited by a repository, it will default to the main branch if the specified branch does not exist.',
              }),
              use_mainbranch: Type.Boolean({
                description:
                  'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
              }),
            },
            { additionalProperties: false },
          ),
        ),
      },
      { description: "A project's branching model" },
    ),
  ],
  { ref: 'project_branching_model' },
)

export type ProjectBranchingModel = Static<typeof ProjectBranchingModelSchema>

export const BranchingModelSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        branch_types: Type.Optional(
          Type.Array(
            Type.Object(
              {
                kind: Type.Union(
                  [
                    Type.Literal('feature'),
                    Type.Literal('bugfix'),
                    Type.Literal('release'),
                    Type.Literal('hotfix'),
                  ],
                  { description: 'The kind of branch.' },
                ),
                prefix: Type.String({
                  description:
                    'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The prefix must be a valid prefix for a branch and must always exist. It cannot be blank, empty or `null`.',
                }),
              },
              { additionalProperties: false },
            ),
            {
              minItems: 0,
              maxItems: 4,
              uniqueItems: true,
              description: 'The active branch types.',
            },
          ),
        ),
        development: Type.Optional(
          Type.Object(
            {
              branch: Type.Optional(BranchSchema),
              name: Type.String({
                description:
                  'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
              }),
              use_mainbranch: Type.Boolean({
                description:
                  'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
              }),
            },
            { additionalProperties: false },
          ),
        ),
        production: Type.Optional(
          Type.Object(
            {
              branch: Type.Optional(BranchSchema),
              name: Type.String({
                description:
                  'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
              }),
              use_mainbranch: Type.Boolean({
                description:
                  'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
              }),
            },
            { additionalProperties: false },
          ),
        ),
      },
      { description: "A repository's branching model" },
    ),
  ],
  { ref: 'branching_model' },
)

export type BranchingModel = Static<typeof BranchingModelSchema>

export const BranchingModelSettingsSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        links: Type.Optional(
          Type.Object(
            {
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        branch_types: Type.Optional(
          Type.Array(
            Type.Object(
              {
                enabled: Type.Optional(
                  Type.Boolean({
                    description:
                      'Whether the branch type is enabled or not. A disabled branch type may contain an invalid `prefix`.',
                  }),
                ),
                kind: Type.Union(
                  [
                    Type.Literal('feature'),
                    Type.Literal('bugfix'),
                    Type.Literal('release'),
                    Type.Literal('hotfix'),
                  ],
                  { description: 'The kind of the branch type.' },
                ),
                prefix: Type.Optional(
                  Type.String({
                    description:
                      'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The `prefix` of an enabled branch type must be a valid branch prefix.Additionally, it cannot be blank, empty or `null`. The `prefix` for a disabled branch type can be empty or invalid.',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
            { minItems: 0, maxItems: 4, uniqueItems: true },
          ),
        ),
        development: Type.Optional(
          Type.Object(
            {
              is_valid: Type.Optional(
                Type.Boolean({
                  description:
                    'Indicates if the configured branch is valid, that is, if the configured branch actually exists currently. Is always `true` when `use_mainbranch` is `true` (even if the main branch does not exist). This field is read-only. This field is ignored when updating/creating settings.',
                }),
              ),
              name: Type.Optional(
                Type.String({
                  description:
                    'The configured branch. It must be `null` when `use_mainbranch` is `true`. Otherwise it must be a non-empty value. It is possible for the configured branch to not exist (e.g. it was deleted after the settings are set). In this case `is_valid` will be `false`. The branch must exist when updating/setting the `name` or an error will occur.',
                }),
              ),
              use_mainbranch: Type.Optional(
                Type.Boolean({
                  description:
                    'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`). When `true` the `name` must be `null` or not provided. When `false` the `name` must contain a non-empty branch name.',
                }),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        production: Type.Optional(
          Type.Object(
            {
              is_valid: Type.Optional(
                Type.Boolean({
                  description:
                    'Indicates if the configured branch is valid, that is, if the configured branch actually exists currently. Is always `true` when `use_mainbranch` is `true` (even if the main branch does not exist). This field is read-only. This field is ignored when updating/creating settings.',
                }),
              ),
              name: Type.Optional(
                Type.String({
                  description:
                    'The configured branch. It must be `null` when `use_mainbranch` is `true`. Otherwise it must be a non-empty value. It is possible for the configured branch to not exist (e.g. it was deleted after the settings are set). In this case `is_valid` will be `false`. The branch must exist when updating/setting the `name` or an error will occur.',
                }),
              ),
              use_mainbranch: Type.Optional(
                Type.Boolean({
                  description:
                    'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`). When `true` the `name` must be `null` or not provided. When `false` the `name` must contain a non-empty branch name.',
                }),
              ),
              enabled: Type.Optional(
                Type.Boolean({ description: 'Indicates if branch is enabled or not.' }),
              ),
            },
            { additionalProperties: false },
          ),
        ),
      },
      { description: "A repository's branching model settings" },
    ),
  ],
  { ref: 'branching_model_settings' },
)

export type BranchingModelSettings = Static<typeof BranchingModelSettingsSchema>

export const EffectiveRepoBranchingModelSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        branch_types: Type.Optional(
          Type.Array(
            Type.Object(
              {
                kind: Type.Union(
                  [
                    Type.Literal('feature'),
                    Type.Literal('bugfix'),
                    Type.Literal('release'),
                    Type.Literal('hotfix'),
                  ],
                  { description: 'The kind of branch.' },
                ),
                prefix: Type.String({
                  description:
                    'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The prefix must be a valid prefix for a branch and must always exist. It cannot be blank, empty or `null`.',
                }),
              },
              { additionalProperties: false },
            ),
            {
              minItems: 0,
              maxItems: 4,
              uniqueItems: true,
              description: 'The active branch types.',
            },
          ),
        ),
        development: Type.Optional(
          Type.Object(
            {
              branch: Type.Optional(BranchSchema),
              name: Type.String({
                description:
                  'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
              }),
              use_mainbranch: Type.Boolean({
                description:
                  'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
              }),
            },
            { additionalProperties: false },
          ),
        ),
        production: Type.Optional(
          Type.Object(
            {
              branch: Type.Optional(BranchSchema),
              name: Type.String({
                description:
                  'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
              }),
              use_mainbranch: Type.Boolean({
                description:
                  'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
              }),
            },
            { additionalProperties: false },
          ),
        ),
      },
      { description: "A repository's effective branching model" },
    ),
  ],
  { ref: 'effective_repo_branching_model' },
)

export type EffectiveRepoBranchingModel = Static<typeof EffectiveRepoBranchingModelSchema>

export const WorkspaceSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        links: Type.Optional(
          Type.Object(
            {
              avatar: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              html: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              members: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              owners: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              projects: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              repositories: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              snippets: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        uuid: Type.Optional(Type.String({ description: "The workspace's immutable id." })),
        name: Type.Optional(Type.String({ description: 'The name of the workspace.' })),
        slug: Type.Optional(
          Type.String({ description: 'The short label that identifies this workspace.' }),
        ),
        is_private: Type.Optional(
          Type.Boolean({
            description:
              'Indicates whether the workspace is publicly accessible, or whether it is\nprivate to the members and consequently only visible to members.',
          }),
        ),
        is_personal: Type.Optional(
          Type.Boolean({
            description: 'Indicates whether the workspace belongs to an individual user.',
          }),
        ),
        enforced_signed_commits: Type.Optional(
          Type.Boolean({
            description:
              'Whether signed commits are required for this workspace:\n\n- true when enforcement is enabled at the workspace level, even if the workspace is no longer on a\n  Premium plan. Signed commits are only enforced on a Premium plan;\n- otherwise false.',
          }),
        ),
        is_privacy_enforced: Type.Optional(
          Type.Boolean({
            description:
              'Indicates whether the workspace enforces private content, or whether it allows public content.',
          }),
        ),
        forking_mode: Type.Optional(
          Type.Union([Type.Literal('allow_forks'), Type.Literal('internal_only')], {
            description:
              'Controls the rules for forking repositories within this workspace.\n\n* **allow_forks**: unrestricted forking\n* **internal_only**: prevents forking of private repositories outside the workspace or to public repositories\n',
          }),
        ),
        created_on: Type.Optional(Type.String({ format: 'date-time' })),
        updated_on: Type.Optional(Type.String({ format: 'date-time' })),
      },
      {
        description:
          'A Bitbucket workspace.\n            Workspaces are used to organize repositories.',
      },
    ),
  ],
  { ref: 'workspace' },
)

export type Workspace = Static<typeof WorkspaceSchema>

export const GroupSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        links: Type.Optional(
          Type.Object(
            {
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              html: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        owner: Type.Optional(AccountSchema),
        workspace: Type.Optional(WorkspaceSchema),
        name: Type.Optional(Type.String()),
        slug: Type.Optional(
          Type.String({
            description:
              'The "sluggified" version of the group\'s name. This contains only ASCII\ncharacters and can therefore be slightly different than the name',
          }),
        ),
        full_slug: Type.Optional(
          Type.String({
            description:
              "The concatenation of the workspace's slug and the group's slug,\nseparated with a colon (e.g. `acme:developers`)\n",
          }),
        ),
      },
      { description: 'A group object' },
    ),
  ],
  { ref: 'group' },
)

export type Group = Static<typeof GroupSchema>

export const BranchrestrictionSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        links: Type.Optional(
          Type.Object(
            {
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        id: Type.Optional(Type.Integer({ description: "The branch restriction status' id." })),
        kind: Type.Union(
          [
            Type.Literal('push'),
            Type.Literal('delete'),
            Type.Literal('force'),
            Type.Literal('restrict_merges'),
            Type.Literal('require_tasks_to_be_completed'),
            Type.Literal('require_approvals_to_merge'),
            Type.Literal('require_review_group_approvals_to_merge'),
            Type.Literal('require_default_reviewer_approvals_to_merge'),
            Type.Literal('require_no_changes_requested'),
            Type.Literal('require_passing_builds_to_merge'),
            Type.Literal('require_commits_behind'),
            Type.Literal('reset_pullrequest_approvals_on_change'),
            Type.Literal('smart_reset_pullrequest_approvals'),
            Type.Literal('reset_pullrequest_changes_requested_on_change'),
            Type.Literal('require_all_dependencies_merged'),
            Type.Literal('enforce_merge_checks'),
            Type.Literal('allow_auto_merge_when_builds_pass'),
            Type.Literal('require_all_comments_resolved'),
          ],
          { description: 'The type of restriction that is being applied.' },
        ),
        branch_match_kind: Type.Union([Type.Literal('branching_model'), Type.Literal('glob')], {
          description:
            'Indicates how the restriction is matched against a branch. The default is `glob`.',
        }),
        branch_type: Type.Optional(
          Type.Union(
            [
              Type.Literal('feature'),
              Type.Literal('bugfix'),
              Type.Literal('release'),
              Type.Literal('hotfix'),
              Type.Literal('development'),
              Type.Literal('production'),
            ],
            {
              description:
                'Apply the restriction to branches of this type. Active when `branch_match_kind` is `branching_model`. The branch type will be calculated using the branching model configured for the repository.',
            },
          ),
        ),
        pattern: Type.String({
          description:
            'Apply the restriction to branches that match this pattern. Active when `branch_match_kind` is `glob`. Will be empty when `branch_match_kind` is `branching_model`.',
        }),
        pipelines_source_branches: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'List of source branch names allowed to push back to the restricted branch. Used in conjunction with pipeline-based restrictions.',
          }),
        ),
        value: Type.Optional(
          Type.Integer({
            description:
              'Value with kind-specific semantics:\n\n* `require_approvals_to_merge` uses it to require a minimum number of approvals on a PR.\n\n* `require_default_reviewer_approvals_to_merge` uses it to require a minimum number of approvals from default reviewers on a PR.\n\n* `require_passing_builds_to_merge` uses it to require a minimum number of passing builds.\n\n* `require_commits_behind` uses it to require the current branch is up to a maximum number of commits behind it destination.',
          }),
        ),
        users: Type.Optional(Type.Array(AccountSchema, { minItems: 0 })),
        groups: Type.Optional(Type.Array(GroupSchema, { minItems: 0 })),
      },
      { description: 'A branch restriction rule.' },
    ),
  ],
  { ref: 'branchrestriction' },
)

export type Branchrestriction = Static<typeof BranchrestrictionSchema>

export const PaginatedBranchrestrictionsSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Type.Optional(Type.Array(BranchrestrictionSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_branchrestrictions',
    additionalProperties: false,
    description: 'A paginated list of branch restriction rules.',
  },
)

export type PaginatedBranchrestrictions = Static<typeof PaginatedBranchrestrictionsSchema>

export const CommitstatusSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        links: Type.Optional(
          Type.Object(
            {
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              commit: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        key: Type.String({
          description:
            'An identifier for the status that\'s unique to\n        its type (current "build" is the only supported type) and the vendor,\n        e.g. BB-DEPLOY',
        }),
        refname: Type.Optional(
          Type.String({
            description:
              '\nThe name of the ref that pointed to this commit at the time the status\nobject was created. Note that this the ref may since have moved off of\nthe commit. This optional field can be useful for build systems whose\nbuild triggers and configuration are branch-dependent (e.g. a Pipeline\nbuild).\nIt is legitimate for this field to not be set, or even apply (e.g. a\nstatic linting job).',
          }),
        ),
        url: Type.Optional(
          Type.String({
            description:
              'A URL linking back to the vendor or build system, for providing more information about whatever process produced this status. Accepts context variables `repository` and `commit` that Bitbucket will evaluate at runtime whenever at runtime. For example, one could use https://foo.com/builds/{repository.full_name} which Bitbucket will turn into https://foo.com/builds/foo/bar at render time.',
          }),
        ),
        state: Type.Union(
          [
            Type.Literal('FAILED'),
            Type.Literal('INPROGRESS'),
            Type.Literal('STOPPED'),
            Type.Literal('SUCCESSFUL'),
          ],
          { description: 'Provides some indication of the status of this commit' },
        ),
        name: Type.Optional(
          Type.String({ description: 'An identifier for the build itself, e.g. BB-DEPLOY-1' }),
        ),
        description: Type.Optional(
          Type.String({ description: 'A description of the build (e.g. "Unit tests in Bamboo")' }),
        ),
        created_on: Type.Optional(Type.String({ format: 'date-time' })),
        updated_on: Type.Optional(Type.String({ format: 'date-time' })),
      },
      { description: 'A commit status object.' },
    ),
  ],
  { ref: 'commitstatus' },
)

export type Commitstatus = Static<typeof CommitstatusSchema>

export const PaginatedCommitstatusesSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Type.Optional(Type.Array(CommitstatusSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_commitstatuses',
    additionalProperties: false,
    description: 'A paginated list of commit status objects.',
  },
)

export type PaginatedCommitstatuses = Static<typeof PaginatedCommitstatusesSchema>

export const ProjectGroupPermissionSchema = Type.Object(
  {
    type: Type.String(),
    links: Type.Optional(
      Type.Object(
        {
          self: Type.Optional(
            Type.Object(
              {
                href: Type.Optional(Type.String({ format: 'uri' })),
                name: Type.Optional(Type.String()),
              },
              {
                additionalProperties: false,
                description: 'A link to a resource related to this object.',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    permission: Type.Optional(
      Type.Union([
        Type.Literal('read'),
        Type.Literal('write'),
        Type.Literal('create-repo'),
        Type.Literal('admin'),
        Type.Literal('none'),
      ]),
    ),
    group: Type.Optional(GroupSchema),
    project: Type.Optional(ProjectSchema),
  },
  { ref: 'project_group_permission', description: "A group's permission for a given project." },
)

export type ProjectGroupPermission = Static<typeof ProjectGroupPermissionSchema>

export const RepositoryGroupPermissionSchema = Type.Object(
  {
    type: Type.String(),
    links: Type.Optional(
      Type.Object(
        {
          self: Type.Optional(
            Type.Object(
              {
                href: Type.Optional(Type.String({ format: 'uri' })),
                name: Type.Optional(Type.String()),
              },
              {
                additionalProperties: false,
                description: 'A link to a resource related to this object.',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    permission: Type.Optional(
      Type.Union([
        Type.Literal('read'),
        Type.Literal('write'),
        Type.Literal('admin'),
        Type.Literal('none'),
      ]),
    ),
    group: Type.Optional(GroupSchema),
    repository: Type.Optional(RepositorySchema),
  },
  {
    ref: 'repository_group_permission',
    description: "A group's permission for a given repository.",
  },
)

export type RepositoryGroupPermission = Static<typeof RepositoryGroupPermissionSchema>

export const PaginatedProjectGroupPermissionsSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Type.Optional(
      Type.Array(ProjectGroupPermissionSchema, { minItems: 0, uniqueItems: true }),
    ),
  },
  {
    ref: 'paginated_project_group_permissions',
    additionalProperties: false,
    description: 'A paginated list of project group permissions.',
  },
)

export type PaginatedProjectGroupPermissions = Static<typeof PaginatedProjectGroupPermissionsSchema>

export const UserLinksSchema = Type.Intersect(
  [
    AccountLinksSchema,
    Type.Object(
      {
        self: Type.Optional(LinkSchema),
        html: Type.Optional(LinkSchema),
        repositories: Type.Optional(LinkSchema),
      },
      { description: 'Links related to a User.' },
    ),
  ],
  { ref: 'user_links' },
)

export type UserLinks = Static<typeof UserLinksSchema>

export const UserSchema = Type.Intersect(
  [
    AccountSchema,
    Type.Object(
      {
        links: Type.Optional(UserLinksSchema),
        account_id: Type.Optional(Type.String({ description: "The user's Atlassian account ID." })),
        account_status: Type.Optional(
          Type.String({
            description:
              'The status of the account. Currently the only possible value is "active", but more values may be added in the future.',
          }),
        ),
        has_2fa_enabled: Type.Optional(Type.Boolean()),
        nickname: Type.Optional(
          Type.String({
            description:
              'Account name defined by the owner. Should be used instead of the "username" field. Note that "nickname" cannot be used in place of "username" in URLs and queries, as "nickname" is not guaranteed to be unique.',
          }),
        ),
        is_staff: Type.Optional(Type.Boolean()),
      },
      { description: 'A user object.' },
    ),
  ],
  { ref: 'user' },
)

export type User = Static<typeof UserSchema>

export const ProjectUserPermissionSchema = Type.Object(
  {
    type: Type.String(),
    links: Type.Optional(
      Type.Object(
        {
          self: Type.Optional(
            Type.Object(
              {
                href: Type.Optional(Type.String({ format: 'uri' })),
                name: Type.Optional(Type.String()),
              },
              {
                additionalProperties: false,
                description: 'A link to a resource related to this object.',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    permission: Type.Optional(
      Type.Union([
        Type.Literal('read'),
        Type.Literal('write'),
        Type.Literal('create-repo'),
        Type.Literal('admin'),
        Type.Literal('none'),
      ]),
    ),
    user: Type.Optional(UserSchema),
    project: Type.Optional(ProjectSchema),
  },
  {
    ref: 'project_user_permission',
    description: "A user's direct permission for a given project.",
  },
)

export type ProjectUserPermission = Static<typeof ProjectUserPermissionSchema>

export const PaginatedProjectUserPermissionsSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Type.Optional(
      Type.Array(ProjectUserPermissionSchema, { minItems: 0, uniqueItems: true }),
    ),
  },
  {
    ref: 'paginated_project_user_permissions',
    additionalProperties: false,
    description: 'A paginated list of project user permissions.',
  },
)

export type PaginatedProjectUserPermissions = Static<typeof PaginatedProjectUserPermissionsSchema>

export const PaginatedRepositoryGroupPermissionsSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Type.Optional(
      Type.Array(RepositoryGroupPermissionSchema, { minItems: 0, uniqueItems: true }),
    ),
  },
  {
    ref: 'paginated_repository_group_permissions',
    additionalProperties: false,
    description: 'A paginated list of repository group permissions.',
  },
)

export type PaginatedRepositoryGroupPermissions = Static<
  typeof PaginatedRepositoryGroupPermissionsSchema
>

export const RepositoryPermissionSchema = Type.Object(
  {
    type: Type.String(),
    permission: Type.Optional(
      Type.Union([
        Type.Literal('read'),
        Type.Literal('write'),
        Type.Literal('admin'),
        Type.Literal('none'),
      ]),
    ),
    user: Type.Optional(UserSchema),
    repository: Type.Optional(RepositorySchema),
  },
  { ref: 'repository_permission', description: "A user's permission for a given repository." },
)

export type RepositoryPermission = Static<typeof RepositoryPermissionSchema>

export const PaginatedRepositoryPermissionsSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Type.Optional(
      Type.Array(RepositoryPermissionSchema, { minItems: 0, uniqueItems: true }),
    ),
  },
  {
    ref: 'paginated_repository_permissions',
    additionalProperties: false,
    description: 'A paginated list of repository permissions.',
  },
)

export type PaginatedRepositoryPermissions = Static<typeof PaginatedRepositoryPermissionsSchema>

export const RepositoryUserPermissionSchema = Type.Object(
  {
    type: Type.String(),
    permission: Type.Optional(
      Type.Union([
        Type.Literal('read'),
        Type.Literal('write'),
        Type.Literal('admin'),
        Type.Literal('none'),
      ]),
    ),
    user: Type.Optional(UserSchema),
    repository: Type.Optional(RepositorySchema),
    links: Type.Optional(
      Type.Object(
        {
          self: Type.Optional(
            Type.Object(
              {
                href: Type.Optional(Type.String({ format: 'uri' })),
                name: Type.Optional(Type.String()),
              },
              {
                additionalProperties: false,
                description: 'A link to a resource related to this object.',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  {
    ref: 'repository_user_permission',
    description: "A user's direct permission for a given repository.",
  },
)

export type RepositoryUserPermission = Static<typeof RepositoryUserPermissionSchema>

export const PaginatedRepositoryUserPermissionsSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Type.Optional(
      Type.Array(RepositoryUserPermissionSchema, { minItems: 0, uniqueItems: true }),
    ),
  },
  {
    ref: 'paginated_repository_user_permissions',
    additionalProperties: false,
    description: 'A paginated list of repository user permissions.',
  },
)

export type PaginatedRepositoryUserPermissions = Static<
  typeof PaginatedRepositoryUserPermissionsSchema
>

export const PaginatedProjectsSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Type.Optional(Type.Array(ProjectSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_projects',
    additionalProperties: false,
    description: 'A paginated list of projects',
  },
)

export type PaginatedProjects = Static<typeof PaginatedProjectsSchema>

export const CommentResolutionSchema = Type.Object(
  {
    type: Type.String(),
    user: Type.Optional(AccountSchema),
    created_on: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The ISO8601 timestamp the resolution was created.',
      }),
    ),
  },
  { ref: 'comment_resolution', description: 'The resolution object for a Comment.' },
)

export type CommentResolution = Static<typeof CommentResolutionSchema>

export const DefaultReviewerAndTypeSchema = Type.Object(
  {
    type: Type.String(),
    reviewer_type: Type.Optional(Type.String()),
    user: Type.Optional(UserSchema),
  },
  {
    ref: 'default_reviewer_and_type',
    description: 'Object containing a user that is a default reviewer and the type of reviewer',
  },
)

export type DefaultReviewerAndType = Static<typeof DefaultReviewerAndTypeSchema>

export const PaginatedDefaultReviewerAndTypeSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Type.Optional(
      Type.Array(DefaultReviewerAndTypeSchema, { minItems: 0, uniqueItems: true }),
    ),
  },
  {
    ref: 'paginated_default_reviewer_and_type',
    additionalProperties: false,
    description: 'A paginated list of default reviewers with reviewer type.',
  },
)

export type PaginatedDefaultReviewerAndType = Static<typeof PaginatedDefaultReviewerAndTypeSchema>

export const PullrequestCommentSchema = Type.Intersect(
  [
    CommentSchema,
    Type.Object(
      {
        pullrequest: Type.Optional(PullrequestSchema),
        resolution: Type.Optional(CommentResolutionSchema),
        pending: Type.Optional(Type.Boolean()),
      },
      { description: 'A pullrequest comment.' },
    ),
  ],
  { ref: 'pullrequest_comment' },
)

export type PullrequestComment = Static<typeof PullrequestCommentSchema>

export const PaginatedPullrequestCommentsSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Type.Optional(Type.Array(PullrequestCommentSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_pullrequest_comments',
    additionalProperties: false,
    description: 'A paginated list of pullrequest comments.',
  },
)

export type PaginatedPullrequestComments = Static<typeof PaginatedPullrequestCommentsSchema>

export const PullrequestTaskSchema = Type.Intersect(
  [
    TaskSchema,
    Type.Object(
      {
        links: Type.Optional(
          Type.Object(
            {
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              html: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
      },
      { additionalProperties: false, description: 'A pull request task.' },
    ),
  ],
  { ref: 'pullrequest_task' },
)

export type PullrequestTask = Static<typeof PullrequestTaskSchema>

export const PullrequestCommentTaskSchema = Type.Intersect(
  [
    PullrequestTaskSchema,
    Type.Object(
      { comment: Type.Optional(CommentSchema) },
      { additionalProperties: false, description: 'A pullrequest comment task' },
    ),
  ],
  { ref: 'pullrequest_comment_task' },
)

export type PullrequestCommentTask = Static<typeof PullrequestCommentTaskSchema>

export const PaginatedTasksSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Type.Optional(
      Type.Array(PullrequestCommentTaskSchema, { minItems: 0, uniqueItems: true }),
    ),
  },
  {
    ref: 'paginated_tasks',
    additionalProperties: false,
    description: 'A paginated list of tasks.',
  },
)

export type PaginatedTasks = Static<typeof PaginatedTasksSchema>

export const PullrequestMergeParametersSchema = Type.Object(
  {
    type: Type.String(),
    message: Type.Optional(
      Type.String({
        description:
          'The commit message that will be used on the resulting commit. Note that the size of the message is limited to 128 KiB.',
      }),
    ),
    close_source_branch: Type.Optional(
      Type.Boolean({
        description:
          'Whether the source branch should be deleted. If this is not provided, we fallback to the value used when the pull request was created, which defaults to False',
      }),
    ),
    merge_strategy: Type.Optional(
      Type.Union(
        [
          Type.Literal('merge_commit'),
          Type.Literal('squash'),
          Type.Literal('fast_forward'),
          Type.Literal('squash_fast_forward'),
          Type.Literal('rebase_fast_forward'),
          Type.Literal('rebase_merge'),
        ],
        {
          description: 'The merge strategy that will be used to merge the pull request.',
          default: 'merge_commit',
        },
      ),
    ),
  },
  {
    ref: 'pullrequest_merge_parameters',
    description: 'The metadata that describes a pull request merge.',
  },
)

export type PullrequestMergeParameters = Static<typeof PullrequestMergeParametersSchema>

export const FileConflictSchema = Type.Object(
  {
    type: Type.String(),
    path: Type.Optional(Type.String()),
    scenario: Type.Optional(
      Type.Union([
        Type.Literal('delete_modify'),
        Type.Literal('modify_delete'),
        Type.Literal('content'),
        Type.Literal('binary'),
        Type.Literal('flags'),
        Type.Literal('mode'),
        Type.Literal('type'),
        Type.Literal('symlink'),
        Type.Literal('directory_file'),
        Type.Literal('file_directory'),
        Type.Literal('add_rename'),
        Type.Literal('rename_add'),
        Type.Literal('delete_rename'),
        Type.Literal('rename_delete'),
        Type.Literal('rename'),
        Type.Literal('subrepo'),
        Type.Literal('unknown'),
      ]),
    ),
    message: Type.Optional(Type.String()),
  },
  { ref: 'file_conflict', description: 'A file conflict object.' },
)

export type FileConflict = Static<typeof FileConflictSchema>

export const PaginatedFileConflictsSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Type.Optional(Type.Array(FileConflictSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_file_conflicts',
    additionalProperties: false,
    description: 'A paginated list of file conflicts.',
  },
)

export type PaginatedFileConflicts = Static<typeof PaginatedFileConflictsSchema>

export const PaginatedChangesetSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Type.Optional(Type.Array(BaseCommitSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_changeset',
    additionalProperties: false,
    description: 'A paginated list of commits.',
  },
)

export type PaginatedChangeset = Static<typeof PaginatedChangesetSchema>

export const CommitCommentSchema = Type.Intersect(
  [
    CommentSchema,
    Type.Object({ commit: Type.Optional(CommitSchema) }, { description: 'A commit comment.' }),
  ],
  { ref: 'commit_comment' },
)

export type CommitComment = Static<typeof CommitCommentSchema>

export const PaginatedCommitCommentsSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Type.Optional(Type.Array(CommitCommentSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_commit_comments',
    additionalProperties: false,
    description: 'A paginated list of commit comments.',
  },
)

export type PaginatedCommitComments = Static<typeof PaginatedCommitCommentsSchema>

export const CommitFileSchema = Type.Object(
  {
    type: Type.String(),
    path: Type.Optional(Type.String({ description: 'The path in the repository' })),
    commit: Type.Optional(CommitSchema),
    attributes: Type.Optional(
      Type.Union([
        Type.Literal('link'),
        Type.Literal('executable'),
        Type.Literal('subrepository'),
        Type.Literal('binary'),
        Type.Literal('lfs'),
      ]),
    ),
    escaped_path: Type.Optional(
      Type.String({
        description:
          'The escaped version of the path as it appears in a diff. If the path does not require escaping this will be the same as path.',
      }),
    ),
  },
  {
    ref: 'commit_file',
    description: 'A file object, representing a file at a commit in a repository',
  },
)

export type CommitFile = Static<typeof CommitFileSchema>

export const DiffstatSchema = Type.Object(
  {
    type: Type.String(),
    status: Type.Optional(
      Type.Union([
        Type.Literal('added'),
        Type.Literal('removed'),
        Type.Literal('modified'),
        Type.Literal('renamed'),
      ]),
    ),
    lines_added: Type.Optional(Type.Integer()),
    lines_removed: Type.Optional(Type.Integer()),
    old: Type.Optional(CommitFileSchema),
    new: Type.Optional(CommitFileSchema),
  },
  {
    ref: 'diffstat',
    description:
      'A diffstat object that includes a summary of changes made to a file between two commits.',
  },
)

export type Diffstat = Static<typeof DiffstatSchema>

export const PaginatedDiffstatsSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 500 with 5000 being the maximum allowed value.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Type.Optional(Type.Array(DiffstatSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_diffstats',
    additionalProperties: false,
    description: 'A paginated list of diffstats.',
  },
)

export type PaginatedDiffstats = Static<typeof PaginatedDiffstatsSchema>

export const PaginatedFilesSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Type.Optional(Type.Array(CommitFileSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_files',
    additionalProperties: false,
    description: 'A paginated list of commit_file objects.',
  },
)

export type PaginatedFiles = Static<typeof PaginatedFilesSchema>

export const PaginatedRefsSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Type.Optional(Type.Array(RefSchema, { minItems: 0, uniqueItems: true })),
  },
  { ref: 'paginated_refs', additionalProperties: false, description: 'A paginated list of refs.' },
)

export type PaginatedRefs = Static<typeof PaginatedRefsSchema>

export const TreeentrySchema = Type.Object(
  {
    type: Type.String(),
    path: Type.Optional(Type.String({ description: 'The path in the repository' })),
    commit: Type.Optional(CommitSchema),
  },
  {
    ref: 'treeentry',
    description:
      "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
  },
)

export type Treeentry = Static<typeof TreeentrySchema>

export const PaginatedTreeentriesSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Type.Optional(Type.Array(TreeentrySchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_treeentries',
    additionalProperties: false,
    description: 'A paginated list of commit_file and/or commit_directory objects.',
  },
)

export type PaginatedTreeentries = Static<typeof PaginatedTreeentriesSchema>

export const SnippetSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: 0 })),
        title: Type.Optional(Type.String()),
        scm: Type.Optional(
          Type.Literal('git', { description: 'The DVCS used to store the snippet.' }),
        ),
        created_on: Type.Optional(Type.String({ format: 'date-time' })),
        updated_on: Type.Optional(Type.String({ format: 'date-time' })),
        owner: Type.Optional(AccountSchema),
        creator: Type.Optional(AccountSchema),
        is_private: Type.Optional(Type.Boolean()),
      },
      { description: 'A snippet object.' },
    ),
  ],
  { ref: 'snippet' },
)

export type Snippet = Static<typeof SnippetSchema>

export const SnippetCommitSchema = Type.Intersect(
  [
    BaseCommitSchema,
    Type.Object(
      {
        links: Type.Optional(
          Type.Object(
            {
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              html: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              diff: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        snippet: Type.Optional(SnippetSchema),
      },
      { description: '' },
    ),
  ],
  { ref: 'snippet_commit' },
)

export type SnippetCommit = Static<typeof SnippetCommitSchema>

export const PaginatedSnippetCommitSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Type.Optional(Type.Array(SnippetCommitSchema, { minItems: 0 })),
  },
  {
    ref: 'paginated_snippet_commit',
    additionalProperties: false,
    description: 'A paginated list of snippet commits.',
  },
)

export type PaginatedSnippetCommit = Static<typeof PaginatedSnippetCommitSchema>

export const SnippetCommentSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        links: Type.Optional(
          Type.Object(
            {
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              html: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        snippet: Type.Optional(SnippetSchema),
      },
      { description: 'A comment on a snippet.' },
    ),
  ],
  { ref: 'snippet_comment' },
)

export type SnippetComment = Static<typeof SnippetCommentSchema>

export const PaginatedSnippetCommentsSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Type.Optional(Type.Array(SnippetCommentSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_snippet_comments',
    additionalProperties: false,
    description: 'A paginated list of snippet comments.',
  },
)

export type PaginatedSnippetComments = Static<typeof PaginatedSnippetCommentsSchema>

export const PaginatedSnippetsSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Type.Optional(Type.Array(SnippetSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_snippets',
    additionalProperties: false,
    description: 'A paginated list of snippets.',
  },
)

export type PaginatedSnippets = Static<typeof PaginatedSnippetsSchema>

export const DeployKeySchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        key: Type.Optional(Type.String({ description: 'The deploy key value.' })),
        repository: Type.Optional(RepositorySchema),
        comment: Type.Optional(
          Type.String({ description: 'The comment parsed from the deploy key (if present)' }),
        ),
        label: Type.Optional(
          Type.String({ description: 'The user-defined label for the deploy key' }),
        ),
        added_on: Type.Optional(Type.String({ format: 'date-time' })),
        last_used: Type.Optional(Type.String({ format: 'date-time' })),
        links: Type.Optional(
          Type.Object(
            {
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        owner: Type.Optional(AccountSchema),
      },
      { description: 'Represents deploy key for a repository.' },
    ),
  ],
  { ref: 'deploy_key' },
)

export type DeployKey = Static<typeof DeployKeySchema>

export const GPGAccountKeySchema = Type.Cyclic(
  {
    GPGAccountKeySchema: Type.Intersect([
      ObjectSchema,
      Type.Object(
        {
          owner: Type.Optional(AccountSchema),
          key: Type.Optional(Type.String({ description: 'The GPG key value in X format.' })),
          key_id: Type.Optional(
            Type.String({ description: 'The unique identifier for the GPG key' }),
          ),
          fingerprint: Type.Optional(Type.String({ description: 'The GPG key fingerprint.' })),
          parent_fingerprint: Type.Optional(
            Type.String({
              description:
                'The fingerprint of the parent key. This value is null unless the current key is a subkey.',
            }),
          ),
          name: Type.Optional(
            Type.String({ description: 'The user-defined label for the GPG key' }),
          ),
          expires_on: Type.Optional(Type.String({ format: 'date-time' })),
          created_on: Type.Optional(Type.String({ format: 'date-time' })),
          added_on: Type.Optional(Type.String({ format: 'date-time' })),
          last_used: Type.Optional(Type.String({ format: 'date-time' })),
          subkeys: Type.Optional(
            Type.Array(Type.Ref('GPGAccountKeySchema'), { minItems: 0, uniqueItems: true }),
          ),
          links: Type.Optional(
            Type.Object(
              {
                self: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
              },
              { additionalProperties: false },
            ),
          ),
        },
        { description: 'Represents a GPG public key for a user.' },
      ),
    ]),
  },
  'GPGAccountKeySchema',
  { ref: 'GPG_account_key' },
)

export type GPGAccountKey = Static<typeof GPGAccountKeySchema>

export const PaginatedDeployKeysSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Type.Optional(Type.Array(DeployKeySchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_deploy_keys',
    additionalProperties: false,
    description: 'A paginated list of deploy keys.',
  },
)

export type PaginatedDeployKeys = Static<typeof PaginatedDeployKeysSchema>

export const PaginatedGpgUserKeysSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Type.Optional(Type.Array(GPGAccountKeySchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_gpg_user_keys',
    additionalProperties: false,
    description: 'A paginated list of GPG keys.',
  },
)

export type PaginatedGpgUserKeys = Static<typeof PaginatedGpgUserKeysSchema>

export const ProjectDeployKeySchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        key: Type.Optional(Type.String({ description: 'The deploy key value.' })),
        project: Type.Optional(ProjectSchema),
        comment: Type.Optional(
          Type.String({ description: 'The comment parsed from the deploy key (if present)' }),
        ),
        label: Type.Optional(
          Type.String({ description: 'The user-defined label for the deploy key' }),
        ),
        added_on: Type.Optional(Type.String({ format: 'date-time' })),
        last_used: Type.Optional(Type.String({ format: 'date-time' })),
        links: Type.Optional(
          Type.Object(
            {
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        created_by: Type.Optional(AccountSchema),
      },
      { description: 'Represents deploy key for a project.' },
    ),
  ],
  { ref: 'project_deploy_key' },
)

export type ProjectDeployKey = Static<typeof ProjectDeployKeySchema>

export const PaginatedProjectDeployKeysSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Type.Optional(Type.Array(ProjectDeployKeySchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_project_deploy_keys',
    additionalProperties: false,
    description: 'A paginated list of project deploy keys.',
  },
)

export type PaginatedProjectDeployKeys = Static<typeof PaginatedProjectDeployKeysSchema>

export const SshKeySchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        uuid: Type.Optional(Type.String({ description: "The SSH key's immutable ID." })),
        key: Type.Optional(
          Type.String({ description: 'The SSH public key value in OpenSSH format.' }),
        ),
        comment: Type.Optional(
          Type.String({ description: 'The comment parsed from the SSH key (if present)' }),
        ),
        label: Type.Optional(
          Type.String({ description: 'The user-defined label for the SSH key' }),
        ),
        created_on: Type.Optional(Type.String({ format: 'date-time' })),
        last_used: Type.Optional(Type.String({ format: 'date-time' })),
        links: Type.Optional(
          Type.Object(
            {
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
      },
      { description: 'Base type for representing SSH public keys.' },
    ),
  ],
  { ref: 'ssh_key' },
)

export type SshKey = Static<typeof SshKeySchema>

export const SshAccountKeySchema = Type.Intersect(
  [
    SshKeySchema,
    Type.Object(
      {
        owner: Type.Optional(AccountSchema),
        expires_on: Type.Optional(Type.String({ format: 'date-time' })),
        fingerprint: Type.Optional(
          Type.String({ description: 'The SSH key fingerprint in SHA-256 format.' }),
        ),
      },
      { description: 'Represents an SSH public key for a user.' },
    ),
  ],
  { ref: 'ssh_account_key' },
)

export type SshAccountKey = Static<typeof SshAccountKeySchema>

export const PaginatedSshUserKeysSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Type.Optional(Type.Array(SshAccountKeySchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_ssh_user_keys',
    additionalProperties: false,
    description: 'A paginated list of SSH keys.',
  },
)

export type PaginatedSshUserKeys = Static<typeof PaginatedSshUserKeysSchema>

export const WorkspaceBaseSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        links: Type.Optional(
          Type.Object(
            {
              avatar: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        uuid: Type.Optional(Type.String({ description: "The workspace's immutable id." })),
        slug: Type.Optional(
          Type.String({ description: 'The short label that identifies this workspace.' }),
        ),
      },
      {
        description:
          'A Bitbucket workspace.\n            Workspaces are used to organize repositories.',
      },
    ),
  ],
  { ref: 'workspace_base' },
)

export type WorkspaceBase = Static<typeof WorkspaceBaseSchema>

export const WorkspaceAccessSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        administrator: Type.Optional(
          Type.Boolean({
            description:
              'The permission level the user has for the workspace. True if the user is an administrator, otherwise False.',
          }),
        ),
        workspace: Type.Optional(WorkspaceBaseSchema),
      },
      { description: 'A Bitbucket workspace permission for a user.' },
    ),
  ],
  { ref: 'workspace_access' },
)

export type WorkspaceAccess = Static<typeof WorkspaceAccessSchema>

export const PaginatedWorkspaceAccessSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Type.Optional(Type.Array(WorkspaceAccessSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_workspace_access',
    additionalProperties: false,
    description: 'A paginated list of workspace permissions.',
  },
)

export type PaginatedWorkspaceAccess = Static<typeof PaginatedWorkspaceAccessSchema>

export const WorkspaceMembershipSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        links: Type.Optional(
          Type.Object(
            {
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        user: Type.Optional(AccountSchema),
        workspace: Type.Optional(WorkspaceSchema),
      },
      {
        description: 'A Bitbucket workspace membership.\n            Links a user to a workspace.',
      },
    ),
  ],
  { ref: 'workspace_membership' },
)

export type WorkspaceMembership = Static<typeof WorkspaceMembershipSchema>

export const PaginatedWorkspaceMembershipsSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Type.Optional(
      Type.Array(WorkspaceMembershipSchema, { minItems: 0, uniqueItems: true }),
    ),
  },
  {
    ref: 'paginated_workspace_memberships',
    additionalProperties: false,
    description: 'A paginated list of workspace memberships.',
  },
)

export type PaginatedWorkspaceMemberships = Static<typeof PaginatedWorkspaceMembershipsSchema>

export const AppUserSchema = Type.Intersect(
  [
    AccountSchema,
    Type.Object(
      {
        account_id: Type.Optional(Type.String({ description: "The user's Atlassian account ID." })),
        account_status: Type.Optional(
          Type.String({
            description:
              'The status of the account. Currently the only possible value is "active", but more values may be added in the future.',
          }),
        ),
        kind: Type.Optional(Type.String({ description: 'The kind of App User.' })),
      },
      { description: 'An app user object.' },
    ),
  ],
  { ref: 'app_user' },
)

export type AppUser = Static<typeof AppUserSchema>

export const PaginatedBranchesSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Type.Optional(Type.Array(BranchSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_branches',
    additionalProperties: false,
    description: 'A paginated list of branches.',
  },
)

export type PaginatedBranches = Static<typeof PaginatedBranchesSchema>

export const TagSchema = Type.Intersect(
  [
    RefSchema,
    Type.Object(
      {
        message: Type.Optional(
          Type.String({ description: 'The message associated with the tag, if available.' }),
        ),
        date: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The date that the tag was created, if available',
          }),
        ),
        tagger: Type.Optional(AuthorSchema),
      },
      { description: 'A tag object, representing a tag in a repository.' },
    ),
  ],
  { ref: 'tag' },
)

export type Tag = Static<typeof TagSchema>

export const PaginatedTagsSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: Type.Optional(Type.Array(TagSchema, { minItems: 0, uniqueItems: true })),
  },
  { ref: 'paginated_tags', additionalProperties: false, description: 'A paginated list of tags.' },
)

export type PaginatedTags = Static<typeof PaginatedTagsSchema>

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
        toStandardSchemaV1(BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchemaSchema),
      ),
    },
  },
  description: 'The permission to grant',
  required: true,
}
export const ApplicationPropertyRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ApplicationPropertySchema)) },
  },
  description: 'The application property to create or update.',
  required: true,
}
export const PipelineVariableRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(PipelineVariableSchema)) } },
  description: 'The updated variable.',
  required: true,
}
export const SnippetRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SnippetSchema)) } },
  description: 'The new snippet object.',
  required: true,
}
export const BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchemaRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchemaSchema),
      ),
    },
  },
  description: 'The permission to grant',
  required: true,
}
export const PipelineVariable2RequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(PipelineVariableSchema)) } },
  description: 'The variable to create.',
}
export const ProjectRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProjectSchema)) } },
  required: true,
}
