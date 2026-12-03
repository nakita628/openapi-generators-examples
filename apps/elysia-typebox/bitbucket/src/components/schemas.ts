import { t } from 'elysia'

export const ObjectSchema = t.Object(
  { type: t.String() },
  {
    description:
      "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
  },
)

export const WebhooksSubscriptionLinkSchema = t.Object(
  { href: t.Optional(t.String({ format: 'uri' })) },
  { title: 'Link' },
)

export const WebhooksSubscriptionLinksSchema = t.Object(
  { self: t.Optional(WebhooksSubscriptionLinkSchema) },
  { title: 'Webhooks Links', description: 'A link to a resource related to this object.' },
)

export const WebhookSubscriptionSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      uuid: t.ReadonlyOptional(t.String({ description: "The webhook's id.", readOnly: true })),
      url: t.Optional(t.String({ format: 'uri', description: 'The URL events get delivered to.' })),
      description: t.Optional(
        t.String({ description: 'A user-defined description of the webhook.' }),
      ),
      subject_type: t.ReadonlyOptional(
        t.UnionEnum(['repository', 'workspace'], {
          description:
            'The type of entity. Set to either `repository` or `workspace` based on where the subscription is defined.',
          readOnly: true,
          default: undefined,
        }),
      ),
      subject: t.Optional(ObjectSchema),
      active: t.Optional(
        t.Boolean({ description: 'Whether or not the webhook subscription is enabled.' }),
      ),
      created_at: t.ReadonlyOptional(
        t.Date({
          description: 'The timestamp when the webhook subscription was created.',
          readOnly: true,
        }),
      ),
      events: t.Optional(
        t.Array(
          t.UnionEnum(
            [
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
            ],
            { default: undefined },
          ),
          {
            minItems: 1,
            uniqueItems: true,
            description: 'The events this webhook is subscribed to.',
          },
        ),
      ),
      secret_set: t.ReadonlyOptional(
        t.Boolean({
          description:
            "Indicates whether or not the hook has an associated secret. It is not possible to see the hook's secret. This field is ignored during updates.",
          readOnly: true,
        }),
      ),
      secret: t.Optional(
        t.String({
          minLength: 0,
          maxLength: 128,
          description:
            'The secret to associate with the hook. The secret is never returned via the API. As such, this field is only used during updates. The secret can be set to `null`` or `""`` to remove the secret (or create a hook with no secret). Leaving out the secret field during updates will leave the secret unchanged. Leaving out the secret during creation will create a hook with no secret.',
        }),
      ),
      links: t.Optional(WebhooksSubscriptionLinksSchema),
    },
    { title: 'Webhook Subscription', description: 'A Webhook subscription.' },
  ),
])

export const PaginatedWebhookSubscriptionsSchema = t.Object(
  {
    values: t.Optional(t.Array(WebhookSubscriptionSchema, { minItems: 0, uniqueItems: true })),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'Paginated Webhook Subscriptions',
    description: 'A paginated list of webhook subscriptions',
  },
)

export const SubjectTypesSchema = t.Object(
  {
    repository: t.Optional(
      t.Object(
        {
          links: t.Optional(
            t.Object(
              {
                events: t.Optional(
                  t.Object(
                    { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                    {
                      additionalProperties: false,
                      title: 'Link',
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
    workspace: t.Optional(
      t.Object(
        {
          links: t.Optional(
            t.Object(
              {
                events: t.Optional(
                  t.Object(
                    { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                    {
                      additionalProperties: false,
                      title: 'Link',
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
    additionalProperties: false,
    title: 'Subject Types',
    description: 'The mapping of resource/subject types pointing to their individual event types.',
  },
)

export const HookEventSchema = t.Object(
  {
    event: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The event identifier.', default: undefined },
      ),
    ),
    category: t.Optional(t.String({ description: 'The category this event belongs to.' })),
    label: t.Optional(t.String({ description: 'Summary of the webhook event type.' })),
    description: t.Optional(
      t.String({ description: 'More detailed description of the webhook event type.' }),
    ),
  },
  {
    additionalProperties: false,
    title: 'Hook Event',
    description: 'An event, associated with a resource or subject type.',
  },
)

export const PaginatedHookEventsSchema = t.Object(
  {
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          "Link to previous page if it exists. A collection's first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.",
      }),
    ),
    values: t.Optional(t.Array(HookEventSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Hook Events',
    description: 'A paginated list of webhook types available to subscribe on.',
  },
)

export const ApplicationPropertySchema = t.Object(
  {
    _attributes: t.Optional(t.Array(t.UnionEnum(['public', 'read_only'], { default: undefined }))),
  },
  {
    title: 'Application Property',
    description:
      'An application property. It is a caller defined JSON object that Bitbucket will store and return. \nThe `_attributes` field at its top level can be used to control who is allowed to read and update the property. \nThe keys of the JSON object must match an allowed pattern. For details, \nsee [Application properties](/cloud/bitbucket/application-properties/).\n',
  },
)

export const DeploymentEnvironmentSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      uuid: t.Optional(t.String({ description: 'The UUID identifying the environment.' })),
      name: t.Optional(t.String({ description: 'The name of the environment.' })),
    },
    { title: 'Deployment Environment', description: 'A Bitbucket Deployment Environment.' },
  ),
])

export const PaginatedEnvironmentsSchema = t.Object(
  {
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    values: t.Optional(
      t.Array(DeploymentEnvironmentSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
  },
  { title: 'Paginated Deployment Environments', description: 'A paged list of environments' },
)

export const LinkSchema = t.Object(
  { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
  {
    additionalProperties: false,
    title: 'Link',
    description: 'A link to a resource related to this object.',
  },
)

export const AccountLinksSchema = t.Object(
  { avatar: t.Optional(LinkSchema) },
  { title: 'Account Links', description: 'Links related to an Account.' },
)

export const AccountSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      links: t.Optional(AccountLinksSchema),
      created_on: t.Optional(t.Date()),
      display_name: t.Optional(t.String()),
      uuid: t.Optional(t.String()),
    },
    { title: 'Account', description: 'An account object.' },
  ),
])

export const AuthorSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      raw: t.Optional(
        t.String({
          description:
            'The raw author value from the repository. This may be the only value available if the author does not match a user in Bitbucket.',
        }),
      ),
      user: t.Optional(AccountSchema),
    },
    { title: 'Author', description: 'The author of a change in a repository' },
  ),
])

export const CommitterSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      raw: t.Optional(
        t.String({
          description:
            'The raw committer value from the repository. This may be the only value available if the committer does not match a user in Bitbucket.',
        }),
      ),
      user: t.Optional(AccountSchema),
    },
    { title: 'Committer', description: 'The committer of a change in a repository' },
  ),
])

export const BaseCommitSchema = t.Recursive((Self) =>
  t.Intersect([
    ObjectSchema,
    t.Object(
      {
        hash: t.Optional(t.String({ pattern: '[0-9a-f]{7,}?' })),
        date: t.Optional(t.Date()),
        author: t.Optional(AuthorSchema),
        committer: t.Optional(CommitterSchema),
        message: t.Optional(t.String()),
        summary: t.Optional(
          t.Object(
            {
              raw: t.Optional(t.String({ description: 'The text as it was typed by a user.' })),
              markup: t.Optional(
                t.UnionEnum(['markdown', 'creole', 'plaintext'], {
                  description:
                    'The type of markup language the raw content is to be interpreted in.',
                  default: undefined,
                }),
              ),
              html: t.Optional(t.String({ description: "The user's content rendered as HTML." })),
            },
            { additionalProperties: false },
          ),
        ),
        parents: t.Optional(t.Array(Self, { minItems: 0 })),
      },
      {
        title: 'Base Commit',
        description: 'The common base type for both repository and snippet commits.',
      },
    ),
  ]),
)

export const TeamLinksSchema = t.Intersect([
  AccountLinksSchema,
  t.Object(
    {
      self: t.Optional(LinkSchema),
      html: t.Optional(LinkSchema),
      members: t.Optional(LinkSchema),
      projects: t.Optional(LinkSchema),
      repositories: t.Optional(LinkSchema),
    },
    { title: 'Team Links', description: 'Links related to a Team.' },
  ),
])

export const TeamSchema = t.Intersect([
  AccountSchema,
  t.Object(
    { links: t.Optional(TeamLinksSchema) },
    { title: 'Team', description: 'A team object.' },
  ),
])

export const ProjectSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      links: t.Optional(
        t.Object(
          {
            html: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            avatar: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      uuid: t.Optional(t.String({ description: "The project's immutable id." })),
      key: t.Optional(t.String({ description: "The project's key." })),
      owner: t.Optional(TeamSchema),
      name: t.Optional(t.String({ description: 'The name of the project.' })),
      description: t.Optional(t.String()),
      is_private: t.Optional(
        t.Boolean({
          description:
            '\nIndicates whether the project is publicly accessible, or whether it is\nprivate to the team and consequently only visible to team members.\nNote that private projects cannot contain public repositories.',
        }),
      ),
      created_on: t.Optional(t.Date()),
      updated_on: t.Optional(t.Date()),
      has_publicly_visible_repos: t.Optional(
        t.Boolean({
          description:
            '\nIndicates whether the project contains publicly visible repositories.\nNote that private projects cannot contain public repositories.',
        }),
      ),
      enforced_signed_commits: t.Optional(
        t.Boolean({
          description:
            'Whether signed commits are required for this project:\n\n- true when the workspace is on a Premium plan and enforcement is enabled at the project or the\n  workspace level;\n- otherwise false.',
        }),
      ),
    },
    {
      title: 'Project',
      description:
        'A Bitbucket project.\n            Projects are used by teams to organize repositories.',
    },
  ),
])

export const ParticipantSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      user: t.Optional(AccountSchema),
      role: t.Optional(t.UnionEnum(['PARTICIPANT', 'REVIEWER'], { default: undefined })),
      approved: t.Optional(t.Boolean()),
      state: t.Optional(t.Union([t.Literal('approved'), t.Literal('changes_requested'), t.Null()])),
      participated_on: t.Optional(
        t.Date({
          description:
            "The ISO8601 timestamp of the participant's action. For approvers, this is the time of their approval. For commenters and pull request reviewers who are not approvers, this is the time they last commented, or null if they have not commented.",
        }),
      ),
    },
    {
      title: 'Participant',
      description: "Object describing a user's role on resources like commits or pull requests.",
    },
  ),
])

