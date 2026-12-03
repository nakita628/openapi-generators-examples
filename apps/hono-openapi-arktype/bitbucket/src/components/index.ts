import { resolver } from 'hono-openapi'
import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ObjectSchema = type({ type: 'string', '+': 'delete' })
  .describe(
    "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
  )
  .configure({ ref: 'object' })

export type Object = typeof ObjectSchema.infer

export const WebhooksSubscriptionLinkSchema = type({ 'href?': 'string.url' }).configure({
  ref: 'webhooks_subscription_link',
})

export type WebhooksSubscriptionLink = typeof WebhooksSubscriptionLinkSchema.infer

export const WebhooksSubscriptionLinksSchema = type({
  'self?': WebhooksSubscriptionLinkSchema,
  '+': 'delete',
})
  .describe('A link to a resource related to this object.')
  .configure({ ref: 'webhooks_subscription_links' })

export type WebhooksSubscriptionLinks = typeof WebhooksSubscriptionLinksSchema.infer

export const WebhookSubscriptionSchema = type(ObjectSchema)
  .and(
    type({
      'uuid?': type('string').describe("The webhook's id."),
      'url?': type('string.url').describe('The URL events get delivered to.'),
      'description?': type('string').describe('A user-defined description of the webhook.'),
      'subject_type?': type("'repository' | 'workspace'").describe(
        'The type of entity. Set to either `repository` or `workspace` based on where the subscription is defined.',
      ),
      'subject?': ObjectSchema,
      'active?': type('boolean').describe('Whether or not the webhook subscription is enabled.'),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the webhook subscription was created.'),
      'events?': type(
        type(
          type.enumerated(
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
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('The events this webhook is subscribed to.'),
      'secret_set?': type('boolean').describe(
        "Indicates whether or not the hook has an associated secret. It is not possible to see the hook's secret. This field is ignored during updates.",
      ),
      'secret?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'The secret to associate with the hook. The secret is never returned via the API. As such, this field is only used during updates. The secret can be set to `null`` or `""`` to remove the secret (or create a hook with no secret). Leaving out the secret field during updates will leave the secret unchanged. Leaving out the secret during creation will create a hook with no secret.',
        ),
      'links?': WebhooksSubscriptionLinksSchema,
      '+': 'delete',
    }).describe('A Webhook subscription.'),
  )
  .configure({ ref: 'webhook_subscription' })

export type WebhookSubscription = typeof WebhookSubscriptionSchema.infer

export const PaginatedWebhookSubscriptionsSchema = type({
  'values?': type(type(WebhookSubscriptionSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'pagelen?': type('number.integer >= 1 & number.integer <= 100').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  '+': 'reject',
})
  .describe('A paginated list of webhook subscriptions')
  .configure({ ref: 'paginated_webhook_subscriptions' })

export type PaginatedWebhookSubscriptions = typeof PaginatedWebhookSubscriptionsSchema.infer

export const SubjectTypesSchema = type({
  'repository?': type({
    'links?': type({
      'events?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
        'A link to a resource related to this object.',
      ),
      '+': 'reject',
    }),
    '+': 'reject',
  }),
  'workspace?': type({
    'links?': type({
      'events?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
        'A link to a resource related to this object.',
      ),
      '+': 'reject',
    }),
    '+': 'reject',
  }),
  '+': 'reject',
})
  .describe('The mapping of resource/subject types pointing to their individual event types.')
  .configure({ ref: 'subject_types' })

export type SubjectTypes = typeof SubjectTypesSchema.infer

export const HookEventSchema = type({
  'event?': type
    .enumerated(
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
    )
    .describe('The event identifier.'),
  'category?': type('string').describe('The category this event belongs to.'),
  'label?': type('string').describe('Summary of the webhook event type.'),
  'description?': type('string').describe('More detailed description of the webhook event type.'),
  '+': 'reject',
})
  .describe('An event, associated with a resource or subject type.')
  .configure({ ref: 'hook_event' })

export type HookEvent = typeof HookEventSchema.infer

export const PaginatedHookEventsSchema = type({
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    "Link to previous page if it exists. A collection's first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.",
  ),
  'values?': type(type(HookEventSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of webhook types available to subscribe on.')
  .configure({ ref: 'paginated_hook_events' })

export type PaginatedHookEvents = typeof PaginatedHookEventsSchema.infer

export const ApplicationPropertySchema = type({
  '_attributes?': type("'public' | 'read_only'").array(),
  '+': 'delete',
})
  .describe(
    'An application property. It is a caller defined JSON object that Bitbucket will store and return. \nThe `_attributes` field at its top level can be used to control who is allowed to read and update the property. \nThe keys of the JSON object must match an allowed pattern. For details, \nsee [Application properties](/cloud/bitbucket/application-properties/).\n',
  )
  .configure({ ref: 'application_property' })

export type ApplicationProperty = typeof ApplicationPropertySchema.infer

export const DeploymentEnvironmentSchema = type(ObjectSchema)
  .and(
    type({
      'uuid?': type('string').describe('The UUID identifying the environment.'),
      'name?': type('string').describe('The name of the environment.'),
      '+': 'delete',
    }).describe('A Bitbucket Deployment Environment.'),
  )
  .configure({ ref: 'deployment_environment' })

export type DeploymentEnvironment = typeof DeploymentEnvironmentSchema.infer

export const PaginatedEnvironmentsSchema = type({
  'page?': type('number.integer').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'values?': type(type(DeploymentEnvironmentSchema).array())
    .and(type('unknown[] >= 0'))
    .describe('The values of the current page.'),
  'size?': type('number.integer').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'pagelen?': type('number.integer').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
})
  .describe('A paged list of environments')
  .configure({ ref: 'paginated_environments' })

export type PaginatedEnvironments = typeof PaginatedEnvironmentsSchema.infer

export const LinkSchema = type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' })
  .describe('A link to a resource related to this object.')
  .configure({ ref: 'link' })

export type Link = typeof LinkSchema.infer

export const AccountLinksSchema = type({ 'avatar?': LinkSchema, '+': 'delete' })
  .describe('Links related to an Account.')
  .configure({ ref: 'account_links' })

export type AccountLinks = typeof AccountLinksSchema.infer

export const AccountSchema = type(ObjectSchema)
  .and(
    type({
      'links?': AccountLinksSchema,
      'created_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'display_name?': 'string',
      'uuid?': 'string',
      '+': 'delete',
    }).describe('An account object.'),
  )
  .configure({ ref: 'account' })

export type Account = typeof AccountSchema.infer

export const AuthorSchema = type(ObjectSchema)
  .and(
    type({
      'raw?': type('string').describe(
        'The raw author value from the repository. This may be the only value available if the author does not match a user in Bitbucket.',
      ),
      'user?': AccountSchema,
      '+': 'delete',
    }).describe('The author of a change in a repository'),
  )
  .configure({ ref: 'author' })

export type Author = typeof AuthorSchema.infer

export const CommitterSchema = type(ObjectSchema)
  .and(
    type({
      'raw?': type('string').describe(
        'The raw committer value from the repository. This may be the only value available if the committer does not match a user in Bitbucket.',
      ),
      'user?': AccountSchema,
      '+': 'delete',
    }).describe('The committer of a change in a repository'),
  )
  .configure({ ref: 'committer' })

export type Committer = typeof CommitterSchema.infer

export const BaseCommitSchema = scope({
  ObjectSchema: ObjectSchema,
  AuthorSchema: AuthorSchema,
  CommitterSchema: CommitterSchema,
  BaseCommitSchema: [
    'ObjectSchema',
    '&',
    [
      {
        'hash?': type('string').and(/[0-9a-f]{7,}?/),
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'author?': 'AuthorSchema',
        'committer?': 'CommitterSchema',
        'message?': 'string',
        'summary?': {
          'raw?': ['string', '@', 'The text as it was typed by a user.'],
          'markup?': [
            "'markdown' | 'creole' | 'plaintext'",
            '@',
            'The type of markup language the raw content is to be interpreted in.',
          ],
          'html?': ['string', '@', "The user's content rendered as HTML."],
          '+': 'reject',
        },
        'parents?': ['BaseCommitSchema[]', '&', 'unknown[] >= 0'],
        '+': 'delete',
      },
      '@',
      'The common base type for both repository and snippet commits.',
    ],
  ],
})
  .export()
  .BaseCommitSchema.configure({ ref: 'base_commit' })

export type BaseCommit = typeof BaseCommitSchema.infer

export const TeamLinksSchema = type(AccountLinksSchema)
  .and(
    type({
      'self?': LinkSchema,
      'html?': LinkSchema,
      'members?': LinkSchema,
      'projects?': LinkSchema,
      'repositories?': LinkSchema,
      '+': 'delete',
    }).describe('Links related to a Team.'),
  )
  .configure({ ref: 'team_links' })

export type TeamLinks = typeof TeamLinksSchema.infer

export const TeamSchema = type(AccountSchema)
  .and(type({ 'links?': TeamLinksSchema, '+': 'delete' }).describe('A team object.'))
  .configure({ ref: 'team' })

export type Team = typeof TeamSchema.infer

export const ProjectSchema = type(ObjectSchema)
  .and(
    type({
      'links?': type({
        'html?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'avatar?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        '+': 'reject',
      }),
      'uuid?': type('string').describe("The project's immutable id."),
      'key?': type('string').describe("The project's key."),
      'owner?': TeamSchema,
      'name?': type('string').describe('The name of the project.'),
      'description?': 'string',
      'is_private?': type('boolean').describe(
        '\nIndicates whether the project is publicly accessible, or whether it is\nprivate to the team and consequently only visible to team members.\nNote that private projects cannot contain public repositories.',
      ),
      'created_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updated_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'has_publicly_visible_repos?': type('boolean').describe(
        '\nIndicates whether the project contains publicly visible repositories.\nNote that private projects cannot contain public repositories.',
      ),
      'enforced_signed_commits?': type('boolean').describe(
        'Whether signed commits are required for this project:\n\n- true when the workspace is on a Premium plan and enforcement is enabled at the project or the\n  workspace level;\n- otherwise false.',
      ),
      '+': 'delete',
    }).describe(
      'A Bitbucket project.\n            Projects are used by teams to organize repositories.',
    ),
  )
  .configure({ ref: 'project' })

export type Project = typeof ProjectSchema.infer

export const ParticipantSchema = type(ObjectSchema)
  .and(
    type({
      'user?': AccountSchema,
      'role?': "'PARTICIPANT' | 'REVIEWER'",
      'approved?': 'boolean',
      'state?': "'approved' | 'changes_requested' | null",
      'participated_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "The ISO8601 timestamp of the participant's action. For approvers, this is the time of their approval. For commenters and pull request reviewers who are not approvers, this is the time they last commented, or null if they have not commented.",
      ),
      '+': 'delete',
    }).describe("Object describing a user's role on resources like commits or pull requests."),
  )
  .configure({ ref: 'participant' })

export type Participant = typeof ParticipantSchema.infer

export const CommitSchema = scope({
  BaseCommitSchema: BaseCommitSchema,
  ParticipantSchema: ParticipantSchema,
  ObjectSchema: ObjectSchema,
  AccountSchema: AccountSchema,
  ProjectSchema: ProjectSchema,
  RepositorySchema: [
    'ObjectSchema',
    '&',
    [
      {
        'links?': {
          'self?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'html?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'avatar?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'pullrequests?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'commits?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'forks?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'watchers?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'downloads?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'clone?': [
            [
              { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
              '@',
              'A link to a resource related to this object.',
            ],
            '[]',
          ],
          'hooks?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          '+': 'reject',
        },
        'uuid?': [
          'string',
          '@',
          "The repository's immutable id. This can be used as a substitute for the slug segment in URLs. Doing this guarantees your URLs will survive renaming of the repository by its owner, or even transfer of the repository to a different user.",
        ],
        'full_name?': [
          'string',
          '@',
          'The concatenation of the repository owner\'s username and the slugified name, e.g. "evzijst/interruptingcow". This is the same string used in Bitbucket URLs.',
        ],
        'is_private?': 'boolean',
        'parent?': 'RepositorySchema',
        'scm?': "'git'",
        'owner?': 'AccountSchema',
        'name?': 'string',
        'description?': 'string',
        'created_on?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updated_on?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'size?': 'number.integer',
        'language?': 'string',
        'has_issues?': [
          'boolean',
          '@',
          '\nThe issue tracker for this repository is enabled. Issue Tracker\nfeatures are not supported for repositories in workspaces\nadministered through admin.atlassian.com.\n',
        ],
        'has_wiki?': [
          'boolean',
          '@',
          '\nThe wiki for this repository is enabled. Wiki\nfeatures are not supported for repositories in workspaces\nadministered through admin.atlassian.com.\n',
        ],
        'fork_policy?': [
          "'allow_forks' | 'no_public_forks' | 'no_forks'",
          '@',
          '\nControls the rules for forking this repository.\n\n* **allow_forks**: unrestricted forking\n* **no_public_forks**: restrict forking to private forks (forks cannot\n  be made public later)\n* **no_forks**: deny all forking\n',
        ],
        'enforced_signed_commits?': [
          'boolean',
          '@',
          'Whether signed commits are required for this repository:\n\n- true when the workspace is on a Premium plan and enforcement is enabled at the repository, project,\n  or workspace level;\n- otherwise false.',
        ],
        'project?': 'ProjectSchema',
        'mainbranch?': 'BranchSchema',
        '+': 'delete',
      },
      '@',
      'A Bitbucket repository.',
    ],
  ],
  CommitSchema: [
    'BaseCommitSchema',
    '&',
    [
      {
        'repository?': 'RepositorySchema',
        'participants?': ['ParticipantSchema[]', '&', 'unknown[] >= 0'],
        '+': 'delete',
      },
      '@',
      'A repository commit object.',
    ],
  ],
  RefSchema: [
    {
      type: 'string',
      'links?': {
        'self?': [
          { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
          '@',
          'A link to a resource related to this object.',
        ],
        'commits?': [
          { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
          '@',
          'A link to a resource related to this object.',
        ],
        'html?': [
          { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
          '@',
          'A link to a resource related to this object.',
        ],
        '+': 'reject',
      },
      'name?': ['string', '@', 'The name of the ref.'],
      'target?': 'CommitSchema',
      '+': 'delete',
    },
    '@',
    'A ref object, representing a branch or tag in a repository.',
  ],
  BranchSchema: [
    'RefSchema',
    '&',
    [
      {
        'merge_strategies?': [
          [
            "'merge_commit' | 'squash' | 'fast_forward' | 'squash_fast_forward' | 'rebase_fast_forward' | 'rebase_merge'",
            '[]',
          ],
          '@',
          'Available merge strategies for pull requests targeting this branch.',
        ],
        'default_merge_strategy?': [
          'string',
          '@',
          'The default merge strategy for pull requests targeting this branch.',
        ],
        '+': 'delete',
      },
      '@',
      'A branch object, representing a branch in a repository.',
    ],
  ],
})
  .export()
  .CommitSchema.configure({ ref: 'commit' })

export type Commit = typeof CommitSchema.infer

export const RepositorySchema = scope({
  BaseCommitSchema: BaseCommitSchema,
  ParticipantSchema: ParticipantSchema,
  ObjectSchema: ObjectSchema,
  AccountSchema: AccountSchema,
  ProjectSchema: ProjectSchema,
  RepositorySchema: [
    'ObjectSchema',
    '&',
    [
      {
        'links?': {
          'self?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'html?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'avatar?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'pullrequests?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'commits?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'forks?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'watchers?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'downloads?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'clone?': [
            [
              { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
              '@',
              'A link to a resource related to this object.',
            ],
            '[]',
          ],
          'hooks?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          '+': 'reject',
        },
        'uuid?': [
          'string',
          '@',
          "The repository's immutable id. This can be used as a substitute for the slug segment in URLs. Doing this guarantees your URLs will survive renaming of the repository by its owner, or even transfer of the repository to a different user.",
        ],
        'full_name?': [
          'string',
          '@',
          'The concatenation of the repository owner\'s username and the slugified name, e.g. "evzijst/interruptingcow". This is the same string used in Bitbucket URLs.',
        ],
        'is_private?': 'boolean',
        'parent?': 'RepositorySchema',
        'scm?': "'git'",
        'owner?': 'AccountSchema',
        'name?': 'string',
        'description?': 'string',
        'created_on?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updated_on?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'size?': 'number.integer',
        'language?': 'string',
        'has_issues?': [
          'boolean',
          '@',
          '\nThe issue tracker for this repository is enabled. Issue Tracker\nfeatures are not supported for repositories in workspaces\nadministered through admin.atlassian.com.\n',
        ],
        'has_wiki?': [
          'boolean',
          '@',
          '\nThe wiki for this repository is enabled. Wiki\nfeatures are not supported for repositories in workspaces\nadministered through admin.atlassian.com.\n',
        ],
        'fork_policy?': [
          "'allow_forks' | 'no_public_forks' | 'no_forks'",
          '@',
          '\nControls the rules for forking this repository.\n\n* **allow_forks**: unrestricted forking\n* **no_public_forks**: restrict forking to private forks (forks cannot\n  be made public later)\n* **no_forks**: deny all forking\n',
        ],
        'enforced_signed_commits?': [
          'boolean',
          '@',
          'Whether signed commits are required for this repository:\n\n- true when the workspace is on a Premium plan and enforcement is enabled at the repository, project,\n  or workspace level;\n- otherwise false.',
        ],
        'project?': 'ProjectSchema',
        'mainbranch?': 'BranchSchema',
        '+': 'delete',
      },
      '@',
      'A Bitbucket repository.',
    ],
  ],
  CommitSchema: [
    'BaseCommitSchema',
    '&',
    [
      {
        'repository?': 'RepositorySchema',
        'participants?': ['ParticipantSchema[]', '&', 'unknown[] >= 0'],
        '+': 'delete',
      },
      '@',
      'A repository commit object.',
    ],
  ],
  RefSchema: [
    {
      type: 'string',
      'links?': {
        'self?': [
          { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
          '@',
          'A link to a resource related to this object.',
        ],
        'commits?': [
          { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
          '@',
          'A link to a resource related to this object.',
        ],
        'html?': [
          { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
          '@',
          'A link to a resource related to this object.',
        ],
        '+': 'reject',
      },
      'name?': ['string', '@', 'The name of the ref.'],
      'target?': 'CommitSchema',
      '+': 'delete',
    },
    '@',
    'A ref object, representing a branch or tag in a repository.',
  ],
  BranchSchema: [
    'RefSchema',
    '&',
    [
      {
        'merge_strategies?': [
          [
            "'merge_commit' | 'squash' | 'fast_forward' | 'squash_fast_forward' | 'rebase_fast_forward' | 'rebase_merge'",
            '[]',
          ],
          '@',
          'Available merge strategies for pull requests targeting this branch.',
        ],
        'default_merge_strategy?': [
          'string',
          '@',
          'The default merge strategy for pull requests targeting this branch.',
        ],
        '+': 'delete',
      },
      '@',
      'A branch object, representing a branch in a repository.',
    ],
  ],
})
  .export()
  .RepositorySchema.configure({ ref: 'repository' })

export type Repository = typeof RepositorySchema.infer

export const BranchSchema = scope({
  BaseCommitSchema: BaseCommitSchema,
  ParticipantSchema: ParticipantSchema,
  ObjectSchema: ObjectSchema,
  AccountSchema: AccountSchema,
  ProjectSchema: ProjectSchema,
  RepositorySchema: [
    'ObjectSchema',
    '&',
    [
      {
        'links?': {
          'self?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'html?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'avatar?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'pullrequests?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'commits?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'forks?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'watchers?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'downloads?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'clone?': [
            [
              { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
              '@',
              'A link to a resource related to this object.',
            ],
            '[]',
          ],
          'hooks?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          '+': 'reject',
        },
        'uuid?': [
          'string',
          '@',
          "The repository's immutable id. This can be used as a substitute for the slug segment in URLs. Doing this guarantees your URLs will survive renaming of the repository by its owner, or even transfer of the repository to a different user.",
        ],
        'full_name?': [
          'string',
          '@',
          'The concatenation of the repository owner\'s username and the slugified name, e.g. "evzijst/interruptingcow". This is the same string used in Bitbucket URLs.',
        ],
        'is_private?': 'boolean',
        'parent?': 'RepositorySchema',
        'scm?': "'git'",
        'owner?': 'AccountSchema',
        'name?': 'string',
        'description?': 'string',
        'created_on?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updated_on?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'size?': 'number.integer',
        'language?': 'string',
        'has_issues?': [
          'boolean',
          '@',
          '\nThe issue tracker for this repository is enabled. Issue Tracker\nfeatures are not supported for repositories in workspaces\nadministered through admin.atlassian.com.\n',
        ],
        'has_wiki?': [
          'boolean',
          '@',
          '\nThe wiki for this repository is enabled. Wiki\nfeatures are not supported for repositories in workspaces\nadministered through admin.atlassian.com.\n',
        ],
        'fork_policy?': [
          "'allow_forks' | 'no_public_forks' | 'no_forks'",
          '@',
          '\nControls the rules for forking this repository.\n\n* **allow_forks**: unrestricted forking\n* **no_public_forks**: restrict forking to private forks (forks cannot\n  be made public later)\n* **no_forks**: deny all forking\n',
        ],
        'enforced_signed_commits?': [
          'boolean',
          '@',
          'Whether signed commits are required for this repository:\n\n- true when the workspace is on a Premium plan and enforcement is enabled at the repository, project,\n  or workspace level;\n- otherwise false.',
        ],
        'project?': 'ProjectSchema',
        'mainbranch?': 'BranchSchema',
        '+': 'delete',
      },
      '@',
      'A Bitbucket repository.',
    ],
  ],
  CommitSchema: [
    'BaseCommitSchema',
    '&',
    [
      {
        'repository?': 'RepositorySchema',
        'participants?': ['ParticipantSchema[]', '&', 'unknown[] >= 0'],
        '+': 'delete',
      },
      '@',
      'A repository commit object.',
    ],
  ],
  RefSchema: [
    {
      type: 'string',
      'links?': {
        'self?': [
          { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
          '@',
          'A link to a resource related to this object.',
        ],
        'commits?': [
          { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
          '@',
          'A link to a resource related to this object.',
        ],
        'html?': [
          { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
          '@',
          'A link to a resource related to this object.',
        ],
        '+': 'reject',
      },
      'name?': ['string', '@', 'The name of the ref.'],
      'target?': 'CommitSchema',
      '+': 'delete',
    },
    '@',
    'A ref object, representing a branch or tag in a repository.',
  ],
  BranchSchema: [
    'RefSchema',
    '&',
    [
      {
        'merge_strategies?': [
          [
            "'merge_commit' | 'squash' | 'fast_forward' | 'squash_fast_forward' | 'rebase_fast_forward' | 'rebase_merge'",
            '[]',
          ],
          '@',
          'Available merge strategies for pull requests targeting this branch.',
        ],
        'default_merge_strategy?': [
          'string',
          '@',
          'The default merge strategy for pull requests targeting this branch.',
        ],
        '+': 'delete',
      },
      '@',
      'A branch object, representing a branch in a repository.',
    ],
  ],
})
  .export()
  .BranchSchema.configure({ ref: 'branch' })

export type Branch = typeof BranchSchema.infer

export const RefSchema = scope({
  BaseCommitSchema: BaseCommitSchema,
  ParticipantSchema: ParticipantSchema,
  ObjectSchema: ObjectSchema,
  AccountSchema: AccountSchema,
  ProjectSchema: ProjectSchema,
  RepositorySchema: [
    'ObjectSchema',
    '&',
    [
      {
        'links?': {
          'self?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'html?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'avatar?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'pullrequests?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'commits?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'forks?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'watchers?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'downloads?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'clone?': [
            [
              { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
              '@',
              'A link to a resource related to this object.',
            ],
            '[]',
          ],
          'hooks?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          '+': 'reject',
        },
        'uuid?': [
          'string',
          '@',
          "The repository's immutable id. This can be used as a substitute for the slug segment in URLs. Doing this guarantees your URLs will survive renaming of the repository by its owner, or even transfer of the repository to a different user.",
        ],
        'full_name?': [
          'string',
          '@',
          'The concatenation of the repository owner\'s username and the slugified name, e.g. "evzijst/interruptingcow". This is the same string used in Bitbucket URLs.',
        ],
        'is_private?': 'boolean',
        'parent?': 'RepositorySchema',
        'scm?': "'git'",
        'owner?': 'AccountSchema',
        'name?': 'string',
        'description?': 'string',
        'created_on?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updated_on?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'size?': 'number.integer',
        'language?': 'string',
        'has_issues?': [
          'boolean',
          '@',
          '\nThe issue tracker for this repository is enabled. Issue Tracker\nfeatures are not supported for repositories in workspaces\nadministered through admin.atlassian.com.\n',
        ],
        'has_wiki?': [
          'boolean',
          '@',
          '\nThe wiki for this repository is enabled. Wiki\nfeatures are not supported for repositories in workspaces\nadministered through admin.atlassian.com.\n',
        ],
        'fork_policy?': [
          "'allow_forks' | 'no_public_forks' | 'no_forks'",
          '@',
          '\nControls the rules for forking this repository.\n\n* **allow_forks**: unrestricted forking\n* **no_public_forks**: restrict forking to private forks (forks cannot\n  be made public later)\n* **no_forks**: deny all forking\n',
        ],
        'enforced_signed_commits?': [
          'boolean',
          '@',
          'Whether signed commits are required for this repository:\n\n- true when the workspace is on a Premium plan and enforcement is enabled at the repository, project,\n  or workspace level;\n- otherwise false.',
        ],
        'project?': 'ProjectSchema',
        'mainbranch?': 'BranchSchema',
        '+': 'delete',
      },
      '@',
      'A Bitbucket repository.',
    ],
  ],
  CommitSchema: [
    'BaseCommitSchema',
    '&',
    [
      {
        'repository?': 'RepositorySchema',
        'participants?': ['ParticipantSchema[]', '&', 'unknown[] >= 0'],
        '+': 'delete',
      },
      '@',
      'A repository commit object.',
    ],
  ],
  RefSchema: [
    {
      type: 'string',
      'links?': {
        'self?': [
          { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
          '@',
          'A link to a resource related to this object.',
        ],
        'commits?': [
          { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
          '@',
          'A link to a resource related to this object.',
        ],
        'html?': [
          { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
          '@',
          'A link to a resource related to this object.',
        ],
        '+': 'reject',
      },
      'name?': ['string', '@', 'The name of the ref.'],
      'target?': 'CommitSchema',
      '+': 'delete',
    },
    '@',
    'A ref object, representing a branch or tag in a repository.',
  ],
  BranchSchema: [
    'RefSchema',
    '&',
    [
      {
        'merge_strategies?': [
          [
            "'merge_commit' | 'squash' | 'fast_forward' | 'squash_fast_forward' | 'rebase_fast_forward' | 'rebase_merge'",
            '[]',
          ],
          '@',
          'Available merge strategies for pull requests targeting this branch.',
        ],
        'default_merge_strategy?': [
          'string',
          '@',
          'The default merge strategy for pull requests targeting this branch.',
        ],
        '+': 'delete',
      },
      '@',
      'A branch object, representing a branch in a repository.',
    ],
  ],
})
  .export()
  .RefSchema.configure({ ref: 'ref' })

export type Ref = typeof RefSchema.infer

export const DeploymentReleaseSchema = type(ObjectSchema)
  .and(
    type({
      'uuid?': type('string').describe('The UUID identifying the release.'),
      'name?': type('string').describe('The name of the release.'),
      'url?': type('string.url').describe('Link to the pipeline that produced the release.'),
      'commit?': CommitSchema,
      'created_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the release was created.'),
      '+': 'delete',
    }).describe('A Bitbucket Deployment Release.'),
  )
  .configure({ ref: 'deployment_release' })

export type DeploymentRelease = typeof DeploymentReleaseSchema.infer

export const DeploymentStateSchema = type(ObjectSchema)
  .and(
    type({ '+': 'delete' }).describe('The representation of the progress state of a deployment.'),
  )
  .configure({ ref: 'deployment_state' })

export type DeploymentState = typeof DeploymentStateSchema.infer

export const DeploymentSchema = type(ObjectSchema)
  .and(
    type({
      'uuid?': type('string').describe('The UUID identifying the deployment.'),
      'state?': DeploymentStateSchema,
      'environment?': DeploymentEnvironmentSchema,
      'release?': DeploymentReleaseSchema,
      '+': 'delete',
    }).describe('A Bitbucket Deployment.'),
  )
  .configure({ ref: 'deployment' })

export type Deployment = typeof DeploymentSchema.infer

export const DeploymentStateUndeployedSchema = type(DeploymentStateSchema)
  .and(
    type({
      'name?': type("'UNDEPLOYED'").describe('The name of deployment state (UNDEPLOYED).'),
      'trigger_url?': type('string.url').describe('Link to trigger the deployment.'),
      '+': 'delete',
    }).describe('A Bitbucket Deployment UNDEPLOYED deployment state.'),
  )
  .configure({ ref: 'deployment_state_undeployed' })

export type DeploymentStateUndeployed = typeof DeploymentStateUndeployedSchema.infer

export const DeploymentStateInProgressSchema = type(DeploymentStateSchema)
  .and(
    type({
      'name?': type("'IN_PROGRESS'").describe('The name of deployment state (IN_PROGRESS).'),
      'url?': type('string.url').describe('Link to the deployment result.'),
      'deployer?': AccountSchema,
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the deployment was started.'),
      '+': 'delete',
    }).describe('A Bitbucket Deployment IN_PROGRESS deployment state.'),
  )
  .configure({ ref: 'deployment_state_in_progress' })

export type DeploymentStateInProgress = typeof DeploymentStateInProgressSchema.infer

export const DeploymentStateCompletedStatusSchema = type(ObjectSchema)
  .and(type({ '+': 'delete' }).describe('The status of a completed deployment.'))
  .configure({ ref: 'deployment_state_completed_status' })

export type DeploymentStateCompletedStatus = typeof DeploymentStateCompletedStatusSchema.infer

export const DeploymentStateCompletedSchema = type(DeploymentStateSchema)
  .and(
    type({
      'name?': type("'COMPLETED'").describe('The name of deployment state (COMPLETED).'),
      'url?': type('string.url').describe('Link to the deployment result.'),
      'deployer?': AccountSchema,
      'status?': DeploymentStateCompletedStatusSchema,
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the deployment was started.'),
      'completion_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the deployment completed.'),
      '+': 'delete',
    }).describe('A Bitbucket Deployment COMPLETED deployment state.'),
  )
  .configure({ ref: 'deployment_state_completed' })

export type DeploymentStateCompleted = typeof DeploymentStateCompletedSchema.infer

export const DeploymentStateCompletedStatusSuccessfulSchema = type(
  DeploymentStateCompletedStatusSchema,
)
  .and(
    type({
      'name?': type("'SUCCESSFUL'").describe(
        'The name of the completed deployment status (SUCCESSFUL).',
      ),
      '+': 'delete',
    }).describe('A SUCCESSFUL completed deployment status.'),
  )
  .configure({ ref: 'deployment_state_completed_status_successful' })

export type DeploymentStateCompletedStatusSuccessful =
  typeof DeploymentStateCompletedStatusSuccessfulSchema.infer

export const DeploymentStateCompletedStatusFailedSchema = type(DeploymentStateCompletedStatusSchema)
  .and(
    type({
      'name?': type("'FAILED'").describe('The name of the completed deployment status (FAILED).'),
      '+': 'delete',
    }).describe('A FAILED completed deployment status.'),
  )
  .configure({ ref: 'deployment_state_completed_status_failed' })

export type DeploymentStateCompletedStatusFailed =
  typeof DeploymentStateCompletedStatusFailedSchema.infer

export const DeploymentStateCompletedStatusStoppedSchema = type(
  DeploymentStateCompletedStatusSchema,
)
  .and(
    type({
      'name?': type("'STOPPED'").describe('The name of the completed deployment status (STOPPED).'),
      '+': 'delete',
    }).describe('A STOPPED completed deployment status.'),
  )
  .configure({ ref: 'deployment_state_completed_status_stopped' })

export type DeploymentStateCompletedStatusStopped =
  typeof DeploymentStateCompletedStatusStoppedSchema.infer

export const PaginatedDeploymentsSchema = type({
  'page?': type('number.integer').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'values?': type(type(DeploymentSchema).array())
    .and(type('unknown[] >= 0'))
    .describe('The values of the current page.'),
  'size?': type('number.integer').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'pagelen?': type('number.integer').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
})
  .describe('A paged list of deployments')
  .configure({ ref: 'paginated_deployments' })

export type PaginatedDeployments = typeof PaginatedDeploymentsSchema.infer

export const DeploymentVariableSchema = type(ObjectSchema)
  .and(
    type({
      'uuid?': type('string').describe('The UUID identifying the variable.'),
      'key?': type('string').describe('The unique name of the variable.'),
      'value?': type('string').describe(
        'The value of the variable. If the variable is secured, this will be empty.',
      ),
      'secured?': type('boolean').describe(
        'If true, this variable will be treated as secured. The value will never be exposed in the logs or the REST API.',
      ),
      '+': 'delete',
    }).describe('A Pipelines deployment variable.'),
  )
  .configure({ ref: 'deployment_variable' })

export type DeploymentVariable = typeof DeploymentVariableSchema.infer

export const PaginatedDeploymentVariableSchema = type({
  'page?': type('number.integer').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'values?': type(type(DeploymentVariableSchema).array())
    .and(type('unknown[] >= 0'))
    .describe('The values of the current page.'),
  'size?': type('number.integer').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'pagelen?': type('number.integer').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
})
  .describe('A paged list of deployment variables.')
  .configure({ ref: 'paginated_deployment_variable' })

export type PaginatedDeploymentVariable = typeof PaginatedDeploymentVariableSchema.infer

export const ReportDataSchema = type({
  'type?': type(
    "'BOOLEAN' | 'DATE' | 'DURATION' | 'LINK' | 'NUMBER' | 'PERCENTAGE' | 'TEXT'",
  ).describe(
    'The type of data contained in the value field. If not provided, then the value will be detected as a boolean, number or string.',
  ),
  'title?': type('string').describe('A string describing what this data field represents.'),
  'value?': type({}).describe('The value of the data element.'),
})
  .describe('A key-value element that will be displayed along with the report.')
  .configure({ ref: 'report_data' })

export type ReportData = typeof ReportDataSchema.infer

export const ReportSchema = type(ObjectSchema)
  .and(
    type({
      'uuid?': type('string').describe('The UUID that can be used to identify the report.'),
      'title?': type('string').describe('The title of the report.'),
      'details?': type('string').describe('A string to describe the purpose of the report.'),
      'external_id?': type('string').describe(
        "ID of the report provided by the report creator. It can be used to identify the report as an alternative to it's generated uuid. It is not used by Bitbucket, but only by the report creator for updating or deleting this specific report. Needs to be unique.",
      ),
      'reporter?': type('string').describe(
        'A string to describe the tool or company who created the report.',
      ),
      'link?': type('string.url').describe(
        'A URL linking to the results of the report in an external tool.',
      ),
      'remote_link_enabled?': type('boolean').describe(
        'If enabled, a remote link is created in Jira for the work item associated with the commit the report belongs to.',
      ),
      'logo_url?': type('string.url').describe(
        'A URL to the report logo. If none is provided, the default insights logo will be used.',
      ),
      'report_type?': type("'SECURITY' | 'COVERAGE' | 'TEST' | 'BUG'").describe(
        'The type of the report.',
      ),
      'result?': type("'PASSED' | 'FAILED' | 'PENDING'").describe(
        'The state of the report. May be set to PENDING and later updated.',
      ),
      'data?': type(ReportDataSchema)
        .array()
        .describe('An array of data fields to display information on the report. Maximum 10.'),
      'created_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the report was created.'),
      'updated_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the report was updated.'),
      '+': 'delete',
    }).describe('A report for a commit.'),
  )
  .configure({ ref: 'report' })

export type Report = typeof ReportSchema.infer

export const ReportAnnotationSchema = type(ObjectSchema)
  .and(
    type({
      'external_id?': type('string').describe(
        "ID of the annotation provided by the annotation creator. It can be used to identify the annotation as an alternative to it's generated uuid. It is not used by Bitbucket, but only by the annotation creator for updating or deleting this specific annotation. Needs to be unique.",
      ),
      'uuid?': type('string').describe('The UUID that can be used to identify the annotation.'),
      'annotation_type?': type("'VULNERABILITY' | 'CODE_SMELL' | 'BUG'").describe(
        'The type of the report.',
      ),
      'path?': type('string').describe(
        'The path of the file on which this annotation should be placed. This is the path of the file relative to the git repository. If no path is provided, then it will appear in the overview modal on all pull requests where the tip of the branch is the given commit, regardless of which files were modified.',
      ),
      'line?': type('number.integer >= 1').describe(
        'The line number that the annotation should belong to. If no line number is provided, then it will default to 0 and in a pull request it will appear at the top of the file specified by the path field.',
      ),
      'summary?': type('string').describe('The message to display to users.'),
      'details?': type('string').describe(
        'The details to show to users when clicking on the annotation.',
      ),
      'result?': type("'PASSED' | 'FAILED' | 'SKIPPED' | 'IGNORED'").describe(
        'The state of the report. May be set to PENDING and later updated.',
      ),
      'severity?': type("'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'").describe(
        'The severity of the annotation.',
      ),
      'link?': type('string.url').describe('A URL linking to the annotation in an external tool.'),
      'created_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the report was created.'),
      'updated_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the report was updated.'),
      '+': 'delete',
    }).describe('A report for a commit.'),
  )
  .configure({ ref: 'report_annotation' })

export type ReportAnnotation = typeof ReportAnnotationSchema.infer

export const PaginatedReportsSchema = type({
  'page?': type('number.integer').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'values?': type(type(ReportSchema).array())
    .and(type('unknown[] >= 0'))
    .describe('The values of the current page.'),
  'size?': type('number.integer').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'pagelen?': type('number.integer').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
})
  .describe('A paginated list of reports.')
  .configure({ ref: 'paginated_reports' })

export type PaginatedReports = typeof PaginatedReportsSchema.infer

export const PaginatedAnnotationsSchema = type({
  'page?': type('number.integer').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'values?': type(type(ReportAnnotationSchema).array())
    .and(type('unknown[] >= 0'))
    .describe('The values of the current page.'),
  'size?': type('number.integer').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'pagelen?': type('number.integer').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
})
  .describe('A paginated list of annotations.')
  .configure({ ref: 'paginated_annotations' })

export type PaginatedAnnotations = typeof PaginatedAnnotationsSchema.infer

export const PipelinesConfigSchema = type(ObjectSchema)
  .and(
    type({
      'enabled?': type('boolean').describe('Whether Pipelines is enabled for the repository.'),
      'repository?': RepositorySchema,
      '+': 'delete',
    }).describe('The Pipelines configuration for a repository.'),
  )
  .configure({ ref: 'pipelines_config' })

export type PipelinesConfig = typeof PipelinesConfigSchema.infer

export const PipelineTargetSchema = type(ObjectSchema)
  .and(
    type({ '+': 'delete' }).describe('A representation of the target that a pipeline executes on.'),
  )
  .configure({ ref: 'pipeline_target' })

export type PipelineTarget = typeof PipelineTargetSchema.infer

export const PipelineTriggerSchema = type(ObjectSchema)
  .and(type({ '+': 'delete' }).describe('A representation of the trigger used for a pipeline.'))
  .configure({ ref: 'pipeline_trigger' })

export type PipelineTrigger = typeof PipelineTriggerSchema.infer

export const PipelineStateSchema = type(ObjectSchema)
  .and(type({ '+': 'delete' }).describe('The representation of the progress state of a pipeline.'))
  .configure({ ref: 'pipeline_state' })

export type PipelineState = typeof PipelineStateSchema.infer

export const PipelineVariableSchema = type(ObjectSchema)
  .and(
    type({
      'uuid?': type('string').describe('The UUID identifying the variable.'),
      'key?': type('string').describe('The unique name of the variable.'),
      'value?': type('string').describe(
        'The value of the variable. If the variable is secured, this will be empty.',
      ),
      'secured?': type('boolean').describe(
        'If true, this variable will be treated as secured. The value will never be exposed in the logs or the REST API.',
      ),
      '+': 'delete',
    }).describe('A Pipelines variable.'),
  )
  .configure({ ref: 'pipeline_variable' })

export type PipelineVariable = typeof PipelineVariableSchema.infer

export const PipelineConfigurationSourceSchema = type({
  source: type('string').describe('Identifier of the configuration source'),
  uri: type('string.url').describe(
    'Link to the configuration source view or its immediate content',
  ),
})
  .describe('Information about the source of the pipeline configuration')
  .configure({ ref: 'pipeline_configuration_source' })

export type PipelineConfigurationSource = typeof PipelineConfigurationSourceSchema.infer

export const PipelinesLinksSectionHrefSchema = type(ObjectSchema)
  .and(
    type({ 'href?': type('string.url').describe('A link'), '+': 'delete' }).describe(
      'A links section href',
    ),
  )
  .configure({ ref: 'pipelines_links_section_href' })

export type PipelinesLinksSectionHref = typeof PipelinesLinksSectionHrefSchema.infer

export const PipelinesPipelineLinksSchema = type(ObjectSchema)
  .and(
    type({
      'self?': PipelinesLinksSectionHrefSchema,
      'steps?': PipelinesLinksSectionHrefSchema,
      '+': 'delete',
    }).describe('Links section for a Pipeline.'),
  )
  .configure({ ref: 'pipelines_pipeline_links' })

export type PipelinesPipelineLinks = typeof PipelinesPipelineLinksSchema.infer

export const PipelineSchema = type(ObjectSchema)
  .and(
    type({
      'uuid?': type('string').describe('The UUID identifying the pipeline.'),
      'build_number?': type('number.integer').describe('The build number of the pipeline.'),
      'creator?': AccountSchema,
      'repository?': RepositorySchema,
      'target?': PipelineTargetSchema,
      'trigger?': PipelineTriggerSchema,
      'state?': PipelineStateSchema,
      'variables?': type(type(PipelineVariableSchema).array())
        .and(type('unknown[] >= 0'))
        .describe('The variables for the pipeline.'),
      'created_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the pipeline was created.'),
      'completed_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The timestamp when the Pipeline was completed. This is not set if the pipeline is still in progress.',
      ),
      'build_seconds_used?': type('number.integer').describe(
        'The number of build seconds used by this pipeline.',
      ),
      'configuration_sources?': type(type(PipelineConfigurationSourceSchema).array())
        .and(type('unknown[] >= 0'))
        .describe('An ordered list of sources of the pipeline configuration'),
      'links?': PipelinesPipelineLinksSchema,
      '+': 'delete',
    }).describe('A Bitbucket Pipeline. This represents an actual pipeline result.'),
  )
  .configure({ ref: 'pipeline' })

export type Pipeline = typeof PipelineSchema.infer

export const PipelineCacheSchema = type(ObjectSchema)
  .and(
    type({
      'uuid?': type('string').describe('The UUID identifying the pipeline cache.'),
      'pipeline_uuid?': type('string').describe('The UUID of the pipeline that created the cache.'),
      'step_uuid?': type('string').describe('The uuid of the step that created the cache.'),
      'name?': type('string').describe('The name of the cache.'),
      'key_hash?': type('string').describe('The key hash of the cache version.'),
      'path?': type('string').describe('The path where the cache contents were retrieved from.'),
      'file_size_bytes?': type('number.integer').describe(
        'The size of the file containing the archive of the cache.',
      ),
      'created_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the cache was created.'),
      '+': 'delete',
    }).describe('A representation of metadata for a pipeline cache for given repository.'),
  )
  .configure({ ref: 'pipeline_cache' })

export type PipelineCache = typeof PipelineCacheSchema.infer

export const PaginatedPipelineCachesSchema = type({
  'page?': type('number.integer').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'values?': type(type(PipelineCacheSchema).array())
    .and(type('unknown[] >= 0'))
    .describe('The values of the current page.'),
  'size?': type('number.integer').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'pagelen?': type('number.integer').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
})
  .describe('A paged list of pipeline caches')
  .configure({ ref: 'paginated_pipeline_caches' })

export type PaginatedPipelineCaches = typeof PaginatedPipelineCachesSchema.infer

export const PipelineCacheContentUriSchema = type({
  'uri?': type('string.url').describe('The uri for pipeline cache content.'),
})
  .describe('A representation of the location of pipeline cache content.')
  .configure({ ref: 'pipeline_cache_content_uri' })

export type PipelineCacheContentUri = typeof PipelineCacheContentUriSchema.infer

export const PipelineSelectorSchema = type(ObjectSchema)
  .and(
    type({
      'type?': type("'branches' | 'tags' | 'bookmarks' | 'default' | 'custom'").describe(
        'The type of selector.',
      ),
      'pattern?': type('string').describe('The name of the matching pipeline definition.'),
      '+': 'delete',
    }).describe(
      'A representation of the selector that was used to identify the pipeline in the YML file.',
    ),
  )
  .configure({ ref: 'pipeline_selector' })

export type PipelineSelector = typeof PipelineSelectorSchema.infer

export const PipelineRefTargetSchema = type(PipelineTargetSchema)
  .and(
    type({
      'ref_type?': type("'branch' | 'tag' | 'named_branch' | 'bookmark'").describe(
        'The type of reference (branch/tag).',
      ),
      'ref_name?': type('string').describe('The name of the reference.'),
      'commit?': CommitSchema,
      'selector?': PipelineSelectorSchema,
      '+': 'delete',
    }).describe('A Bitbucket Pipelines reference target.'),
  )
  .configure({ ref: 'pipeline_ref_target' })

export type PipelineRefTarget = typeof PipelineRefTargetSchema.infer

export const PipelineCommitTargetSchema = type(PipelineTargetSchema)
  .and(
    type({ 'commit?': CommitSchema, 'selector?': PipelineSelectorSchema, '+': 'delete' }).describe(
      'A Bitbucket Pipelines commit target.',
    ),
  )
  .configure({ ref: 'pipeline_commit_target' })

export type PipelineCommitTarget = typeof PipelineCommitTargetSchema.infer

export const PipelineTriggerPushSchema = type(PipelineTriggerSchema)
  .and(type({ '+': 'delete' }).describe('A Bitbucket Pipelines PUSH trigger.'))
  .configure({ ref: 'pipeline_trigger_push' })

export type PipelineTriggerPush = typeof PipelineTriggerPushSchema.infer

export const PipelineTriggerManualSchema = type(PipelineTriggerSchema)
  .and(type({ '+': 'delete' }).describe('A Bitbucket Pipelines MANUAL trigger.'))
  .configure({ ref: 'pipeline_trigger_manual' })

export type PipelineTriggerManual = typeof PipelineTriggerManualSchema.infer

export const PipelineStatePendingSchema = type(PipelineStateSchema)
  .and(
    type({
      'name?': type("'PENDING'").describe('The name of pipeline state (PENDING).'),
      '+': 'delete',
    }).describe('A Bitbucket Pipelines PENDING pipeline state.'),
  )
  .configure({ ref: 'pipeline_state_pending' })

export type PipelineStatePending = typeof PipelineStatePendingSchema.infer

export const PipelineStateInProgressStageSchema = type(ObjectSchema)
  .and(type({ '+': 'delete' }).describe('A result of an in progress pipeline state.'))
  .configure({ ref: 'pipeline_state_in_progress_stage' })

export type PipelineStateInProgressStage = typeof PipelineStateInProgressStageSchema.infer

export const PipelineStateInProgressSchema = type(PipelineStateSchema)
  .and(
    type({
      'name?': type("'IN_PROGRESS'").describe('The name of pipeline state (IN_PROGRESS).'),
      'stage?': PipelineStateInProgressStageSchema,
      '+': 'delete',
    }).describe('A Bitbucket Pipelines IN_PROGRESS pipeline state.'),
  )
  .configure({ ref: 'pipeline_state_in_progress' })

export type PipelineStateInProgress = typeof PipelineStateInProgressSchema.infer

export const PipelineStateInProgressRunningSchema = type(PipelineStateInProgressStageSchema)
  .and(
    type({
      'name?': type("'RUNNING'").describe('The name of the stage (RUNNING)'),
      '+': 'delete',
    }).describe('A Bitbucket Pipelines RUNNING stage of a pipeline that is in progress.'),
  )
  .configure({ ref: 'pipeline_state_in_progress_running' })

export type PipelineStateInProgressRunning = typeof PipelineStateInProgressRunningSchema.infer

export const PipelineStateInProgressPausedSchema = type(PipelineStateInProgressStageSchema)
  .and(
    type({
      'name?': type("'PAUSED'").describe('The name of the stage (PAUSED)'),
      '+': 'delete',
    }).describe('A Bitbucket Pipelines PAUSED stage of a pipeline that is in progress.'),
  )
  .configure({ ref: 'pipeline_state_in_progress_paused' })

export type PipelineStateInProgressPaused = typeof PipelineStateInProgressPausedSchema.infer

export const PipelineStateCompletedResultSchema = type(ObjectSchema)
  .and(type({ '+': 'delete' }).describe('A result of a completed pipeline state.'))
  .configure({ ref: 'pipeline_state_completed_result' })

export type PipelineStateCompletedResult = typeof PipelineStateCompletedResultSchema.infer

export const PipelineStateCompletedSchema = type(PipelineStateSchema)
  .and(
    type({
      'name?': type("'COMPLETED'").describe('The name of pipeline state (COMPLETED).'),
      'result?': PipelineStateCompletedResultSchema,
      '+': 'delete',
    }).describe('A Bitbucket Pipelines COMPLETED pipeline state.'),
  )
  .configure({ ref: 'pipeline_state_completed' })

export type PipelineStateCompleted = typeof PipelineStateCompletedSchema.infer

export const PipelineErrorSchema = type(ObjectSchema)
  .and(
    type({
      'key?': type('string').describe('The error key.'),
      'message?': type('string').describe('The error message.'),
      '+': 'delete',
    }).describe('An error causing a pipeline failure.'),
  )
  .configure({ ref: 'pipeline_error' })

export type PipelineError = typeof PipelineErrorSchema.infer

export const PipelineStateCompletedErrorSchema = type(PipelineStateCompletedResultSchema)
  .and(
    type({
      'name?': type("'ERROR'").describe('The name of the result (ERROR)'),
      'error?': PipelineErrorSchema,
      '+': 'delete',
    }).describe('A Bitbucket Pipelines ERROR pipeline result.'),
  )
  .configure({ ref: 'pipeline_state_completed_error' })

export type PipelineStateCompletedError = typeof PipelineStateCompletedErrorSchema.infer

export const PipelineStateCompletedFailedSchema = type(PipelineStateCompletedResultSchema)
  .and(
    type({
      'name?': type("'FAILED'").describe('The name of the failed result (FAILED).'),
      '+': 'delete',
    }).describe('A Bitbucket Pipelines FAILED pipeline result.'),
  )
  .configure({ ref: 'pipeline_state_completed_failed' })

export type PipelineStateCompletedFailed = typeof PipelineStateCompletedFailedSchema.infer

export const PipelineStateCompletedStoppedSchema = type(PipelineStateCompletedResultSchema)
  .and(
    type({
      'name?': type("'STOPPED'").describe('The name of the stopped result (STOPPED).'),
      '+': 'delete',
    }).describe('A Bitbucket Pipelines STOPPED pipeline result.'),
  )
  .configure({ ref: 'pipeline_state_completed_stopped' })

export type PipelineStateCompletedStopped = typeof PipelineStateCompletedStoppedSchema.infer

export const PipelineStateCompletedExpiredSchema = type(PipelineStateCompletedResultSchema)
  .and(
    type({
      'name?': type("'EXPIRED'").describe('The name of the stopped result (EXPIRED).'),
      '+': 'delete',
    }).describe('A Bitbucket Pipelines EXPIRED pipeline result.'),
  )
  .configure({ ref: 'pipeline_state_completed_expired' })

export type PipelineStateCompletedExpired = typeof PipelineStateCompletedExpiredSchema.infer

export const PipelineStateCompletedSuccessfulSchema = type(PipelineStateCompletedResultSchema)
  .and(
    type({
      'name?': type("'SUCCESSFUL'").describe('The name of the successful result (SUCCESSFUL).'),
      '+': 'delete',
    }).describe('A Bitbucket Pipelines SUCCESSFUL pipeline result.'),
  )
  .configure({ ref: 'pipeline_state_completed_successful' })

export type PipelineStateCompletedSuccessful = typeof PipelineStateCompletedSuccessfulSchema.infer

export const PipelineSshPublicKeySchema = type(ObjectSchema)
  .and(
    type({
      'key_type?': type('string').describe('The type of the public key.'),
      'key?': type('string').describe('The base64 encoded public key.'),
      'md5_fingerprint?': type('string').describe('The MD5 fingerprint of the public key.'),
      'sha256_fingerprint?': type('string').describe('The SHA-256 fingerprint of the public key.'),
      '+': 'delete',
    }).describe('A Pipelines known host public key.'),
  )
  .configure({ ref: 'pipeline_ssh_public_key' })

export type PipelineSshPublicKey = typeof PipelineSshPublicKeySchema.infer

export const PipelineKnownHostSchema = type(ObjectSchema)
  .and(
    type({
      'uuid?': type('string').describe('The UUID identifying the known host.'),
      'hostname?': type('string').describe('The hostname of the known host.'),
      'public_key?': PipelineSshPublicKeySchema,
      '+': 'delete',
    }).describe('A Pipelines known host.'),
  )
  .configure({ ref: 'pipeline_known_host' })

export type PipelineKnownHost = typeof PipelineKnownHostSchema.infer

export const PipelineSshKeyPairSchema = type(ObjectSchema)
  .and(
    type({
      'private_key?': type('string').describe(
        'The SSH private key. This value will be empty when retrieving the SSH key pair.',
      ),
      'public_key?': type('string').describe('The SSH public key.'),
      '+': 'delete',
    }).describe('A Pipelines SSH key pair.'),
  )
  .configure({ ref: 'pipeline_ssh_key_pair' })

export type PipelineSshKeyPair = typeof PipelineSshKeyPairSchema.infer

export const PipelineScheduleSchema = type(ObjectSchema)
  .and(
    type({
      'uuid?': type('string').describe('The UUID identifying the schedule.'),
      'enabled?': type('boolean').describe('Whether the schedule is enabled.'),
      'target?': PipelineRefTargetSchema,
      'cron_pattern?': type('string').describe(
        'The cron expression with second precision (7 fields) that the schedule applies. For example, for expression: 0 0 12 * * ? *, will execute at 12pm UTC every day.',
      ),
      'created_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the schedule was created.'),
      'updated_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the schedule was updated.'),
      '+': 'delete',
    }).describe('A Pipelines schedule.'),
  )
  .configure({ ref: 'pipeline_schedule' })

export type PipelineSchedule = typeof PipelineScheduleSchema.infer

export const PipelineSchedulePostRequestBodySchema = type(ObjectSchema)
  .and(
    type({
      target: type({
        selector: PipelineSelectorSchema,
        ref_name: type('string').describe('The name of the reference.'),
        ref_type: type("'branch'").describe('The type of reference (branch only).'),
      }).describe('The target on which the schedule will be executed.'),
      'enabled?': type('boolean').describe('Whether the schedule is enabled.'),
      cron_pattern: type('string').describe(
        'The cron expression with second precision (7 fields) that the schedule applies. For example, for expression: 0 0 12 * * ? *, will execute at 12pm UTC every day.',
      ),
      '+': 'delete',
    }),
  )
  .configure({ ref: 'pipeline_schedule_post_request_body' })

export type PipelineSchedulePostRequestBody = typeof PipelineSchedulePostRequestBodySchema.infer

export const PipelineSchedulePutRequestBodySchema = type(ObjectSchema)
  .and(
    type({
      'enabled?': type('boolean').describe('Whether the schedule is enabled.'),
      '+': 'delete',
    }),
  )
  .configure({ ref: 'pipeline_schedule_put_request_body' })

export type PipelineSchedulePutRequestBody = typeof PipelineSchedulePutRequestBodySchema.infer

export const PaginatedPipelineSchedulesSchema = type({
  'page?': type('number.integer').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'values?': type(type(PipelineScheduleSchema).array())
    .and(type('unknown[] >= 0'))
    .describe('The values of the current page.'),
  'size?': type('number.integer').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'pagelen?': type('number.integer').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
})
  .describe('A paged list of schedules')
  .configure({ ref: 'paginated_pipeline_schedules' })

export type PaginatedPipelineSchedules = typeof PaginatedPipelineSchedulesSchema.infer

export const PipelineScheduleExecutionSchema = type(ObjectSchema)
  .and(type({ '+': 'delete' }).describe('A Pipelines schedule execution.'))
  .configure({ ref: 'pipeline_schedule_execution' })

export type PipelineScheduleExecution = typeof PipelineScheduleExecutionSchema.infer

export const PipelineScheduleExecutionExecutedSchema = type(PipelineScheduleExecutionSchema)
  .and(
    type({ 'pipeline?': PipelineSchema, '+': 'delete' }).describe(
      'A Pipelines executed schedule execution.',
    ),
  )
  .configure({ ref: 'pipeline_schedule_execution_executed' })

export type PipelineScheduleExecutionExecuted = typeof PipelineScheduleExecutionExecutedSchema.infer

export const PipelineScheduleExecutionErroredSchema = type(PipelineScheduleExecutionSchema)
  .and(
    type({ 'error?': PipelineErrorSchema, '+': 'delete' }).describe(
      'A Pipelines schedule execution that failed to be executed.',
    ),
  )
  .configure({ ref: 'pipeline_schedule_execution_errored' })

export type PipelineScheduleExecutionErrored = typeof PipelineScheduleExecutionErroredSchema.infer

export const PaginatedPipelineScheduleExecutionsSchema = type({
  'page?': type('number.integer').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'values?': type(type(PipelineScheduleExecutionSchema).array())
    .and(type('unknown[] >= 0'))
    .describe('The values of the current page.'),
  'size?': type('number.integer').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'pagelen?': type('number.integer').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
})
  .describe('A paged list of the executions of a schedule.')
  .configure({ ref: 'paginated_pipeline_schedule_executions' })

export type PaginatedPipelineScheduleExecutions =
  typeof PaginatedPipelineScheduleExecutionsSchema.infer

export const PipelineBuildNumberSchema = type(ObjectSchema)
  .and(
    type({
      'next?': type('number.integer').describe(
        'The next number that will be used as build number.',
      ),
      '+': 'delete',
    }).describe('A Pipelines build number.'),
  )
  .configure({ ref: 'pipeline_build_number' })

export type PipelineBuildNumber = typeof PipelineBuildNumberSchema.infer

export const PipelineStepStateSchema = type(ObjectSchema)
  .and(
    type({ '+': 'delete' }).describe(
      'The representation of the progress state of a pipeline step.',
    ),
  )
  .configure({ ref: 'pipeline_step_state' })

export type PipelineStepState = typeof PipelineStepStateSchema.infer

export const PipelineImageSchema = type({
  'name?': type('string').describe(
    'The name of the image. If the image is hosted on DockerHub the short name can be used, otherwise the fully qualified name is required here.',
  ),
  'username?': type('string').describe(
    'The username needed to authenticate with the Docker registry. Only required when using a private Docker image.',
  ),
  'password?': type('string').describe(
    'The password needed to authenticate with the Docker registry. Only required when using a private Docker image.',
  ),
  'email?': type('string').describe(
    'The email needed to authenticate with the Docker registry. Only required when using a private Docker image.',
  ),
})
  .describe(
    'The definition of a Docker image that can be used for a Bitbucket Pipelines step execution context.',
  )
  .configure({ ref: 'pipeline_image' })

export type PipelineImage = typeof PipelineImageSchema.infer

export const PipelineCommandSchema = type({
  'name?': type('string').describe('The name of the command.'),
  'command?': type('string').describe('The executable command.'),
})
  .describe('An executable pipeline command.')
  .configure({ ref: 'pipeline_command' })

export type PipelineCommand = typeof PipelineCommandSchema.infer

export const PipelineStepSchema = type(ObjectSchema)
  .and(
    type({
      'uuid?': type('string').describe('The UUID identifying the step.'),
      'started_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "The timestamp when the step execution was started. This is not set when the step hasn't executed yet.",
      ),
      'completed_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The timestamp when the step execution was completed. This is not set if the step is still in progress.',
      ),
      'state?': PipelineStepStateSchema,
      'image?': PipelineImageSchema,
      'setup_commands?': type(PipelineCommandSchema)
        .array()
        .describe(
          'The list of commands that are executed as part of the setup phase of the build. These commands are executed outside the build container.',
        ),
      'script_commands?': type(PipelineCommandSchema)
        .array()
        .describe(
          'The list of build commands. These commands are executed in the build container.',
        ),
      '+': 'delete',
    }).describe(
      'A step of a Bitbucket pipeline. This represents the actual result of the step execution.',
    ),
  )
  .configure({ ref: 'pipeline_step' })

export type PipelineStep = typeof PipelineStepSchema.infer

export const PipelineStepStatePendingSchema = type(PipelineStepStateSchema)
  .and(
    type({
      'name?': type("'PENDING'").describe('The name of pipeline step state (PENDING).'),
      '+': 'delete',
    }).describe('A Bitbucket Pipelines PENDING pipeline step state.'),
  )
  .configure({ ref: 'pipeline_step_state_pending' })

export type PipelineStepStatePending = typeof PipelineStepStatePendingSchema.infer

export const PipelineStepStateReadySchema = type(PipelineStepStateSchema)
  .and(
    type({
      'name?': type("'READY'").describe('The name of pipeline step state (READY).'),
      '+': 'delete',
    }).describe('A Bitbucket Pipelines READY pipeline step state.'),
  )
  .configure({ ref: 'pipeline_step_state_ready' })

export type PipelineStepStateReady = typeof PipelineStepStateReadySchema.infer

export const PipelineStepStateInProgressSchema = type(PipelineStepStateSchema)
  .and(
    type({
      'name?': type("'IN_PROGRESS'").describe('The name of pipeline step state (IN_PROGRESS).'),
      '+': 'delete',
    }).describe('A Bitbucket Pipelines IN_PROGRESS pipeline step state.'),
  )
  .configure({ ref: 'pipeline_step_state_in_progress' })

export type PipelineStepStateInProgress = typeof PipelineStepStateInProgressSchema.infer

export const PipelineStepStateCompletedResultSchema = type(ObjectSchema)
  .and(type({ '+': 'delete' }).describe('A result of a completed pipeline step state.'))
  .configure({ ref: 'pipeline_step_state_completed_result' })

export type PipelineStepStateCompletedResult = typeof PipelineStepStateCompletedResultSchema.infer

export const PipelineStepStateCompletedSchema = type(PipelineStepStateSchema)
  .and(
    type({
      'name?': type("'COMPLETED'").describe('The name of pipeline step state (COMPLETED).'),
      'result?': PipelineStepStateCompletedResultSchema,
      '+': 'delete',
    }).describe('A Bitbucket Pipelines COMPLETED pipeline step state.'),
  )
  .configure({ ref: 'pipeline_step_state_completed' })

export type PipelineStepStateCompleted = typeof PipelineStepStateCompletedSchema.infer

export const PipelineStepErrorSchema = type(ObjectSchema)
  .and(
    type({
      'key?': type('string').describe('The error key.'),
      'message?': type('string').describe('The error message.'),
      '+': 'delete',
    }).describe('An error causing a step failure.'),
  )
  .configure({ ref: 'pipeline_step_error' })

export type PipelineStepError = typeof PipelineStepErrorSchema.infer

export const PipelineStepStateCompletedErrorSchema = type(PipelineStepStateCompletedResultSchema)
  .and(
    type({
      'name?': type("'ERROR'").describe('The name of the result (ERROR)'),
      'error?': PipelineStepErrorSchema,
      '+': 'delete',
    }).describe('A Bitbucket Pipelines ERROR pipeline step result.'),
  )
  .configure({ ref: 'pipeline_step_state_completed_error' })

export type PipelineStepStateCompletedError = typeof PipelineStepStateCompletedErrorSchema.infer

export const PipelineStepStateCompletedFailedSchema = type(PipelineStepStateCompletedResultSchema)
  .and(
    type({
      'name?': type("'FAILED'").describe('The name of the result (FAILED)'),
      '+': 'delete',
    }).describe('A Bitbucket Pipelines FAILED pipeline step result.'),
  )
  .configure({ ref: 'pipeline_step_state_completed_failed' })

export type PipelineStepStateCompletedFailed = typeof PipelineStepStateCompletedFailedSchema.infer

export const PipelineStepStateCompletedStoppedSchema = type(PipelineStepStateCompletedResultSchema)
  .and(
    type({
      'name?': type("'STOPPED'").describe('The name of the result (STOPPED)'),
      '+': 'delete',
    }).describe('A Bitbucket Pipelines STOPPED pipeline step result.'),
  )
  .configure({ ref: 'pipeline_step_state_completed_stopped' })

export type PipelineStepStateCompletedStopped = typeof PipelineStepStateCompletedStoppedSchema.infer

export const PipelineStepStateCompletedNotRunSchema = type(PipelineStepStateCompletedResultSchema)
  .and(
    type({
      'name?': type("'NOT_RUN'").describe('The name of the result (NOT_RUN)'),
      '+': 'delete',
    }).describe('A Bitbucket Pipelines NOT_RUN pipeline step result.'),
  )
  .configure({ ref: 'pipeline_step_state_completed_not_run' })

export type PipelineStepStateCompletedNotRun = typeof PipelineStepStateCompletedNotRunSchema.infer

export const PipelineStepStateCompletedExpiredSchema = type(PipelineStepStateCompletedResultSchema)
  .and(
    type({
      'name?': type("'EXPIRED'").describe('The name of the result (EXPIRED)'),
      '+': 'delete',
    }).describe('A Bitbucket Pipelines EXPIRED pipeline step result.'),
  )
  .configure({ ref: 'pipeline_step_state_completed_expired' })

export type PipelineStepStateCompletedExpired = typeof PipelineStepStateCompletedExpiredSchema.infer

export const PipelineStepStateCompletedSuccessfulSchema = type(
  PipelineStepStateCompletedResultSchema,
)
  .and(
    type({
      'name?': type("'SUCCESSFUL'").describe('The name of the result (SUCCESSFUL)'),
      '+': 'delete',
    }).describe('A Bitbucket Pipelines SUCCESSFUL pipeline step result.'),
  )
  .configure({ ref: 'pipeline_step_state_completed_successful' })

export type PipelineStepStateCompletedSuccessful =
  typeof PipelineStepStateCompletedSuccessfulSchema.infer

export const PaginatedPipelinesSchema = type({
  'page?': type('number.integer').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'values?': type(type(PipelineSchema).array())
    .and(type('unknown[] >= 0'))
    .describe('The values of the current page.'),
  'size?': type('number.integer').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'pagelen?': type('number.integer').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
})
  .describe('A paged list of pipelines')
  .configure({ ref: 'paginated_pipelines' })

export type PaginatedPipelines = typeof PaginatedPipelinesSchema.infer

export const PaginatedPipelineKnownHostsSchema = type({
  'page?': type('number.integer').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'values?': type(type(PipelineKnownHostSchema).array())
    .and(type('unknown[] >= 0'))
    .describe('The values of the current page.'),
  'size?': type('number.integer').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'pagelen?': type('number.integer').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
})
  .describe('A paged list of known hosts.')
  .configure({ ref: 'paginated_pipeline_known_hosts' })

export type PaginatedPipelineKnownHosts = typeof PaginatedPipelineKnownHostsSchema.infer

export const PaginatedPipelineVariablesSchema = type({
  'page?': type('number.integer').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'values?': type(type(PipelineVariableSchema).array())
    .and(type('unknown[] >= 0'))
    .describe('The values of the current page.'),
  'size?': type('number.integer').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'pagelen?': type('number.integer').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
})
  .describe('A paged list of variables.')
  .configure({ ref: 'paginated_pipeline_variables' })

export type PaginatedPipelineVariables = typeof PaginatedPipelineVariablesSchema.infer

export const PaginatedPipelineStepsSchema = type({
  'page?': type('number.integer').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'values?': type(type(PipelineStepSchema).array())
    .and(type('unknown[] >= 0'))
    .describe('The values of the current page.'),
  'size?': type('number.integer').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'pagelen?': type('number.integer').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
})
  .describe('A paged list of pipeline steps.')
  .configure({ ref: 'paginated_pipeline_steps' })

export type PaginatedPipelineSteps = typeof PaginatedPipelineStepsSchema.infer

export const PipelineRunnerVersionSchema = type(ObjectSchema)
  .and(
    type({
      'version?': type('string').describe('The currently installed version of the runner.'),
      'current?': type('string').describe('The current recommended version of the runner.'),
      '+': 'delete',
    }).describe('Version information for a runner.'),
  )
  .configure({ ref: 'pipeline_runner_version' })

export type PipelineRunnerVersion = typeof PipelineRunnerVersionSchema.infer

export const PipelineRunnerStateSchema = type(ObjectSchema)
  .and(
    type({
      'status?': type(
        "'UNREGISTERED' | 'ONLINE' | 'OFFLINE' | 'DISABLED' | 'ENABLED' | 'UNHEALTHY'",
      ).describe('The current status of the runner.'),
      'version?': PipelineRunnerVersionSchema,
      'updated_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the runner state was last updated.'),
      'cordoned?': type('boolean').describe(
        'Whether the runner is cordoned (prevented from accepting new steps).',
      ),
      '+': 'delete',
    }).describe('The state information of a runner.'),
  )
  .configure({ ref: 'pipeline_runner_state' })

export type PipelineRunnerState = typeof PipelineRunnerStateSchema.infer

export const PipelineRunnerOauthClientSchema = type(ObjectSchema)
  .and(
    type({
      'id?': type('string').describe('The OAuth client ID.'),
      'secret?': type('string').describe(
        'The OAuth client secret. This is an optional element that is only provided once.',
      ),
      'token_endpoint?': type('string.url').describe('The OAuth token endpoint URL.'),
      'audience?': type('string').describe('The intended audience for the OAuth token.'),
      '+': 'delete',
    }).describe('OAuth client configuration for runner authentication.'),
  )
  .configure({ ref: 'pipeline_runner_oauth_client' })

export type PipelineRunnerOauthClient = typeof PipelineRunnerOauthClientSchema.infer

export const PipelineRunnerSchema = type(ObjectSchema)
  .and(
    type({
      'uuid?': type('string').describe('The UUID identifying the runner.'),
      'name?': type('string').describe('The name of the runner.'),
      'labels?': type('string[]').describe(
        'Labels assigned to the runner for identification and routing.',
      ),
      'state?': PipelineRunnerStateSchema,
      'created_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the runner was created.'),
      'updated_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the runner was last updated.'),
      'oauth_client?': PipelineRunnerOauthClientSchema,
      '+': 'delete',
    }).describe('A Bitbucket Pipelines runner for self-hosted builds.'),
  )
  .configure({ ref: 'pipeline_runner' })

export type PipelineRunner = typeof PipelineRunnerSchema.infer

export const PaginatedPipelineRunnersSchema = type({
  'page?': type('number.integer').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'values?': type(type(PipelineRunnerSchema).array())
    .and(type('unknown[] >= 0'))
    .describe('The values of the current page.'),
  'size?': type('number.integer').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'pagelen?': type('number.integer').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
})
  .describe('A paged list of runners.')
  .configure({ ref: 'paginated_pipeline_runners' })

export type PaginatedPipelineRunners = typeof PaginatedPipelineRunnersSchema.infer

export const MergeQueueSchema = type(ObjectSchema)
  .and(
    type({
      uuid: type('string').describe('The merge queue UUID.'),
      name: type('string').describe('The merge queue name.'),
      state: type('string').describe(
        'The configuration state returned by the merge queue service. Known values are `ACTIVE`, `PAUSED`, `DRAINING`, `SUSPENDED`, `INACTIVE`, and `UNKNOWN`. `ACTIVE` accepts entries; `PAUSED` accepts entries but pauses landing; `DRAINING` and `SUSPENDED` block entry; `INACTIVE` does not require queueing. Unknown values are returned unchanged and follow the existing queue behavior: only `DRAINING` and `SUSPENDED` block entry.',
      ),
      '+': 'delete',
    }).describe('Identity and state of the merge queue configured for the destination branch.'),
  )
  .configure({ ref: 'merge_queue' })

export type MergeQueue = typeof MergeQueueSchema.infer

export const MergeQueueReferenceSchema = type({ 'type?': "'merge_queue'", 'uuid?': 'string.uuid' })
  .describe('A reference to the merge queue holding a pullrequest.')
  .configure({ ref: 'merge_queue_reference' })

export type MergeQueueReference = typeof MergeQueueReferenceSchema.infer

export const PaginatedMergeQueuesSchema = type({
  'page?': 'number.integer',
  'size?': 'number.integer',
  'pagelen?': 'number.integer',
  'values?': type(MergeQueueSchema).array(),
}).configure({ ref: 'paginated_merge_queues' })

export type PaginatedMergeQueues = typeof PaginatedMergeQueuesSchema.infer

export const PullrequestEndpointSchema = type({
  'repository?': RepositorySchema,
  'branch?': type({
    'name?': 'string',
    'merge_strategies?': type(
      "'merge_commit' | 'squash' | 'fast_forward' | 'squash_fast_forward' | 'rebase_fast_forward' | 'rebase_merge'",
    )
      .array()
      .describe(
        'Available merge strategies, when this endpoint is the destination of the pull request.',
      ),
    'default_merge_strategy?': type('string').describe(
      'The default merge strategy, when this endpoint is the destination of the pull request.',
    ),
    '+': 'reject',
  }),
  'commit?': type({ 'hash?': type('string').and(/[0-9a-f]{7,}?/), '+': 'reject' }),
  '+': 'reject',
}).configure({ ref: 'pullrequest_endpoint' })

export type PullrequestEndpoint = typeof PullrequestEndpointSchema.infer

export const PullrequestSchema = type(ObjectSchema)
  .and(
    type({
      'links?': type({
        'self?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'html?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'commits?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'approve?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'diff?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'diffstat?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'comments?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'activity?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'merge?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'decline?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'mergeability_checks?': type({
          'href?': 'string.url',
          'name?': 'string',
          '+': 'reject',
        }).describe('A link to a resource related to this object.'),
        '+': 'reject',
      }),
      'id?': type('number.integer').describe(
        "The pull request's unique ID. Note that pull request IDs are only unique within their associated repository.",
      ),
      'title?': type('string').describe('Title of the pull request.'),
      'rendered?': type({
        'title?': type({
          'raw?': type('string').describe('The text as it was typed by a user.'),
          'markup?': type("'markdown' | 'creole' | 'plaintext'").describe(
            'The type of markup language the raw content is to be interpreted in.',
          ),
          'html?': type('string').describe("The user's content rendered as HTML."),
          '+': 'reject',
        }),
        'description?': type({
          'raw?': type('string').describe('The text as it was typed by a user.'),
          'markup?': type("'markdown' | 'creole' | 'plaintext'").describe(
            'The type of markup language the raw content is to be interpreted in.',
          ),
          'html?': type('string').describe("The user's content rendered as HTML."),
          '+': 'reject',
        }),
        'reason?': type({
          'raw?': type('string').describe('The text as it was typed by a user.'),
          'markup?': type("'markdown' | 'creole' | 'plaintext'").describe(
            'The type of markup language the raw content is to be interpreted in.',
          ),
          'html?': type('string').describe("The user's content rendered as HTML."),
          '+': 'reject',
        }),
        '+': 'reject',
      }).describe(
        'User provided pull request text, interpreted in a markup language and rendered in HTML',
      ),
      'summary?': type({
        'raw?': type('string').describe('The text as it was typed by a user.'),
        'markup?': type("'markdown' | 'creole' | 'plaintext'").describe(
          'The type of markup language the raw content is to be interpreted in.',
        ),
        'html?': type('string').describe("The user's content rendered as HTML."),
        '+': 'reject',
      }),
      'state?': type("'OPEN' | 'MERGED' | 'DECLINED' | 'SUPERSEDED'").describe(
        "The pull request's current status.",
      ),
      'author?': AccountSchema,
      'source?': PullrequestEndpointSchema,
      'destination?': PullrequestEndpointSchema,
      'merge_commit?': type({ 'hash?': type('string').and(/[0-9a-f]{7,}?/), '+': 'reject' }),
      'comment_count?': type('number.integer >= 0').describe(
        'The number of comments for a specific pull request.',
      ),
      'task_count?': type('number.integer >= 0').describe(
        'The number of open tasks for a specific pull request.',
      ),
      'close_source_branch?': type('boolean').describe(
        'A boolean flag indicating if merging the pull request closes the source branch.',
      ),
      'closed_by?': AccountSchema,
      'reason?': type('string').describe(
        'Explains why a pull request was declined. This field is only applicable to pull requests in rejected state.',
      ),
      'created_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The ISO8601 timestamp the request was created.'),
      'updated_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The ISO8601 timestamp the request was last updated.'),
      'reviewers?': type(AccountSchema)
        .array()
        .describe(
          "The list of users that were added as reviewers on this pull request when it was created. For performance reasons, the API only includes this list on a pull request's `self` URL.",
        ),
      'participants?': type(ParticipantSchema)
        .array()
        .describe(
          "        The list of users that are collaborating on this pull request.\n        Collaborators are user that:\n\n        * are added to the pull request as a reviewer (part of the reviewers\n          list)\n        * are not explicit reviewers, but have commented on the pull request\n        * are not explicit reviewers, but have approved the pull request\n\n        Each user is wrapped in an object that indicates the user's role and\n        whether they have approved the pull request. For performance reasons,\n        the API only returns this list when an API requests a pull request by\n        id.\n        ",
        ),
      'draft?': type('boolean').describe(
        'A boolean flag indicating whether the pull request is a draft.',
      ),
      'queued?': type('boolean').describe(
        'A boolean flag indicating whether the pull request is queued',
      ),
      '+': 'delete',
    }).describe('A pull request object.'),
  )
  .configure({ ref: 'pullrequest' })

export type Pullrequest = typeof PullrequestSchema.infer

export const MergeQueuePullrequestSchema = type({
  'type?': "'queued_pullrequest'",
  'status?':
    "'QUEUED' | 'PROCESSING' | 'AWAITING_MERGE' | 'MERGE_IN_PROGRESS' | 'REMOVING' | 'UNKNOWN'",
  'rank?': type('number.integer').describe(
    'The one-based position of the pullrequest in the merge queue.',
  ),
  'queued_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_activity_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'merge_queue?': MergeQueueReferenceSchema,
  'pipeline?': PipelineSchema,
  'pullrequest?': PullrequestSchema,
})
  .describe('The pullrequest object in a merge queue.')
  .configure({ ref: 'merge_queue_pullrequest' })

export type MergeQueuePullrequest = typeof MergeQueuePullrequestSchema.infer

export const PaginatedMergeQueuePullrequestsSchema = type({
  'page?': 'number.integer',
  'size?': 'number.integer',
  'pagelen?': 'number.integer',
  'values?': type(MergeQueuePullrequestSchema).array(),
}).configure({ ref: 'paginated_merge_queue_pullrequests' })

export type PaginatedMergeQueuePullrequests = typeof PaginatedMergeQueuePullrequestsSchema.infer

export const PaginatedPullrequestsSchema = type({
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'values?': type(type(PullrequestSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of pullrequests.')
  .configure({ ref: 'paginated_pullrequests' })

export type PaginatedPullrequests = typeof PaginatedPullrequestsSchema.infer

export const BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchemaSchema = type({
  permission: "'read' | 'write' | 'create-repo' | 'admin'",
  '+': 'reject',
}).configure({ ref: 'bitbucket.apps.permissions.serializers.ProjectPermissionUpdateSchema' })

export type BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchema =
  typeof BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchemaSchema.infer

export const BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchemaSchema = type({
  permission: "'read' | 'write' | 'admin'",
  '+': 'reject',
}).configure({ ref: 'bitbucket.apps.permissions.serializers.RepoPermissionUpdateSchema' })

export type BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchema =
  typeof BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchemaSchema.infer

export const PullrequestMergeabilityCheckSchema = type({
  type: "'pullrequest_state_check' | 'current_user_permission_check' | 'git_mergeability_check' | 'standard_merge_check' | 'custom_pre_merge_check' | 'custom_on_merge_check' | 'merge_queue_check'",
  status: type("'PASSED' | 'FAILED' | 'PENDING' | 'SKIPPED' | 'UNKNOWN'").describe(
    'Whether this check passed. `UNKNOWN` means the check could not be evaluated; it does not establish that the pull request is mergeable.',
  ),
  required: type('boolean').describe(
    'Whether this check must pass for the pull request to be mergeable.',
  ),
  blocking: type('boolean').describe(
    'Whether this check is currently preventing the pull request from being merged.',
  ),
  '+': 'delete',
})
  .describe(
    'A mergeability check. The `type` identifies the concrete check and its additional fields.',
  )
  .configure({ ref: 'pullrequest_mergeability_check' })

export type PullrequestMergeabilityCheck = typeof PullrequestMergeabilityCheckSchema.infer

export const PullrequestStateCheckSchema = type(PullrequestMergeabilityCheckSchema)
  .and(
    type({
      type: "'pullrequest_state_check'",
      state: type("'OPEN' | 'DRAFT' | 'MERGED' | 'DECLINED' | 'SUPERSEDED' | 'UNKNOWN'").describe(
        'The public state of the pull request. Note that a queued pull request is reported as `OPEN` here but as `blocking: true`, since it cannot be merged again while a merge is already in progress.',
      ),
      '+': 'delete',
    }).describe('Whether the pull request is in a mergeable state (open).'),
  )
  .configure({ ref: 'pullrequest_state_check' })

export type PullrequestStateCheck = typeof PullrequestStateCheckSchema.infer

export const CurrentUserPermissionCheckSchema = type(PullrequestMergeabilityCheckSchema)
  .and(
    type({ type: "'current_user_permission_check'", '+': 'delete' }).describe(
      "Whether the requesting user has write access to the destination repository, is allowed to merge into the destination branch under any branch restrictions, and that the pull request's source repository still exists.",
    ),
  )
  .configure({ ref: 'current_user_permission_check' })

export type CurrentUserPermissionCheck = typeof CurrentUserPermissionCheckSchema.infer

export const GitMergeabilityCheckSchema = type(PullrequestMergeabilityCheckSchema)
  .and(
    type({
      type: "'git_mergeability_check'",
      'reason?': type("'clean' | 'conflicts' | 'merge_impossible'").describe(
        "Present when `status` is `PASSED` or `FAILED`: the Git-level outcome for the selected source and destination heads. Omitted when `status` is `UNKNOWN` (Bitbucket could not evaluate Git mergeability, e.g. due to a timeout); this doesn't imply the pull request is conflict-free.",
      ),
      'links?': type('unknown').describe(
        "Present when this check is blocking: `{'details': {'href': '...'}}`, linking to this pull request's `conflicts` endpoint.",
      ),
      '+': 'delete',
    }).describe("The Git-level evaluation of the pull request's source and destination heads."),
  )
  .configure({ ref: 'git_mergeability_check' })

export type GitMergeabilityCheck = typeof GitMergeabilityCheckSchema.infer

export const StandardMergeCheckSchema = type(PullrequestMergeabilityCheckSchema)
  .and(
    type({
      type: "'standard_merge_check'",
      required: type('boolean').describe(
        'Whether merge-check enforcement is currently active for the pull request (a repository-wide setting), not a property of the individual check.',
      ),
      blocking: type('boolean').describe(
        'Whether this check is currently preventing the pull request from being merged.',
      ),
      check: type('unknown').describe(
        "Identifies which branch-restriction-backed check this is, as `{'type': 'standard_merge_check_definition', 'kind': '...'}`. See `check.kind` in the endpoint documentation for the full list of supported kinds.",
      ),
      requirement: type('unknown').describe(
        "The configured threshold for this check, keyed by a check.kind-specific field name (e.g. `{'minimum_approvals': 2}`). The shape varies per `check.kind`.",
      ),
      observed: type('unknown').describe(
        "The current observed value for this check, keyed by a check.kind-specific field name (e.g. `{'approval_count': 1}`). The shape varies per `check.kind`.",
      ),
      '+': 'delete',
    }).describe(
      "One per configured branch/merge restriction that applies to this pull request, identified by its `check.kind` (e.g. `minimum_approvals`, `minimum_successful_builds`, `resolved_tasks`). A restriction that isn't configured for this pull request is omitted entirely rather than reported as passing.",
    ),
  )
  .configure({ ref: 'standard_merge_check' })

export type StandardMergeCheck = typeof StandardMergeCheckSchema.infer

export const CustomMergeCheckSchema = type(PullrequestMergeabilityCheckSchema)
  .and(
    type({
      type: "'custom_pre_merge_check' | 'custom_on_merge_check'",
      check: type('unknown').describe(
        "Identifies which custom check this is, as `{'type': 'custom_merge_check_definition', 'id': '...', 'name': '...'}`, where `id` is the ARI of the custom check extension.",
      ),
      'uuid?': type('string').describe(
        'Present when a persisted result exists: the persisted custom check result UUID. Omitted for on-merge checks known but not yet triggered.',
      ),
      'message?': type('string').describe(
        'Present when the custom check provides one; omitted when absent.',
      ),
      '+': 'delete',
    }).describe(
      "One per configured custom merge check, if the workspace has activated custom merge checks - omitted entirely otherwise. `type` is `custom_pre_merge_check` for a persisted result of a check that already ran before the merge action, or `custom_on_merge_check` for a check that runs as part of the merge action itself (which may be known but not yet triggered). This endpoint never triggers or retries a custom check, it only reports results. If custom checks are activated but their results cannot currently be retrieved, the whole request fails with `500` instead of omitting them or fabricating a placeholder - merging already requires custom checks to be retrievable, so this endpoint can't accurately report mergeability either.",
    ),
  )
  .configure({ ref: 'custom_merge_check' })

export type CustomMergeCheck = typeof CustomMergeCheckSchema.infer

export const CustomPreMergeCheckSchema = type(CustomMergeCheckSchema)
  .and(
    type({ type: "'custom_pre_merge_check'", '+': 'delete' }).describe(
      'The persisted result of a custom check that ran before the merge action.',
    ),
  )
  .configure({ ref: 'custom_pre_merge_check' })

export type CustomPreMergeCheck = typeof CustomPreMergeCheckSchema.infer

export const CustomOnMergeCheckSchema = type(CustomMergeCheckSchema)
  .and(
    type({ type: "'custom_on_merge_check'", '+': 'delete' }).describe(
      'A custom check that runs as part of the merge action and may not have been triggered yet.',
    ),
  )
  .configure({ ref: 'custom_on_merge_check' })

export type CustomOnMergeCheck = typeof CustomOnMergeCheckSchema.infer

export const MergeQueueCheckSchema = type(PullrequestMergeabilityCheckSchema)
  .and(
    type({
      type: "'merge_queue_check'",
      required: type('boolean').describe(
        'Whether the destination branch currently requires queueing.',
      ),
      blocking: type('boolean').describe(
        'Whether this check is currently preventing the pull request from being merged.',
      ),
      queued: type('boolean').describe(
        'Whether the pull request is already queued, according to its current lifecycle state.',
      ),
      merge_queue: MergeQueueSchema,
      '+': 'delete',
    }).describe(
      'Whether the destination branch requires queueing and its merge queue accepts pull requests. Only `DRAINING` and `SUSPENDED` queues block entry; `INACTIVE` queues do not require queueing. Omitted when no queue is configured for the destination branch, or when no queue is required and the pull request is not already queued. A failed queue configuration read fails the whole request with `500`.',
    ),
  )
  .configure({ ref: 'merge_queue_check' })

export type MergeQueueCheck = typeof MergeQueueCheckSchema.infer

export const PullrequestMergeabilityChecksSchema = type({
  'size?': 'number.integer >= 0',
  values: type(type(PullrequestMergeabilityCheckSchema).array()).and(type('unknown[] >= 0')),
  '+': 'reject',
})
  .describe(
    'The collection of checks that determine whether the specified pull request can be merged. Every check has a `type` identifying its shape - see `pullrequest_state_check`, `current_user_permission_check`, `git_mergeability_check`, `standard_merge_check`, `custom_merge_check`, and `merge_queue_check` for what each type covers.',
  )
  .configure({ ref: 'pullrequest_mergeability_checks' })

export type PullrequestMergeabilityChecks = typeof PullrequestMergeabilityChecksSchema.infer

export const CommentSchema = scope({
  ObjectSchema: ObjectSchema,
  AccountSchema: AccountSchema,
  CommentSchema: [
    'ObjectSchema',
    '&',
    [
      {
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'created_on?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updated_on?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'content?': {
          'raw?': ['string', '@', 'The text as it was typed by a user.'],
          'markup?': [
            "'markdown' | 'creole' | 'plaintext'",
            '@',
            'The type of markup language the raw content is to be interpreted in.',
          ],
          'html?': ['string', '@', "The user's content rendered as HTML."],
          '+': 'reject',
        },
        'user?': 'AccountSchema',
        'deleted?': 'boolean',
        'parent?': 'CommentSchema',
        'inline?': {
          'from?': [
            'number.integer >= 1',
            '@',
            "The comment's anchor line in the old version of the file. If the comment is a multi-line comment, this is the ending line number in the old version of the file.",
          ],
          'to?': [
            'number.integer >= 1',
            '@',
            "The comment's anchor line in the new version of the file. If the comment is a multi-line comment, this is the ending line number in the new version of the file.",
          ],
          'start_from?': [
            'number.integer >= 1',
            '@',
            'The starting line number in the old version of the file, if the comment is a multi-line comment. This is null otherwise.',
          ],
          'start_to?': [
            'number.integer >= 1',
            '@',
            'The starting line number in the new version of the file, if the comment is a multi-line comment. This is null otherwise.',
          ],
          path: ['string', '@', 'The path of the file this comment is anchored to.'],
          '+': 'reject',
        },
        'links?': {
          'self?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'html?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'code?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          '+': 'reject',
        },
        '+': 'delete',
      },
      '@',
      'The base type for all comments. This type should be considered abstract. Each of the "commentable" resources defines its own subtypes (e.g. `issue_comment`).',
    ],
  ],
})
  .export()
  .CommentSchema.configure({ ref: 'comment' })

export type Comment = typeof CommentSchema.infer

export const PullrequestTaskCreateSchema = type({
  content: type({ raw: type('string').describe('The task contents'), '+': 'reject' }).describe(
    'task raw content',
  ),
  'comment?': CommentSchema,
  'pending?': 'boolean',
  '+': 'reject',
})
  .describe('A pullrequest task create')
  .configure({ ref: 'pullrequest_task_create' })

export type PullrequestTaskCreate = typeof PullrequestTaskCreateSchema.infer

export const PullrequestTaskUpdateSchema = type({
  'content?': type({ raw: type('string').describe('The task contents'), '+': 'reject' }).describe(
    'task raw content',
  ),
  'state?': "'RESOLVED' | 'UNRESOLVED'",
  '+': 'reject',
})
  .describe('A pullrequest task update')
  .configure({ ref: 'pullrequest_task_update' })

export type PullrequestTaskUpdate = typeof PullrequestTaskUpdateSchema.infer

export const TaskSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  created_on: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_on: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  state: "'RESOLVED' | 'UNRESOLVED'",
  content: type({
    'raw?': type('string').describe('The text as it was typed by a user.'),
    'markup?': type("'markdown' | 'creole' | 'plaintext'").describe(
      'The type of markup language the raw content is to be interpreted in.',
    ),
    'html?': type('string').describe("The user's content rendered as HTML."),
    '+': 'reject',
  }),
  creator: AccountSchema,
  'pending?': 'boolean',
  'resolved_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The ISO8601 timestamp for when the task was resolved.'),
  'resolved_by?': AccountSchema,
  '+': 'reject',
})
  .describe('A task object.')
  .configure({ ref: 'task' })

export type Task = typeof TaskSchema.infer

export const ErrorSchema = type({
  type: 'string',
  'error?': type({
    message: 'string',
    'detail?': 'string',
    'data?': type({ '+': 'delete' }).describe(
      'Optional structured data that is endpoint-specific.',
    ),
    '+': 'reject',
  }),
  '+': 'delete',
})
  .describe(
    "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
  )
  .configure({ ref: 'error' })

export type Error = typeof ErrorSchema.infer

export const PaginatedAccountsSchema = type({
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'values?': type(type(AccountSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of accounts.')
  .configure({ ref: 'paginated_accounts' })

export type PaginatedAccounts = typeof PaginatedAccountsSchema.infer

export const PaginatedRepositoriesSchema = type({
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'values?': type(type(RepositorySchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of repositories.')
  .configure({ ref: 'paginated_repositories' })

export type PaginatedRepositories = typeof PaginatedRepositoriesSchema.infer

export const RepositoryInheritanceStateSchema = type({
  type: 'string',
  'override_settings?': type({}),
  '+': 'delete',
})
  .describe("A json object representing the repository's inheritance state values")
  .configure({ ref: 'repository_inheritance_state' })

export type RepositoryInheritanceState = typeof RepositoryInheritanceStateSchema.infer

export const ProjectBranchingModelSchema = type(ObjectSchema)
  .and(
    type({
      'branch_types?': type(
        type(
          type({
            kind: type("'feature' | 'bugfix' | 'release' | 'hotfix'").describe(
              'The kind of branch.',
            ),
            prefix: type('string').describe(
              'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The prefix must be a valid prefix for a branch and must always exist. It cannot be blank, empty or `null`.',
            ),
            '+': 'reject',
          }),
        ).array(),
      )
        .and(type('0 <= unknown[] <= 4'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('The active branch types.'),
      'development?': type({
        name: type('string').describe(
          'Name of the target branch. If inherited by a repository, it will default to the main branch if the specified branch does not exist.',
        ),
        use_mainbranch: type('boolean').describe(
          'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
        ),
        '+': 'reject',
      }),
      'production?': type({
        name: type('string').describe(
          'Name of the target branch. If inherited by a repository, it will default to the main branch if the specified branch does not exist.',
        ),
        use_mainbranch: type('boolean').describe(
          'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
        ),
        '+': 'reject',
      }),
      '+': 'delete',
    }).describe("A project's branching model"),
  )
  .configure({ ref: 'project_branching_model' })

export type ProjectBranchingModel = typeof ProjectBranchingModelSchema.infer

export const BranchingModelSchema = type(ObjectSchema)
  .and(
    type({
      'branch_types?': type(
        type(
          type({
            kind: type("'feature' | 'bugfix' | 'release' | 'hotfix'").describe(
              'The kind of branch.',
            ),
            prefix: type('string').describe(
              'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The prefix must be a valid prefix for a branch and must always exist. It cannot be blank, empty or `null`.',
            ),
            '+': 'reject',
          }),
        ).array(),
      )
        .and(type('0 <= unknown[] <= 4'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('The active branch types.'),
      'development?': type({
        'branch?': BranchSchema,
        name: type('string').describe(
          'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
        ),
        use_mainbranch: type('boolean').describe(
          'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
        ),
        '+': 'reject',
      }),
      'production?': type({
        'branch?': BranchSchema,
        name: type('string').describe(
          'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
        ),
        use_mainbranch: type('boolean').describe(
          'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
        ),
        '+': 'reject',
      }),
      '+': 'delete',
    }).describe("A repository's branching model"),
  )
  .configure({ ref: 'branching_model' })

export type BranchingModel = typeof BranchingModelSchema.infer

export const BranchingModelSettingsSchema = type(ObjectSchema)
  .and(
    type({
      'links?': type({
        'self?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        '+': 'reject',
      }),
      'branch_types?': type(
        type(
          type({
            'enabled?': type('boolean').describe(
              'Whether the branch type is enabled or not. A disabled branch type may contain an invalid `prefix`.',
            ),
            kind: type("'feature' | 'bugfix' | 'release' | 'hotfix'").describe(
              'The kind of the branch type.',
            ),
            'prefix?': type('string').describe(
              'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The `prefix` of an enabled branch type must be a valid branch prefix.Additionally, it cannot be blank, empty or `null`. The `prefix` for a disabled branch type can be empty or invalid.',
            ),
            '+': 'reject',
          }),
        ).array(),
      )
        .and(type('0 <= unknown[] <= 4'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      'development?': type({
        'is_valid?': type('boolean').describe(
          'Indicates if the configured branch is valid, that is, if the configured branch actually exists currently. Is always `true` when `use_mainbranch` is `true` (even if the main branch does not exist). This field is read-only. This field is ignored when updating/creating settings.',
        ),
        'name?': type('string').describe(
          'The configured branch. It must be `null` when `use_mainbranch` is `true`. Otherwise it must be a non-empty value. It is possible for the configured branch to not exist (e.g. it was deleted after the settings are set). In this case `is_valid` will be `false`. The branch must exist when updating/setting the `name` or an error will occur.',
        ),
        'use_mainbranch?': type('boolean').describe(
          'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`). When `true` the `name` must be `null` or not provided. When `false` the `name` must contain a non-empty branch name.',
        ),
        '+': 'reject',
      }),
      'production?': type({
        'is_valid?': type('boolean').describe(
          'Indicates if the configured branch is valid, that is, if the configured branch actually exists currently. Is always `true` when `use_mainbranch` is `true` (even if the main branch does not exist). This field is read-only. This field is ignored when updating/creating settings.',
        ),
        'name?': type('string').describe(
          'The configured branch. It must be `null` when `use_mainbranch` is `true`. Otherwise it must be a non-empty value. It is possible for the configured branch to not exist (e.g. it was deleted after the settings are set). In this case `is_valid` will be `false`. The branch must exist when updating/setting the `name` or an error will occur.',
        ),
        'use_mainbranch?': type('boolean').describe(
          'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`). When `true` the `name` must be `null` or not provided. When `false` the `name` must contain a non-empty branch name.',
        ),
        'enabled?': type('boolean').describe('Indicates if branch is enabled or not.'),
        '+': 'reject',
      }),
      '+': 'delete',
    }).describe("A repository's branching model settings"),
  )
  .configure({ ref: 'branching_model_settings' })

export type BranchingModelSettings = typeof BranchingModelSettingsSchema.infer

export const EffectiveRepoBranchingModelSchema = type(ObjectSchema)
  .and(
    type({
      'branch_types?': type(
        type(
          type({
            kind: type("'feature' | 'bugfix' | 'release' | 'hotfix'").describe(
              'The kind of branch.',
            ),
            prefix: type('string').describe(
              'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The prefix must be a valid prefix for a branch and must always exist. It cannot be blank, empty or `null`.',
            ),
            '+': 'reject',
          }),
        ).array(),
      )
        .and(type('0 <= unknown[] <= 4'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('The active branch types.'),
      'development?': type({
        'branch?': BranchSchema,
        name: type('string').describe(
          'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
        ),
        use_mainbranch: type('boolean').describe(
          'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
        ),
        '+': 'reject',
      }),
      'production?': type({
        'branch?': BranchSchema,
        name: type('string').describe(
          'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
        ),
        use_mainbranch: type('boolean').describe(
          'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
        ),
        '+': 'reject',
      }),
      '+': 'delete',
    }).describe("A repository's effective branching model"),
  )
  .configure({ ref: 'effective_repo_branching_model' })

export type EffectiveRepoBranchingModel = typeof EffectiveRepoBranchingModelSchema.infer

export const WorkspaceSchema = type(ObjectSchema)
  .and(
    type({
      'links?': type({
        'avatar?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'html?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'members?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'owners?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'projects?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'repositories?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'snippets?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'self?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        '+': 'reject',
      }),
      'uuid?': type('string').describe("The workspace's immutable id."),
      'name?': type('string').describe('The name of the workspace.'),
      'slug?': type('string').describe('The short label that identifies this workspace.'),
      'is_private?': type('boolean').describe(
        'Indicates whether the workspace is publicly accessible, or whether it is\nprivate to the members and consequently only visible to members.',
      ),
      'is_personal?': type('boolean').describe(
        'Indicates whether the workspace belongs to an individual user.',
      ),
      'enforced_signed_commits?': type('boolean').describe(
        'Whether signed commits are required for this workspace:\n\n- true when enforcement is enabled at the workspace level, even if the workspace is no longer on a\n  Premium plan. Signed commits are only enforced on a Premium plan;\n- otherwise false.',
      ),
      'is_privacy_enforced?': type('boolean').describe(
        'Indicates whether the workspace enforces private content, or whether it allows public content.',
      ),
      'forking_mode?': type("'allow_forks' | 'internal_only'").describe(
        'Controls the rules for forking repositories within this workspace.\n\n* **allow_forks**: unrestricted forking\n* **internal_only**: prevents forking of private repositories outside the workspace or to public repositories\n',
      ),
      'created_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updated_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      '+': 'delete',
    }).describe(
      'A Bitbucket workspace.\n            Workspaces are used to organize repositories.',
    ),
  )
  .configure({ ref: 'workspace' })

export type Workspace = typeof WorkspaceSchema.infer

export const GroupSchema = type(ObjectSchema)
  .and(
    type({
      'links?': type({
        'self?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'html?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        '+': 'reject',
      }),
      'owner?': AccountSchema,
      'workspace?': WorkspaceSchema,
      'name?': 'string',
      'slug?': type('string').describe(
        'The "sluggified" version of the group\'s name. This contains only ASCII\ncharacters and can therefore be slightly different than the name',
      ),
      'full_slug?': type('string').describe(
        "The concatenation of the workspace's slug and the group's slug,\nseparated with a colon (e.g. `acme:developers`)\n",
      ),
      '+': 'delete',
    }).describe('A group object'),
  )
  .configure({ ref: 'group' })

export type Group = typeof GroupSchema.infer

export const BranchrestrictionSchema = type(ObjectSchema)
  .and(
    type({
      'links?': type({
        'self?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        '+': 'reject',
      }),
      'id?': type('number.integer').describe("The branch restriction status' id."),
      kind: type
        .enumerated(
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
        )
        .describe('The type of restriction that is being applied.'),
      branch_match_kind: type("'branching_model' | 'glob'").describe(
        'Indicates how the restriction is matched against a branch. The default is `glob`.',
      ),
      'branch_type?': type(
        "'feature' | 'bugfix' | 'release' | 'hotfix' | 'development' | 'production'",
      ).describe(
        'Apply the restriction to branches of this type. Active when `branch_match_kind` is `branching_model`. The branch type will be calculated using the branching model configured for the repository.',
      ),
      pattern: type('string').describe(
        'Apply the restriction to branches that match this pattern. Active when `branch_match_kind` is `glob`. Will be empty when `branch_match_kind` is `branching_model`.',
      ),
      'pipelines_source_branches?': type('string[]').describe(
        'List of source branch names allowed to push back to the restricted branch. Used in conjunction with pipeline-based restrictions.',
      ),
      'value?': type('number.integer').describe(
        'Value with kind-specific semantics:\n\n* `require_approvals_to_merge` uses it to require a minimum number of approvals on a PR.\n\n* `require_default_reviewer_approvals_to_merge` uses it to require a minimum number of approvals from default reviewers on a PR.\n\n* `require_passing_builds_to_merge` uses it to require a minimum number of passing builds.\n\n* `require_commits_behind` uses it to require the current branch is up to a maximum number of commits behind it destination.',
      ),
      'users?': type(type(AccountSchema).array()).and(type('unknown[] >= 0')),
      'groups?': type(type(GroupSchema).array()).and(type('unknown[] >= 0')),
      '+': 'delete',
    }).describe('A branch restriction rule.'),
  )
  .configure({ ref: 'branchrestriction' })

export type Branchrestriction = typeof BranchrestrictionSchema.infer

export const PaginatedBranchrestrictionsSchema = type({
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'values?': type(type(BranchrestrictionSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of branch restriction rules.')
  .configure({ ref: 'paginated_branchrestrictions' })

export type PaginatedBranchrestrictions = typeof PaginatedBranchrestrictionsSchema.infer

export const CommitstatusSchema = type(ObjectSchema)
  .and(
    type({
      'links?': type({
        'self?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'commit?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        '+': 'reject',
      }),
      key: type('string').describe(
        'An identifier for the status that\'s unique to\n        its type (current "build" is the only supported type) and the vendor,\n        e.g. BB-DEPLOY',
      ),
      'refname?': type('string').describe(
        '\nThe name of the ref that pointed to this commit at the time the status\nobject was created. Note that this the ref may since have moved off of\nthe commit. This optional field can be useful for build systems whose\nbuild triggers and configuration are branch-dependent (e.g. a Pipeline\nbuild).\nIt is legitimate for this field to not be set, or even apply (e.g. a\nstatic linting job).',
      ),
      'url?': type('string').describe(
        'A URL linking back to the vendor or build system, for providing more information about whatever process produced this status. Accepts context variables `repository` and `commit` that Bitbucket will evaluate at runtime whenever at runtime. For example, one could use https://foo.com/builds/{repository.full_name} which Bitbucket will turn into https://foo.com/builds/foo/bar at render time.',
      ),
      state: type("'FAILED' | 'INPROGRESS' | 'STOPPED' | 'SUCCESSFUL'").describe(
        'Provides some indication of the status of this commit',
      ),
      'name?': type('string').describe('An identifier for the build itself, e.g. BB-DEPLOY-1'),
      'description?': type('string').describe(
        'A description of the build (e.g. "Unit tests in Bamboo")',
      ),
      'created_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updated_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      '+': 'delete',
    }).describe('A commit status object.'),
  )
  .configure({ ref: 'commitstatus' })

export type Commitstatus = typeof CommitstatusSchema.infer

export const PaginatedCommitstatusesSchema = type({
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'values?': type(type(CommitstatusSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of commit status objects.')
  .configure({ ref: 'paginated_commitstatuses' })

export type PaginatedCommitstatuses = typeof PaginatedCommitstatusesSchema.infer

export const ProjectGroupPermissionSchema = type({
  type: 'string',
  'links?': type({
    'self?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
      'A link to a resource related to this object.',
    ),
    '+': 'reject',
  }),
  'permission?': "'read' | 'write' | 'create-repo' | 'admin' | 'none'",
  'group?': GroupSchema,
  'project?': ProjectSchema,
  '+': 'delete',
})
  .describe("A group's permission for a given project.")
  .configure({ ref: 'project_group_permission' })

export type ProjectGroupPermission = typeof ProjectGroupPermissionSchema.infer

export const RepositoryGroupPermissionSchema = type({
  type: 'string',
  'links?': type({
    'self?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
      'A link to a resource related to this object.',
    ),
    '+': 'reject',
  }),
  'permission?': "'read' | 'write' | 'admin' | 'none'",
  'group?': GroupSchema,
  'repository?': RepositorySchema,
  '+': 'delete',
})
  .describe("A group's permission for a given repository.")
  .configure({ ref: 'repository_group_permission' })

export type RepositoryGroupPermission = typeof RepositoryGroupPermissionSchema.infer

export const PaginatedProjectGroupPermissionsSchema = type({
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'values?': type(type(ProjectGroupPermissionSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of project group permissions.')
  .configure({ ref: 'paginated_project_group_permissions' })

export type PaginatedProjectGroupPermissions = typeof PaginatedProjectGroupPermissionsSchema.infer

export const UserLinksSchema = type(AccountLinksSchema)
  .and(
    type({
      'self?': LinkSchema,
      'html?': LinkSchema,
      'repositories?': LinkSchema,
      '+': 'delete',
    }).describe('Links related to a User.'),
  )
  .configure({ ref: 'user_links' })

export type UserLinks = typeof UserLinksSchema.infer

export const UserSchema = type(AccountSchema)
  .and(
    type({
      'links?': UserLinksSchema,
      'account_id?': type('string').describe("The user's Atlassian account ID."),
      'account_status?': type('string').describe(
        'The status of the account. Currently the only possible value is "active", but more values may be added in the future.',
      ),
      'has_2fa_enabled?': 'boolean',
      'nickname?': type('string').describe(
        'Account name defined by the owner. Should be used instead of the "username" field. Note that "nickname" cannot be used in place of "username" in URLs and queries, as "nickname" is not guaranteed to be unique.',
      ),
      'is_staff?': 'boolean',
      '+': 'delete',
    }).describe('A user object.'),
  )
  .configure({ ref: 'user' })

export type User = typeof UserSchema.infer

export const ProjectUserPermissionSchema = type({
  type: 'string',
  'links?': type({
    'self?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
      'A link to a resource related to this object.',
    ),
    '+': 'reject',
  }),
  'permission?': "'read' | 'write' | 'create-repo' | 'admin' | 'none'",
  'user?': UserSchema,
  'project?': ProjectSchema,
  '+': 'delete',
})
  .describe("A user's direct permission for a given project.")
  .configure({ ref: 'project_user_permission' })

export type ProjectUserPermission = typeof ProjectUserPermissionSchema.infer

export const PaginatedProjectUserPermissionsSchema = type({
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'values?': type(type(ProjectUserPermissionSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of project user permissions.')
  .configure({ ref: 'paginated_project_user_permissions' })

export type PaginatedProjectUserPermissions = typeof PaginatedProjectUserPermissionsSchema.infer

export const PaginatedRepositoryGroupPermissionsSchema = type({
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'values?': type(type(RepositoryGroupPermissionSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of repository group permissions.')
  .configure({ ref: 'paginated_repository_group_permissions' })

export type PaginatedRepositoryGroupPermissions =
  typeof PaginatedRepositoryGroupPermissionsSchema.infer

export const RepositoryPermissionSchema = type({
  type: 'string',
  'permission?': "'read' | 'write' | 'admin' | 'none'",
  'user?': UserSchema,
  'repository?': RepositorySchema,
  '+': 'delete',
})
  .describe("A user's permission for a given repository.")
  .configure({ ref: 'repository_permission' })

export type RepositoryPermission = typeof RepositoryPermissionSchema.infer

export const PaginatedRepositoryPermissionsSchema = type({
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'values?': type(type(RepositoryPermissionSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of repository permissions.')
  .configure({ ref: 'paginated_repository_permissions' })

export type PaginatedRepositoryPermissions = typeof PaginatedRepositoryPermissionsSchema.infer

export const RepositoryUserPermissionSchema = type({
  type: 'string',
  'permission?': "'read' | 'write' | 'admin' | 'none'",
  'user?': UserSchema,
  'repository?': RepositorySchema,
  'links?': type({
    'self?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
      'A link to a resource related to this object.',
    ),
    '+': 'reject',
  }),
  '+': 'delete',
})
  .describe("A user's direct permission for a given repository.")
  .configure({ ref: 'repository_user_permission' })

export type RepositoryUserPermission = typeof RepositoryUserPermissionSchema.infer

export const PaginatedRepositoryUserPermissionsSchema = type({
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'values?': type(type(RepositoryUserPermissionSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of repository user permissions.')
  .configure({ ref: 'paginated_repository_user_permissions' })

export type PaginatedRepositoryUserPermissions =
  typeof PaginatedRepositoryUserPermissionsSchema.infer

export const PaginatedProjectsSchema = type({
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'values?': type(type(ProjectSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of projects')
  .configure({ ref: 'paginated_projects' })

export type PaginatedProjects = typeof PaginatedProjectsSchema.infer

export const CommentResolutionSchema = type({
  type: 'string',
  'user?': AccountSchema,
  'created_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The ISO8601 timestamp the resolution was created.'),
  '+': 'delete',
})
  .describe('The resolution object for a Comment.')
  .configure({ ref: 'comment_resolution' })

export type CommentResolution = typeof CommentResolutionSchema.infer

export const DefaultReviewerAndTypeSchema = type({
  type: 'string',
  'reviewer_type?': 'string',
  'user?': UserSchema,
  '+': 'delete',
})
  .describe('Object containing a user that is a default reviewer and the type of reviewer')
  .configure({ ref: 'default_reviewer_and_type' })

export type DefaultReviewerAndType = typeof DefaultReviewerAndTypeSchema.infer

export const PaginatedDefaultReviewerAndTypeSchema = type({
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'values?': type(type(DefaultReviewerAndTypeSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of default reviewers with reviewer type.')
  .configure({ ref: 'paginated_default_reviewer_and_type' })

export type PaginatedDefaultReviewerAndType = typeof PaginatedDefaultReviewerAndTypeSchema.infer

export const PullrequestCommentSchema = type(CommentSchema)
  .and(
    type({
      'pullrequest?': PullrequestSchema,
      'resolution?': CommentResolutionSchema,
      'pending?': 'boolean',
      '+': 'delete',
    }).describe('A pullrequest comment.'),
  )
  .configure({ ref: 'pullrequest_comment' })

export type PullrequestComment = typeof PullrequestCommentSchema.infer

export const PaginatedPullrequestCommentsSchema = type({
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'values?': type(type(PullrequestCommentSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of pullrequest comments.')
  .configure({ ref: 'paginated_pullrequest_comments' })

export type PaginatedPullrequestComments = typeof PaginatedPullrequestCommentsSchema.infer

export const PullrequestTaskSchema = type(TaskSchema)
  .and(
    type({
      'links?': type({
        'self?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'html?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        '+': 'reject',
      }),
      '+': 'reject',
    }).describe('A pull request task.'),
  )
  .configure({ ref: 'pullrequest_task' })

export type PullrequestTask = typeof PullrequestTaskSchema.infer

export const PullrequestCommentTaskSchema = type(PullrequestTaskSchema)
  .and(type({ 'comment?': CommentSchema, '+': 'reject' }).describe('A pullrequest comment task'))
  .configure({ ref: 'pullrequest_comment_task' })

export type PullrequestCommentTask = typeof PullrequestCommentTaskSchema.infer

export const PaginatedTasksSchema = type({
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'values?': type(type(PullrequestCommentTaskSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of tasks.')
  .configure({ ref: 'paginated_tasks' })

export type PaginatedTasks = typeof PaginatedTasksSchema.infer

export const PullrequestMergeParametersSchema = type({
  type: 'string',
  'message?': type('string').describe(
    'The commit message that will be used on the resulting commit. Note that the size of the message is limited to 128 KiB.',
  ),
  'close_source_branch?': type('boolean').describe(
    'Whether the source branch should be deleted. If this is not provided, we fallback to the value used when the pull request was created, which defaults to False',
  ),
  'merge_strategy?': type(
    "'merge_commit' | 'squash' | 'fast_forward' | 'squash_fast_forward' | 'rebase_fast_forward' | 'rebase_merge'",
  ).describe('The merge strategy that will be used to merge the pull request.'),
  '+': 'delete',
})
  .describe('The metadata that describes a pull request merge.')
  .configure({ ref: 'pullrequest_merge_parameters' })

export type PullrequestMergeParameters = typeof PullrequestMergeParametersSchema.infer

export const FileConflictSchema = type({
  type: 'string',
  'path?': 'string',
  'scenario?': type.enumerated(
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
  ),
  'message?': 'string',
  '+': 'delete',
})
  .describe('A file conflict object.')
  .configure({ ref: 'file_conflict' })

export type FileConflict = typeof FileConflictSchema.infer

export const PaginatedFileConflictsSchema = type({
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'values?': type(type(FileConflictSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of file conflicts.')
  .configure({ ref: 'paginated_file_conflicts' })

export type PaginatedFileConflicts = typeof PaginatedFileConflictsSchema.infer

export const PaginatedChangesetSchema = type({
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'values?': type(type(BaseCommitSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of commits.')
  .configure({ ref: 'paginated_changeset' })

export type PaginatedChangeset = typeof PaginatedChangesetSchema.infer

export const CommitCommentSchema = type(CommentSchema)
  .and(type({ 'commit?': CommitSchema, '+': 'delete' }).describe('A commit comment.'))
  .configure({ ref: 'commit_comment' })

export type CommitComment = typeof CommitCommentSchema.infer

export const PaginatedCommitCommentsSchema = type({
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'values?': type(type(CommitCommentSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of commit comments.')
  .configure({ ref: 'paginated_commit_comments' })

export type PaginatedCommitComments = typeof PaginatedCommitCommentsSchema.infer

export const CommitFileSchema = type({
  type: 'string',
  'path?': type('string').describe('The path in the repository'),
  'commit?': CommitSchema,
  'attributes?': "'link' | 'executable' | 'subrepository' | 'binary' | 'lfs'",
  'escaped_path?': type('string').describe(
    'The escaped version of the path as it appears in a diff. If the path does not require escaping this will be the same as path.',
  ),
  '+': 'delete',
})
  .describe('A file object, representing a file at a commit in a repository')
  .configure({ ref: 'commit_file' })

export type CommitFile = typeof CommitFileSchema.infer

export const DiffstatSchema = type({
  type: 'string',
  'status?': "'added' | 'removed' | 'modified' | 'renamed'",
  'lines_added?': 'number.integer',
  'lines_removed?': 'number.integer',
  'old?': CommitFileSchema,
  'new?': CommitFileSchema,
  '+': 'delete',
})
  .describe(
    'A diffstat object that includes a summary of changes made to a file between two commits.',
  )
  .configure({ ref: 'diffstat' })

export type Diffstat = typeof DiffstatSchema.infer

export const PaginatedDiffstatsSchema = type({
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 500 with 5000 being the maximum allowed value.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'values?': type(type(DiffstatSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of diffstats.')
  .configure({ ref: 'paginated_diffstats' })

export type PaginatedDiffstats = typeof PaginatedDiffstatsSchema.infer

export const PaginatedFilesSchema = type({
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'values?': type(type(CommitFileSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of commit_file objects.')
  .configure({ ref: 'paginated_files' })

export type PaginatedFiles = typeof PaginatedFilesSchema.infer

export const PaginatedRefsSchema = type({
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'values?': type(type(RefSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of refs.')
  .configure({ ref: 'paginated_refs' })

export type PaginatedRefs = typeof PaginatedRefsSchema.infer

export const TreeentrySchema = type({
  type: 'string',
  'path?': type('string').describe('The path in the repository'),
  'commit?': CommitSchema,
  '+': 'delete',
})
  .describe(
    "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
  )
  .configure({ ref: 'treeentry' })

export type Treeentry = typeof TreeentrySchema.infer

export const PaginatedTreeentriesSchema = type({
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'values?': type(type(TreeentrySchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of commit_file and/or commit_directory objects.')
  .configure({ ref: 'paginated_treeentries' })

export type PaginatedTreeentries = typeof PaginatedTreeentriesSchema.infer

export const SnippetSchema = type(ObjectSchema)
  .and(
    type({
      'id?': 'number.integer >= 0',
      'title?': 'string',
      'scm?': type("'git'").describe('The DVCS used to store the snippet.'),
      'created_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updated_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'owner?': AccountSchema,
      'creator?': AccountSchema,
      'is_private?': 'boolean',
      '+': 'delete',
    }).describe('A snippet object.'),
  )
  .configure({ ref: 'snippet' })

export type Snippet = typeof SnippetSchema.infer

export const SnippetCommitSchema = type(BaseCommitSchema)
  .and(
    type({
      'links?': type({
        'self?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'html?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'diff?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        '+': 'reject',
      }),
      'snippet?': SnippetSchema,
      '+': 'delete',
    }).describe(''),
  )
  .configure({ ref: 'snippet_commit' })

export type SnippetCommit = typeof SnippetCommitSchema.infer

export const PaginatedSnippetCommitSchema = type({
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'values?': type(type(SnippetCommitSchema).array()).and(type('unknown[] >= 0')),
  '+': 'reject',
})
  .describe('A paginated list of snippet commits.')
  .configure({ ref: 'paginated_snippet_commit' })

export type PaginatedSnippetCommit = typeof PaginatedSnippetCommitSchema.infer

export const SnippetCommentSchema = type(ObjectSchema)
  .and(
    type({
      'links?': type({
        'self?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'html?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        '+': 'reject',
      }),
      'snippet?': SnippetSchema,
      '+': 'delete',
    }).describe('A comment on a snippet.'),
  )
  .configure({ ref: 'snippet_comment' })

export type SnippetComment = typeof SnippetCommentSchema.infer

export const PaginatedSnippetCommentsSchema = type({
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'values?': type(type(SnippetCommentSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of snippet comments.')
  .configure({ ref: 'paginated_snippet_comments' })

export type PaginatedSnippetComments = typeof PaginatedSnippetCommentsSchema.infer

export const PaginatedSnippetsSchema = type({
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'values?': type(type(SnippetSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of snippets.')
  .configure({ ref: 'paginated_snippets' })

export type PaginatedSnippets = typeof PaginatedSnippetsSchema.infer

export const DeployKeySchema = type(ObjectSchema)
  .and(
    type({
      'key?': type('string').describe('The deploy key value.'),
      'repository?': RepositorySchema,
      'comment?': type('string').describe('The comment parsed from the deploy key (if present)'),
      'label?': type('string').describe('The user-defined label for the deploy key'),
      'added_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'last_used?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'links?': type({
        'self?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        '+': 'reject',
      }),
      'owner?': AccountSchema,
      '+': 'delete',
    }).describe('Represents deploy key for a repository.'),
  )
  .configure({ ref: 'deploy_key' })

export type DeployKey = typeof DeployKeySchema.infer

export const GPGAccountKeySchema = scope({
  ObjectSchema: ObjectSchema,
  AccountSchema: AccountSchema,
  GPGAccountKeySchema: [
    'ObjectSchema',
    '&',
    [
      {
        'owner?': 'AccountSchema',
        'key?': ['string', '@', 'The GPG key value in X format.'],
        'key_id?': ['string', '@', 'The unique identifier for the GPG key'],
        'fingerprint?': ['string', '@', 'The GPG key fingerprint.'],
        'parent_fingerprint?': [
          'string',
          '@',
          'The fingerprint of the parent key. This value is null unless the current key is a subkey.',
        ],
        'name?': ['string', '@', 'The user-defined label for the GPG key'],
        'expires_on?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_on?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'added_on?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_used?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'subkeys?': [
          ['GPGAccountKeySchema[]', '&', 'unknown[] >= 0'],
          ':',
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ],
        'links?': {
          'self?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          '+': 'reject',
        },
        '+': 'delete',
      },
      '@',
      'Represents a GPG public key for a user.',
    ],
  ],
})
  .export()
  .GPGAccountKeySchema.configure({ ref: 'GPG_account_key' })

export type GPGAccountKey = typeof GPGAccountKeySchema.infer

export const PaginatedDeployKeysSchema = type({
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'values?': type(type(DeployKeySchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of deploy keys.')
  .configure({ ref: 'paginated_deploy_keys' })

export type PaginatedDeployKeys = typeof PaginatedDeployKeysSchema.infer

export const PaginatedGpgUserKeysSchema = type({
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'values?': type(type(GPGAccountKeySchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of GPG keys.')
  .configure({ ref: 'paginated_gpg_user_keys' })

export type PaginatedGpgUserKeys = typeof PaginatedGpgUserKeysSchema.infer

export const ProjectDeployKeySchema = type(ObjectSchema)
  .and(
    type({
      'key?': type('string').describe('The deploy key value.'),
      'project?': ProjectSchema,
      'comment?': type('string').describe('The comment parsed from the deploy key (if present)'),
      'label?': type('string').describe('The user-defined label for the deploy key'),
      'added_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'last_used?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'links?': type({
        'self?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        '+': 'reject',
      }),
      'created_by?': AccountSchema,
      '+': 'delete',
    }).describe('Represents deploy key for a project.'),
  )
  .configure({ ref: 'project_deploy_key' })

export type ProjectDeployKey = typeof ProjectDeployKeySchema.infer

export const PaginatedProjectDeployKeysSchema = type({
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'values?': type(type(ProjectDeployKeySchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of project deploy keys.')
  .configure({ ref: 'paginated_project_deploy_keys' })

export type PaginatedProjectDeployKeys = typeof PaginatedProjectDeployKeysSchema.infer

export const SshKeySchema = type(ObjectSchema)
  .and(
    type({
      'uuid?': type('string').describe("The SSH key's immutable ID."),
      'key?': type('string').describe('The SSH public key value in OpenSSH format.'),
      'comment?': type('string').describe('The comment parsed from the SSH key (if present)'),
      'label?': type('string').describe('The user-defined label for the SSH key'),
      'created_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'last_used?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'links?': type({
        'self?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        '+': 'reject',
      }),
      '+': 'delete',
    }).describe('Base type for representing SSH public keys.'),
  )
  .configure({ ref: 'ssh_key' })

export type SshKey = typeof SshKeySchema.infer

export const SshAccountKeySchema = type(SshKeySchema)
  .and(
    type({
      'owner?': AccountSchema,
      'expires_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'fingerprint?': type('string').describe('The SSH key fingerprint in SHA-256 format.'),
      '+': 'delete',
    }).describe('Represents an SSH public key for a user.'),
  )
  .configure({ ref: 'ssh_account_key' })

export type SshAccountKey = typeof SshAccountKeySchema.infer

export const PaginatedSshUserKeysSchema = type({
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'values?': type(type(SshAccountKeySchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of SSH keys.')
  .configure({ ref: 'paginated_ssh_user_keys' })

export type PaginatedSshUserKeys = typeof PaginatedSshUserKeysSchema.infer

export const WorkspaceBaseSchema = type(ObjectSchema)
  .and(
    type({
      'links?': type({
        'avatar?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'self?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        '+': 'reject',
      }),
      'uuid?': type('string').describe("The workspace's immutable id."),
      'slug?': type('string').describe('The short label that identifies this workspace.'),
      '+': 'delete',
    }).describe(
      'A Bitbucket workspace.\n            Workspaces are used to organize repositories.',
    ),
  )
  .configure({ ref: 'workspace_base' })

export type WorkspaceBase = typeof WorkspaceBaseSchema.infer

export const WorkspaceAccessSchema = type(ObjectSchema)
  .and(
    type({
      'administrator?': type('boolean').describe(
        'The permission level the user has for the workspace. True if the user is an administrator, otherwise False.',
      ),
      'workspace?': WorkspaceBaseSchema,
      '+': 'delete',
    }).describe('A Bitbucket workspace permission for a user.'),
  )
  .configure({ ref: 'workspace_access' })

export type WorkspaceAccess = typeof WorkspaceAccessSchema.infer

export const PaginatedWorkspaceAccessSchema = type({
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'values?': type(type(WorkspaceAccessSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of workspace permissions.')
  .configure({ ref: 'paginated_workspace_access' })

export type PaginatedWorkspaceAccess = typeof PaginatedWorkspaceAccessSchema.infer

export const WorkspaceMembershipSchema = type(ObjectSchema)
  .and(
    type({
      'links?': type({
        'self?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        '+': 'reject',
      }),
      'user?': AccountSchema,
      'workspace?': WorkspaceSchema,
      '+': 'delete',
    }).describe('A Bitbucket workspace membership.\n            Links a user to a workspace.'),
  )
  .configure({ ref: 'workspace_membership' })

export type WorkspaceMembership = typeof WorkspaceMembershipSchema.infer

export const PaginatedWorkspaceMembershipsSchema = type({
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'values?': type(type(WorkspaceMembershipSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of workspace memberships.')
  .configure({ ref: 'paginated_workspace_memberships' })

export type PaginatedWorkspaceMemberships = typeof PaginatedWorkspaceMembershipsSchema.infer

export const AppUserSchema = type(AccountSchema)
  .and(
    type({
      'account_id?': type('string').describe("The user's Atlassian account ID."),
      'account_status?': type('string').describe(
        'The status of the account. Currently the only possible value is "active", but more values may be added in the future.',
      ),
      'kind?': type('string').describe('The kind of App User.'),
      '+': 'delete',
    }).describe('An app user object.'),
  )
  .configure({ ref: 'app_user' })

export type AppUser = typeof AppUserSchema.infer

export const PaginatedBranchesSchema = type({
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'values?': type(type(BranchSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of branches.')
  .configure({ ref: 'paginated_branches' })

export type PaginatedBranches = typeof PaginatedBranchesSchema.infer

export const TagSchema = type(RefSchema)
  .and(
    type({
      'message?': type('string').describe('The message associated with the tag, if available.'),
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date that the tag was created, if available'),
      'tagger?': AuthorSchema,
      '+': 'delete',
    }).describe('A tag object, representing a tag in a repository.'),
  )
  .configure({ ref: 'tag' })

export type Tag = typeof TagSchema.infer

export const PaginatedTagsSchema = type({
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'values?': type(type(TagSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of tags.')
  .configure({ ref: 'paginated_tags' })

export type PaginatedTags = typeof PaginatedTagsSchema.infer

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