const RefModule = t.Module({
  ref: t.Object(
    {
      type: t.String(),
      links: t.Optional(
        t.Object(
          {
            self: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            commits: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            html: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      name: t.Optional(t.String({ description: 'The name of the ref.' })),
      target: t.Optional(t.Ref('commit')),
    },
    { title: 'Ref', description: 'A ref object, representing a branch or tag in a repository.' },
  ),
  branch: t.Intersect([
    t.Ref('ref'),
    t.Object(
      {
        merge_strategies: t.Optional(
          t.Array(
            t.UnionEnum(
              [
                'merge_commit',
                'squash',
                'fast_forward',
                'squash_fast_forward',
                'rebase_fast_forward',
                'rebase_merge',
              ],
              { default: undefined },
            ),
            { description: 'Available merge strategies for pull requests targeting this branch.' },
          ),
        ),
        default_merge_strategy: t.Optional(
          t.String({
            description: 'The default merge strategy for pull requests targeting this branch.',
          }),
        ),
      },
      { title: 'Branch', description: 'A branch object, representing a branch in a repository.' },
    ),
  ]),
  repository: t.Intersect([
    ObjectSchema,
    t.Object(
      {
        links: t.Optional(
          t.Object(
            {
              self: t.Optional(
                t.Object(
                  { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                  {
                    additionalProperties: false,
                    title: 'Link',
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              html: t.Optional(
                t.Object(
                  { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                  {
                    additionalProperties: false,
                    title: 'Link',
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              avatar: t.Optional(
                t.Object(
                  { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                  {
                    additionalProperties: false,
                    title: 'Link',
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              pullrequests: t.Optional(
                t.Object(
                  { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                  {
                    additionalProperties: false,
                    title: 'Link',
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              commits: t.Optional(
                t.Object(
                  { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                  {
                    additionalProperties: false,
                    title: 'Link',
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              forks: t.Optional(
                t.Object(
                  { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                  {
                    additionalProperties: false,
                    title: 'Link',
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              watchers: t.Optional(
                t.Object(
                  { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                  {
                    additionalProperties: false,
                    title: 'Link',
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              downloads: t.Optional(
                t.Object(
                  { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                  {
                    additionalProperties: false,
                    title: 'Link',
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              clone: t.Optional(
                t.Array(
                  t.Object(
                    { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                    {
                      additionalProperties: false,
                      title: 'Link',
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
              ),
              hooks: t.Optional(
                t.Object(
                  { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                  {
                    additionalProperties: false,
                    title: 'Link',
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        uuid: t.Optional(
          t.String({
            description:
              "The repository's immutable id. This can be used as a substitute for the slug segment in URLs. Doing this guarantees your URLs will survive renaming of the repository by its owner, or even transfer of the repository to a different user.",
          }),
        ),
        full_name: t.Optional(
          t.String({
            description:
              'The concatenation of the repository owner\'s username and the slugified name, e.g. "evzijst/interruptingcow". This is the same string used in Bitbucket URLs.',
          }),
        ),
        is_private: t.Optional(t.Boolean()),
        parent: t.Optional(t.Ref('repository')),
        scm: t.Optional(t.Literal('git')),
        owner: t.Optional(AccountSchema),
        name: t.Optional(t.String()),
        description: t.Optional(t.String()),
        created_on: t.Optional(t.Date()),
        updated_on: t.Optional(t.Date()),
        size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        language: t.Optional(t.String()),
        has_issues: t.Optional(
          t.Boolean({
            description:
              '\nThe issue tracker for this repository is enabled. Issue Tracker\nfeatures are not supported for repositories in workspaces\nadministered through admin.atlassian.com.\n',
          }),
        ),
        has_wiki: t.Optional(
          t.Boolean({
            description:
              '\nThe wiki for this repository is enabled. Wiki\nfeatures are not supported for repositories in workspaces\nadministered through admin.atlassian.com.\n',
          }),
        ),
        fork_policy: t.Optional(
          t.UnionEnum(['allow_forks', 'no_public_forks', 'no_forks'], {
            description:
              '\nControls the rules for forking this repository.\n\n* **allow_forks**: unrestricted forking\n* **no_public_forks**: restrict forking to private forks (forks cannot\n  be made public later)\n* **no_forks**: deny all forking\n',
            default: undefined,
          }),
        ),
        enforced_signed_commits: t.Optional(
          t.Boolean({
            description:
              'Whether signed commits are required for this repository:\n\n- true when the workspace is on a Premium plan and enforcement is enabled at the repository, project,\n  or workspace level;\n- otherwise false.',
          }),
        ),
        project: t.Optional(ProjectSchema),
        mainbranch: t.Optional(t.Ref('branch')),
      },
      { title: 'Repository', description: 'A Bitbucket repository.' },
    ),
  ]),
  commit: t.Intersect([
    BaseCommitSchema,
    t.Object(
      {
        repository: t.Optional(t.Ref('repository')),
        participants: t.Optional(t.Array(ParticipantSchema, { minItems: 0 })),
      },
      { title: 'Commit', description: 'A repository commit object.' },
    ),
  ]),
})

export const RefSchema = RefModule.Import('ref')

export const BranchSchema = RefModule.Import('branch')

export const RepositorySchema = RefModule.Import('repository')

export const CommitSchema = RefModule.Import('commit')

export const DeploymentReleaseSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      uuid: t.Optional(t.String({ description: 'The UUID identifying the release.' })),
      name: t.Optional(t.String({ description: 'The name of the release.' })),
      url: t.Optional(
        t.String({ format: 'uri', description: 'Link to the pipeline that produced the release.' }),
      ),
      commit: t.Optional(CommitSchema),
      created_on: t.Optional(
        t.Date({ description: 'The timestamp when the release was created.' }),
      ),
    },
    { title: 'Deployment Release', description: 'A Bitbucket Deployment Release.' },
  ),
])

export const DeploymentStateSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {},
    {
      title: 'Deployment State',
      description: 'The representation of the progress state of a deployment.',
    },
  ),
])

export const DeploymentSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      uuid: t.Optional(t.String({ description: 'The UUID identifying the deployment.' })),
      state: t.Optional(DeploymentStateSchema),
      environment: t.Optional(DeploymentEnvironmentSchema),
      release: t.Optional(DeploymentReleaseSchema),
    },
    { title: 'Deployment', description: 'A Bitbucket Deployment.' },
  ),
])

export const DeploymentStateUndeployedSchema = t.Intersect([
  DeploymentStateSchema,
  t.Object(
    {
      name: t.Optional(
        t.Literal('UNDEPLOYED', { description: 'The name of deployment state (UNDEPLOYED).' }),
      ),
      trigger_url: t.Optional(
        t.String({ format: 'uri', description: 'Link to trigger the deployment.' }),
      ),
    },
    { description: 'A Bitbucket Deployment UNDEPLOYED deployment state.' },
  ),
])

export const DeploymentStateInProgressSchema = t.Intersect([
  DeploymentStateSchema,
  t.Object(
    {
      name: t.Optional(
        t.Literal('IN_PROGRESS', { description: 'The name of deployment state (IN_PROGRESS).' }),
      ),
      url: t.Optional(t.String({ format: 'uri', description: 'Link to the deployment result.' })),
      deployer: t.Optional(AccountSchema),
      start_date: t.Optional(
        t.Date({ description: 'The timestamp when the deployment was started.' }),
      ),
    },
    { description: 'A Bitbucket Deployment IN_PROGRESS deployment state.' },
  ),
])

export const DeploymentStateCompletedStatusSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {},
    { title: 'Completed Deployment', description: 'The status of a completed deployment.' },
  ),
])

export const DeploymentStateCompletedSchema = t.Intersect([
  DeploymentStateSchema,
  t.Object(
    {
      name: t.Optional(
        t.Literal('COMPLETED', { description: 'The name of deployment state (COMPLETED).' }),
      ),
      url: t.Optional(t.String({ format: 'uri', description: 'Link to the deployment result.' })),
      deployer: t.Optional(AccountSchema),
      status: t.Optional(DeploymentStateCompletedStatusSchema),
      start_date: t.Optional(
        t.Date({ description: 'The timestamp when the deployment was started.' }),
      ),
      completion_date: t.Optional(
        t.Date({ description: 'The timestamp when the deployment completed.' }),
      ),
    },
    { description: 'A Bitbucket Deployment COMPLETED deployment state.' },
  ),
])

export const DeploymentStateCompletedStatusSuccessfulSchema = t.Intersect([
  DeploymentStateCompletedStatusSchema,
  t.Object(
    {
      name: t.Optional(
        t.Literal('SUCCESSFUL', {
          description: 'The name of the completed deployment status (SUCCESSFUL).',
        }),
      ),
    },
    { description: 'A SUCCESSFUL completed deployment status.' },
  ),
])

export const DeploymentStateCompletedStatusFailedSchema = t.Intersect([
  DeploymentStateCompletedStatusSchema,
  t.Object(
    {
      name: t.Optional(
        t.Literal('FAILED', {
          description: 'The name of the completed deployment status (FAILED).',
        }),
      ),
    },
    { description: 'A FAILED completed deployment status.' },
  ),
])

export const DeploymentStateCompletedStatusStoppedSchema = t.Intersect([
  DeploymentStateCompletedStatusSchema,
  t.Object(
    {
      name: t.Optional(
        t.Literal('STOPPED', {
          description: 'The name of the completed deployment status (STOPPED).',
        }),
      ),
    },
    { description: 'A STOPPED completed deployment status.' },
  ),
])

export const PaginatedDeploymentsSchema = t.Object(
  {
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    values: t.Optional(
      t.Array(DeploymentSchema, { minItems: 0, description: 'The values of the current page.' }),
    ),
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
  },
  { title: 'Paginated Deployments', description: 'A paged list of deployments' },
)

export const DeploymentVariableSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      uuid: t.Optional(t.String({ description: 'The UUID identifying the variable.' })),
      key: t.Optional(t.String({ description: 'The unique name of the variable.' })),
      value: t.Optional(
        t.String({
          description: 'The value of the variable. If the variable is secured, this will be empty.',
        }),
      ),
      secured: t.Optional(
        t.Boolean({
          description:
            'If true, this variable will be treated as secured. The value will never be exposed in the logs or the REST API.',
        }),
      ),
    },
    { title: 'Deployment Variable', description: 'A Pipelines deployment variable.' },
  ),
])

export const PaginatedDeploymentVariableSchema = t.Object(
  {
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    values: t.Optional(
      t.Array(DeploymentVariableSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
  },
  { title: 'Paginated Deployment Variables', description: 'A paged list of deployment variables.' },
)

export const ReportDataSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['BOOLEAN', 'DATE', 'DURATION', 'LINK', 'NUMBER', 'PERCENTAGE', 'TEXT'], {
        description:
          'The type of data contained in the value field. If not provided, then the value will be detected as a boolean, number or string.',
        default: undefined,
      }),
    ),
    title: t.Optional(
      t.String({ description: 'A string describing what this data field represents.' }),
    ),
    value: t.Optional(t.Object({}, { description: 'The value of the data element.' })),
  },
  {
    title: 'Report Data',
    description: 'A key-value element that will be displayed along with the report.',
  },
)

export const ReportSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      uuid: t.Optional(
        t.String({ description: 'The UUID that can be used to identify the report.' }),
      ),
      title: t.Optional(t.String({ description: 'The title of the report.' })),
      details: t.Optional(
        t.String({ description: 'A string to describe the purpose of the report.' }),
      ),
      external_id: t.Optional(
        t.String({
          description:
            "ID of the report provided by the report creator. It can be used to identify the report as an alternative to it's generated uuid. It is not used by Bitbucket, but only by the report creator for updating or deleting this specific report. Needs to be unique.",
        }),
      ),
      reporter: t.Optional(
        t.String({
          description: 'A string to describe the tool or company who created the report.',
        }),
      ),
      link: t.Optional(
        t.String({
          format: 'uri',
          description: 'A URL linking to the results of the report in an external tool.',
        }),
      ),
      remote_link_enabled: t.Optional(
        t.Boolean({
          description:
            'If enabled, a remote link is created in Jira for the work item associated with the commit the report belongs to.',
        }),
      ),
      logo_url: t.Optional(
        t.String({
          format: 'uri',
          description:
            'A URL to the report logo. If none is provided, the default insights logo will be used.',
        }),
      ),
      report_type: t.Optional(
        t.UnionEnum(['SECURITY', 'COVERAGE', 'TEST', 'BUG'], {
          description: 'The type of the report.',
          default: undefined,
        }),
      ),
      result: t.Optional(
        t.UnionEnum(['PASSED', 'FAILED', 'PENDING'], {
          description: 'The state of the report. May be set to PENDING and later updated.',
          default: undefined,
        }),
      ),
      data: t.Optional(
        t.Array(ReportDataSchema, {
          description: 'An array of data fields to display information on the report. Maximum 10.',
        }),
      ),
      created_on: t.Optional(t.Date({ description: 'The timestamp when the report was created.' })),
      updated_on: t.Optional(t.Date({ description: 'The timestamp when the report was updated.' })),
    },
    { title: 'Commit Report', description: 'A report for a commit.' },
  ),
])

export const ReportAnnotationSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      external_id: t.Optional(
        t.String({
          description:
            "ID of the annotation provided by the annotation creator. It can be used to identify the annotation as an alternative to it's generated uuid. It is not used by Bitbucket, but only by the annotation creator for updating or deleting this specific annotation. Needs to be unique.",
        }),
      ),
      uuid: t.Optional(
        t.String({ description: 'The UUID that can be used to identify the annotation.' }),
      ),
      annotation_type: t.Optional(
        t.UnionEnum(['VULNERABILITY', 'CODE_SMELL', 'BUG'], {
          description: 'The type of the report.',
          default: undefined,
        }),
      ),
      path: t.Optional(
        t.String({
          description:
            'The path of the file on which this annotation should be placed. This is the path of the file relative to the git repository. If no path is provided, then it will appear in the overview modal on all pull requests where the tip of the branch is the given commit, regardless of which files were modified.',
        }),
      ),
      line: t.Optional(
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description:
            'The line number that the annotation should belong to. If no line number is provided, then it will default to 0 and in a pull request it will appear at the top of the file specified by the path field.',
        }),
      ),
      summary: t.Optional(t.String({ description: 'The message to display to users.' })),
      details: t.Optional(
        t.String({ description: 'The details to show to users when clicking on the annotation.' }),
      ),
      result: t.Optional(
        t.UnionEnum(['PASSED', 'FAILED', 'SKIPPED', 'IGNORED'], {
          description: 'The state of the report. May be set to PENDING and later updated.',
          default: undefined,
        }),
      ),
      severity: t.Optional(
        t.UnionEnum(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'], {
          description: 'The severity of the annotation.',
          default: undefined,
        }),
      ),
      link: t.Optional(
        t.String({
          format: 'uri',
          description: 'A URL linking to the annotation in an external tool.',
        }),
      ),
      created_on: t.Optional(t.Date({ description: 'The timestamp when the report was created.' })),
      updated_on: t.Optional(t.Date({ description: 'The timestamp when the report was updated.' })),
    },
    { title: 'Report Annotation', description: 'A report for a commit.' },
  ),
])

export const PaginatedReportsSchema = t.Object(
  {
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    values: t.Optional(
      t.Array(ReportSchema, { minItems: 0, description: 'The values of the current page.' }),
    ),
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
  },
  { title: 'Paginated Reports', description: 'A paginated list of reports.' },
)

export const PaginatedAnnotationsSchema = t.Object(
  {
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    values: t.Optional(
      t.Array(ReportAnnotationSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
  },
  { title: 'Paginated Annotations', description: 'A paginated list of annotations.' },
)

export const PipelinesConfigSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      enabled: t.Optional(
        t.Boolean({ description: 'Whether Pipelines is enabled for the repository.' }),
      ),
      repository: t.Optional(RepositorySchema),
    },
    {
      title: 'Pipelines Configuration',
      description: 'The Pipelines configuration for a repository.',
    },
  ),
])

export const PipelineTargetSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {},
    {
      title: 'Pipeline Target',
      description: 'A representation of the target that a pipeline executes on.',
    },
  ),
])

export const PipelineTriggerSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {},
    {
      title: 'Pipeline Trigger',
      description: 'A representation of the trigger used for a pipeline.',
    },
  ),
])

export const PipelineStateSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {},
    {
      title: 'Pipeline State',
      description: 'The representation of the progress state of a pipeline.',
    },
  ),
])

export const PipelineVariableSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      uuid: t.Optional(t.String({ description: 'The UUID identifying the variable.' })),
      key: t.Optional(t.String({ description: 'The unique name of the variable.' })),
      value: t.Optional(
        t.String({
          description: 'The value of the variable. If the variable is secured, this will be empty.',
        }),
      ),
      secured: t.Optional(
        t.Boolean({
          description:
            'If true, this variable will be treated as secured. The value will never be exposed in the logs or the REST API.',
        }),
      ),
    },
    { title: 'Pipeline Variable', description: 'A Pipelines variable.' },
  ),
])

export const PipelineConfigurationSourceSchema = t.Object(
  {
    source: t.String({ description: 'Identifier of the configuration source' }),
    uri: t.String({
      format: 'uri',
      description: 'Link to the configuration source view or its immediate content',
    }),
  },
  { description: 'Information about the source of the pipeline configuration' },
)

export const PipelinesLinksSectionHrefSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    { href: t.Optional(t.String({ format: 'uri', description: 'A link' })) },
    { title: 'Pipeline Links href', description: 'A links section href' },
  ),
])

export const PipelinesPipelineLinksSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      self: t.Optional(PipelinesLinksSectionHrefSchema),
      steps: t.Optional(PipelinesLinksSectionHrefSchema),
    },
    { title: 'Pipeline Links', description: 'Links section for a Pipeline.' },
  ),
])

export const PipelineSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      uuid: t.Optional(t.String({ description: 'The UUID identifying the pipeline.' })),
      build_number: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'The build number of the pipeline.' }),
      ),
      creator: t.Optional(AccountSchema),
      repository: t.Optional(RepositorySchema),
      target: t.Optional(PipelineTargetSchema),
      trigger: t.Optional(PipelineTriggerSchema),
      state: t.Optional(PipelineStateSchema),
      variables: t.Optional(
        t.Array(PipelineVariableSchema, {
          minItems: 0,
          description: 'The variables for the pipeline.',
        }),
      ),
      created_on: t.Optional(
        t.Date({ description: 'The timestamp when the pipeline was created.' }),
      ),
      completed_on: t.Optional(
        t.Date({
          description:
            'The timestamp when the Pipeline was completed. This is not set if the pipeline is still in progress.',
        }),
      ),
      build_seconds_used: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The number of build seconds used by this pipeline.',
        }),
      ),
      configuration_sources: t.Optional(
        t.Array(PipelineConfigurationSourceSchema, {
          minItems: 0,
          description: 'An ordered list of sources of the pipeline configuration',
        }),
      ),
      links: t.Optional(PipelinesPipelineLinksSchema),
    },
    {
      title: 'Pipeline',
      description: 'A Bitbucket Pipeline. This represents an actual pipeline result.',
    },
  ),
])

export const PipelineCacheSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      uuid: t.Optional(t.String({ description: 'The UUID identifying the pipeline cache.' })),
      pipeline_uuid: t.Optional(
        t.String({ description: 'The UUID of the pipeline that created the cache.' }),
      ),
      step_uuid: t.Optional(
        t.String({ description: 'The uuid of the step that created the cache.' }),
      ),
      name: t.Optional(t.String({ description: 'The name of the cache.' })),
      key_hash: t.Optional(t.String({ description: 'The key hash of the cache version.' })),
      path: t.Optional(
        t.String({ description: 'The path where the cache contents were retrieved from.' }),
      ),
      file_size_bytes: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The size of the file containing the archive of the cache.',
        }),
      ),
      created_on: t.Optional(t.Date({ description: 'The timestamp when the cache was created.' })),
    },
    {
      title: 'Pipeline Cache',
      description: 'A representation of metadata for a pipeline cache for given repository.',
    },
  ),
])

export const PaginatedPipelineCachesSchema = t.Object(
  {
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    values: t.Optional(
      t.Array(PipelineCacheSchema, { minItems: 0, description: 'The values of the current page.' }),
    ),
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
  },
  { title: 'Paginated Pipeline Cache', description: 'A paged list of pipeline caches' },
)

export const PipelineCacheContentUriSchema = t.Object(
  {
    uri: t.Optional(
      t.String({ format: 'uri', description: 'The uri for pipeline cache content.' }),
    ),
  },
  {
    title: 'Pipeline Cache Content URI',
    description: 'A representation of the location of pipeline cache content.',
  },
)

export const PipelineSelectorSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      type: t.Optional(
        t.UnionEnum(['branches', 'tags', 'bookmarks', 'default', 'custom'], {
          description: 'The type of selector.',
          default: undefined,
        }),
      ),
      pattern: t.Optional(
        t.String({ description: 'The name of the matching pipeline definition.' }),
      ),
    },
    {
      title: 'Pipeline Selector',
      description:
        'A representation of the selector that was used to identify the pipeline in the YML file.',
    },
  ),
])

export const PipelineRefTargetSchema = t.Intersect([
  PipelineTargetSchema,
  t.Object(
    {
      ref_type: t.Optional(
        t.UnionEnum(['branch', 'tag', 'named_branch', 'bookmark'], {
          description: 'The type of reference (branch/tag).',
          default: undefined,
        }),
      ),
      ref_name: t.Optional(t.String({ description: 'The name of the reference.' })),
      commit: t.Optional(CommitSchema),
      selector: t.Optional(PipelineSelectorSchema),
    },
    { title: 'Pipeline Ref Target', description: 'A Bitbucket Pipelines reference target.' },
  ),
])

export const PipelineCommitTargetSchema = t.Intersect([
  PipelineTargetSchema,
  t.Object(
    { commit: t.Optional(CommitSchema), selector: t.Optional(PipelineSelectorSchema) },
    { title: 'Pipeline Commit Target', description: 'A Bitbucket Pipelines commit target.' },
  ),
])

export const PipelineTriggerPushSchema = t.Intersect([
  PipelineTriggerSchema,
  t.Object(
    {},
    { title: 'Pipeline Push Trigger', description: 'A Bitbucket Pipelines PUSH trigger.' },
  ),
])

export const PipelineTriggerManualSchema = t.Intersect([
  PipelineTriggerSchema,
  t.Object(
    {},
    { title: 'Pipeline Manual Trigger', description: 'A Bitbucket Pipelines MANUAL trigger.' },
  ),
])

export const PipelineStatePendingSchema = t.Intersect([
  PipelineStateSchema,
  t.Object(
    {
      name: t.Optional(
        t.Literal('PENDING', { description: 'The name of pipeline state (PENDING).' }),
      ),
    },
    {
      title: 'Pipeline Pending State',
      description: 'A Bitbucket Pipelines PENDING pipeline state.',
    },
  ),
])

export const PipelineStateInProgressStageSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {},
    {
      title: 'Pipeline In-Progress Stage',
      description: 'A result of an in progress pipeline state.',
    },
  ),
])

export const PipelineStateInProgressSchema = t.Intersect([
  PipelineStateSchema,
  t.Object(
    {
      name: t.Optional(
        t.Literal('IN_PROGRESS', { description: 'The name of pipeline state (IN_PROGRESS).' }),
      ),
      stage: t.Optional(PipelineStateInProgressStageSchema),
    },
    {
      title: 'Pipeline In-Progress State',
      description: 'A Bitbucket Pipelines IN_PROGRESS pipeline state.',
    },
  ),
])

export const PipelineStateInProgressRunningSchema = t.Intersect([
  PipelineStateInProgressStageSchema,
  t.Object(
    { name: t.Optional(t.Literal('RUNNING', { description: 'The name of the stage (RUNNING)' })) },
    { description: 'A Bitbucket Pipelines RUNNING stage of a pipeline that is in progress.' },
  ),
])

export const PipelineStateInProgressPausedSchema = t.Intersect([
  PipelineStateInProgressStageSchema,
  t.Object(
    { name: t.Optional(t.Literal('PAUSED', { description: 'The name of the stage (PAUSED)' })) },
    { description: 'A Bitbucket Pipelines PAUSED stage of a pipeline that is in progress.' },
  ),
])

export const PipelineStateCompletedResultSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {},
    { title: 'Pipeline Completed Result', description: 'A result of a completed pipeline state.' },
  ),
])

export const PipelineStateCompletedSchema = t.Intersect([
  PipelineStateSchema,
  t.Object(
    {
      name: t.Optional(
        t.Literal('COMPLETED', { description: 'The name of pipeline state (COMPLETED).' }),
      ),
      result: t.Optional(PipelineStateCompletedResultSchema),
    },
    {
      title: 'Pipeline Completed State',
      description: 'A Bitbucket Pipelines COMPLETED pipeline state.',
    },
  ),
])

export const PipelineErrorSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      key: t.Optional(t.String({ description: 'The error key.' })),
      message: t.Optional(t.String({ description: 'The error message.' })),
    },
    { title: 'Pipeline Error', description: 'An error causing a pipeline failure.' },
  ),
])

export const PipelineStateCompletedErrorSchema = t.Intersect([
  PipelineStateCompletedResultSchema,
  t.Object(
    {
      name: t.Optional(t.Literal('ERROR', { description: 'The name of the result (ERROR)' })),
      error: t.Optional(PipelineErrorSchema),
    },
    {
      title: 'Pipeline Completed Error',
      description: 'A Bitbucket Pipelines ERROR pipeline result.',
    },
  ),
])

export const PipelineStateCompletedFailedSchema = t.Intersect([
  PipelineStateCompletedResultSchema,
  t.Object(
    {
      name: t.Optional(
        t.Literal('FAILED', { description: 'The name of the failed result (FAILED).' }),
      ),
    },
    { description: 'A Bitbucket Pipelines FAILED pipeline result.' },
  ),
])

export const PipelineStateCompletedStoppedSchema = t.Intersect([
  PipelineStateCompletedResultSchema,
  t.Object(
    {
      name: t.Optional(
        t.Literal('STOPPED', { description: 'The name of the stopped result (STOPPED).' }),
      ),
    },
    { description: 'A Bitbucket Pipelines STOPPED pipeline result.' },
  ),
])

export const PipelineStateCompletedExpiredSchema = t.Intersect([
  PipelineStateCompletedResultSchema,
  t.Object(
    {
      name: t.Optional(
        t.Literal('EXPIRED', { description: 'The name of the stopped result (EXPIRED).' }),
      ),
    },
    { description: 'A Bitbucket Pipelines EXPIRED pipeline result.' },
  ),
])

export const PipelineStateCompletedSuccessfulSchema = t.Intersect([
  PipelineStateCompletedResultSchema,
  t.Object(
    {
      name: t.Optional(
        t.Literal('SUCCESSFUL', { description: 'The name of the successful result (SUCCESSFUL).' }),
      ),
    },
    { description: 'A Bitbucket Pipelines SUCCESSFUL pipeline result.' },
  ),
])

export const PipelineSshPublicKeySchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      key_type: t.Optional(t.String({ description: 'The type of the public key.' })),
      key: t.Optional(t.String({ description: 'The base64 encoded public key.' })),
      md5_fingerprint: t.Optional(
        t.String({ description: 'The MD5 fingerprint of the public key.' }),
      ),
      sha256_fingerprint: t.Optional(
        t.String({ description: 'The SHA-256 fingerprint of the public key.' }),
      ),
    },
    { title: 'Pipeline SSH Public Key', description: 'A Pipelines known host public key.' },
  ),
])

export const PipelineKnownHostSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      uuid: t.Optional(t.String({ description: 'The UUID identifying the known host.' })),
      hostname: t.Optional(t.String({ description: 'The hostname of the known host.' })),
      public_key: t.Optional(PipelineSshPublicKeySchema),
    },
    { title: 'Pipeline Known Host', description: 'A Pipelines known host.' },
  ),
])

export const PipelineSshKeyPairSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      private_key: t.Optional(
        t.String({
          description:
            'The SSH private key. This value will be empty when retrieving the SSH key pair.',
        }),
      ),
      public_key: t.Optional(t.String({ description: 'The SSH public key.' })),
    },
    { title: 'Pipeline SSH Key Pair', description: 'A Pipelines SSH key pair.' },
  ),
])

export const PipelineScheduleSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      uuid: t.Optional(t.String({ description: 'The UUID identifying the schedule.' })),
      enabled: t.Optional(t.Boolean({ description: 'Whether the schedule is enabled.' })),
      target: t.Optional(PipelineRefTargetSchema),
      cron_pattern: t.Optional(
        t.String({
          description:
            'The cron expression with second precision (7 fields) that the schedule applies. For example, for expression: 0 0 12 * * ? *, will execute at 12pm UTC every day.',
        }),
      ),
      created_on: t.Optional(
        t.Date({ description: 'The timestamp when the schedule was created.' }),
      ),
      updated_on: t.Optional(
        t.Date({ description: 'The timestamp when the schedule was updated.' }),
      ),
    },
    { title: 'Pipeline Schedule', description: 'A Pipelines schedule.' },
  ),
])

export const PipelineSchedulePostRequestBodySchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      target: t.Object(
        {
          selector: PipelineSelectorSchema,
          ref_name: t.String({ description: 'The name of the reference.' }),
          ref_type: t.Literal('branch', { description: 'The type of reference (branch only).' }),
        },
        { description: 'The target on which the schedule will be executed.' },
      ),
      enabled: t.Optional(t.Boolean({ description: 'Whether the schedule is enabled.' })),
      cron_pattern: t.String({
        description:
          'The cron expression with second precision (7 fields) that the schedule applies. For example, for expression: 0 0 12 * * ? *, will execute at 12pm UTC every day.',
      }),
    },
    { title: 'Request body for Pipeline Schedule POST request' },
  ),
])

export const PipelineSchedulePutRequestBodySchema = t.Intersect([
  ObjectSchema,
  t.Object(
    { enabled: t.Optional(t.Boolean({ description: 'Whether the schedule is enabled.' })) },
    { title: 'Request body for Pipeline Schedule PUT request' },
  ),
])

export const PaginatedPipelineSchedulesSchema = t.Object(
  {
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    values: t.Optional(
      t.Array(PipelineScheduleSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
  },
  { title: 'Paginated Pipeline Schedule', description: 'A paged list of schedules' },
)

export const PipelineScheduleExecutionSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {},
    { title: 'Pipeline Schedule Execution', description: 'A Pipelines schedule execution.' },
  ),
])

export const PipelineScheduleExecutionExecutedSchema = t.Intersect([
  PipelineScheduleExecutionSchema,
  t.Object(
    { pipeline: t.Optional(PipelineSchema) },
    { description: 'A Pipelines executed schedule execution.' },
  ),
])

export const PipelineScheduleExecutionErroredSchema = t.Intersect([
  PipelineScheduleExecutionSchema,
  t.Object(
    { error: t.Optional(PipelineErrorSchema) },
    { description: 'A Pipelines schedule execution that failed to be executed.' },
  ),
])

export const PaginatedPipelineScheduleExecutionsSchema = t.Object(
  {
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    values: t.Optional(
      t.Array(PipelineScheduleExecutionSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
  },
  {
    title: 'Paginated Pipeline Schedule Executions',
    description: 'A paged list of the executions of a schedule.',
  },
)

export const PipelineBuildNumberSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      next: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The next number that will be used as build number.',
        }),
      ),
    },
    { title: 'Pipeline Build Number', description: 'A Pipelines build number.' },
  ),
])

export const PipelineStepStateSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {},
    {
      title: 'Pipeline Step State',
      description: 'The representation of the progress state of a pipeline step.',
    },
  ),
])

export const PipelineImageSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The name of the image. If the image is hosted on DockerHub the short name can be used, otherwise the fully qualified name is required here.',
      }),
    ),
    username: t.Optional(
      t.String({
        description:
          'The username needed to authenticate with the Docker registry. Only required when using a private Docker image.',
      }),
    ),
    password: t.Optional(
      t.String({
        description:
          'The password needed to authenticate with the Docker registry. Only required when using a private Docker image.',
      }),
    ),
    email: t.Optional(
      t.String({
        description:
          'The email needed to authenticate with the Docker registry. Only required when using a private Docker image.',
      }),
    ),
  },
  {
    title: 'Pipeline Image',
    description:
      'The definition of a Docker image that can be used for a Bitbucket Pipelines step execution context.',
  },
)

export const PipelineCommandSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The name of the command.' })),
    command: t.Optional(t.String({ description: 'The executable command.' })),
  },
  { title: 'Pipeline Command', description: 'An executable pipeline command.' },
)

export const PipelineStepSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      uuid: t.Optional(t.String({ description: 'The UUID identifying the step.' })),
      started_on: t.Optional(
        t.Date({
          description:
            "The timestamp when the step execution was started. This is not set when the step hasn't executed yet.",
        }),
      ),
      completed_on: t.Optional(
        t.Date({
          description:
            'The timestamp when the step execution was completed. This is not set if the step is still in progress.',
        }),
      ),
      state: t.Optional(PipelineStepStateSchema),
      image: t.Optional(PipelineImageSchema),
      setup_commands: t.Optional(
        t.Array(PipelineCommandSchema, {
          description:
            'The list of commands that are executed as part of the setup phase of the build. These commands are executed outside the build container.',
        }),
      ),
      script_commands: t.Optional(
        t.Array(PipelineCommandSchema, {
          description:
            'The list of build commands. These commands are executed in the build container.',
        }),
      ),
    },
    {
      title: 'Pipeline Step',
      description:
        'A step of a Bitbucket pipeline. This represents the actual result of the step execution.',
    },
  ),
])

export const PipelineStepStatePendingSchema = t.Intersect([
  PipelineStepStateSchema,
  t.Object(
    {
      name: t.Optional(
        t.Literal('PENDING', { description: 'The name of pipeline step state (PENDING).' }),
      ),
    },
    { description: 'A Bitbucket Pipelines PENDING pipeline step state.' },
  ),
])

export const PipelineStepStateReadySchema = t.Intersect([
  PipelineStepStateSchema,
  t.Object(
    {
      name: t.Optional(
        t.Literal('READY', { description: 'The name of pipeline step state (READY).' }),
      ),
    },
    { description: 'A Bitbucket Pipelines READY pipeline step state.' },
  ),
])

export const PipelineStepStateInProgressSchema = t.Intersect([
  PipelineStepStateSchema,
  t.Object(
    {
      name: t.Optional(
        t.Literal('IN_PROGRESS', { description: 'The name of pipeline step state (IN_PROGRESS).' }),
      ),
    },
    { description: 'A Bitbucket Pipelines IN_PROGRESS pipeline step state.' },
  ),
])

export const PipelineStepStateCompletedResultSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {},
    {
      title: 'Pipeline Completed Step Result',
      description: 'A result of a completed pipeline step state.',
    },
  ),
])

export const PipelineStepStateCompletedSchema = t.Intersect([
  PipelineStepStateSchema,
  t.Object(
    {
      name: t.Optional(
        t.Literal('COMPLETED', { description: 'The name of pipeline step state (COMPLETED).' }),
      ),
      result: t.Optional(PipelineStepStateCompletedResultSchema),
    },
    { description: 'A Bitbucket Pipelines COMPLETED pipeline step state.' },
  ),
])

export const PipelineStepErrorSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      key: t.Optional(t.String({ description: 'The error key.' })),
      message: t.Optional(t.String({ description: 'The error message.' })),
    },
    { title: 'Pipeline Step Error', description: 'An error causing a step failure.' },
  ),
])

export const PipelineStepStateCompletedErrorSchema = t.Intersect([
  PipelineStepStateCompletedResultSchema,
  t.Object(
    {
      name: t.Optional(t.Literal('ERROR', { description: 'The name of the result (ERROR)' })),
      error: t.Optional(PipelineStepErrorSchema),
    },
    { description: 'A Bitbucket Pipelines ERROR pipeline step result.' },
  ),
])

export const PipelineStepStateCompletedFailedSchema = t.Intersect([
  PipelineStepStateCompletedResultSchema,
  t.Object(
    { name: t.Optional(t.Literal('FAILED', { description: 'The name of the result (FAILED)' })) },
    { description: 'A Bitbucket Pipelines FAILED pipeline step result.' },
  ),
])

export const PipelineStepStateCompletedStoppedSchema = t.Intersect([
  PipelineStepStateCompletedResultSchema,
  t.Object(
    { name: t.Optional(t.Literal('STOPPED', { description: 'The name of the result (STOPPED)' })) },
    { description: 'A Bitbucket Pipelines STOPPED pipeline step result.' },
  ),
])

export const PipelineStepStateCompletedNotRunSchema = t.Intersect([
  PipelineStepStateCompletedResultSchema,
  t.Object(
    { name: t.Optional(t.Literal('NOT_RUN', { description: 'The name of the result (NOT_RUN)' })) },
    { description: 'A Bitbucket Pipelines NOT_RUN pipeline step result.' },
  ),
])

export const PipelineStepStateCompletedExpiredSchema = t.Intersect([
  PipelineStepStateCompletedResultSchema,
  t.Object(
    { name: t.Optional(t.Literal('EXPIRED', { description: 'The name of the result (EXPIRED)' })) },
    { description: 'A Bitbucket Pipelines EXPIRED pipeline step result.' },
  ),
])

export const PipelineStepStateCompletedSuccessfulSchema = t.Intersect([
  PipelineStepStateCompletedResultSchema,
  t.Object(
    {
      name: t.Optional(
        t.Literal('SUCCESSFUL', { description: 'The name of the result (SUCCESSFUL)' }),
      ),
    },
    { description: 'A Bitbucket Pipelines SUCCESSFUL pipeline step result.' },
  ),
])

export const PaginatedPipelinesSchema = t.Object(
  {
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    values: t.Optional(
      t.Array(PipelineSchema, { minItems: 0, description: 'The values of the current page.' }),
    ),
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
  },
  { title: 'Paginated Pipelines', description: 'A paged list of pipelines' },
)

export const PaginatedPipelineKnownHostsSchema = t.Object(
  {
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    values: t.Optional(
      t.Array(PipelineKnownHostSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
  },
  { title: 'Paginated Pipeline Known Hosts', description: 'A paged list of known hosts.' },
)

export const PaginatedPipelineVariablesSchema = t.Object(
  {
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    values: t.Optional(
      t.Array(PipelineVariableSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
  },
  { title: 'Paginated Pipeline Variables', description: 'A paged list of variables.' },
)

export const PaginatedPipelineStepsSchema = t.Object(
  {
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    values: t.Optional(
      t.Array(PipelineStepSchema, { minItems: 0, description: 'The values of the current page.' }),
    ),
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
  },
  { title: 'Paginated Pipeline Steps', description: 'A paged list of pipeline steps.' },
)

export const PipelineRunnerVersionSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      version: t.Optional(
        t.String({ description: 'The currently installed version of the runner.' }),
      ),
      current: t.Optional(
        t.String({ description: 'The current recommended version of the runner.' }),
      ),
    },
    { title: 'Runner Version', description: 'Version information for a runner.' },
  ),
])

export const PipelineRunnerStateSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      status: t.Optional(
        t.UnionEnum(['UNREGISTERED', 'ONLINE', 'OFFLINE', 'DISABLED', 'ENABLED', 'UNHEALTHY'], {
          description: 'The current status of the runner.',
          default: undefined,
        }),
      ),
      version: t.Optional(PipelineRunnerVersionSchema),
      updated_on: t.Optional(
        t.Date({ description: 'The timestamp when the runner state was last updated.' }),
      ),
      cordoned: t.Optional(
        t.Boolean({
          description: 'Whether the runner is cordoned (prevented from accepting new steps).',
        }),
      ),
    },
    { title: 'Runner State', description: 'The state information of a runner.' },
  ),
])

export const PipelineRunnerOauthClientSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      id: t.Optional(t.String({ description: 'The OAuth client ID.' })),
      secret: t.Optional(
        t.String({
          description:
            'The OAuth client secret. This is an optional element that is only provided once.',
        }),
      ),
      token_endpoint: t.Optional(
        t.String({ format: 'uri', description: 'The OAuth token endpoint URL.' }),
      ),
      audience: t.Optional(t.String({ description: 'The intended audience for the OAuth token.' })),
    },
    {
      title: 'Runner OAuth Client',
      description: 'OAuth client configuration for runner authentication.',
    },
  ),
])

export const PipelineRunnerSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      uuid: t.Optional(t.String({ description: 'The UUID identifying the runner.' })),
      name: t.Optional(t.String({ description: 'The name of the runner.' })),
      labels: t.Optional(
        t.Array(t.String(), {
          description: 'Labels assigned to the runner for identification and routing.',
        }),
      ),
      state: t.Optional(PipelineRunnerStateSchema),
      created_on: t.Optional(t.Date({ description: 'The timestamp when the runner was created.' })),
      updated_on: t.Optional(
        t.Date({ description: 'The timestamp when the runner was last updated.' }),
      ),
      oauth_client: t.Optional(PipelineRunnerOauthClientSchema),
    },
    { title: 'Runner', description: 'A Bitbucket Pipelines runner for self-hosted builds.' },
  ),
])

export const PaginatedPipelineRunnersSchema = t.Object(
  {
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    values: t.Optional(
      t.Array(PipelineRunnerSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
  },
  { title: 'Paginated Runners', description: 'A paged list of runners.' },
)

export const MergeQueueSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      uuid: t.String({ description: 'The merge queue UUID.' }),
      name: t.String({ description: 'The merge queue name.' }),
      state: t.String({
        description:
          'The configuration state returned by the merge queue service. Known values are `ACTIVE`, `PAUSED`, `DRAINING`, `SUSPENDED`, `INACTIVE`, and `UNKNOWN`. `ACTIVE` accepts entries; `PAUSED` accepts entries but pauses landing; `DRAINING` and `SUSPENDED` block entry; `INACTIVE` does not require queueing. Unknown values are returned unchanged and follow the existing queue behavior: only `DRAINING` and `SUSPENDED` block entry.',
      }),
    },
    {
      title: 'Merge Queue',
      description: 'Identity and state of the merge queue configured for the destination branch.',
    },
  ),
])

export const MergeQueueReferenceSchema = t.Object(
  { type: t.Optional(t.Literal('merge_queue')), uuid: t.Optional(t.String({ format: 'uuid' })) },
  {
    title: 'Merge Queue Reference',
    description: 'A reference to the merge queue holding a pullrequest.',
  },
)

export const PaginatedMergeQueuesSchema = t.Object(
  {
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pagelen: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    values: t.Optional(t.Array(MergeQueueSchema)),
  },
  { title: 'Paginated Merge Queues' },
)

export const PullrequestEndpointSchema = t.Object(
  {
    repository: t.Optional(RepositorySchema),
    branch: t.Optional(
      t.Object(
        {
          name: t.Optional(t.String()),
          merge_strategies: t.Optional(
            t.Array(
              t.UnionEnum(
                [
                  'merge_commit',
                  'squash',
                  'fast_forward',
                  'squash_fast_forward',
                  'rebase_fast_forward',
                  'rebase_merge',
                ],
                { default: undefined },
              ),
              {
                description:
                  'Available merge strategies, when this endpoint is the destination of the pull request.',
              },
            ),
          ),
          default_merge_strategy: t.Optional(
            t.String({
              description:
                'The default merge strategy, when this endpoint is the destination of the pull request.',
            }),
          ),
        },
        { additionalProperties: false, title: 'Pull Request Branch' },
      ),
    ),
    commit: t.Optional(
      t.Object(
        { hash: t.Optional(t.String({ pattern: '[0-9a-f]{7,}?' })) },
        { additionalProperties: false, title: 'Pull Request Commit' },
      ),
    ),
  },
  { additionalProperties: false, title: 'Pull Request Endpoint' },
)

export const PullrequestSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      links: t.Optional(
        t.Object(
          {
            self: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            html: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            commits: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            approve: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            diff: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            diffstat: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            comments: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            activity: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            merge: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            decline: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            mergeability_checks: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            "The pull request's unique ID. Note that pull request IDs are only unique within their associated repository.",
        }),
      ),
      title: t.Optional(t.String({ description: 'Title of the pull request.' })),
      rendered: t.Optional(
        t.Object(
          {
            title: t.Optional(
              t.Object(
                {
                  raw: t.Optional(t.String({ description: 'The text as it was typed by a user.' })),
                  markup: t.Optional(
                    t.UnionEnum(['markdown', 'creole', 'plaintext'], {
                      description:
                        'The type of markup language the raw content is to be interpreted in.',
                      default: undefined,
                    }),
                  ),
                  html: t.Optional(
                    t.String({ description: "The user's content rendered as HTML." }),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
            description: t.Optional(
              t.Object(
                {
                  raw: t.Optional(t.String({ description: 'The text as it was typed by a user.' })),
                  markup: t.Optional(
                    t.UnionEnum(['markdown', 'creole', 'plaintext'], {
                      description:
                        'The type of markup language the raw content is to be interpreted in.',
                      default: undefined,
                    }),
                  ),
                  html: t.Optional(
                    t.String({ description: "The user's content rendered as HTML." }),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
            reason: t.Optional(
              t.Object(
                {
                  raw: t.Optional(t.String({ description: 'The text as it was typed by a user.' })),
                  markup: t.Optional(
                    t.UnionEnum(['markdown', 'creole', 'plaintext'], {
                      description:
                        'The type of markup language the raw content is to be interpreted in.',
                      default: undefined,
                    }),
                  ),
                  html: t.Optional(
                    t.String({ description: "The user's content rendered as HTML." }),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
          },
          {
            additionalProperties: false,
            title: 'Rendered Pull Request Markup',
            description:
              'User provided pull request text, interpreted in a markup language and rendered in HTML',
          },
        ),
      ),
      summary: t.Optional(
        t.Object(
          {
            raw: t.Optional(t.String({ description: 'The text as it was typed by a user.' })),
            markup: t.Optional(
              t.UnionEnum(['markdown', 'creole', 'plaintext'], {
                description: 'The type of markup language the raw content is to be interpreted in.',
                default: undefined,
              }),
            ),
            html: t.Optional(t.String({ description: "The user's content rendered as HTML." })),
          },
          { additionalProperties: false },
        ),
      ),
      state: t.Optional(
        t.UnionEnum(['OPEN', 'MERGED', 'DECLINED', 'SUPERSEDED'], {
          description: "The pull request's current status.",
          default: undefined,
        }),
      ),
      author: t.Optional(AccountSchema),
      source: t.Optional(PullrequestEndpointSchema),
      destination: t.Optional(PullrequestEndpointSchema),
      merge_commit: t.Optional(
        t.Object(
          { hash: t.Optional(t.String({ pattern: '[0-9a-f]{7,}?' })) },
          { additionalProperties: false, title: 'Pull Request Commit' },
        ),
      ),
      comment_count: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'The number of comments for a specific pull request.',
        }),
      ),
      task_count: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'The number of open tasks for a specific pull request.',
        }),
      ),
      close_source_branch: t.Optional(
        t.Boolean({
          description:
            'A boolean flag indicating if merging the pull request closes the source branch.',
        }),
      ),
      closed_by: t.Optional(AccountSchema),
      reason: t.Optional(
        t.String({
          description:
            'Explains why a pull request was declined. This field is only applicable to pull requests in rejected state.',
        }),
      ),
      created_on: t.Optional(
        t.Date({ description: 'The ISO8601 timestamp the request was created.' }),
      ),
      updated_on: t.Optional(
        t.Date({ description: 'The ISO8601 timestamp the request was last updated.' }),
      ),
      reviewers: t.Optional(
        t.Array(AccountSchema, {
          description:
            "The list of users that were added as reviewers on this pull request when it was created. For performance reasons, the API only includes this list on a pull request's `self` URL.",
        }),
      ),
      participants: t.Optional(
        t.Array(ParticipantSchema, {
          description:
            "        The list of users that are collaborating on this pull request.\n        Collaborators are user that:\n\n        * are added to the pull request as a reviewer (part of the reviewers\n          list)\n        * are not explicit reviewers, but have commented on the pull request\n        * are not explicit reviewers, but have approved the pull request\n\n        Each user is wrapped in an object that indicates the user's role and\n        whether they have approved the pull request. For performance reasons,\n        the API only returns this list when an API requests a pull request by\n        id.\n        ",
        }),
      ),
      draft: t.Optional(
        t.Boolean({
          description: 'A boolean flag indicating whether the pull request is a draft.',
        }),
      ),
      queued: t.Optional(
        t.Boolean({ description: 'A boolean flag indicating whether the pull request is queued' }),
      ),
    },
    { title: 'Pull Request', description: 'A pull request object.' },
  ),
])

export const MergeQueuePullrequestSchema = t.Object(
  {
    type: t.Optional(t.Literal('queued_pullrequest')),
    status: t.Optional(
      t.UnionEnum(
        ['QUEUED', 'PROCESSING', 'AWAITING_MERGE', 'MERGE_IN_PROGRESS', 'REMOVING', 'UNKNOWN'],
        { default: undefined },
      ),
    ),
    rank: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The one-based position of the pullrequest in the merge queue.',
      }),
    ),
    queued_on: t.Optional(t.Date()),
    last_activity_on: t.Optional(t.Date()),
    merge_queue: t.Optional(MergeQueueReferenceSchema),
    pipeline: t.Optional(PipelineSchema),
    pullrequest: t.Optional(PullrequestSchema),
  },
  {
    title: 'Merge Queue PullRequest Object',
    description: 'The pullrequest object in a merge queue.',
  },
)

export const PaginatedMergeQueuePullrequestsSchema = t.Object(
  {
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pagelen: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    values: t.Optional(t.Array(MergeQueuePullrequestSchema)),
  },
  { title: 'Paginated Merge Queue PullRequests' },
)

export const PaginatedPullrequestsSchema = t.Object(
  {
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: t.Optional(t.Array(PullrequestSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Pull Requests',
    description: 'A paginated list of pullrequests.',
  },
)

export const BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchemaSchema = t.Object(
  { permission: t.UnionEnum(['read', 'write', 'create-repo', 'admin'], { default: undefined }) },
  { additionalProperties: false },
)

export const BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchemaSchema = t.Object(
  { permission: t.UnionEnum(['read', 'write', 'admin'], { default: undefined }) },
  { additionalProperties: false },
)

export const PullrequestMergeabilityCheckSchema = t.Object(
  {
    type: t.UnionEnum(
      [
        'pullrequest_state_check',
        'current_user_permission_check',
        'git_mergeability_check',
        'standard_merge_check',
        'custom_pre_merge_check',
        'custom_on_merge_check',
        'merge_queue_check',
      ],
      { default: undefined },
    ),
    status: t.UnionEnum(['PASSED', 'FAILED', 'PENDING', 'SKIPPED', 'UNKNOWN'], {
      description:
        'Whether this check passed. `UNKNOWN` means the check could not be evaluated; it does not establish that the pull request is mergeable.',
      default: undefined,
    }),
    required: t.Boolean({
      description: 'Whether this check must pass for the pull request to be mergeable.',
    }),
    blocking: t.Boolean({
      description: 'Whether this check is currently preventing the pull request from being merged.',
    }),
  },
  {
    title: 'Pull Request Mergeability Check',
    description:
      'A mergeability check. The `type` identifies the concrete check and its additional fields.',
  },
)

export const PullrequestStateCheckSchema = t.Intersect([
  PullrequestMergeabilityCheckSchema,
  t.Object(
    {
      type: t.Literal('pullrequest_state_check'),
      state: t.UnionEnum(['OPEN', 'DRAFT', 'MERGED', 'DECLINED', 'SUPERSEDED', 'UNKNOWN'], {
        description:
          'The public state of the pull request. Note that a queued pull request is reported as `OPEN` here but as `blocking: true`, since it cannot be merged again while a merge is already in progress.',
        default: undefined,
      }),
    },
    {
      title: 'Pull Request State Check',
      description: 'Whether the pull request is in a mergeable state (open).',
    },
  ),
])

export const CurrentUserPermissionCheckSchema = t.Intersect([
  PullrequestMergeabilityCheckSchema,
  t.Object(
    { type: t.Literal('current_user_permission_check') },
    {
      title: 'Current User Permission Check',
      description:
        "Whether the requesting user has write access to the destination repository, is allowed to merge into the destination branch under any branch restrictions, and that the pull request's source repository still exists.",
    },
  ),
])

export const GitMergeabilityCheckSchema = t.Intersect([
  PullrequestMergeabilityCheckSchema,
  t.Object(
    {
      type: t.Literal('git_mergeability_check'),
      reason: t.Optional(
        t.UnionEnum(['clean', 'conflicts', 'merge_impossible'], {
          description:
            "Present when `status` is `PASSED` or `FAILED`: the Git-level outcome for the selected source and destination heads. Omitted when `status` is `UNKNOWN` (Bitbucket could not evaluate Git mergeability, e.g. due to a timeout); this doesn't imply the pull request is conflict-free.",
          default: undefined,
        }),
      ),
      links: t.Optional(
        t.Object(
          {},
          {
            description:
              "Present when this check is blocking: `{'details': {'href': '...'}}`, linking to this pull request's `conflicts` endpoint.",
          },
        ),
      ),
    },
    {
      title: 'Git Mergeability Check',
      description: "The Git-level evaluation of the pull request's source and destination heads.",
    },
  ),
])

export const StandardMergeCheckSchema = t.Intersect([
  PullrequestMergeabilityCheckSchema,
  t.Object(
    {
      type: t.Literal('standard_merge_check'),
      required: t.Boolean({
        description:
          'Whether merge-check enforcement is currently active for the pull request (a repository-wide setting), not a property of the individual check.',
      }),
      blocking: t.Boolean({
        description:
          'Whether this check is currently preventing the pull request from being merged.',
      }),
      check: t.Object(
        {},
        {
          description:
            "Identifies which branch-restriction-backed check this is, as `{'type': 'standard_merge_check_definition', 'kind': '...'}`. See `check.kind` in the endpoint documentation for the full list of supported kinds.",
        },
      ),
      requirement: t.Object(
        {},
        {
          description:
            "The configured threshold for this check, keyed by a check.kind-specific field name (e.g. `{'minimum_approvals': 2}`). The shape varies per `check.kind`.",
        },
      ),
      observed: t.Object(
        {},
        {
          description:
            "The current observed value for this check, keyed by a check.kind-specific field name (e.g. `{'approval_count': 1}`). The shape varies per `check.kind`.",
        },
      ),
    },
    {
      title: 'Standard Merge Check',
      description:
        "One per configured branch/merge restriction that applies to this pull request, identified by its `check.kind` (e.g. `minimum_approvals`, `minimum_successful_builds`, `resolved_tasks`). A restriction that isn't configured for this pull request is omitted entirely rather than reported as passing.",
    },
  ),
])

export const CustomMergeCheckSchema = t.Intersect([
  PullrequestMergeabilityCheckSchema,
  t.Object(
    {
      type: t.UnionEnum(['custom_pre_merge_check', 'custom_on_merge_check'], {
        default: undefined,
      }),
      check: t.Object(
        {},
        {
          description:
            "Identifies which custom check this is, as `{'type': 'custom_merge_check_definition', 'id': '...', 'name': '...'}`, where `id` is the ARI of the custom check extension.",
        },
      ),
      uuid: t.Optional(
        t.String({
          description:
            'Present when a persisted result exists: the persisted custom check result UUID. Omitted for on-merge checks known but not yet triggered.',
        }),
      ),
      message: t.Optional(
        t.String({
          description: 'Present when the custom check provides one; omitted when absent.',
        }),
      ),
    },
    {
      title: 'Custom Merge Check',
      description:
        "One per configured custom merge check, if the workspace has activated custom merge checks - omitted entirely otherwise. `type` is `custom_pre_merge_check` for a persisted result of a check that already ran before the merge action, or `custom_on_merge_check` for a check that runs as part of the merge action itself (which may be known but not yet triggered). This endpoint never triggers or retries a custom check, it only reports results. If custom checks are activated but their results cannot currently be retrieved, the whole request fails with `500` instead of omitting them or fabricating a placeholder - merging already requires custom checks to be retrievable, so this endpoint can't accurately report mergeability either.",
    },
  ),
])

export const CustomPreMergeCheckSchema = t.Intersect([
  CustomMergeCheckSchema,
  t.Object(
    { type: t.Literal('custom_pre_merge_check') },
    {
      title: 'Custom Pre-merge Check',
      description: 'The persisted result of a custom check that ran before the merge action.',
    },
  ),
])

export const CustomOnMergeCheckSchema = t.Intersect([
  CustomMergeCheckSchema,
  t.Object(
    { type: t.Literal('custom_on_merge_check') },
    {
      title: 'Custom On-merge Check',
      description:
        'A custom check that runs as part of the merge action and may not have been triggered yet.',
    },
  ),
])

export const MergeQueueCheckSchema = t.Intersect([
  PullrequestMergeabilityCheckSchema,
  t.Object(
    {
      type: t.Literal('merge_queue_check'),
      required: t.Boolean({
        description: 'Whether the destination branch currently requires queueing.',
      }),
      blocking: t.Boolean({
        description:
          'Whether this check is currently preventing the pull request from being merged.',
      }),
      queued: t.Boolean({
        description:
          'Whether the pull request is already queued, according to its current lifecycle state.',
      }),
      merge_queue: MergeQueueSchema,
    },
    {
      title: 'Merge Queue Check',
      description:
        'Whether the destination branch requires queueing and its merge queue accepts pull requests. Only `DRAINING` and `SUSPENDED` queues block entry; `INACTIVE` queues do not require queueing. Omitted when no queue is configured for the destination branch, or when no queue is required and the pull request is not already queued. A failed queue configuration read fails the whole request with `500`.',
    },
  ),
])

export const PullrequestMergeabilityChecksSchema = t.Object(
  {
    size: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    values: t.Array(PullrequestMergeabilityCheckSchema, { minItems: 0 }),
  },
  {
    additionalProperties: false,
    title: 'Pull Request Mergeability Checks',
    description:
      'The collection of checks that determine whether the specified pull request can be merged. Every check has a `type` identifying its shape - see `pullrequest_state_check`, `current_user_permission_check`, `git_mergeability_check`, `standard_merge_check`, `custom_merge_check`, and `merge_queue_check` for what each type covers.',
  },
)

export const CommentSchema = t.Recursive((Self) =>
  t.Intersect([
    ObjectSchema,
    t.Object(
      {
        id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
        created_on: t.Optional(t.Date()),
        updated_on: t.Optional(t.Date()),
        content: t.Optional(
          t.Object(
            {
              raw: t.Optional(t.String({ description: 'The text as it was typed by a user.' })),
              markup: t.Optional(
                t.UnionEnum(['markdown', 'creole', 'plaintext'], {
                  description:
                    'The type of markup language the raw content is to be interpreted in.',
                  default: undefined,
                }),
              ),
              html: t.Optional(t.String({ description: "The user's content rendered as HTML." })),
            },
            { additionalProperties: false },
          ),
        ),
        user: t.Optional(AccountSchema),
        deleted: t.Optional(t.Boolean()),
        parent: t.Optional(Self),
        inline: t.Optional(
          t.Object(
            {
              from: t.Optional(
                t.Integer({
                  minimum: 1,
                  maximum: 9007199254740991,
                  description:
                    "The comment's anchor line in the old version of the file. If the comment is a multi-line comment, this is the ending line number in the old version of the file.",
                }),
              ),
              to: t.Optional(
                t.Integer({
                  minimum: 1,
                  maximum: 9007199254740991,
                  description:
                    "The comment's anchor line in the new version of the file. If the comment is a multi-line comment, this is the ending line number in the new version of the file.",
                }),
              ),
              start_from: t.Optional(
                t.Integer({
                  minimum: 1,
                  maximum: 9007199254740991,
                  description:
                    'The starting line number in the old version of the file, if the comment is a multi-line comment. This is null otherwise.',
                }),
              ),
              start_to: t.Optional(
                t.Integer({
                  minimum: 1,
                  maximum: 9007199254740991,
                  description:
                    'The starting line number in the new version of the file, if the comment is a multi-line comment. This is null otherwise.',
                }),
              ),
              path: t.String({ description: 'The path of the file this comment is anchored to.' }),
            },
            { additionalProperties: false },
          ),
        ),
        links: t.Optional(
          t.Object(
            {
              self: t.Optional(
                t.Object(
                  { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                  {
                    additionalProperties: false,
                    title: 'Link',
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              html: t.Optional(
                t.Object(
                  { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                  {
                    additionalProperties: false,
                    title: 'Link',
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              code: t.Optional(
                t.Object(
                  { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                  {
                    additionalProperties: false,
                    title: 'Link',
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
        title: 'Comment',
        description:
          'The base type for all comments. This type should be considered abstract. Each of the "commentable" resources defines its own subtypes (e.g. `issue_comment`).',
      },
    ),
  ]),
)

export const PullrequestTaskCreateSchema = t.Object(
  {
    content: t.Object(
      { raw: t.String({ description: 'The task contents' }) },
      { additionalProperties: false, title: 'Task Raw Content', description: 'task raw content' },
    ),
    comment: t.Optional(CommentSchema),
    pending: t.Optional(t.Boolean()),
  },
  {
    additionalProperties: false,
    title: 'Pull Request Task Create',
    description: 'A pullrequest task create',
  },
)

export const PullrequestTaskUpdateSchema = t.Object(
  {
    content: t.Optional(
      t.Object(
        { raw: t.String({ description: 'The task contents' }) },
        { additionalProperties: false, title: 'Task Raw Content', description: 'task raw content' },
      ),
    ),
    state: t.Optional(t.UnionEnum(['RESOLVED', 'UNRESOLVED'], { default: undefined })),
  },
  {
    additionalProperties: false,
    title: 'Pull Request Task Update',
    description: 'A pullrequest task update',
  },
)

export const TaskSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    created_on: t.Date(),
    updated_on: t.Date(),
    state: t.UnionEnum(['RESOLVED', 'UNRESOLVED'], { default: undefined }),
    content: t.Object(
      {
        raw: t.Optional(t.String({ description: 'The text as it was typed by a user.' })),
        markup: t.Optional(
          t.UnionEnum(['markdown', 'creole', 'plaintext'], {
            description: 'The type of markup language the raw content is to be interpreted in.',
            default: undefined,
          }),
        ),
        html: t.Optional(t.String({ description: "The user's content rendered as HTML." })),
      },
      { additionalProperties: false },
    ),
    creator: AccountSchema,
    pending: t.Optional(t.Boolean()),
    resolved_on: t.Optional(
      t.Date({ description: 'The ISO8601 timestamp for when the task was resolved.' }),
    ),
    resolved_by: t.Optional(AccountSchema),
  },
  { additionalProperties: false, title: 'Task', description: 'A task object.' },
)

export const ErrorSchema = t.Object(
  {
    type: t.String(),
    error: t.Optional(
      t.Object(
        {
          message: t.String(),
          detail: t.Optional(t.String()),
          data: t.Optional(
            t.Object({}, { description: 'Optional structured data that is endpoint-specific.' }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  {
    title: 'Error',
    description:
      "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
  },
)

export const PaginatedAccountsSchema = t.Object(
  {
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: t.Optional(t.Array(AccountSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Accounts',
    description: 'A paginated list of accounts.',
  },
)

export const PaginatedRepositoriesSchema = t.Object(
  {
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: t.Optional(t.Array(RepositorySchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Repositories',
    description: 'A paginated list of repositories.',
  },
)

export const RepositoryInheritanceStateSchema = t.Object(
  { type: t.String(), override_settings: t.Optional(t.Object({})) },
  {
    title: 'Repository Inheritance State',
    description: "A json object representing the repository's inheritance state values",
  },
)

export const ProjectBranchingModelSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      branch_types: t.Optional(
        t.Array(
          t.Object(
            {
              kind: t.UnionEnum(['feature', 'bugfix', 'release', 'hotfix'], {
                description: 'The kind of branch.',
                default: undefined,
              }),
              prefix: t.String({
                description:
                  'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The prefix must be a valid prefix for a branch and must always exist. It cannot be blank, empty or `null`.',
              }),
            },
            { additionalProperties: false },
          ),
          { minItems: 0, maxItems: 4, uniqueItems: true, description: 'The active branch types.' },
        ),
      ),
      development: t.Optional(
        t.Object(
          {
            name: t.String({
              description:
                'Name of the target branch. If inherited by a repository, it will default to the main branch if the specified branch does not exist.',
            }),
            use_mainbranch: t.Boolean({
              description:
                'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
            }),
          },
          { additionalProperties: false },
        ),
      ),
      production: t.Optional(
        t.Object(
          {
            name: t.String({
              description:
                'Name of the target branch. If inherited by a repository, it will default to the main branch if the specified branch does not exist.',
            }),
            use_mainbranch: t.Boolean({
              description:
                'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
            }),
          },
          { additionalProperties: false },
        ),
      ),
    },
    { title: 'Project Branching Model', description: "A project's branching model" },
  ),
])

export const BranchingModelSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      branch_types: t.Optional(
        t.Array(
          t.Object(
            {
              kind: t.UnionEnum(['feature', 'bugfix', 'release', 'hotfix'], {
                description: 'The kind of branch.',
                default: undefined,
              }),
              prefix: t.String({
                description:
                  'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The prefix must be a valid prefix for a branch and must always exist. It cannot be blank, empty or `null`.',
              }),
            },
            { additionalProperties: false },
          ),
          { minItems: 0, maxItems: 4, uniqueItems: true, description: 'The active branch types.' },
        ),
      ),
      development: t.Optional(
        t.Object(
          {
            branch: t.Optional(BranchSchema),
            name: t.String({
              description:
                'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
            }),
            use_mainbranch: t.Boolean({
              description:
                'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
            }),
          },
          { additionalProperties: false },
        ),
      ),
      production: t.Optional(
        t.Object(
          {
            branch: t.Optional(BranchSchema),
            name: t.String({
              description:
                'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
            }),
            use_mainbranch: t.Boolean({
              description:
                'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
            }),
          },
          { additionalProperties: false },
        ),
      ),
    },
    { title: 'Branching Model', description: "A repository's branching model" },
  ),
])

export const BranchingModelSettingsSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      links: t.Optional(
        t.Object(
          {
            self: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      branch_types: t.Optional(
        t.Array(
          t.Object(
            {
              enabled: t.Optional(
                t.Boolean({
                  description:
                    'Whether the branch type is enabled or not. A disabled branch type may contain an invalid `prefix`.',
                }),
              ),
              kind: t.UnionEnum(['feature', 'bugfix', 'release', 'hotfix'], {
                description: 'The kind of the branch type.',
                default: undefined,
              }),
              prefix: t.Optional(
                t.String({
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
      development: t.Optional(
        t.Object(
          {
            is_valid: t.Optional(
              t.Boolean({
                description:
                  'Indicates if the configured branch is valid, that is, if the configured branch actually exists currently. Is always `true` when `use_mainbranch` is `true` (even if the main branch does not exist). This field is read-only. This field is ignored when updating/creating settings.',
              }),
            ),
            name: t.Optional(
              t.String({
                description:
                  'The configured branch. It must be `null` when `use_mainbranch` is `true`. Otherwise it must be a non-empty value. It is possible for the configured branch to not exist (e.g. it was deleted after the settings are set). In this case `is_valid` will be `false`. The branch must exist when updating/setting the `name` or an error will occur.',
              }),
            ),
            use_mainbranch: t.Optional(
              t.Boolean({
                description:
                  'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`). When `true` the `name` must be `null` or not provided. When `false` the `name` must contain a non-empty branch name.',
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      production: t.Optional(
        t.Object(
          {
            is_valid: t.Optional(
              t.Boolean({
                description:
                  'Indicates if the configured branch is valid, that is, if the configured branch actually exists currently. Is always `true` when `use_mainbranch` is `true` (even if the main branch does not exist). This field is read-only. This field is ignored when updating/creating settings.',
              }),
            ),
            name: t.Optional(
              t.String({
                description:
                  'The configured branch. It must be `null` when `use_mainbranch` is `true`. Otherwise it must be a non-empty value. It is possible for the configured branch to not exist (e.g. it was deleted after the settings are set). In this case `is_valid` will be `false`. The branch must exist when updating/setting the `name` or an error will occur.',
              }),
            ),
            use_mainbranch: t.Optional(
              t.Boolean({
                description:
                  'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`). When `true` the `name` must be `null` or not provided. When `false` the `name` must contain a non-empty branch name.',
              }),
            ),
            enabled: t.Optional(
              t.Boolean({ description: 'Indicates if branch is enabled or not.' }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    },
    { title: 'Branching Model Settings', description: "A repository's branching model settings" },
  ),
])

export const EffectiveRepoBranchingModelSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      branch_types: t.Optional(
        t.Array(
          t.Object(
            {
              kind: t.UnionEnum(['feature', 'bugfix', 'release', 'hotfix'], {
                description: 'The kind of branch.',
                default: undefined,
              }),
              prefix: t.String({
                description:
                  'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The prefix must be a valid prefix for a branch and must always exist. It cannot be blank, empty or `null`.',
              }),
            },
            { additionalProperties: false },
          ),
          { minItems: 0, maxItems: 4, uniqueItems: true, description: 'The active branch types.' },
        ),
      ),
      development: t.Optional(
        t.Object(
          {
            branch: t.Optional(BranchSchema),
            name: t.String({
              description:
                'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
            }),
            use_mainbranch: t.Boolean({
              description:
                'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
            }),
          },
          { additionalProperties: false },
        ),
      ),
      production: t.Optional(
        t.Object(
          {
            branch: t.Optional(BranchSchema),
            name: t.String({
              description:
                'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
            }),
            use_mainbranch: t.Boolean({
              description:
                'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
            }),
          },
          { additionalProperties: false },
        ),
      ),
    },
    {
      title: 'Effective Repository Branching Model',
      description: "A repository's effective branching model",
    },
  ),
])

export const WorkspaceSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      links: t.Optional(
        t.Object(
          {
            avatar: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            html: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            members: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            owners: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            projects: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            repositories: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            snippets: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            self: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      uuid: t.Optional(t.String({ description: "The workspace's immutable id." })),
      name: t.Optional(t.String({ description: 'The name of the workspace.' })),
      slug: t.Optional(
        t.String({ description: 'The short label that identifies this workspace.' }),
      ),
      is_private: t.Optional(
        t.Boolean({
          description:
            'Indicates whether the workspace is publicly accessible, or whether it is\nprivate to the members and consequently only visible to members.',
        }),
      ),
      is_personal: t.Optional(
        t.Boolean({
          description: 'Indicates whether the workspace belongs to an individual user.',
        }),
      ),
      enforced_signed_commits: t.Optional(
        t.Boolean({
          description:
            'Whether signed commits are required for this workspace:\n\n- true when enforcement is enabled at the workspace level, even if the workspace is no longer on a\n  Premium plan. Signed commits are only enforced on a Premium plan;\n- otherwise false.',
        }),
      ),
      is_privacy_enforced: t.Optional(
        t.Boolean({
          description:
            'Indicates whether the workspace enforces private content, or whether it allows public content.',
        }),
      ),
      forking_mode: t.Optional(
        t.UnionEnum(['allow_forks', 'internal_only'], {
          description:
            'Controls the rules for forking repositories within this workspace.\n\n* **allow_forks**: unrestricted forking\n* **internal_only**: prevents forking of private repositories outside the workspace or to public repositories\n',
          default: undefined,
        }),
      ),
      created_on: t.Optional(t.Date()),
      updated_on: t.Optional(t.Date()),
    },
    {
      title: 'Workspace',
      description:
        'A Bitbucket workspace.\n            Workspaces are used to organize repositories.',
    },
  ),
])

export const GroupSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      links: t.Optional(
        t.Object(
          {
            self: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            html: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      owner: t.Optional(AccountSchema),
      workspace: t.Optional(WorkspaceSchema),
      name: t.Optional(t.String()),
      slug: t.Optional(
        t.String({
          description:
            'The "sluggified" version of the group\'s name. This contains only ASCII\ncharacters and can therefore be slightly different than the name',
        }),
      ),
      full_slug: t.Optional(
        t.String({
          description:
            "The concatenation of the workspace's slug and the group's slug,\nseparated with a colon (e.g. `acme:developers`)\n",
        }),
      ),
    },
    { title: 'Group', description: 'A group object' },
  ),
])

export const BranchrestrictionSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      links: t.Optional(
        t.Object(
          {
            self: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      id: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: "The branch restriction status' id." }),
      ),
      kind: t.UnionEnum(
        [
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
        ],
        { description: 'The type of restriction that is being applied.', default: undefined },
      ),
      branch_match_kind: t.UnionEnum(['branching_model', 'glob'], {
        description:
          'Indicates how the restriction is matched against a branch. The default is `glob`.',
        default: undefined,
      }),
      branch_type: t.Optional(
        t.UnionEnum(['feature', 'bugfix', 'release', 'hotfix', 'development', 'production'], {
          description:
            'Apply the restriction to branches of this type. Active when `branch_match_kind` is `branching_model`. The branch type will be calculated using the branching model configured for the repository.',
          default: undefined,
        }),
      ),
      pattern: t.String({
        description:
          'Apply the restriction to branches that match this pattern. Active when `branch_match_kind` is `glob`. Will be empty when `branch_match_kind` is `branching_model`.',
      }),
      pipelines_source_branches: t.Optional(
        t.Array(t.String(), {
          description:
            'List of source branch names allowed to push back to the restricted branch. Used in conjunction with pipeline-based restrictions.',
        }),
      ),
      value: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Value with kind-specific semantics:\n\n* `require_approvals_to_merge` uses it to require a minimum number of approvals on a PR.\n\n* `require_default_reviewer_approvals_to_merge` uses it to require a minimum number of approvals from default reviewers on a PR.\n\n* `require_passing_builds_to_merge` uses it to require a minimum number of passing builds.\n\n* `require_commits_behind` uses it to require the current branch is up to a maximum number of commits behind it destination.',
        }),
      ),
      users: t.Optional(t.Array(AccountSchema, { minItems: 0 })),
      groups: t.Optional(t.Array(GroupSchema, { minItems: 0 })),
    },
    { title: 'Branch Restriction', description: 'A branch restriction rule.' },
  ),
])

export const PaginatedBranchrestrictionsSchema = t.Object(
  {
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: t.Optional(t.Array(BranchrestrictionSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Branch Restrictions',
    description: 'A paginated list of branch restriction rules.',
  },
)

export const CommitstatusSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      links: t.Optional(
        t.Object(
          {
            self: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            commit: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      key: t.String({
        description:
          'An identifier for the status that\'s unique to\n        its type (current "build" is the only supported type) and the vendor,\n        e.g. BB-DEPLOY',
      }),
      refname: t.Optional(
        t.String({
          description:
            '\nThe name of the ref that pointed to this commit at the time the status\nobject was created. Note that this the ref may since have moved off of\nthe commit. This optional field can be useful for build systems whose\nbuild triggers and configuration are branch-dependent (e.g. a Pipeline\nbuild).\nIt is legitimate for this field to not be set, or even apply (e.g. a\nstatic linting job).',
        }),
      ),
      url: t.Optional(
        t.String({
          description:
            'A URL linking back to the vendor or build system, for providing more information about whatever process produced this status. Accepts context variables `repository` and `commit` that Bitbucket will evaluate at runtime whenever at runtime. For example, one could use https://foo.com/builds/{repository.full_name} which Bitbucket will turn into https://foo.com/builds/foo/bar at render time.',
        }),
      ),
      state: t.UnionEnum(['FAILED', 'INPROGRESS', 'STOPPED', 'SUCCESSFUL'], {
        description: 'Provides some indication of the status of this commit',
        default: undefined,
      }),
      name: t.Optional(
        t.String({ description: 'An identifier for the build itself, e.g. BB-DEPLOY-1' }),
      ),
      description: t.Optional(
        t.String({ description: 'A description of the build (e.g. "Unit tests in Bamboo")' }),
      ),
      created_on: t.Optional(t.Date()),
      updated_on: t.Optional(t.Date()),
    },
    { title: 'Commit Status', description: 'A commit status object.' },
  ),
])

export const PaginatedCommitstatusesSchema = t.Object(
  {
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: t.Optional(t.Array(CommitstatusSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Commit Statuses',
    description: 'A paginated list of commit status objects.',
  },
)

export const ProjectGroupPermissionSchema = t.Object(
  {
    type: t.String(),
    links: t.Optional(
      t.Object(
        {
          self: t.Optional(
            t.Object(
              { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
              {
                additionalProperties: false,
                title: 'Link',
                description: 'A link to a resource related to this object.',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    permission: t.Optional(
      t.UnionEnum(['read', 'write', 'create-repo', 'admin', 'none'], { default: undefined }),
    ),
    group: t.Optional(GroupSchema),
    project: t.Optional(ProjectSchema),
  },
  { title: 'Project Group Permission', description: "A group's permission for a given project." },
)

export const RepositoryGroupPermissionSchema = t.Object(
  {
    type: t.String(),
    links: t.Optional(
      t.Object(
        {
          self: t.Optional(
            t.Object(
              { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
              {
                additionalProperties: false,
                title: 'Link',
                description: 'A link to a resource related to this object.',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    permission: t.Optional(t.UnionEnum(['read', 'write', 'admin', 'none'], { default: undefined })),
    group: t.Optional(GroupSchema),
    repository: t.Optional(RepositorySchema),
  },
  {
    title: 'Repository Group Permission',
    description: "A group's permission for a given repository.",
  },
)

export const PaginatedProjectGroupPermissionsSchema = t.Object(
  {
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: t.Optional(t.Array(ProjectGroupPermissionSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Project Group Permissions',
    description: 'A paginated list of project group permissions.',
  },
)

export const UserLinksSchema = t.Intersect([
  AccountLinksSchema,
  t.Object(
    {
      self: t.Optional(LinkSchema),
      html: t.Optional(LinkSchema),
      repositories: t.Optional(LinkSchema),
    },
    { title: 'User Links', description: 'Links related to a User.' },
  ),
])

export const UserSchema = t.Intersect([
  AccountSchema,
  t.Object(
    {
      links: t.Optional(UserLinksSchema),
      account_id: t.Optional(t.String({ description: "The user's Atlassian account ID." })),
      account_status: t.Optional(
        t.String({
          description:
            'The status of the account. Currently the only possible value is "active", but more values may be added in the future.',
        }),
      ),
      has_2fa_enabled: t.Optional(t.Boolean()),
      nickname: t.Optional(
        t.String({
          description:
            'Account name defined by the owner. Should be used instead of the "username" field. Note that "nickname" cannot be used in place of "username" in URLs and queries, as "nickname" is not guaranteed to be unique.',
        }),
      ),
      is_staff: t.Optional(t.Boolean()),
    },
    { title: 'User', description: 'A user object.' },
  ),
])

export const ProjectUserPermissionSchema = t.Object(
  {
    type: t.String(),
    links: t.Optional(
      t.Object(
        {
          self: t.Optional(
            t.Object(
              { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
              {
                additionalProperties: false,
                title: 'Link',
                description: 'A link to a resource related to this object.',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    permission: t.Optional(
      t.UnionEnum(['read', 'write', 'create-repo', 'admin', 'none'], { default: undefined }),
    ),
    user: t.Optional(UserSchema),
    project: t.Optional(ProjectSchema),
  },
  {
    title: 'Project User Permission',
    description: "A user's direct permission for a given project.",
  },
)

export const PaginatedProjectUserPermissionsSchema = t.Object(
  {
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: t.Optional(t.Array(ProjectUserPermissionSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Project User Permissions',
    description: 'A paginated list of project user permissions.',
  },
)

export const PaginatedRepositoryGroupPermissionsSchema = t.Object(
  {
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: t.Optional(
      t.Array(RepositoryGroupPermissionSchema, { minItems: 0, uniqueItems: true }),
    ),
  },
  {
    additionalProperties: false,
    title: 'Paginated Repository Group Permissions',
    description: 'A paginated list of repository group permissions.',
  },
)

export const RepositoryPermissionSchema = t.Object(
  {
    type: t.String(),
    permission: t.Optional(t.UnionEnum(['read', 'write', 'admin', 'none'], { default: undefined })),
    user: t.Optional(UserSchema),
    repository: t.Optional(RepositorySchema),
  },
  { title: 'Repository Permission', description: "A user's permission for a given repository." },
)

export const PaginatedRepositoryPermissionsSchema = t.Object(
  {
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: t.Optional(t.Array(RepositoryPermissionSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Repository Permissions',
    description: 'A paginated list of repository permissions.',
  },
)

export const RepositoryUserPermissionSchema = t.Object(
  {
    type: t.String(),
    permission: t.Optional(t.UnionEnum(['read', 'write', 'admin', 'none'], { default: undefined })),
    user: t.Optional(UserSchema),
    repository: t.Optional(RepositorySchema),
    links: t.Optional(
      t.Object(
        {
          self: t.Optional(
            t.Object(
              { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
              {
                additionalProperties: false,
                title: 'Link',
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
    title: 'Repository User Permission',
    description: "A user's direct permission for a given repository.",
  },
)

export const PaginatedRepositoryUserPermissionsSchema = t.Object(
  {
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: t.Optional(t.Array(RepositoryUserPermissionSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Repository User Permissions',
    description: 'A paginated list of repository user permissions.',
  },
)

export const PaginatedProjectsSchema = t.Object(
  {
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: t.Optional(t.Array(ProjectSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Projects',
    description: 'A paginated list of projects',
  },
)

export const CommentResolutionSchema = t.Object(
  {
    type: t.String(),
    user: t.Optional(AccountSchema),
    created_on: t.Optional(
      t.Date({ description: 'The ISO8601 timestamp the resolution was created.' }),
    ),
  },
  { title: 'Comment Resolution', description: 'The resolution object for a Comment.' },
)

export const DefaultReviewerAndTypeSchema = t.Object(
  { type: t.String(), reviewer_type: t.Optional(t.String()), user: t.Optional(UserSchema) },
  {
    title: 'Default Reviewer and Type',
    description: 'Object containing a user that is a default reviewer and the type of reviewer',
  },
)

export const PaginatedDefaultReviewerAndTypeSchema = t.Object(
  {
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: t.Optional(t.Array(DefaultReviewerAndTypeSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Default Reviewer and Type',
    description: 'A paginated list of default reviewers with reviewer type.',
  },
)

export const PullrequestCommentSchema = t.Intersect([
  CommentSchema,
  t.Object(
    {
      pullrequest: t.Optional(PullrequestSchema),
      resolution: t.Optional(CommentResolutionSchema),
      pending: t.Optional(t.Boolean()),
    },
    { title: 'Pull Request Comment', description: 'A pullrequest comment.' },
  ),
])

export const PaginatedPullrequestCommentsSchema = t.Object(
  {
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: t.Optional(t.Array(PullrequestCommentSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Pull Request Comments',
    description: 'A paginated list of pullrequest comments.',
  },
)

export const PullrequestTaskSchema = t.Intersect([
  TaskSchema,
  t.Object(
    {
      links: t.Optional(
        t.Object(
          {
            self: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            html: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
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
      additionalProperties: false,
      title: 'Pull Request Task',
      description: 'A pull request task.',
    },
  ),
])

export const PullrequestCommentTaskSchema = t.Intersect([
  PullrequestTaskSchema,
  t.Object(
    { comment: t.Optional(CommentSchema) },
    {
      additionalProperties: false,
      title: 'Pull Request Comment Task',
      description: 'A pullrequest comment task',
    },
  ),
])

export const PaginatedTasksSchema = t.Object(
  {
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: t.Optional(t.Array(PullrequestCommentTaskSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Tasks',
    description: 'A paginated list of tasks.',
  },
)

export const PullrequestMergeParametersSchema = t.Object(
  {
    type: t.String(),
    message: t.Optional(
      t.String({
        description:
          'The commit message that will be used on the resulting commit. Note that the size of the message is limited to 128 KiB.',
      }),
    ),
    close_source_branch: t.Optional(
      t.Boolean({
        description:
          'Whether the source branch should be deleted. If this is not provided, we fallback to the value used when the pull request was created, which defaults to False',
      }),
    ),
    merge_strategy: t.Optional(
      t.UnionEnum(
        [
          'merge_commit',
          'squash',
          'fast_forward',
          'squash_fast_forward',
          'rebase_fast_forward',
          'rebase_merge',
        ],
        {
          description: 'The merge strategy that will be used to merge the pull request.',
          default: 'merge_commit',
        },
      ),
    ),
  },
  {
    title: 'Pull Request Merge Parameters',
    description: 'The metadata that describes a pull request merge.',
  },
)

export const FileConflictSchema = t.Object(
  {
    type: t.String(),
    path: t.Optional(t.String()),
    scenario: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    message: t.Optional(t.String()),
  },
  { title: 'File Conflict', description: 'A file conflict object.' },
)

export const PaginatedFileConflictsSchema = t.Object(
  {
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: t.Optional(t.Array(FileConflictSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated File Conflicts',
    description: 'A paginated list of file conflicts.',
  },
)

export const PaginatedChangesetSchema = t.Object(
  {
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: t.Optional(t.Array(BaseCommitSchema, { minItems: 0, uniqueItems: true })),
  },
  { additionalProperties: false, title: 'Page', description: 'A paginated list of commits.' },
)

export const CommitCommentSchema = t.Intersect([
  CommentSchema,
  t.Object(
    { commit: t.Optional(CommitSchema) },
    { title: 'Commit Comment', description: 'A commit comment.' },
  ),
])

export const PaginatedCommitCommentsSchema = t.Object(
  {
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: t.Optional(t.Array(CommitCommentSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Commit Comments',
    description: 'A paginated list of commit comments.',
  },
)

export const CommitFileSchema = t.Object(
  {
    type: t.String(),
    path: t.Optional(t.String({ description: 'The path in the repository' })),
    commit: t.Optional(CommitSchema),
    attributes: t.Optional(
      t.UnionEnum(['link', 'executable', 'subrepository', 'binary', 'lfs'], { default: undefined }),
    ),
    escaped_path: t.Optional(
      t.String({
        description:
          'The escaped version of the path as it appears in a diff. If the path does not require escaping this will be the same as path.',
      }),
    ),
  },
  {
    title: 'Commit File',
    description: 'A file object, representing a file at a commit in a repository',
  },
)

export const DiffstatSchema = t.Object(
  {
    type: t.String(),
    status: t.Optional(
      t.UnionEnum(['added', 'removed', 'modified', 'renamed'], { default: undefined }),
    ),
    lines_added: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    lines_removed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    old: t.Optional(CommitFileSchema),
    new: t.Optional(CommitFileSchema),
  },
  {
    title: 'Diff Stat',
    description:
      'A diffstat object that includes a summary of changes made to a file between two commits.',
  },
)

export const PaginatedDiffstatsSchema = t.Object(
  {
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 500 with 5000 being the maximum allowed value.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: t.Optional(t.Array(DiffstatSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Diff Stat',
    description: 'A paginated list of diffstats.',
  },
)

export const PaginatedFilesSchema = t.Object(
  {
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: t.Optional(t.Array(CommitFileSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Files',
    description: 'A paginated list of commit_file objects.',
  },
)

export const PaginatedRefsSchema = t.Object(
  {
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: t.Optional(t.Array(RefSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Refs',
    description: 'A paginated list of refs.',
  },
)

export const TreeentrySchema = t.Object(
  {
    type: t.String(),
    path: t.Optional(t.String({ description: 'The path in the repository' })),
    commit: t.Optional(CommitSchema),
  },
  {
    title: 'Tree Entry',
    description:
      "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
  },
)

export const PaginatedTreeentriesSchema = t.Object(
  {
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: t.Optional(t.Array(TreeentrySchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Tree Entry',
    description: 'A paginated list of commit_file and/or commit_directory objects.',
  },
)

export const SnippetSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      id: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
      title: t.Optional(t.String()),
      scm: t.Optional(t.Literal('git', { description: 'The DVCS used to store the snippet.' })),
      created_on: t.Optional(t.Date()),
      updated_on: t.Optional(t.Date()),
      owner: t.Optional(AccountSchema),
      creator: t.Optional(AccountSchema),
      is_private: t.Optional(t.Boolean()),
    },
    { title: 'Snippet', description: 'A snippet object.' },
  ),
])

export const SnippetCommitSchema = t.Intersect([
  BaseCommitSchema,
  t.Object(
    {
      links: t.Optional(
        t.Object(
          {
            self: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            html: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            diff: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      snippet: t.Optional(SnippetSchema),
    },
    { title: 'Snippet Commit', description: '' },
  ),
])

export const PaginatedSnippetCommitSchema = t.Object(
  {
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: t.Optional(t.Array(SnippetCommitSchema, { minItems: 0 })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Snippet Commits',
    description: 'A paginated list of snippet commits.',
  },
)

export const SnippetCommentSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      links: t.Optional(
        t.Object(
          {
            self: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            html: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      snippet: t.Optional(SnippetSchema),
    },
    { title: 'Snippet Comment', description: 'A comment on a snippet.' },
  ),
])

export const PaginatedSnippetCommentsSchema = t.Object(
  {
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: t.Optional(t.Array(SnippetCommentSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Snippet Comments',
    description: 'A paginated list of snippet comments.',
  },
)

export const PaginatedSnippetsSchema = t.Object(
  {
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: t.Optional(t.Array(SnippetSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Snippets',
    description: 'A paginated list of snippets.',
  },
)

export const DeployKeySchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      key: t.Optional(t.String({ description: 'The deploy key value.' })),
      repository: t.Optional(RepositorySchema),
      comment: t.Optional(
        t.String({ description: 'The comment parsed from the deploy key (if present)' }),
      ),
      label: t.Optional(t.String({ description: 'The user-defined label for the deploy key' })),
      added_on: t.Optional(t.Date()),
      last_used: t.Optional(t.Date()),
      links: t.Optional(
        t.Object(
          {
            self: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      owner: t.Optional(AccountSchema),
    },
    { title: 'Deploy Key', description: 'Represents deploy key for a repository.' },
  ),
])

export const GPGAccountKeySchema = t.Recursive((Self) =>
  t.Intersect([
    ObjectSchema,
    t.Object(
      {
        owner: t.Optional(AccountSchema),
        key: t.Optional(t.String({ description: 'The GPG key value in X format.' })),
        key_id: t.Optional(t.String({ description: 'The unique identifier for the GPG key' })),
        fingerprint: t.Optional(t.String({ description: 'The GPG key fingerprint.' })),
        parent_fingerprint: t.Optional(
          t.String({
            description:
              'The fingerprint of the parent key. This value is null unless the current key is a subkey.',
          }),
        ),
        name: t.Optional(t.String({ description: 'The user-defined label for the GPG key' })),
        expires_on: t.Optional(t.Date()),
        created_on: t.Optional(t.Date()),
        added_on: t.Optional(t.Date()),
        last_used: t.Optional(t.Date()),
        subkeys: t.Optional(t.Array(Self, { minItems: 0, uniqueItems: true })),
        links: t.Optional(
          t.Object(
            {
              self: t.Optional(
                t.Object(
                  { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                  {
                    additionalProperties: false,
                    title: 'Link',
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
      },
      { title: 'GPG Account Key', description: 'Represents a GPG public key for a user.' },
    ),
  ]),
)

export const PaginatedDeployKeysSchema = t.Object(
  {
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: t.Optional(t.Array(DeployKeySchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Deploy Keys',
    description: 'A paginated list of deploy keys.',
  },
)

export const PaginatedGpgUserKeysSchema = t.Object(
  {
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: t.Optional(t.Array(GPGAccountKeySchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated GPG User Keys',
    description: 'A paginated list of GPG keys.',
  },
)

export const ProjectDeployKeySchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      key: t.Optional(t.String({ description: 'The deploy key value.' })),
      project: t.Optional(ProjectSchema),
      comment: t.Optional(
        t.String({ description: 'The comment parsed from the deploy key (if present)' }),
      ),
      label: t.Optional(t.String({ description: 'The user-defined label for the deploy key' })),
      added_on: t.Optional(t.Date()),
      last_used: t.Optional(t.Date()),
      links: t.Optional(
        t.Object(
          {
            self: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      created_by: t.Optional(AccountSchema),
    },
    { title: 'Project Deploy Key', description: 'Represents deploy key for a project.' },
  ),
])

export const PaginatedProjectDeployKeysSchema = t.Object(
  {
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: t.Optional(t.Array(ProjectDeployKeySchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Project Deploy Keys',
    description: 'A paginated list of project deploy keys.',
  },
)

export const SshKeySchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      uuid: t.Optional(t.String({ description: "The SSH key's immutable ID." })),
      key: t.Optional(t.String({ description: 'The SSH public key value in OpenSSH format.' })),
      comment: t.Optional(
        t.String({ description: 'The comment parsed from the SSH key (if present)' }),
      ),
      label: t.Optional(t.String({ description: 'The user-defined label for the SSH key' })),
      created_on: t.Optional(t.Date()),
      last_used: t.Optional(t.Date()),
      links: t.Optional(
        t.Object(
          {
            self: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    },
    { title: 'SSH Key', description: 'Base type for representing SSH public keys.' },
  ),
])

export const SshAccountKeySchema = t.Intersect([
  SshKeySchema,
  t.Object(
    {
      owner: t.Optional(AccountSchema),
      expires_on: t.Optional(t.Date()),
      fingerprint: t.Optional(
        t.String({ description: 'The SSH key fingerprint in SHA-256 format.' }),
      ),
    },
    { title: 'SSH Account Key', description: 'Represents an SSH public key for a user.' },
  ),
])

export const PaginatedSshUserKeysSchema = t.Object(
  {
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: t.Optional(t.Array(SshAccountKeySchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated SSH User Keys',
    description: 'A paginated list of SSH keys.',
  },
)

export const WorkspaceBaseSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      links: t.Optional(
        t.Object(
          {
            avatar: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            self: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      uuid: t.Optional(t.String({ description: "The workspace's immutable id." })),
      slug: t.Optional(
        t.String({ description: 'The short label that identifies this workspace.' }),
      ),
    },
    {
      title: 'Workspace Base',
      description:
        'A Bitbucket workspace.\n            Workspaces are used to organize repositories.',
    },
  ),
])

export const WorkspaceAccessSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      administrator: t.Optional(
        t.Boolean({
          description:
            'The permission level the user has for the workspace. True if the user is an administrator, otherwise False.',
        }),
      ),
      workspace: t.Optional(WorkspaceBaseSchema),
    },
    { title: 'Workspace Permission', description: 'A Bitbucket workspace permission for a user.' },
  ),
])

export const PaginatedWorkspaceAccessSchema = t.Object(
  {
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: t.Optional(t.Array(WorkspaceAccessSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Workspace Permissions',
    description: 'A paginated list of workspace permissions.',
  },
)

export const WorkspaceMembershipSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      links: t.Optional(
        t.Object(
          {
            self: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      user: t.Optional(AccountSchema),
      workspace: t.Optional(WorkspaceSchema),
    },
    {
      title: 'Workspace Membership',
      description: 'A Bitbucket workspace membership.\n            Links a user to a workspace.',
    },
  ),
])

export const PaginatedWorkspaceMembershipsSchema = t.Object(
  {
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: t.Optional(t.Array(WorkspaceMembershipSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Workspace Memberships',
    description: 'A paginated list of workspace memberships.',
  },
)

export const AppUserSchema = t.Intersect([
  AccountSchema,
  t.Object(
    {
      account_id: t.Optional(t.String({ description: "The user's Atlassian account ID." })),
      account_status: t.Optional(
        t.String({
          description:
            'The status of the account. Currently the only possible value is "active", but more values may be added in the future.',
        }),
      ),
      kind: t.Optional(t.String({ description: 'The kind of App User.' })),
    },
    { title: 'App User', description: 'An app user object.' },
  ),
])

export const PaginatedBranchesSchema = t.Object(
  {
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: t.Optional(t.Array(BranchSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Branches',
    description: 'A paginated list of branches.',
  },
)

export const TagSchema = t.Intersect([
  RefSchema,
  t.Object(
    {
      message: t.Optional(
        t.String({ description: 'The message associated with the tag, if available.' }),
      ),
      date: t.Optional(t.Date({ description: 'The date that the tag was created, if available' })),
      tagger: t.Optional(AuthorSchema),
    },
    { title: 'Tag', description: 'A tag object, representing a tag in a repository.' },
  ),
])

export const PaginatedTagsSchema = t.Object(
  {
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    values: t.Optional(t.Array(TagSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Tags',
    description: 'A paginated list of tags.',
  },
)
