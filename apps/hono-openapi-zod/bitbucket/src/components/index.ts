import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ObjectSchema = z
  .looseObject({ type: z.string() })
  .meta({
    description:
      "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
  })
  .meta({ ref: 'object' })

export type Object = z.infer<typeof ObjectSchema>

export const WebhooksSubscriptionLinkSchema = z
  .object({ href: z.url().exactOptional() })
  .meta({ ref: 'webhooks_subscription_link' })

export type WebhooksSubscriptionLink = z.infer<typeof WebhooksSubscriptionLinkSchema>

export const WebhooksSubscriptionLinksSchema = z
  .looseObject({ self: WebhooksSubscriptionLinkSchema.exactOptional() })
  .meta({ description: 'A link to a resource related to this object.' })
  .meta({ ref: 'webhooks_subscription_links' })

export type WebhooksSubscriptionLinks = z.infer<typeof WebhooksSubscriptionLinksSchema>

export const WebhookSubscriptionSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        uuid: z.string().meta({ description: "The webhook's id.", readOnly: true }).exactOptional(),
        url: z.url().meta({ description: 'The URL events get delivered to.' }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'A user-defined description of the webhook.' })
          .exactOptional(),
        subject_type: z
          .enum(['repository', 'workspace'])
          .meta({
            description:
              'The type of entity. Set to either `repository` or `workspace` based on where the subscription is defined.',
            readOnly: true,
          })
          .exactOptional(),
        subject: ObjectSchema.exactOptional(),
        active: z
          .boolean()
          .meta({ description: 'Whether or not the webhook subscription is enabled.' })
          .exactOptional(),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The timestamp when the webhook subscription was created.',
            readOnly: true,
          })
          .exactOptional(),
        events: z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The events this webhook is subscribed to.' })
          .exactOptional(),
        secret_set: z
          .boolean()
          .meta({
            description:
              "Indicates whether or not the hook has an associated secret. It is not possible to see the hook's secret. This field is ignored during updates.",
            readOnly: true,
          })
          .exactOptional(),
        secret: z
          .string()
          .min(0)
          .max(128)
          .meta({
            description:
              'The secret to associate with the hook. The secret is never returned via the API. As such, this field is only used during updates. The secret can be set to `null`` or `""`` to remove the secret (or create a hook with no secret). Leaving out the secret field during updates will leave the secret unchanged. Leaving out the secret during creation will create a hook with no secret.',
          })
          .exactOptional(),
        links: WebhooksSubscriptionLinksSchema.exactOptional(),
      })
      .meta({ description: 'A Webhook subscription.' }),
  )
  .meta({ ref: 'webhook_subscription' })

export type WebhookSubscription = z.infer<typeof WebhookSubscriptionSchema>

export const PaginatedWebhookSubscriptionsSchema = z
  .strictObject({
    values: z
      .array(WebhookSubscriptionSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .max(100)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of webhook subscriptions' })
  .meta({ ref: 'paginated_webhook_subscriptions' })

export type PaginatedWebhookSubscriptions = z.infer<typeof PaginatedWebhookSubscriptionsSchema>

export const SubjectTypesSchema = z
  .strictObject({
    repository: z
      .strictObject({
        links: z
          .strictObject({
            events: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    workspace: z
      .strictObject({
        links: z
          .strictObject({
            events: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
    description: 'The mapping of resource/subject types pointing to their individual event types.',
  })
  .meta({ ref: 'subject_types' })

export type SubjectTypes = z.infer<typeof SubjectTypesSchema>

export const HookEventSchema = z
  .strictObject({
    event: z
      .enum([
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
      ])
      .meta({ description: 'The event identifier.' })
      .exactOptional(),
    category: z
      .string()
      .meta({ description: 'The category this event belongs to.' })
      .exactOptional(),
    label: z.string().meta({ description: 'Summary of the webhook event type.' }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'More detailed description of the webhook event type.' })
      .exactOptional(),
  })
  .meta({ description: 'An event, associated with a resource or subject type.' })
  .meta({ ref: 'hook_event' })

export type HookEvent = z.infer<typeof HookEventSchema>

export const PaginatedHookEventsSchema = z
  .strictObject({
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          "Link to previous page if it exists. A collection's first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.",
      })
      .exactOptional(),
    values: z
      .array(HookEventSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of webhook types available to subscribe on.' })
  .meta({ ref: 'paginated_hook_events' })

export type PaginatedHookEvents = z.infer<typeof PaginatedHookEventsSchema>

export const ApplicationPropertySchema = z
  .looseObject({ _attributes: z.array(z.enum(['public', 'read_only'])).exactOptional() })
  .meta({
    description:
      'An application property. It is a caller defined JSON object that Bitbucket will store and return. \nThe `_attributes` field at its top level can be used to control who is allowed to read and update the property. \nThe keys of the JSON object must match an allowed pattern. For details, \nsee [Application properties](/cloud/bitbucket/application-properties/).\n',
  })
  .meta({ ref: 'application_property' })

export type ApplicationProperty = z.infer<typeof ApplicationPropertySchema>

export const DeploymentEnvironmentSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        uuid: z
          .string()
          .meta({ description: 'The UUID identifying the environment.' })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the environment.' }).exactOptional(),
      })
      .meta({ description: 'A Bitbucket Deployment Environment.' }),
  )
  .meta({ ref: 'deployment_environment' })

export type DeploymentEnvironment = z.infer<typeof DeploymentEnvironmentSchema>

export const PaginatedEnvironmentsSchema = z
  .object({
    page: z
      .int()
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    values: z
      .array(DeploymentEnvironmentSchema)
      .min(0)
      .meta({ description: 'The values of the current page.' })
      .exactOptional(),
    size: z
      .int()
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A paged list of environments' })
  .meta({ ref: 'paginated_environments' })

export type PaginatedEnvironments = z.infer<typeof PaginatedEnvironmentsSchema>

export const LinkSchema = z
  .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
  .meta({ description: 'A link to a resource related to this object.' })
  .meta({ ref: 'link' })

export type Link = z.infer<typeof LinkSchema>

export const AccountLinksSchema = z
  .looseObject({ avatar: LinkSchema.exactOptional() })
  .meta({ description: 'Links related to an Account.' })
  .meta({ ref: 'account_links' })

export type AccountLinks = z.infer<typeof AccountLinksSchema>

export const AccountSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        links: AccountLinksSchema.exactOptional(),
        created_on: z.iso.datetime({ offset: true }).exactOptional(),
        display_name: z.string().exactOptional(),
        uuid: z.string().exactOptional(),
      })
      .meta({ description: 'An account object.' }),
  )
  .meta({ ref: 'account' })

export type Account = z.infer<typeof AccountSchema>

export const AuthorSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        raw: z
          .string()
          .meta({
            description:
              'The raw author value from the repository. This may be the only value available if the author does not match a user in Bitbucket.',
          })
          .exactOptional(),
        user: AccountSchema.exactOptional(),
      })
      .meta({ description: 'The author of a change in a repository' }),
  )
  .meta({ ref: 'author' })

export type Author = z.infer<typeof AuthorSchema>

export const CommitterSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        raw: z
          .string()
          .meta({
            description:
              'The raw committer value from the repository. This may be the only value available if the committer does not match a user in Bitbucket.',
          })
          .exactOptional(),
        user: AccountSchema.exactOptional(),
      })
      .meta({ description: 'The committer of a change in a repository' }),
  )
  .meta({ ref: 'committer' })

export type Committer = z.infer<typeof CommitterSchema>

type BaseCommitType = z.infer<typeof ObjectSchema> & {
  hash?: string
  date?: string
  author?: z.infer<typeof AuthorSchema>
  committer?: z.infer<typeof CommitterSchema>
  message?: string
  summary?: { raw?: string; markup?: 'markdown' | 'creole' | 'plaintext'; html?: string }
  parents?: BaseCommitType[]
}

export const BaseCommitSchema: z.ZodType<BaseCommitType> = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        hash: z
          .string()
          .regex(/[0-9a-f]{7,}?/)
          .exactOptional(),
        date: z.iso.datetime({ offset: true }).exactOptional(),
        author: AuthorSchema.exactOptional(),
        committer: CommitterSchema.exactOptional(),
        message: z.string().exactOptional(),
        summary: z
          .strictObject({
            raw: z
              .string()
              .meta({ description: 'The text as it was typed by a user.' })
              .exactOptional(),
            markup: z
              .enum(['markdown', 'creole', 'plaintext'])
              .meta({
                description: 'The type of markup language the raw content is to be interpreted in.',
              })
              .exactOptional(),
            html: z
              .string()
              .meta({ description: "The user's content rendered as HTML." })
              .exactOptional(),
          })
          .exactOptional(),
        parents: z
          .array(z.lazy(() => BaseCommitSchema))
          .min(0)
          .exactOptional(),
      })
      .meta({ description: 'The common base type for both repository and snippet commits.' }),
  )
  .meta({ ref: 'base_commit' })

export type BaseCommit = z.infer<typeof BaseCommitSchema>

export const TeamLinksSchema = z
  .intersection(
    AccountLinksSchema,
    z
      .looseObject({
        self: LinkSchema.exactOptional(),
        html: LinkSchema.exactOptional(),
        members: LinkSchema.exactOptional(),
        projects: LinkSchema.exactOptional(),
        repositories: LinkSchema.exactOptional(),
      })
      .meta({ description: 'Links related to a Team.' }),
  )
  .meta({ ref: 'team_links' })

export type TeamLinks = z.infer<typeof TeamLinksSchema>

export const TeamSchema = z
  .intersection(
    AccountSchema,
    z
      .looseObject({ links: TeamLinksSchema.exactOptional() })
      .meta({ description: 'A team object.' }),
  )
  .meta({ ref: 'team' })

export type Team = z.infer<typeof TeamSchema>

export const ProjectSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        links: z
          .strictObject({
            html: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            avatar: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
          })
          .exactOptional(),
        uuid: z.string().meta({ description: "The project's immutable id." }).exactOptional(),
        key: z.string().meta({ description: "The project's key." }).exactOptional(),
        owner: TeamSchema.exactOptional(),
        name: z.string().meta({ description: 'The name of the project.' }).exactOptional(),
        description: z.string().exactOptional(),
        is_private: z
          .boolean()
          .meta({
            description:
              '\nIndicates whether the project is publicly accessible, or whether it is\nprivate to the team and consequently only visible to team members.\nNote that private projects cannot contain public repositories.',
          })
          .exactOptional(),
        created_on: z.iso.datetime({ offset: true }).exactOptional(),
        updated_on: z.iso.datetime({ offset: true }).exactOptional(),
        has_publicly_visible_repos: z
          .boolean()
          .meta({
            description:
              '\nIndicates whether the project contains publicly visible repositories.\nNote that private projects cannot contain public repositories.',
          })
          .exactOptional(),
        enforced_signed_commits: z
          .boolean()
          .meta({
            description:
              'Whether signed commits are required for this project:\n\n- true when the workspace is on a Premium plan and enforcement is enabled at the project or the\n  workspace level;\n- otherwise false.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'A Bitbucket project.\n            Projects are used by teams to organize repositories.',
      }),
  )
  .meta({ ref: 'project' })

export type Project = z.infer<typeof ProjectSchema>

export const ParticipantSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        user: AccountSchema.exactOptional(),
        role: z.enum(['PARTICIPANT', 'REVIEWER']).exactOptional(),
        approved: z.boolean().exactOptional(),
        state: z
          .union([z.literal('approved'), z.literal('changes_requested'), z.literal(null)])
          .exactOptional(),
        participated_on: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "The ISO8601 timestamp of the participant's action. For approvers, this is the time of their approval. For commenters and pull request reviewers who are not approvers, this is the time they last commented, or null if they have not commented.",
          })
          .exactOptional(),
      })
      .meta({
        description: "Object describing a user's role on resources like commits or pull requests.",
      }),
  )
  .meta({ ref: 'participant' })

export type Participant = z.infer<typeof ParticipantSchema>

type CommitType = z.infer<typeof BaseCommitSchema> & {
  repository?: z.infer<typeof RepositorySchema>
  participants?: z.infer<typeof ParticipantSchema>[]
}

export const CommitSchema: z.ZodType<CommitType> = z
  .intersection(
    BaseCommitSchema,
    z
      .looseObject({
        repository: z.lazy(() => RepositorySchema).exactOptional(),
        participants: z.array(ParticipantSchema).min(0).exactOptional(),
      })
      .meta({ description: 'A repository commit object.' }),
  )
  .meta({ ref: 'commit' })

export type Commit = z.infer<typeof CommitSchema>

type RepositoryType = z.infer<typeof ObjectSchema> & {
  links?: {
    self?: { href?: string; name?: string }
    html?: { href?: string; name?: string }
    avatar?: { href?: string; name?: string }
    pullrequests?: { href?: string; name?: string }
    commits?: { href?: string; name?: string }
    forks?: { href?: string; name?: string }
    watchers?: { href?: string; name?: string }
    downloads?: { href?: string; name?: string }
    clone?: { href?: string; name?: string }[]
    hooks?: { href?: string; name?: string }
  }
  uuid?: string
  full_name?: string
  is_private?: boolean
  parent?: RepositoryType
  scm?: 'git'
  owner?: z.infer<typeof AccountSchema>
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
  project?: z.infer<typeof ProjectSchema>
  mainbranch?: z.infer<typeof BranchSchema>
}

export const RepositorySchema: z.ZodType<RepositoryType> = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        links: z
          .strictObject({
            self: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            html: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            avatar: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            pullrequests: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            commits: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            forks: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            watchers: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            downloads: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            clone: z
              .array(
                z
                  .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
                  .meta({ description: 'A link to a resource related to this object.' }),
              )
              .exactOptional(),
            hooks: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
          })
          .exactOptional(),
        uuid: z
          .string()
          .meta({
            description:
              "The repository's immutable id. This can be used as a substitute for the slug segment in URLs. Doing this guarantees your URLs will survive renaming of the repository by its owner, or even transfer of the repository to a different user.",
          })
          .exactOptional(),
        full_name: z
          .string()
          .meta({
            description:
              'The concatenation of the repository owner\'s username and the slugified name, e.g. "evzijst/interruptingcow". This is the same string used in Bitbucket URLs.',
          })
          .exactOptional(),
        is_private: z.boolean().exactOptional(),
        parent: z.lazy(() => RepositorySchema).exactOptional(),
        scm: z.literal('git').exactOptional(),
        owner: AccountSchema.exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created_on: z.iso.datetime({ offset: true }).exactOptional(),
        updated_on: z.iso.datetime({ offset: true }).exactOptional(),
        size: z.int().exactOptional(),
        language: z.string().exactOptional(),
        has_issues: z
          .boolean()
          .meta({
            description:
              '\nThe issue tracker for this repository is enabled. Issue Tracker\nfeatures are not supported for repositories in workspaces\nadministered through admin.atlassian.com.\n',
          })
          .exactOptional(),
        has_wiki: z
          .boolean()
          .meta({
            description:
              '\nThe wiki for this repository is enabled. Wiki\nfeatures are not supported for repositories in workspaces\nadministered through admin.atlassian.com.\n',
          })
          .exactOptional(),
        fork_policy: z
          .enum(['allow_forks', 'no_public_forks', 'no_forks'])
          .meta({
            description:
              '\nControls the rules for forking this repository.\n\n* **allow_forks**: unrestricted forking\n* **no_public_forks**: restrict forking to private forks (forks cannot\n  be made public later)\n* **no_forks**: deny all forking\n',
          })
          .exactOptional(),
        enforced_signed_commits: z
          .boolean()
          .meta({
            description:
              'Whether signed commits are required for this repository:\n\n- true when the workspace is on a Premium plan and enforcement is enabled at the repository, project,\n  or workspace level;\n- otherwise false.',
          })
          .exactOptional(),
        project: ProjectSchema.exactOptional(),
        mainbranch: z.lazy(() => BranchSchema).exactOptional(),
      })
      .meta({ description: 'A Bitbucket repository.' }),
  )
  .meta({ ref: 'repository' })

export type Repository = z.infer<typeof RepositorySchema>

type BranchType = z.infer<typeof RefSchema> & {
  merge_strategies?: (
    | 'merge_commit'
    | 'squash'
    | 'fast_forward'
    | 'squash_fast_forward'
    | 'rebase_fast_forward'
    | 'rebase_merge'
  )[]
  default_merge_strategy?: string
}

export const BranchSchema: z.ZodType<BranchType> = z
  .intersection(
    z.lazy(() => RefSchema),
    z
      .looseObject({
        merge_strategies: z
          .array(
            z.enum([
              'merge_commit',
              'squash',
              'fast_forward',
              'squash_fast_forward',
              'rebase_fast_forward',
              'rebase_merge',
            ]),
          )
          .meta({
            description: 'Available merge strategies for pull requests targeting this branch.',
          })
          .exactOptional(),
        default_merge_strategy: z
          .string()
          .meta({
            description: 'The default merge strategy for pull requests targeting this branch.',
          })
          .exactOptional(),
      })
      .meta({ description: 'A branch object, representing a branch in a repository.' }),
  )
  .meta({ ref: 'branch' })

export type Branch = z.infer<typeof BranchSchema>

type RefType = {
  type: string
  links?: {
    self?: { href?: string; name?: string }
    commits?: { href?: string; name?: string }
    html?: { href?: string; name?: string }
  }
  name?: string
  target?: z.infer<typeof CommitSchema>
}

export const RefSchema: z.ZodType<RefType> = z
  .looseObject({
    type: z.string(),
    links: z
      .strictObject({
        self: z
          .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
          .meta({ description: 'A link to a resource related to this object.' })
          .exactOptional(),
        commits: z
          .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
          .meta({ description: 'A link to a resource related to this object.' })
          .exactOptional(),
        html: z
          .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
          .meta({ description: 'A link to a resource related to this object.' })
          .exactOptional(),
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the ref.' }).exactOptional(),
    target: z.lazy(() => CommitSchema).exactOptional(),
  })
  .meta({ description: 'A ref object, representing a branch or tag in a repository.' })
  .meta({ ref: 'ref' })

export type Ref = z.infer<typeof RefSchema>

export const DeploymentReleaseSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        uuid: z.string().meta({ description: 'The UUID identifying the release.' }).exactOptional(),
        name: z.string().meta({ description: 'The name of the release.' }).exactOptional(),
        url: z
          .url()
          .meta({ description: 'Link to the pipeline that produced the release.' })
          .exactOptional(),
        commit: CommitSchema.exactOptional(),
        created_on: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The timestamp when the release was created.' })
          .exactOptional(),
      })
      .meta({ description: 'A Bitbucket Deployment Release.' }),
  )
  .meta({ ref: 'deployment_release' })

export type DeploymentRelease = z.infer<typeof DeploymentReleaseSchema>

export const DeploymentStateSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({})
      .meta({ description: 'The representation of the progress state of a deployment.' }),
  )
  .meta({ ref: 'deployment_state' })

export type DeploymentState = z.infer<typeof DeploymentStateSchema>

export const DeploymentSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        uuid: z
          .string()
          .meta({ description: 'The UUID identifying the deployment.' })
          .exactOptional(),
        state: DeploymentStateSchema.exactOptional(),
        environment: DeploymentEnvironmentSchema.exactOptional(),
        release: DeploymentReleaseSchema.exactOptional(),
      })
      .meta({ description: 'A Bitbucket Deployment.' }),
  )
  .meta({ ref: 'deployment' })

export type Deployment = z.infer<typeof DeploymentSchema>

export const DeploymentStateUndeployedSchema = z
  .intersection(
    DeploymentStateSchema,
    z
      .looseObject({
        name: z
          .literal('UNDEPLOYED')
          .meta({ description: 'The name of deployment state (UNDEPLOYED).' })
          .exactOptional(),
        trigger_url: z
          .url()
          .meta({ description: 'Link to trigger the deployment.' })
          .exactOptional(),
      })
      .meta({ description: 'A Bitbucket Deployment UNDEPLOYED deployment state.' }),
  )
  .meta({ ref: 'deployment_state_undeployed' })

export type DeploymentStateUndeployed = z.infer<typeof DeploymentStateUndeployedSchema>

export const DeploymentStateInProgressSchema = z
  .intersection(
    DeploymentStateSchema,
    z
      .looseObject({
        name: z
          .literal('IN_PROGRESS')
          .meta({ description: 'The name of deployment state (IN_PROGRESS).' })
          .exactOptional(),
        url: z.url().meta({ description: 'Link to the deployment result.' }).exactOptional(),
        deployer: AccountSchema.exactOptional(),
        start_date: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The timestamp when the deployment was started.' })
          .exactOptional(),
      })
      .meta({ description: 'A Bitbucket Deployment IN_PROGRESS deployment state.' }),
  )
  .meta({ ref: 'deployment_state_in_progress' })

export type DeploymentStateInProgress = z.infer<typeof DeploymentStateInProgressSchema>

export const DeploymentStateCompletedStatusSchema = z
  .intersection(
    ObjectSchema,
    z.looseObject({}).meta({ description: 'The status of a completed deployment.' }),
  )
  .meta({ ref: 'deployment_state_completed_status' })

export type DeploymentStateCompletedStatus = z.infer<typeof DeploymentStateCompletedStatusSchema>

export const DeploymentStateCompletedSchema = z
  .intersection(
    DeploymentStateSchema,
    z
      .looseObject({
        name: z
          .literal('COMPLETED')
          .meta({ description: 'The name of deployment state (COMPLETED).' })
          .exactOptional(),
        url: z.url().meta({ description: 'Link to the deployment result.' }).exactOptional(),
        deployer: AccountSchema.exactOptional(),
        status: DeploymentStateCompletedStatusSchema.exactOptional(),
        start_date: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The timestamp when the deployment was started.' })
          .exactOptional(),
        completion_date: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The timestamp when the deployment completed.' })
          .exactOptional(),
      })
      .meta({ description: 'A Bitbucket Deployment COMPLETED deployment state.' }),
  )
  .meta({ ref: 'deployment_state_completed' })

export type DeploymentStateCompleted = z.infer<typeof DeploymentStateCompletedSchema>

export const DeploymentStateCompletedStatusSuccessfulSchema = z
  .intersection(
    DeploymentStateCompletedStatusSchema,
    z
      .looseObject({
        name: z
          .literal('SUCCESSFUL')
          .meta({ description: 'The name of the completed deployment status (SUCCESSFUL).' })
          .exactOptional(),
      })
      .meta({ description: 'A SUCCESSFUL completed deployment status.' }),
  )
  .meta({ ref: 'deployment_state_completed_status_successful' })

export type DeploymentStateCompletedStatusSuccessful = z.infer<
  typeof DeploymentStateCompletedStatusSuccessfulSchema
>

export const DeploymentStateCompletedStatusFailedSchema = z
  .intersection(
    DeploymentStateCompletedStatusSchema,
    z
      .looseObject({
        name: z
          .literal('FAILED')
          .meta({ description: 'The name of the completed deployment status (FAILED).' })
          .exactOptional(),
      })
      .meta({ description: 'A FAILED completed deployment status.' }),
  )
  .meta({ ref: 'deployment_state_completed_status_failed' })

export type DeploymentStateCompletedStatusFailed = z.infer<
  typeof DeploymentStateCompletedStatusFailedSchema
>

export const DeploymentStateCompletedStatusStoppedSchema = z
  .intersection(
    DeploymentStateCompletedStatusSchema,
    z
      .looseObject({
        name: z
          .literal('STOPPED')
          .meta({ description: 'The name of the completed deployment status (STOPPED).' })
          .exactOptional(),
      })
      .meta({ description: 'A STOPPED completed deployment status.' }),
  )
  .meta({ ref: 'deployment_state_completed_status_stopped' })

export type DeploymentStateCompletedStatusStopped = z.infer<
  typeof DeploymentStateCompletedStatusStoppedSchema
>

export const PaginatedDeploymentsSchema = z
  .object({
    page: z
      .int()
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    values: z
      .array(DeploymentSchema)
      .min(0)
      .meta({ description: 'The values of the current page.' })
      .exactOptional(),
    size: z
      .int()
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A paged list of deployments' })
  .meta({ ref: 'paginated_deployments' })

export type PaginatedDeployments = z.infer<typeof PaginatedDeploymentsSchema>

export const DeploymentVariableSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        uuid: z
          .string()
          .meta({ description: 'The UUID identifying the variable.' })
          .exactOptional(),
        key: z.string().meta({ description: 'The unique name of the variable.' }).exactOptional(),
        value: z
          .string()
          .meta({
            description:
              'The value of the variable. If the variable is secured, this will be empty.',
          })
          .exactOptional(),
        secured: z
          .boolean()
          .meta({
            description:
              'If true, this variable will be treated as secured. The value will never be exposed in the logs or the REST API.',
          })
          .exactOptional(),
      })
      .meta({ description: 'A Pipelines deployment variable.' }),
  )
  .meta({ ref: 'deployment_variable' })

export type DeploymentVariable = z.infer<typeof DeploymentVariableSchema>

export const PaginatedDeploymentVariableSchema = z
  .object({
    page: z
      .int()
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    values: z
      .array(DeploymentVariableSchema)
      .min(0)
      .meta({ description: 'The values of the current page.' })
      .exactOptional(),
    size: z
      .int()
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A paged list of deployment variables.' })
  .meta({ ref: 'paginated_deployment_variable' })

export type PaginatedDeploymentVariable = z.infer<typeof PaginatedDeploymentVariableSchema>

export const ReportDataSchema = z
  .object({
    type: z
      .enum(['BOOLEAN', 'DATE', 'DURATION', 'LINK', 'NUMBER', 'PERCENTAGE', 'TEXT'])
      .meta({
        description:
          'The type of data contained in the value field. If not provided, then the value will be detected as a boolean, number or string.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'A string describing what this data field represents.' })
      .exactOptional(),
    value: z.object({}).meta({ description: 'The value of the data element.' }).exactOptional(),
  })
  .meta({ description: 'A key-value element that will be displayed along with the report.' })
  .meta({ ref: 'report_data' })

export type ReportData = z.infer<typeof ReportDataSchema>

export const ReportSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        uuid: z
          .string()
          .meta({ description: 'The UUID that can be used to identify the report.' })
          .exactOptional(),
        title: z.string().meta({ description: 'The title of the report.' }).exactOptional(),
        details: z
          .string()
          .meta({ description: 'A string to describe the purpose of the report.' })
          .exactOptional(),
        external_id: z
          .string()
          .meta({
            description:
              "ID of the report provided by the report creator. It can be used to identify the report as an alternative to it's generated uuid. It is not used by Bitbucket, but only by the report creator for updating or deleting this specific report. Needs to be unique.",
          })
          .exactOptional(),
        reporter: z
          .string()
          .meta({ description: 'A string to describe the tool or company who created the report.' })
          .exactOptional(),
        link: z
          .url()
          .meta({ description: 'A URL linking to the results of the report in an external tool.' })
          .exactOptional(),
        remote_link_enabled: z
          .boolean()
          .meta({
            description:
              'If enabled, a remote link is created in Jira for the work item associated with the commit the report belongs to.',
          })
          .exactOptional(),
        logo_url: z
          .url()
          .meta({
            description:
              'A URL to the report logo. If none is provided, the default insights logo will be used.',
          })
          .exactOptional(),
        report_type: z
          .enum(['SECURITY', 'COVERAGE', 'TEST', 'BUG'])
          .meta({ description: 'The type of the report.' })
          .exactOptional(),
        result: z
          .enum(['PASSED', 'FAILED', 'PENDING'])
          .meta({
            description: 'The state of the report. May be set to PENDING and later updated.',
          })
          .exactOptional(),
        data: z
          .array(ReportDataSchema)
          .meta({
            description:
              'An array of data fields to display information on the report. Maximum 10.',
          })
          .exactOptional(),
        created_on: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The timestamp when the report was created.' })
          .exactOptional(),
        updated_on: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The timestamp when the report was updated.' })
          .exactOptional(),
      })
      .meta({ description: 'A report for a commit.' }),
  )
  .meta({ ref: 'report' })

export type Report = z.infer<typeof ReportSchema>

export const ReportAnnotationSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        external_id: z
          .string()
          .meta({
            description:
              "ID of the annotation provided by the annotation creator. It can be used to identify the annotation as an alternative to it's generated uuid. It is not used by Bitbucket, but only by the annotation creator for updating or deleting this specific annotation. Needs to be unique.",
          })
          .exactOptional(),
        uuid: z
          .string()
          .meta({ description: 'The UUID that can be used to identify the annotation.' })
          .exactOptional(),
        annotation_type: z
          .enum(['VULNERABILITY', 'CODE_SMELL', 'BUG'])
          .meta({ description: 'The type of the report.' })
          .exactOptional(),
        path: z
          .string()
          .meta({
            description:
              'The path of the file on which this annotation should be placed. This is the path of the file relative to the git repository. If no path is provided, then it will appear in the overview modal on all pull requests where the tip of the branch is the given commit, regardless of which files were modified.',
          })
          .exactOptional(),
        line: z
          .int()
          .min(1)
          .meta({
            description:
              'The line number that the annotation should belong to. If no line number is provided, then it will default to 0 and in a pull request it will appear at the top of the file specified by the path field.',
          })
          .exactOptional(),
        summary: z
          .string()
          .meta({ description: 'The message to display to users.' })
          .exactOptional(),
        details: z
          .string()
          .meta({ description: 'The details to show to users when clicking on the annotation.' })
          .exactOptional(),
        result: z
          .enum(['PASSED', 'FAILED', 'SKIPPED', 'IGNORED'])
          .meta({
            description: 'The state of the report. May be set to PENDING and later updated.',
          })
          .exactOptional(),
        severity: z
          .enum(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'])
          .meta({ description: 'The severity of the annotation.' })
          .exactOptional(),
        link: z
          .url()
          .meta({ description: 'A URL linking to the annotation in an external tool.' })
          .exactOptional(),
        created_on: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The timestamp when the report was created.' })
          .exactOptional(),
        updated_on: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The timestamp when the report was updated.' })
          .exactOptional(),
      })
      .meta({ description: 'A report for a commit.' }),
  )
  .meta({ ref: 'report_annotation' })

export type ReportAnnotation = z.infer<typeof ReportAnnotationSchema>

export const PaginatedReportsSchema = z
  .object({
    page: z
      .int()
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    values: z
      .array(ReportSchema)
      .min(0)
      .meta({ description: 'The values of the current page.' })
      .exactOptional(),
    size: z
      .int()
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of reports.' })
  .meta({ ref: 'paginated_reports' })

export type PaginatedReports = z.infer<typeof PaginatedReportsSchema>

export const PaginatedAnnotationsSchema = z
  .object({
    page: z
      .int()
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    values: z
      .array(ReportAnnotationSchema)
      .min(0)
      .meta({ description: 'The values of the current page.' })
      .exactOptional(),
    size: z
      .int()
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of annotations.' })
  .meta({ ref: 'paginated_annotations' })

export type PaginatedAnnotations = z.infer<typeof PaginatedAnnotationsSchema>

export const PipelinesConfigSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        enabled: z
          .boolean()
          .meta({ description: 'Whether Pipelines is enabled for the repository.' })
          .exactOptional(),
        repository: RepositorySchema.exactOptional(),
      })
      .meta({ description: 'The Pipelines configuration for a repository.' }),
  )
  .meta({ ref: 'pipelines_config' })

export type PipelinesConfig = z.infer<typeof PipelinesConfigSchema>

export const PipelineTargetSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({})
      .meta({ description: 'A representation of the target that a pipeline executes on.' }),
  )
  .meta({ ref: 'pipeline_target' })

export type PipelineTarget = z.infer<typeof PipelineTargetSchema>

export const PipelineTriggerSchema = z
  .intersection(
    ObjectSchema,
    z.looseObject({}).meta({ description: 'A representation of the trigger used for a pipeline.' }),
  )
  .meta({ ref: 'pipeline_trigger' })

export type PipelineTrigger = z.infer<typeof PipelineTriggerSchema>

export const PipelineStateSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({})
      .meta({ description: 'The representation of the progress state of a pipeline.' }),
  )
  .meta({ ref: 'pipeline_state' })

export type PipelineState = z.infer<typeof PipelineStateSchema>

export const PipelineVariableSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        uuid: z
          .string()
          .meta({ description: 'The UUID identifying the variable.' })
          .exactOptional(),
        key: z.string().meta({ description: 'The unique name of the variable.' }).exactOptional(),
        value: z
          .string()
          .meta({
            description:
              'The value of the variable. If the variable is secured, this will be empty.',
          })
          .exactOptional(),
        secured: z
          .boolean()
          .meta({
            description:
              'If true, this variable will be treated as secured. The value will never be exposed in the logs or the REST API.',
          })
          .exactOptional(),
      })
      .meta({ description: 'A Pipelines variable.' }),
  )
  .meta({ ref: 'pipeline_variable' })

export type PipelineVariable = z.infer<typeof PipelineVariableSchema>

export const PipelineConfigurationSourceSchema = z
  .object({
    source: z.string().meta({ description: 'Identifier of the configuration source' }),
    uri: z
      .url()
      .meta({ description: 'Link to the configuration source view or its immediate content' }),
  })
  .meta({ description: 'Information about the source of the pipeline configuration' })
  .meta({ ref: 'pipeline_configuration_source' })

export type PipelineConfigurationSource = z.infer<typeof PipelineConfigurationSourceSchema>

export const PipelinesLinksSectionHrefSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({ href: z.url().meta({ description: 'A link' }).exactOptional() })
      .meta({ description: 'A links section href' }),
  )
  .meta({ ref: 'pipelines_links_section_href' })

export type PipelinesLinksSectionHref = z.infer<typeof PipelinesLinksSectionHrefSchema>

export const PipelinesPipelineLinksSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        self: PipelinesLinksSectionHrefSchema.exactOptional(),
        steps: PipelinesLinksSectionHrefSchema.exactOptional(),
      })
      .meta({ description: 'Links section for a Pipeline.' }),
  )
  .meta({ ref: 'pipelines_pipeline_links' })

export type PipelinesPipelineLinks = z.infer<typeof PipelinesPipelineLinksSchema>

export const PipelineSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        uuid: z
          .string()
          .meta({ description: 'The UUID identifying the pipeline.' })
          .exactOptional(),
        build_number: z
          .int()
          .meta({ description: 'The build number of the pipeline.' })
          .exactOptional(),
        creator: AccountSchema.exactOptional(),
        repository: RepositorySchema.exactOptional(),
        target: PipelineTargetSchema.exactOptional(),
        trigger: PipelineTriggerSchema.exactOptional(),
        state: PipelineStateSchema.exactOptional(),
        variables: z
          .array(PipelineVariableSchema)
          .min(0)
          .meta({ description: 'The variables for the pipeline.' })
          .exactOptional(),
        created_on: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The timestamp when the pipeline was created.' })
          .exactOptional(),
        completed_on: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The timestamp when the Pipeline was completed. This is not set if the pipeline is still in progress.',
          })
          .exactOptional(),
        build_seconds_used: z
          .int()
          .meta({ description: 'The number of build seconds used by this pipeline.' })
          .exactOptional(),
        configuration_sources: z
          .array(PipelineConfigurationSourceSchema)
          .min(0)
          .meta({ description: 'An ordered list of sources of the pipeline configuration' })
          .exactOptional(),
        links: PipelinesPipelineLinksSchema.exactOptional(),
      })
      .meta({ description: 'A Bitbucket Pipeline. This represents an actual pipeline result.' }),
  )
  .meta({ ref: 'pipeline' })

export type Pipeline = z.infer<typeof PipelineSchema>

export const PipelineCacheSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        uuid: z
          .string()
          .meta({ description: 'The UUID identifying the pipeline cache.' })
          .exactOptional(),
        pipeline_uuid: z
          .string()
          .meta({ description: 'The UUID of the pipeline that created the cache.' })
          .exactOptional(),
        step_uuid: z
          .string()
          .meta({ description: 'The uuid of the step that created the cache.' })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the cache.' }).exactOptional(),
        key_hash: z
          .string()
          .meta({ description: 'The key hash of the cache version.' })
          .exactOptional(),
        path: z
          .string()
          .meta({ description: 'The path where the cache contents were retrieved from.' })
          .exactOptional(),
        file_size_bytes: z
          .int()
          .meta({ description: 'The size of the file containing the archive of the cache.' })
          .exactOptional(),
        created_on: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The timestamp when the cache was created.' })
          .exactOptional(),
      })
      .meta({
        description: 'A representation of metadata for a pipeline cache for given repository.',
      }),
  )
  .meta({ ref: 'pipeline_cache' })

export type PipelineCache = z.infer<typeof PipelineCacheSchema>

export const PaginatedPipelineCachesSchema = z
  .object({
    page: z
      .int()
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    values: z
      .array(PipelineCacheSchema)
      .min(0)
      .meta({ description: 'The values of the current page.' })
      .exactOptional(),
    size: z
      .int()
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A paged list of pipeline caches' })
  .meta({ ref: 'paginated_pipeline_caches' })

export type PaginatedPipelineCaches = z.infer<typeof PaginatedPipelineCachesSchema>

export const PipelineCacheContentUriSchema = z
  .object({
    uri: z.url().meta({ description: 'The uri for pipeline cache content.' }).exactOptional(),
  })
  .meta({ description: 'A representation of the location of pipeline cache content.' })
  .meta({ ref: 'pipeline_cache_content_uri' })

export type PipelineCacheContentUri = z.infer<typeof PipelineCacheContentUriSchema>

export const PipelineSelectorSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        type: z
          .enum(['branches', 'tags', 'bookmarks', 'default', 'custom'])
          .meta({ description: 'The type of selector.' })
          .exactOptional(),
        pattern: z
          .string()
          .meta({ description: 'The name of the matching pipeline definition.' })
          .exactOptional(),
      })
      .meta({
        description:
          'A representation of the selector that was used to identify the pipeline in the YML file.',
      }),
  )
  .meta({ ref: 'pipeline_selector' })

export type PipelineSelector = z.infer<typeof PipelineSelectorSchema>

export const PipelineRefTargetSchema = z
  .intersection(
    PipelineTargetSchema,
    z
      .looseObject({
        ref_type: z
          .enum(['branch', 'tag', 'named_branch', 'bookmark'])
          .meta({ description: 'The type of reference (branch/tag).' })
          .exactOptional(),
        ref_name: z.string().meta({ description: 'The name of the reference.' }).exactOptional(),
        commit: CommitSchema.exactOptional(),
        selector: PipelineSelectorSchema.exactOptional(),
      })
      .meta({ description: 'A Bitbucket Pipelines reference target.' }),
  )
  .meta({ ref: 'pipeline_ref_target' })

export type PipelineRefTarget = z.infer<typeof PipelineRefTargetSchema>

export const PipelineCommitTargetSchema = z
  .intersection(
    PipelineTargetSchema,
    z
      .looseObject({
        commit: CommitSchema.exactOptional(),
        selector: PipelineSelectorSchema.exactOptional(),
      })
      .meta({ description: 'A Bitbucket Pipelines commit target.' }),
  )
  .meta({ ref: 'pipeline_commit_target' })

export type PipelineCommitTarget = z.infer<typeof PipelineCommitTargetSchema>

export const PipelineTriggerPushSchema = z
  .intersection(
    PipelineTriggerSchema,
    z.looseObject({}).meta({ description: 'A Bitbucket Pipelines PUSH trigger.' }),
  )
  .meta({ ref: 'pipeline_trigger_push' })

export type PipelineTriggerPush = z.infer<typeof PipelineTriggerPushSchema>

export const PipelineTriggerManualSchema = z
  .intersection(
    PipelineTriggerSchema,
    z.looseObject({}).meta({ description: 'A Bitbucket Pipelines MANUAL trigger.' }),
  )
  .meta({ ref: 'pipeline_trigger_manual' })

export type PipelineTriggerManual = z.infer<typeof PipelineTriggerManualSchema>

export const PipelineStatePendingSchema = z
  .intersection(
    PipelineStateSchema,
    z
      .looseObject({
        name: z
          .literal('PENDING')
          .meta({ description: 'The name of pipeline state (PENDING).' })
          .exactOptional(),
      })
      .meta({ description: 'A Bitbucket Pipelines PENDING pipeline state.' }),
  )
  .meta({ ref: 'pipeline_state_pending' })

export type PipelineStatePending = z.infer<typeof PipelineStatePendingSchema>

export const PipelineStateInProgressStageSchema = z
  .intersection(
    ObjectSchema,
    z.looseObject({}).meta({ description: 'A result of an in progress pipeline state.' }),
  )
  .meta({ ref: 'pipeline_state_in_progress_stage' })

export type PipelineStateInProgressStage = z.infer<typeof PipelineStateInProgressStageSchema>

export const PipelineStateInProgressSchema = z
  .intersection(
    PipelineStateSchema,
    z
      .looseObject({
        name: z
          .literal('IN_PROGRESS')
          .meta({ description: 'The name of pipeline state (IN_PROGRESS).' })
          .exactOptional(),
        stage: PipelineStateInProgressStageSchema.exactOptional(),
      })
      .meta({ description: 'A Bitbucket Pipelines IN_PROGRESS pipeline state.' }),
  )
  .meta({ ref: 'pipeline_state_in_progress' })

export type PipelineStateInProgress = z.infer<typeof PipelineStateInProgressSchema>

export const PipelineStateInProgressRunningSchema = z
  .intersection(
    PipelineStateInProgressStageSchema,
    z
      .looseObject({
        name: z
          .literal('RUNNING')
          .meta({ description: 'The name of the stage (RUNNING)' })
          .exactOptional(),
      })
      .meta({
        description: 'A Bitbucket Pipelines RUNNING stage of a pipeline that is in progress.',
      }),
  )
  .meta({ ref: 'pipeline_state_in_progress_running' })

export type PipelineStateInProgressRunning = z.infer<typeof PipelineStateInProgressRunningSchema>

export const PipelineStateInProgressPausedSchema = z
  .intersection(
    PipelineStateInProgressStageSchema,
    z
      .looseObject({
        name: z
          .literal('PAUSED')
          .meta({ description: 'The name of the stage (PAUSED)' })
          .exactOptional(),
      })
      .meta({
        description: 'A Bitbucket Pipelines PAUSED stage of a pipeline that is in progress.',
      }),
  )
  .meta({ ref: 'pipeline_state_in_progress_paused' })

export type PipelineStateInProgressPaused = z.infer<typeof PipelineStateInProgressPausedSchema>

export const PipelineStateCompletedResultSchema = z
  .intersection(
    ObjectSchema,
    z.looseObject({}).meta({ description: 'A result of a completed pipeline state.' }),
  )
  .meta({ ref: 'pipeline_state_completed_result' })

export type PipelineStateCompletedResult = z.infer<typeof PipelineStateCompletedResultSchema>

export const PipelineStateCompletedSchema = z
  .intersection(
    PipelineStateSchema,
    z
      .looseObject({
        name: z
          .literal('COMPLETED')
          .meta({ description: 'The name of pipeline state (COMPLETED).' })
          .exactOptional(),
        result: PipelineStateCompletedResultSchema.exactOptional(),
      })
      .meta({ description: 'A Bitbucket Pipelines COMPLETED pipeline state.' }),
  )
  .meta({ ref: 'pipeline_state_completed' })

export type PipelineStateCompleted = z.infer<typeof PipelineStateCompletedSchema>

export const PipelineErrorSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        key: z.string().meta({ description: 'The error key.' }).exactOptional(),
        message: z.string().meta({ description: 'The error message.' }).exactOptional(),
      })
      .meta({ description: 'An error causing a pipeline failure.' }),
  )
  .meta({ ref: 'pipeline_error' })

export type PipelineError = z.infer<typeof PipelineErrorSchema>

export const PipelineStateCompletedErrorSchema = z
  .intersection(
    PipelineStateCompletedResultSchema,
    z
      .looseObject({
        name: z
          .literal('ERROR')
          .meta({ description: 'The name of the result (ERROR)' })
          .exactOptional(),
        error: PipelineErrorSchema.exactOptional(),
      })
      .meta({ description: 'A Bitbucket Pipelines ERROR pipeline result.' }),
  )
  .meta({ ref: 'pipeline_state_completed_error' })

export type PipelineStateCompletedError = z.infer<typeof PipelineStateCompletedErrorSchema>

export const PipelineStateCompletedFailedSchema = z
  .intersection(
    PipelineStateCompletedResultSchema,
    z
      .looseObject({
        name: z
          .literal('FAILED')
          .meta({ description: 'The name of the failed result (FAILED).' })
          .exactOptional(),
      })
      .meta({ description: 'A Bitbucket Pipelines FAILED pipeline result.' }),
  )
  .meta({ ref: 'pipeline_state_completed_failed' })

export type PipelineStateCompletedFailed = z.infer<typeof PipelineStateCompletedFailedSchema>

export const PipelineStateCompletedStoppedSchema = z
  .intersection(
    PipelineStateCompletedResultSchema,
    z
      .looseObject({
        name: z
          .literal('STOPPED')
          .meta({ description: 'The name of the stopped result (STOPPED).' })
          .exactOptional(),
      })
      .meta({ description: 'A Bitbucket Pipelines STOPPED pipeline result.' }),
  )
  .meta({ ref: 'pipeline_state_completed_stopped' })

export type PipelineStateCompletedStopped = z.infer<typeof PipelineStateCompletedStoppedSchema>

export const PipelineStateCompletedExpiredSchema = z
  .intersection(
    PipelineStateCompletedResultSchema,
    z
      .looseObject({
        name: z
          .literal('EXPIRED')
          .meta({ description: 'The name of the stopped result (EXPIRED).' })
          .exactOptional(),
      })
      .meta({ description: 'A Bitbucket Pipelines EXPIRED pipeline result.' }),
  )
  .meta({ ref: 'pipeline_state_completed_expired' })

export type PipelineStateCompletedExpired = z.infer<typeof PipelineStateCompletedExpiredSchema>

export const PipelineStateCompletedSuccessfulSchema = z
  .intersection(
    PipelineStateCompletedResultSchema,
    z
      .looseObject({
        name: z
          .literal('SUCCESSFUL')
          .meta({ description: 'The name of the successful result (SUCCESSFUL).' })
          .exactOptional(),
      })
      .meta({ description: 'A Bitbucket Pipelines SUCCESSFUL pipeline result.' }),
  )
  .meta({ ref: 'pipeline_state_completed_successful' })

export type PipelineStateCompletedSuccessful = z.infer<
  typeof PipelineStateCompletedSuccessfulSchema
>

export const PipelineSshPublicKeySchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        key_type: z.string().meta({ description: 'The type of the public key.' }).exactOptional(),
        key: z.string().meta({ description: 'The base64 encoded public key.' }).exactOptional(),
        md5_fingerprint: z
          .string()
          .meta({ description: 'The MD5 fingerprint of the public key.' })
          .exactOptional(),
        sha256_fingerprint: z
          .string()
          .meta({ description: 'The SHA-256 fingerprint of the public key.' })
          .exactOptional(),
      })
      .meta({ description: 'A Pipelines known host public key.' }),
  )
  .meta({ ref: 'pipeline_ssh_public_key' })

export type PipelineSshPublicKey = z.infer<typeof PipelineSshPublicKeySchema>

export const PipelineKnownHostSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        uuid: z
          .string()
          .meta({ description: 'The UUID identifying the known host.' })
          .exactOptional(),
        hostname: z
          .string()
          .meta({ description: 'The hostname of the known host.' })
          .exactOptional(),
        public_key: PipelineSshPublicKeySchema.exactOptional(),
      })
      .meta({ description: 'A Pipelines known host.' }),
  )
  .meta({ ref: 'pipeline_known_host' })

export type PipelineKnownHost = z.infer<typeof PipelineKnownHostSchema>

export const PipelineSshKeyPairSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        private_key: z
          .string()
          .meta({
            description:
              'The SSH private key. This value will be empty when retrieving the SSH key pair.',
          })
          .exactOptional(),
        public_key: z.string().meta({ description: 'The SSH public key.' }).exactOptional(),
      })
      .meta({ description: 'A Pipelines SSH key pair.' }),
  )
  .meta({ ref: 'pipeline_ssh_key_pair' })

export type PipelineSshKeyPair = z.infer<typeof PipelineSshKeyPairSchema>

export const PipelineScheduleSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        uuid: z
          .string()
          .meta({ description: 'The UUID identifying the schedule.' })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({ description: 'Whether the schedule is enabled.' })
          .exactOptional(),
        target: PipelineRefTargetSchema.exactOptional(),
        cron_pattern: z
          .string()
          .meta({
            description:
              'The cron expression with second precision (7 fields) that the schedule applies. For example, for expression: 0 0 12 * * ? *, will execute at 12pm UTC every day.',
          })
          .exactOptional(),
        created_on: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The timestamp when the schedule was created.' })
          .exactOptional(),
        updated_on: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The timestamp when the schedule was updated.' })
          .exactOptional(),
      })
      .meta({ description: 'A Pipelines schedule.' }),
  )
  .meta({ ref: 'pipeline_schedule' })

export type PipelineSchedule = z.infer<typeof PipelineScheduleSchema>

export const PipelineSchedulePostRequestBodySchema = z
  .intersection(
    ObjectSchema,
    z.looseObject({
      target: z
        .object({
          selector: PipelineSelectorSchema,
          ref_name: z.string().meta({ description: 'The name of the reference.' }),
          ref_type: z
            .literal('branch')
            .meta({ description: 'The type of reference (branch only).' }),
        })
        .meta({ description: 'The target on which the schedule will be executed.' }),
      enabled: z
        .boolean()
        .meta({ description: 'Whether the schedule is enabled.' })
        .exactOptional(),
      cron_pattern: z
        .string()
        .meta({
          description:
            'The cron expression with second precision (7 fields) that the schedule applies. For example, for expression: 0 0 12 * * ? *, will execute at 12pm UTC every day.',
        }),
    }),
  )
  .meta({ ref: 'pipeline_schedule_post_request_body' })

export type PipelineSchedulePostRequestBody = z.infer<typeof PipelineSchedulePostRequestBodySchema>

export const PipelineSchedulePutRequestBodySchema = z
  .intersection(
    ObjectSchema,
    z.looseObject({
      enabled: z
        .boolean()
        .meta({ description: 'Whether the schedule is enabled.' })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'pipeline_schedule_put_request_body' })

export type PipelineSchedulePutRequestBody = z.infer<typeof PipelineSchedulePutRequestBodySchema>

export const PaginatedPipelineSchedulesSchema = z
  .object({
    page: z
      .int()
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    values: z
      .array(PipelineScheduleSchema)
      .min(0)
      .meta({ description: 'The values of the current page.' })
      .exactOptional(),
    size: z
      .int()
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A paged list of schedules' })
  .meta({ ref: 'paginated_pipeline_schedules' })

export type PaginatedPipelineSchedules = z.infer<typeof PaginatedPipelineSchedulesSchema>

export const PipelineScheduleExecutionSchema = z
  .intersection(
    ObjectSchema,
    z.looseObject({}).meta({ description: 'A Pipelines schedule execution.' }),
  )
  .meta({ ref: 'pipeline_schedule_execution' })

export type PipelineScheduleExecution = z.infer<typeof PipelineScheduleExecutionSchema>

export const PipelineScheduleExecutionExecutedSchema = z
  .intersection(
    PipelineScheduleExecutionSchema,
    z
      .looseObject({ pipeline: PipelineSchema.exactOptional() })
      .meta({ description: 'A Pipelines executed schedule execution.' }),
  )
  .meta({ ref: 'pipeline_schedule_execution_executed' })

export type PipelineScheduleExecutionExecuted = z.infer<
  typeof PipelineScheduleExecutionExecutedSchema
>

export const PipelineScheduleExecutionErroredSchema = z
  .intersection(
    PipelineScheduleExecutionSchema,
    z
      .looseObject({ error: PipelineErrorSchema.exactOptional() })
      .meta({ description: 'A Pipelines schedule execution that failed to be executed.' }),
  )
  .meta({ ref: 'pipeline_schedule_execution_errored' })

export type PipelineScheduleExecutionErrored = z.infer<
  typeof PipelineScheduleExecutionErroredSchema
>

export const PaginatedPipelineScheduleExecutionsSchema = z
  .object({
    page: z
      .int()
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    values: z
      .array(PipelineScheduleExecutionSchema)
      .min(0)
      .meta({ description: 'The values of the current page.' })
      .exactOptional(),
    size: z
      .int()
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A paged list of the executions of a schedule.' })
  .meta({ ref: 'paginated_pipeline_schedule_executions' })

export type PaginatedPipelineScheduleExecutions = z.infer<
  typeof PaginatedPipelineScheduleExecutionsSchema
>

export const PipelineBuildNumberSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        next: z
          .int()
          .meta({ description: 'The next number that will be used as build number.' })
          .exactOptional(),
      })
      .meta({ description: 'A Pipelines build number.' }),
  )
  .meta({ ref: 'pipeline_build_number' })

export type PipelineBuildNumber = z.infer<typeof PipelineBuildNumberSchema>

export const PipelineStepStateSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({})
      .meta({ description: 'The representation of the progress state of a pipeline step.' }),
  )
  .meta({ ref: 'pipeline_step_state' })

export type PipelineStepState = z.infer<typeof PipelineStepStateSchema>

export const PipelineImageSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The name of the image. If the image is hosted on DockerHub the short name can be used, otherwise the fully qualified name is required here.',
      })
      .exactOptional(),
    username: z
      .string()
      .meta({
        description:
          'The username needed to authenticate with the Docker registry. Only required when using a private Docker image.',
      })
      .exactOptional(),
    password: z
      .string()
      .meta({
        description:
          'The password needed to authenticate with the Docker registry. Only required when using a private Docker image.',
      })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description:
          'The email needed to authenticate with the Docker registry. Only required when using a private Docker image.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The definition of a Docker image that can be used for a Bitbucket Pipelines step execution context.',
  })
  .meta({ ref: 'pipeline_image' })

export type PipelineImage = z.infer<typeof PipelineImageSchema>

export const PipelineCommandSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the command.' }).exactOptional(),
    command: z.string().meta({ description: 'The executable command.' }).exactOptional(),
  })
  .meta({ description: 'An executable pipeline command.' })
  .meta({ ref: 'pipeline_command' })

export type PipelineCommand = z.infer<typeof PipelineCommandSchema>

export const PipelineStepSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        uuid: z.string().meta({ description: 'The UUID identifying the step.' }).exactOptional(),
        started_on: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "The timestamp when the step execution was started. This is not set when the step hasn't executed yet.",
          })
          .exactOptional(),
        completed_on: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The timestamp when the step execution was completed. This is not set if the step is still in progress.',
          })
          .exactOptional(),
        state: PipelineStepStateSchema.exactOptional(),
        image: PipelineImageSchema.exactOptional(),
        setup_commands: z
          .array(PipelineCommandSchema)
          .meta({
            description:
              'The list of commands that are executed as part of the setup phase of the build. These commands are executed outside the build container.',
          })
          .exactOptional(),
        script_commands: z
          .array(PipelineCommandSchema)
          .meta({
            description:
              'The list of build commands. These commands are executed in the build container.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'A step of a Bitbucket pipeline. This represents the actual result of the step execution.',
      }),
  )
  .meta({ ref: 'pipeline_step' })

export type PipelineStep = z.infer<typeof PipelineStepSchema>

export const PipelineStepStatePendingSchema = z
  .intersection(
    PipelineStepStateSchema,
    z
      .looseObject({
        name: z
          .literal('PENDING')
          .meta({ description: 'The name of pipeline step state (PENDING).' })
          .exactOptional(),
      })
      .meta({ description: 'A Bitbucket Pipelines PENDING pipeline step state.' }),
  )
  .meta({ ref: 'pipeline_step_state_pending' })

export type PipelineStepStatePending = z.infer<typeof PipelineStepStatePendingSchema>

export const PipelineStepStateReadySchema = z
  .intersection(
    PipelineStepStateSchema,
    z
      .looseObject({
        name: z
          .literal('READY')
          .meta({ description: 'The name of pipeline step state (READY).' })
          .exactOptional(),
      })
      .meta({ description: 'A Bitbucket Pipelines READY pipeline step state.' }),
  )
  .meta({ ref: 'pipeline_step_state_ready' })

export type PipelineStepStateReady = z.infer<typeof PipelineStepStateReadySchema>

export const PipelineStepStateInProgressSchema = z
  .intersection(
    PipelineStepStateSchema,
    z
      .looseObject({
        name: z
          .literal('IN_PROGRESS')
          .meta({ description: 'The name of pipeline step state (IN_PROGRESS).' })
          .exactOptional(),
      })
      .meta({ description: 'A Bitbucket Pipelines IN_PROGRESS pipeline step state.' }),
  )
  .meta({ ref: 'pipeline_step_state_in_progress' })

export type PipelineStepStateInProgress = z.infer<typeof PipelineStepStateInProgressSchema>

export const PipelineStepStateCompletedResultSchema = z
  .intersection(
    ObjectSchema,
    z.looseObject({}).meta({ description: 'A result of a completed pipeline step state.' }),
  )
  .meta({ ref: 'pipeline_step_state_completed_result' })

export type PipelineStepStateCompletedResult = z.infer<
  typeof PipelineStepStateCompletedResultSchema
>

export const PipelineStepStateCompletedSchema = z
  .intersection(
    PipelineStepStateSchema,
    z
      .looseObject({
        name: z
          .literal('COMPLETED')
          .meta({ description: 'The name of pipeline step state (COMPLETED).' })
          .exactOptional(),
        result: PipelineStepStateCompletedResultSchema.exactOptional(),
      })
      .meta({ description: 'A Bitbucket Pipelines COMPLETED pipeline step state.' }),
  )
  .meta({ ref: 'pipeline_step_state_completed' })

export type PipelineStepStateCompleted = z.infer<typeof PipelineStepStateCompletedSchema>

export const PipelineStepErrorSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        key: z.string().meta({ description: 'The error key.' }).exactOptional(),
        message: z.string().meta({ description: 'The error message.' }).exactOptional(),
      })
      .meta({ description: 'An error causing a step failure.' }),
  )
  .meta({ ref: 'pipeline_step_error' })

export type PipelineStepError = z.infer<typeof PipelineStepErrorSchema>

export const PipelineStepStateCompletedErrorSchema = z
  .intersection(
    PipelineStepStateCompletedResultSchema,
    z
      .looseObject({
        name: z
          .literal('ERROR')
          .meta({ description: 'The name of the result (ERROR)' })
          .exactOptional(),
        error: PipelineStepErrorSchema.exactOptional(),
      })
      .meta({ description: 'A Bitbucket Pipelines ERROR pipeline step result.' }),
  )
  .meta({ ref: 'pipeline_step_state_completed_error' })

export type PipelineStepStateCompletedError = z.infer<typeof PipelineStepStateCompletedErrorSchema>

export const PipelineStepStateCompletedFailedSchema = z
  .intersection(
    PipelineStepStateCompletedResultSchema,
    z
      .looseObject({
        name: z
          .literal('FAILED')
          .meta({ description: 'The name of the result (FAILED)' })
          .exactOptional(),
      })
      .meta({ description: 'A Bitbucket Pipelines FAILED pipeline step result.' }),
  )
  .meta({ ref: 'pipeline_step_state_completed_failed' })

export type PipelineStepStateCompletedFailed = z.infer<
  typeof PipelineStepStateCompletedFailedSchema
>

export const PipelineStepStateCompletedStoppedSchema = z
  .intersection(
    PipelineStepStateCompletedResultSchema,
    z
      .looseObject({
        name: z
          .literal('STOPPED')
          .meta({ description: 'The name of the result (STOPPED)' })
          .exactOptional(),
      })
      .meta({ description: 'A Bitbucket Pipelines STOPPED pipeline step result.' }),
  )
  .meta({ ref: 'pipeline_step_state_completed_stopped' })

export type PipelineStepStateCompletedStopped = z.infer<
  typeof PipelineStepStateCompletedStoppedSchema
>

export const PipelineStepStateCompletedNotRunSchema = z
  .intersection(
    PipelineStepStateCompletedResultSchema,
    z
      .looseObject({
        name: z
          .literal('NOT_RUN')
          .meta({ description: 'The name of the result (NOT_RUN)' })
          .exactOptional(),
      })
      .meta({ description: 'A Bitbucket Pipelines NOT_RUN pipeline step result.' }),
  )
  .meta({ ref: 'pipeline_step_state_completed_not_run' })

export type PipelineStepStateCompletedNotRun = z.infer<
  typeof PipelineStepStateCompletedNotRunSchema
>

export const PipelineStepStateCompletedExpiredSchema = z
  .intersection(
    PipelineStepStateCompletedResultSchema,
    z
      .looseObject({
        name: z
          .literal('EXPIRED')
          .meta({ description: 'The name of the result (EXPIRED)' })
          .exactOptional(),
      })
      .meta({ description: 'A Bitbucket Pipelines EXPIRED pipeline step result.' }),
  )
  .meta({ ref: 'pipeline_step_state_completed_expired' })

export type PipelineStepStateCompletedExpired = z.infer<
  typeof PipelineStepStateCompletedExpiredSchema
>

export const PipelineStepStateCompletedSuccessfulSchema = z
  .intersection(
    PipelineStepStateCompletedResultSchema,
    z
      .looseObject({
        name: z
          .literal('SUCCESSFUL')
          .meta({ description: 'The name of the result (SUCCESSFUL)' })
          .exactOptional(),
      })
      .meta({ description: 'A Bitbucket Pipelines SUCCESSFUL pipeline step result.' }),
  )
  .meta({ ref: 'pipeline_step_state_completed_successful' })

export type PipelineStepStateCompletedSuccessful = z.infer<
  typeof PipelineStepStateCompletedSuccessfulSchema
>

export const PaginatedPipelinesSchema = z
  .object({
    page: z
      .int()
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    values: z
      .array(PipelineSchema)
      .min(0)
      .meta({ description: 'The values of the current page.' })
      .exactOptional(),
    size: z
      .int()
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A paged list of pipelines' })
  .meta({ ref: 'paginated_pipelines' })

export type PaginatedPipelines = z.infer<typeof PaginatedPipelinesSchema>

export const PaginatedPipelineKnownHostsSchema = z
  .object({
    page: z
      .int()
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    values: z
      .array(PipelineKnownHostSchema)
      .min(0)
      .meta({ description: 'The values of the current page.' })
      .exactOptional(),
    size: z
      .int()
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A paged list of known hosts.' })
  .meta({ ref: 'paginated_pipeline_known_hosts' })

export type PaginatedPipelineKnownHosts = z.infer<typeof PaginatedPipelineKnownHostsSchema>

export const PaginatedPipelineVariablesSchema = z
  .object({
    page: z
      .int()
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    values: z
      .array(PipelineVariableSchema)
      .min(0)
      .meta({ description: 'The values of the current page.' })
      .exactOptional(),
    size: z
      .int()
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A paged list of variables.' })
  .meta({ ref: 'paginated_pipeline_variables' })

export type PaginatedPipelineVariables = z.infer<typeof PaginatedPipelineVariablesSchema>

export const PaginatedPipelineStepsSchema = z
  .object({
    page: z
      .int()
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    values: z
      .array(PipelineStepSchema)
      .min(0)
      .meta({ description: 'The values of the current page.' })
      .exactOptional(),
    size: z
      .int()
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A paged list of pipeline steps.' })
  .meta({ ref: 'paginated_pipeline_steps' })

export type PaginatedPipelineSteps = z.infer<typeof PaginatedPipelineStepsSchema>

export const PipelineRunnerVersionSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        version: z
          .string()
          .meta({ description: 'The currently installed version of the runner.' })
          .exactOptional(),
        current: z
          .string()
          .meta({ description: 'The current recommended version of the runner.' })
          .exactOptional(),
      })
      .meta({ description: 'Version information for a runner.' }),
  )
  .meta({ ref: 'pipeline_runner_version' })

export type PipelineRunnerVersion = z.infer<typeof PipelineRunnerVersionSchema>

export const PipelineRunnerStateSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        status: z
          .enum(['UNREGISTERED', 'ONLINE', 'OFFLINE', 'DISABLED', 'ENABLED', 'UNHEALTHY'])
          .meta({ description: 'The current status of the runner.' })
          .exactOptional(),
        version: PipelineRunnerVersionSchema.exactOptional(),
        updated_on: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The timestamp when the runner state was last updated.' })
          .exactOptional(),
        cordoned: z
          .boolean()
          .meta({
            description: 'Whether the runner is cordoned (prevented from accepting new steps).',
          })
          .exactOptional(),
      })
      .meta({ description: 'The state information of a runner.' }),
  )
  .meta({ ref: 'pipeline_runner_state' })

export type PipelineRunnerState = z.infer<typeof PipelineRunnerStateSchema>

export const PipelineRunnerOauthClientSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        id: z.string().meta({ description: 'The OAuth client ID.' }).exactOptional(),
        secret: z
          .string()
          .meta({
            description:
              'The OAuth client secret. This is an optional element that is only provided once.',
          })
          .exactOptional(),
        token_endpoint: z
          .url()
          .meta({ description: 'The OAuth token endpoint URL.' })
          .exactOptional(),
        audience: z
          .string()
          .meta({ description: 'The intended audience for the OAuth token.' })
          .exactOptional(),
      })
      .meta({ description: 'OAuth client configuration for runner authentication.' }),
  )
  .meta({ ref: 'pipeline_runner_oauth_client' })

export type PipelineRunnerOauthClient = z.infer<typeof PipelineRunnerOauthClientSchema>

export const PipelineRunnerSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        uuid: z.string().meta({ description: 'The UUID identifying the runner.' }).exactOptional(),
        name: z.string().meta({ description: 'The name of the runner.' }).exactOptional(),
        labels: z
          .array(z.string())
          .meta({ description: 'Labels assigned to the runner for identification and routing.' })
          .exactOptional(),
        state: PipelineRunnerStateSchema.exactOptional(),
        created_on: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The timestamp when the runner was created.' })
          .exactOptional(),
        updated_on: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The timestamp when the runner was last updated.' })
          .exactOptional(),
        oauth_client: PipelineRunnerOauthClientSchema.exactOptional(),
      })
      .meta({ description: 'A Bitbucket Pipelines runner for self-hosted builds.' }),
  )
  .meta({ ref: 'pipeline_runner' })

export type PipelineRunner = z.infer<typeof PipelineRunnerSchema>

export const PaginatedPipelineRunnersSchema = z
  .object({
    page: z
      .int()
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    values: z
      .array(PipelineRunnerSchema)
      .min(0)
      .meta({ description: 'The values of the current page.' })
      .exactOptional(),
    size: z
      .int()
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .string()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .string()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A paged list of runners.' })
  .meta({ ref: 'paginated_pipeline_runners' })

export type PaginatedPipelineRunners = z.infer<typeof PaginatedPipelineRunnersSchema>

export const MergeQueueSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        uuid: z.string().meta({ description: 'The merge queue UUID.' }),
        name: z.string().meta({ description: 'The merge queue name.' }),
        state: z
          .string()
          .meta({
            description:
              'The configuration state returned by the merge queue service. Known values are `ACTIVE`, `PAUSED`, `DRAINING`, `SUSPENDED`, `INACTIVE`, and `UNKNOWN`. `ACTIVE` accepts entries; `PAUSED` accepts entries but pauses landing; `DRAINING` and `SUSPENDED` block entry; `INACTIVE` does not require queueing. Unknown values are returned unchanged and follow the existing queue behavior: only `DRAINING` and `SUSPENDED` block entry.',
          }),
      })
      .meta({
        description: 'Identity and state of the merge queue configured for the destination branch.',
      }),
  )
  .meta({ ref: 'merge_queue' })

export type MergeQueue = z.infer<typeof MergeQueueSchema>

export const MergeQueueReferenceSchema = z
  .object({ type: z.literal('merge_queue').exactOptional(), uuid: z.uuid().exactOptional() })
  .meta({ description: 'A reference to the merge queue holding a pullrequest.' })
  .meta({ ref: 'merge_queue_reference' })

export type MergeQueueReference = z.infer<typeof MergeQueueReferenceSchema>

export const PaginatedMergeQueuesSchema = z
  .object({
    page: z.int().exactOptional(),
    size: z.int().exactOptional(),
    pagelen: z.int().exactOptional(),
    values: z.array(MergeQueueSchema).exactOptional(),
  })
  .meta({ ref: 'paginated_merge_queues' })

export type PaginatedMergeQueues = z.infer<typeof PaginatedMergeQueuesSchema>

export const PullrequestEndpointSchema = z
  .strictObject({
    repository: RepositorySchema.exactOptional(),
    branch: z
      .strictObject({
        name: z.string().exactOptional(),
        merge_strategies: z
          .array(
            z.enum([
              'merge_commit',
              'squash',
              'fast_forward',
              'squash_fast_forward',
              'rebase_fast_forward',
              'rebase_merge',
            ]),
          )
          .meta({
            description:
              'Available merge strategies, when this endpoint is the destination of the pull request.',
          })
          .exactOptional(),
        default_merge_strategy: z
          .string()
          .meta({
            description:
              'The default merge strategy, when this endpoint is the destination of the pull request.',
          })
          .exactOptional(),
      })
      .exactOptional(),
    commit: z
      .strictObject({
        hash: z
          .string()
          .regex(/[0-9a-f]{7,}?/)
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'pullrequest_endpoint' })

export type PullrequestEndpoint = z.infer<typeof PullrequestEndpointSchema>

export const PullrequestSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        links: z
          .strictObject({
            self: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            html: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            commits: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            approve: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            diff: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            diffstat: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            comments: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            activity: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            merge: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            decline: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            mergeability_checks: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
          })
          .exactOptional(),
        id: z
          .int()
          .meta({
            description:
              "The pull request's unique ID. Note that pull request IDs are only unique within their associated repository.",
          })
          .exactOptional(),
        title: z.string().meta({ description: 'Title of the pull request.' }).exactOptional(),
        rendered: z
          .strictObject({
            title: z
              .strictObject({
                raw: z
                  .string()
                  .meta({ description: 'The text as it was typed by a user.' })
                  .exactOptional(),
                markup: z
                  .enum(['markdown', 'creole', 'plaintext'])
                  .meta({
                    description:
                      'The type of markup language the raw content is to be interpreted in.',
                  })
                  .exactOptional(),
                html: z
                  .string()
                  .meta({ description: "The user's content rendered as HTML." })
                  .exactOptional(),
              })
              .exactOptional(),
            description: z
              .strictObject({
                raw: z
                  .string()
                  .meta({ description: 'The text as it was typed by a user.' })
                  .exactOptional(),
                markup: z
                  .enum(['markdown', 'creole', 'plaintext'])
                  .meta({
                    description:
                      'The type of markup language the raw content is to be interpreted in.',
                  })
                  .exactOptional(),
                html: z
                  .string()
                  .meta({ description: "The user's content rendered as HTML." })
                  .exactOptional(),
              })
              .exactOptional(),
            reason: z
              .strictObject({
                raw: z
                  .string()
                  .meta({ description: 'The text as it was typed by a user.' })
                  .exactOptional(),
                markup: z
                  .enum(['markdown', 'creole', 'plaintext'])
                  .meta({
                    description:
                      'The type of markup language the raw content is to be interpreted in.',
                  })
                  .exactOptional(),
                html: z
                  .string()
                  .meta({ description: "The user's content rendered as HTML." })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .meta({
            description:
              'User provided pull request text, interpreted in a markup language and rendered in HTML',
          })
          .exactOptional(),
        summary: z
          .strictObject({
            raw: z
              .string()
              .meta({ description: 'The text as it was typed by a user.' })
              .exactOptional(),
            markup: z
              .enum(['markdown', 'creole', 'plaintext'])
              .meta({
                description: 'The type of markup language the raw content is to be interpreted in.',
              })
              .exactOptional(),
            html: z
              .string()
              .meta({ description: "The user's content rendered as HTML." })
              .exactOptional(),
          })
          .exactOptional(),
        state: z
          .enum(['OPEN', 'MERGED', 'DECLINED', 'SUPERSEDED'])
          .meta({ description: "The pull request's current status." })
          .exactOptional(),
        author: AccountSchema.exactOptional(),
        source: PullrequestEndpointSchema.exactOptional(),
        destination: PullrequestEndpointSchema.exactOptional(),
        merge_commit: z
          .strictObject({
            hash: z
              .string()
              .regex(/[0-9a-f]{7,}?/)
              .exactOptional(),
          })
          .exactOptional(),
        comment_count: z
          .int()
          .min(0)
          .meta({ description: 'The number of comments for a specific pull request.' })
          .exactOptional(),
        task_count: z
          .int()
          .min(0)
          .meta({ description: 'The number of open tasks for a specific pull request.' })
          .exactOptional(),
        close_source_branch: z
          .boolean()
          .meta({
            description:
              'A boolean flag indicating if merging the pull request closes the source branch.',
          })
          .exactOptional(),
        closed_by: AccountSchema.exactOptional(),
        reason: z
          .string()
          .meta({
            description:
              'Explains why a pull request was declined. This field is only applicable to pull requests in rejected state.',
          })
          .exactOptional(),
        created_on: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The ISO8601 timestamp the request was created.' })
          .exactOptional(),
        updated_on: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The ISO8601 timestamp the request was last updated.' })
          .exactOptional(),
        reviewers: z
          .array(AccountSchema)
          .meta({
            description:
              "The list of users that were added as reviewers on this pull request when it was created. For performance reasons, the API only includes this list on a pull request's `self` URL.",
          })
          .exactOptional(),
        participants: z
          .array(ParticipantSchema)
          .meta({
            description:
              "        The list of users that are collaborating on this pull request.\n        Collaborators are user that:\n\n        * are added to the pull request as a reviewer (part of the reviewers\n          list)\n        * are not explicit reviewers, but have commented on the pull request\n        * are not explicit reviewers, but have approved the pull request\n\n        Each user is wrapped in an object that indicates the user's role and\n        whether they have approved the pull request. For performance reasons,\n        the API only returns this list when an API requests a pull request by\n        id.\n        ",
          })
          .exactOptional(),
        draft: z
          .boolean()
          .meta({ description: 'A boolean flag indicating whether the pull request is a draft.' })
          .exactOptional(),
        queued: z
          .boolean()
          .meta({ description: 'A boolean flag indicating whether the pull request is queued' })
          .exactOptional(),
      })
      .meta({ description: 'A pull request object.' }),
  )
  .meta({ ref: 'pullrequest' })

export type Pullrequest = z.infer<typeof PullrequestSchema>

export const MergeQueuePullrequestSchema = z
  .object({
    type: z.literal('queued_pullrequest').exactOptional(),
    status: z
      .enum(['QUEUED', 'PROCESSING', 'AWAITING_MERGE', 'MERGE_IN_PROGRESS', 'REMOVING', 'UNKNOWN'])
      .exactOptional(),
    rank: z
      .int()
      .meta({ description: 'The one-based position of the pullrequest in the merge queue.' })
      .exactOptional(),
    queued_on: z.iso.datetime({ offset: true }).exactOptional(),
    last_activity_on: z.iso.datetime({ offset: true }).exactOptional(),
    merge_queue: MergeQueueReferenceSchema.exactOptional(),
    pipeline: PipelineSchema.exactOptional(),
    pullrequest: PullrequestSchema.exactOptional(),
  })
  .meta({ description: 'The pullrequest object in a merge queue.' })
  .meta({ ref: 'merge_queue_pullrequest' })

export type MergeQueuePullrequest = z.infer<typeof MergeQueuePullrequestSchema>

export const PaginatedMergeQueuePullrequestsSchema = z
  .object({
    page: z.int().exactOptional(),
    size: z.int().exactOptional(),
    pagelen: z.int().exactOptional(),
    values: z.array(MergeQueuePullrequestSchema).exactOptional(),
  })
  .meta({ ref: 'paginated_merge_queue_pullrequests' })

export type PaginatedMergeQueuePullrequests = z.infer<typeof PaginatedMergeQueuePullrequestsSchema>

export const PaginatedPullrequestsSchema = z
  .strictObject({
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    values: z
      .array(PullrequestSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of pullrequests.' })
  .meta({ ref: 'paginated_pullrequests' })

export type PaginatedPullrequests = z.infer<typeof PaginatedPullrequestsSchema>

export const BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchemaSchema = z
  .strictObject({ permission: z.enum(['read', 'write', 'create-repo', 'admin']) })
  .meta({ ref: 'bitbucket.apps.permissions.serializers.ProjectPermissionUpdateSchema' })

export type BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchema = z.infer<
  typeof BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchemaSchema
>

export const BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchemaSchema = z
  .strictObject({ permission: z.enum(['read', 'write', 'admin']) })
  .meta({ ref: 'bitbucket.apps.permissions.serializers.RepoPermissionUpdateSchema' })

export type BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchema = z.infer<
  typeof BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchemaSchema
>

export const PullrequestMergeabilityCheckSchema = z
  .looseObject({
    type: z.enum([
      'pullrequest_state_check',
      'current_user_permission_check',
      'git_mergeability_check',
      'standard_merge_check',
      'custom_pre_merge_check',
      'custom_on_merge_check',
      'merge_queue_check',
    ]),
    status: z
      .enum(['PASSED', 'FAILED', 'PENDING', 'SKIPPED', 'UNKNOWN'])
      .meta({
        description:
          'Whether this check passed. `UNKNOWN` means the check could not be evaluated; it does not establish that the pull request is mergeable.',
      }),
    required: z
      .boolean()
      .meta({ description: 'Whether this check must pass for the pull request to be mergeable.' }),
    blocking: z
      .boolean()
      .meta({
        description:
          'Whether this check is currently preventing the pull request from being merged.',
      }),
  })
  .meta({
    description:
      'A mergeability check. The `type` identifies the concrete check and its additional fields.',
  })
  .meta({ ref: 'pullrequest_mergeability_check' })

export type PullrequestMergeabilityCheck = z.infer<typeof PullrequestMergeabilityCheckSchema>

export const PullrequestStateCheckSchema = z
  .intersection(
    PullrequestMergeabilityCheckSchema,
    z
      .looseObject({
        type: z.literal('pullrequest_state_check'),
        state: z
          .enum(['OPEN', 'DRAFT', 'MERGED', 'DECLINED', 'SUPERSEDED', 'UNKNOWN'])
          .meta({
            description:
              'The public state of the pull request. Note that a queued pull request is reported as `OPEN` here but as `blocking: true`, since it cannot be merged again while a merge is already in progress.',
          }),
      })
      .meta({ description: 'Whether the pull request is in a mergeable state (open).' }),
  )
  .meta({ ref: 'pullrequest_state_check' })

export type PullrequestStateCheck = z.infer<typeof PullrequestStateCheckSchema>

export const CurrentUserPermissionCheckSchema = z
  .intersection(
    PullrequestMergeabilityCheckSchema,
    z
      .looseObject({ type: z.literal('current_user_permission_check') })
      .meta({
        description:
          "Whether the requesting user has write access to the destination repository, is allowed to merge into the destination branch under any branch restrictions, and that the pull request's source repository still exists.",
      }),
  )
  .meta({ ref: 'current_user_permission_check' })

export type CurrentUserPermissionCheck = z.infer<typeof CurrentUserPermissionCheckSchema>

export const GitMergeabilityCheckSchema = z
  .intersection(
    PullrequestMergeabilityCheckSchema,
    z
      .looseObject({
        type: z.literal('git_mergeability_check'),
        reason: z
          .enum(['clean', 'conflicts', 'merge_impossible'])
          .meta({
            description:
              "Present when `status` is `PASSED` or `FAILED`: the Git-level outcome for the selected source and destination heads. Omitted when `status` is `UNKNOWN` (Bitbucket could not evaluate Git mergeability, e.g. due to a timeout); this doesn't imply the pull request is conflict-free.",
          })
          .exactOptional(),
        links: z
          .any()
          .meta({
            description:
              "Present when this check is blocking: `{'details': {'href': '...'}}`, linking to this pull request's `conflicts` endpoint.",
          })
          .exactOptional(),
      })
      .meta({
        description: "The Git-level evaluation of the pull request's source and destination heads.",
      }),
  )
  .meta({ ref: 'git_mergeability_check' })

export type GitMergeabilityCheck = z.infer<typeof GitMergeabilityCheckSchema>

export const StandardMergeCheckSchema = z
  .intersection(
    PullrequestMergeabilityCheckSchema,
    z
      .looseObject({
        type: z.literal('standard_merge_check'),
        required: z
          .boolean()
          .meta({
            description:
              'Whether merge-check enforcement is currently active for the pull request (a repository-wide setting), not a property of the individual check.',
          }),
        blocking: z
          .boolean()
          .meta({
            description:
              'Whether this check is currently preventing the pull request from being merged.',
          }),
        check: z
          .any()
          .meta({
            description:
              "Identifies which branch-restriction-backed check this is, as `{'type': 'standard_merge_check_definition', 'kind': '...'}`. See `check.kind` in the endpoint documentation for the full list of supported kinds.",
          }),
        requirement: z
          .any()
          .meta({
            description:
              "The configured threshold for this check, keyed by a check.kind-specific field name (e.g. `{'minimum_approvals': 2}`). The shape varies per `check.kind`.",
          }),
        observed: z
          .any()
          .meta({
            description:
              "The current observed value for this check, keyed by a check.kind-specific field name (e.g. `{'approval_count': 1}`). The shape varies per `check.kind`.",
          }),
      })
      .meta({
        description:
          "One per configured branch/merge restriction that applies to this pull request, identified by its `check.kind` (e.g. `minimum_approvals`, `minimum_successful_builds`, `resolved_tasks`). A restriction that isn't configured for this pull request is omitted entirely rather than reported as passing.",
      }),
  )
  .meta({ ref: 'standard_merge_check' })

export type StandardMergeCheck = z.infer<typeof StandardMergeCheckSchema>

export const CustomMergeCheckSchema = z
  .intersection(
    PullrequestMergeabilityCheckSchema,
    z
      .looseObject({
        type: z.enum(['custom_pre_merge_check', 'custom_on_merge_check']),
        check: z
          .any()
          .meta({
            description:
              "Identifies which custom check this is, as `{'type': 'custom_merge_check_definition', 'id': '...', 'name': '...'}`, where `id` is the ARI of the custom check extension.",
          }),
        uuid: z
          .string()
          .meta({
            description:
              'Present when a persisted result exists: the persisted custom check result UUID. Omitted for on-merge checks known but not yet triggered.',
          })
          .exactOptional(),
        message: z
          .string()
          .meta({ description: 'Present when the custom check provides one; omitted when absent.' })
          .exactOptional(),
      })
      .meta({
        description:
          "One per configured custom merge check, if the workspace has activated custom merge checks - omitted entirely otherwise. `type` is `custom_pre_merge_check` for a persisted result of a check that already ran before the merge action, or `custom_on_merge_check` for a check that runs as part of the merge action itself (which may be known but not yet triggered). This endpoint never triggers or retries a custom check, it only reports results. If custom checks are activated but their results cannot currently be retrieved, the whole request fails with `500` instead of omitting them or fabricating a placeholder - merging already requires custom checks to be retrievable, so this endpoint can't accurately report mergeability either.",
      }),
  )
  .meta({ ref: 'custom_merge_check' })

export type CustomMergeCheck = z.infer<typeof CustomMergeCheckSchema>

export const CustomPreMergeCheckSchema = z
  .intersection(
    CustomMergeCheckSchema,
    z
      .looseObject({ type: z.literal('custom_pre_merge_check') })
      .meta({
        description: 'The persisted result of a custom check that ran before the merge action.',
      }),
  )
  .meta({ ref: 'custom_pre_merge_check' })

export type CustomPreMergeCheck = z.infer<typeof CustomPreMergeCheckSchema>

export const CustomOnMergeCheckSchema = z
  .intersection(
    CustomMergeCheckSchema,
    z
      .looseObject({ type: z.literal('custom_on_merge_check') })
      .meta({
        description:
          'A custom check that runs as part of the merge action and may not have been triggered yet.',
      }),
  )
  .meta({ ref: 'custom_on_merge_check' })

export type CustomOnMergeCheck = z.infer<typeof CustomOnMergeCheckSchema>

export const MergeQueueCheckSchema = z
  .intersection(
    PullrequestMergeabilityCheckSchema,
    z
      .looseObject({
        type: z.literal('merge_queue_check'),
        required: z
          .boolean()
          .meta({ description: 'Whether the destination branch currently requires queueing.' }),
        blocking: z
          .boolean()
          .meta({
            description:
              'Whether this check is currently preventing the pull request from being merged.',
          }),
        queued: z
          .boolean()
          .meta({
            description:
              'Whether the pull request is already queued, according to its current lifecycle state.',
          }),
        merge_queue: MergeQueueSchema,
      })
      .meta({
        description:
          'Whether the destination branch requires queueing and its merge queue accepts pull requests. Only `DRAINING` and `SUSPENDED` queues block entry; `INACTIVE` queues do not require queueing. Omitted when no queue is configured for the destination branch, or when no queue is required and the pull request is not already queued. A failed queue configuration read fails the whole request with `500`.',
      }),
  )
  .meta({ ref: 'merge_queue_check' })

export type MergeQueueCheck = z.infer<typeof MergeQueueCheckSchema>

export const PullrequestMergeabilityChecksSchema = z
  .strictObject({
    size: z.int().min(0).exactOptional(),
    values: z.array(PullrequestMergeabilityCheckSchema).min(0),
  })
  .meta({
    description:
      'The collection of checks that determine whether the specified pull request can be merged. Every check has a `type` identifying its shape - see `pullrequest_state_check`, `current_user_permission_check`, `git_mergeability_check`, `standard_merge_check`, `custom_merge_check`, and `merge_queue_check` for what each type covers.',
  })
  .meta({ ref: 'pullrequest_mergeability_checks' })

export type PullrequestMergeabilityChecks = z.infer<typeof PullrequestMergeabilityChecksSchema>

type CommentType = z.infer<typeof ObjectSchema> & {
  id?: number
  created_on?: string
  updated_on?: string
  content?: { raw?: string; markup?: 'markdown' | 'creole' | 'plaintext'; html?: string }
  user?: z.infer<typeof AccountSchema>
  deleted?: boolean
  parent?: CommentType
  inline?: { from?: number; to?: number; start_from?: number; start_to?: number; path: string }
  links?: {
    self?: { href?: string; name?: string }
    html?: { href?: string; name?: string }
    code?: { href?: string; name?: string }
  }
}

export const CommentSchema: z.ZodType<CommentType> = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        created_on: z.iso.datetime({ offset: true }).exactOptional(),
        updated_on: z.iso.datetime({ offset: true }).exactOptional(),
        content: z
          .strictObject({
            raw: z
              .string()
              .meta({ description: 'The text as it was typed by a user.' })
              .exactOptional(),
            markup: z
              .enum(['markdown', 'creole', 'plaintext'])
              .meta({
                description: 'The type of markup language the raw content is to be interpreted in.',
              })
              .exactOptional(),
            html: z
              .string()
              .meta({ description: "The user's content rendered as HTML." })
              .exactOptional(),
          })
          .exactOptional(),
        user: AccountSchema.exactOptional(),
        deleted: z.boolean().exactOptional(),
        parent: z.lazy(() => CommentSchema).exactOptional(),
        inline: z
          .strictObject({
            from: z
              .int()
              .min(1)
              .meta({
                description:
                  "The comment's anchor line in the old version of the file. If the comment is a multi-line comment, this is the ending line number in the old version of the file.",
              })
              .exactOptional(),
            to: z
              .int()
              .min(1)
              .meta({
                description:
                  "The comment's anchor line in the new version of the file. If the comment is a multi-line comment, this is the ending line number in the new version of the file.",
              })
              .exactOptional(),
            start_from: z
              .int()
              .min(1)
              .meta({
                description:
                  'The starting line number in the old version of the file, if the comment is a multi-line comment. This is null otherwise.',
              })
              .exactOptional(),
            start_to: z
              .int()
              .min(1)
              .meta({
                description:
                  'The starting line number in the new version of the file, if the comment is a multi-line comment. This is null otherwise.',
              })
              .exactOptional(),
            path: z
              .string()
              .meta({ description: 'The path of the file this comment is anchored to.' }),
          })
          .exactOptional(),
        links: z
          .strictObject({
            self: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            html: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            code: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The base type for all comments. This type should be considered abstract. Each of the "commentable" resources defines its own subtypes (e.g. `issue_comment`).',
      }),
  )
  .meta({ ref: 'comment' })

export type Comment = z.infer<typeof CommentSchema>

export const PullrequestTaskCreateSchema = z
  .strictObject({
    content: z
      .strictObject({ raw: z.string().meta({ description: 'The task contents' }) })
      .meta({ description: 'task raw content' }),
    comment: CommentSchema.exactOptional(),
    pending: z.boolean().exactOptional(),
  })
  .meta({ description: 'A pullrequest task create' })
  .meta({ ref: 'pullrequest_task_create' })

export type PullrequestTaskCreate = z.infer<typeof PullrequestTaskCreateSchema>

export const PullrequestTaskUpdateSchema = z
  .strictObject({
    content: z
      .strictObject({ raw: z.string().meta({ description: 'The task contents' }) })
      .meta({ description: 'task raw content' })
      .exactOptional(),
    state: z.enum(['RESOLVED', 'UNRESOLVED']).exactOptional(),
  })
  .meta({ description: 'A pullrequest task update' })
  .meta({ ref: 'pullrequest_task_update' })

export type PullrequestTaskUpdate = z.infer<typeof PullrequestTaskUpdateSchema>

export const TaskSchema = z
  .strictObject({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    created_on: z.iso.datetime({ offset: true }),
    updated_on: z.iso.datetime({ offset: true }),
    state: z.enum(['RESOLVED', 'UNRESOLVED']),
    content: z.strictObject({
      raw: z.string().meta({ description: 'The text as it was typed by a user.' }).exactOptional(),
      markup: z
        .enum(['markdown', 'creole', 'plaintext'])
        .meta({
          description: 'The type of markup language the raw content is to be interpreted in.',
        })
        .exactOptional(),
      html: z
        .string()
        .meta({ description: "The user's content rendered as HTML." })
        .exactOptional(),
    }),
    creator: AccountSchema,
    pending: z.boolean().exactOptional(),
    resolved_on: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The ISO8601 timestamp for when the task was resolved.' })
      .exactOptional(),
    resolved_by: AccountSchema.exactOptional(),
  })
  .meta({ description: 'A task object.' })
  .meta({ ref: 'task' })

export type Task = z.infer<typeof TaskSchema>

export const ErrorSchema = z
  .looseObject({
    type: z.string(),
    error: z
      .strictObject({
        message: z.string(),
        detail: z.string().exactOptional(),
        data: z
          .looseObject({})
          .meta({ description: 'Optional structured data that is endpoint-specific.' })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
  })
  .meta({ ref: 'error' })

export type Error = z.infer<typeof ErrorSchema>

export const PaginatedAccountsSchema = z
  .strictObject({
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    values: z
      .array(AccountSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of accounts.' })
  .meta({ ref: 'paginated_accounts' })

export type PaginatedAccounts = z.infer<typeof PaginatedAccountsSchema>

export const PaginatedRepositoriesSchema = z
  .strictObject({
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    values: z
      .array(RepositorySchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of repositories.' })
  .meta({ ref: 'paginated_repositories' })

export type PaginatedRepositories = z.infer<typeof PaginatedRepositoriesSchema>

export const RepositoryInheritanceStateSchema = z
  .looseObject({ type: z.string(), override_settings: z.object({}).exactOptional() })
  .meta({ description: "A json object representing the repository's inheritance state values" })
  .meta({ ref: 'repository_inheritance_state' })

export type RepositoryInheritanceState = z.infer<typeof RepositoryInheritanceStateSchema>

export const ProjectBranchingModelSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        branch_types: z
          .array(
            z.strictObject({
              kind: z
                .enum(['feature', 'bugfix', 'release', 'hotfix'])
                .meta({ description: 'The kind of branch.' }),
              prefix: z
                .string()
                .meta({
                  description:
                    'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The prefix must be a valid prefix for a branch and must always exist. It cannot be blank, empty or `null`.',
                }),
            }),
          )
          .min(0)
          .max(4)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The active branch types.' })
          .exactOptional(),
        development: z
          .strictObject({
            name: z
              .string()
              .meta({
                description:
                  'Name of the target branch. If inherited by a repository, it will default to the main branch if the specified branch does not exist.',
              }),
            use_mainbranch: z
              .boolean()
              .meta({
                description:
                  'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
              }),
          })
          .exactOptional(),
        production: z
          .strictObject({
            name: z
              .string()
              .meta({
                description:
                  'Name of the target branch. If inherited by a repository, it will default to the main branch if the specified branch does not exist.',
              }),
            use_mainbranch: z
              .boolean()
              .meta({
                description:
                  'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
              }),
          })
          .exactOptional(),
      })
      .meta({ description: "A project's branching model" }),
  )
  .meta({ ref: 'project_branching_model' })

export type ProjectBranchingModel = z.infer<typeof ProjectBranchingModelSchema>

export const BranchingModelSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        branch_types: z
          .array(
            z.strictObject({
              kind: z
                .enum(['feature', 'bugfix', 'release', 'hotfix'])
                .meta({ description: 'The kind of branch.' }),
              prefix: z
                .string()
                .meta({
                  description:
                    'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The prefix must be a valid prefix for a branch and must always exist. It cannot be blank, empty or `null`.',
                }),
            }),
          )
          .min(0)
          .max(4)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The active branch types.' })
          .exactOptional(),
        development: z
          .strictObject({
            branch: BranchSchema.exactOptional(),
            name: z
              .string()
              .meta({
                description:
                  'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
              }),
            use_mainbranch: z
              .boolean()
              .meta({
                description:
                  'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
              }),
          })
          .exactOptional(),
        production: z
          .strictObject({
            branch: BranchSchema.exactOptional(),
            name: z
              .string()
              .meta({
                description:
                  'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
              }),
            use_mainbranch: z
              .boolean()
              .meta({
                description:
                  'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
              }),
          })
          .exactOptional(),
      })
      .meta({ description: "A repository's branching model" }),
  )
  .meta({ ref: 'branching_model' })

export type BranchingModel = z.infer<typeof BranchingModelSchema>

export const BranchingModelSettingsSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        links: z
          .strictObject({
            self: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
          })
          .exactOptional(),
        branch_types: z
          .array(
            z.strictObject({
              enabled: z
                .boolean()
                .meta({
                  description:
                    'Whether the branch type is enabled or not. A disabled branch type may contain an invalid `prefix`.',
                })
                .exactOptional(),
              kind: z
                .enum(['feature', 'bugfix', 'release', 'hotfix'])
                .meta({ description: 'The kind of the branch type.' }),
              prefix: z
                .string()
                .meta({
                  description:
                    'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The `prefix` of an enabled branch type must be a valid branch prefix.Additionally, it cannot be blank, empty or `null`. The `prefix` for a disabled branch type can be empty or invalid.',
                })
                .exactOptional(),
            }),
          )
          .min(0)
          .max(4)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        development: z
          .strictObject({
            is_valid: z
              .boolean()
              .meta({
                description:
                  'Indicates if the configured branch is valid, that is, if the configured branch actually exists currently. Is always `true` when `use_mainbranch` is `true` (even if the main branch does not exist). This field is read-only. This field is ignored when updating/creating settings.',
              })
              .exactOptional(),
            name: z
              .string()
              .meta({
                description:
                  'The configured branch. It must be `null` when `use_mainbranch` is `true`. Otherwise it must be a non-empty value. It is possible for the configured branch to not exist (e.g. it was deleted after the settings are set). In this case `is_valid` will be `false`. The branch must exist when updating/setting the `name` or an error will occur.',
              })
              .exactOptional(),
            use_mainbranch: z
              .boolean()
              .meta({
                description:
                  'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`). When `true` the `name` must be `null` or not provided. When `false` the `name` must contain a non-empty branch name.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        production: z
          .strictObject({
            is_valid: z
              .boolean()
              .meta({
                description:
                  'Indicates if the configured branch is valid, that is, if the configured branch actually exists currently. Is always `true` when `use_mainbranch` is `true` (even if the main branch does not exist). This field is read-only. This field is ignored when updating/creating settings.',
              })
              .exactOptional(),
            name: z
              .string()
              .meta({
                description:
                  'The configured branch. It must be `null` when `use_mainbranch` is `true`. Otherwise it must be a non-empty value. It is possible for the configured branch to not exist (e.g. it was deleted after the settings are set). In this case `is_valid` will be `false`. The branch must exist when updating/setting the `name` or an error will occur.',
              })
              .exactOptional(),
            use_mainbranch: z
              .boolean()
              .meta({
                description:
                  'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`). When `true` the `name` must be `null` or not provided. When `false` the `name` must contain a non-empty branch name.',
              })
              .exactOptional(),
            enabled: z
              .boolean()
              .meta({ description: 'Indicates if branch is enabled or not.' })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .meta({ description: "A repository's branching model settings" }),
  )
  .meta({ ref: 'branching_model_settings' })

export type BranchingModelSettings = z.infer<typeof BranchingModelSettingsSchema>

export const EffectiveRepoBranchingModelSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        branch_types: z
          .array(
            z.strictObject({
              kind: z
                .enum(['feature', 'bugfix', 'release', 'hotfix'])
                .meta({ description: 'The kind of branch.' }),
              prefix: z
                .string()
                .meta({
                  description:
                    'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The prefix must be a valid prefix for a branch and must always exist. It cannot be blank, empty or `null`.',
                }),
            }),
          )
          .min(0)
          .max(4)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The active branch types.' })
          .exactOptional(),
        development: z
          .strictObject({
            branch: BranchSchema.exactOptional(),
            name: z
              .string()
              .meta({
                description:
                  'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
              }),
            use_mainbranch: z
              .boolean()
              .meta({
                description:
                  'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
              }),
          })
          .exactOptional(),
        production: z
          .strictObject({
            branch: BranchSchema.exactOptional(),
            name: z
              .string()
              .meta({
                description:
                  'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
              }),
            use_mainbranch: z
              .boolean()
              .meta({
                description:
                  'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
              }),
          })
          .exactOptional(),
      })
      .meta({ description: "A repository's effective branching model" }),
  )
  .meta({ ref: 'effective_repo_branching_model' })

export type EffectiveRepoBranchingModel = z.infer<typeof EffectiveRepoBranchingModelSchema>

export const WorkspaceSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        links: z
          .strictObject({
            avatar: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            html: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            members: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            owners: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            projects: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            repositories: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            snippets: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            self: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
          })
          .exactOptional(),
        uuid: z.string().meta({ description: "The workspace's immutable id." }).exactOptional(),
        name: z.string().meta({ description: 'The name of the workspace.' }).exactOptional(),
        slug: z
          .string()
          .meta({ description: 'The short label that identifies this workspace.' })
          .exactOptional(),
        is_private: z
          .boolean()
          .meta({
            description:
              'Indicates whether the workspace is publicly accessible, or whether it is\nprivate to the members and consequently only visible to members.',
          })
          .exactOptional(),
        is_personal: z
          .boolean()
          .meta({ description: 'Indicates whether the workspace belongs to an individual user.' })
          .exactOptional(),
        enforced_signed_commits: z
          .boolean()
          .meta({
            description:
              'Whether signed commits are required for this workspace:\n\n- true when enforcement is enabled at the workspace level, even if the workspace is no longer on a\n  Premium plan. Signed commits are only enforced on a Premium plan;\n- otherwise false.',
          })
          .exactOptional(),
        is_privacy_enforced: z
          .boolean()
          .meta({
            description:
              'Indicates whether the workspace enforces private content, or whether it allows public content.',
          })
          .exactOptional(),
        forking_mode: z
          .enum(['allow_forks', 'internal_only'])
          .meta({
            description:
              'Controls the rules for forking repositories within this workspace.\n\n* **allow_forks**: unrestricted forking\n* **internal_only**: prevents forking of private repositories outside the workspace or to public repositories\n',
          })
          .exactOptional(),
        created_on: z.iso.datetime({ offset: true }).exactOptional(),
        updated_on: z.iso.datetime({ offset: true }).exactOptional(),
      })
      .meta({
        description:
          'A Bitbucket workspace.\n            Workspaces are used to organize repositories.',
      }),
  )
  .meta({ ref: 'workspace' })

export type Workspace = z.infer<typeof WorkspaceSchema>

export const GroupSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        links: z
          .strictObject({
            self: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            html: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
          })
          .exactOptional(),
        owner: AccountSchema.exactOptional(),
        workspace: WorkspaceSchema.exactOptional(),
        name: z.string().exactOptional(),
        slug: z
          .string()
          .meta({
            description:
              'The "sluggified" version of the group\'s name. This contains only ASCII\ncharacters and can therefore be slightly different than the name',
          })
          .exactOptional(),
        full_slug: z
          .string()
          .meta({
            description:
              "The concatenation of the workspace's slug and the group's slug,\nseparated with a colon (e.g. `acme:developers`)\n",
          })
          .exactOptional(),
      })
      .meta({ description: 'A group object' }),
  )
  .meta({ ref: 'group' })

export type Group = z.infer<typeof GroupSchema>

export const BranchrestrictionSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        links: z
          .strictObject({
            self: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
          })
          .exactOptional(),
        id: z.int().meta({ description: "The branch restriction status' id." }).exactOptional(),
        kind: z
          .enum([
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
          ])
          .meta({ description: 'The type of restriction that is being applied.' }),
        branch_match_kind: z
          .enum(['branching_model', 'glob'])
          .meta({
            description:
              'Indicates how the restriction is matched against a branch. The default is `glob`.',
          }),
        branch_type: z
          .enum(['feature', 'bugfix', 'release', 'hotfix', 'development', 'production'])
          .meta({
            description:
              'Apply the restriction to branches of this type. Active when `branch_match_kind` is `branching_model`. The branch type will be calculated using the branching model configured for the repository.',
          })
          .exactOptional(),
        pattern: z
          .string()
          .meta({
            description:
              'Apply the restriction to branches that match this pattern. Active when `branch_match_kind` is `glob`. Will be empty when `branch_match_kind` is `branching_model`.',
          }),
        pipelines_source_branches: z
          .array(z.string())
          .meta({
            description:
              'List of source branch names allowed to push back to the restricted branch. Used in conjunction with pipeline-based restrictions.',
          })
          .exactOptional(),
        value: z
          .int()
          .meta({
            description:
              'Value with kind-specific semantics:\n\n* `require_approvals_to_merge` uses it to require a minimum number of approvals on a PR.\n\n* `require_default_reviewer_approvals_to_merge` uses it to require a minimum number of approvals from default reviewers on a PR.\n\n* `require_passing_builds_to_merge` uses it to require a minimum number of passing builds.\n\n* `require_commits_behind` uses it to require the current branch is up to a maximum number of commits behind it destination.',
          })
          .exactOptional(),
        users: z.array(AccountSchema).min(0).exactOptional(),
        groups: z.array(GroupSchema).min(0).exactOptional(),
      })
      .meta({ description: 'A branch restriction rule.' }),
  )
  .meta({ ref: 'branchrestriction' })

export type Branchrestriction = z.infer<typeof BranchrestrictionSchema>

export const PaginatedBranchrestrictionsSchema = z
  .strictObject({
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    values: z
      .array(BranchrestrictionSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of branch restriction rules.' })
  .meta({ ref: 'paginated_branchrestrictions' })

export type PaginatedBranchrestrictions = z.infer<typeof PaginatedBranchrestrictionsSchema>

export const CommitstatusSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        links: z
          .strictObject({
            self: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            commit: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
          })
          .exactOptional(),
        key: z
          .string()
          .meta({
            description:
              'An identifier for the status that\'s unique to\n        its type (current "build" is the only supported type) and the vendor,\n        e.g. BB-DEPLOY',
          }),
        refname: z
          .string()
          .meta({
            description:
              '\nThe name of the ref that pointed to this commit at the time the status\nobject was created. Note that this the ref may since have moved off of\nthe commit. This optional field can be useful for build systems whose\nbuild triggers and configuration are branch-dependent (e.g. a Pipeline\nbuild).\nIt is legitimate for this field to not be set, or even apply (e.g. a\nstatic linting job).',
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'A URL linking back to the vendor or build system, for providing more information about whatever process produced this status. Accepts context variables `repository` and `commit` that Bitbucket will evaluate at runtime whenever at runtime. For example, one could use https://foo.com/builds/{repository.full_name} which Bitbucket will turn into https://foo.com/builds/foo/bar at render time.',
          })
          .exactOptional(),
        state: z
          .enum(['FAILED', 'INPROGRESS', 'STOPPED', 'SUCCESSFUL'])
          .meta({ description: 'Provides some indication of the status of this commit' }),
        name: z
          .string()
          .meta({ description: 'An identifier for the build itself, e.g. BB-DEPLOY-1' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description of the build (e.g. "Unit tests in Bamboo")' })
          .exactOptional(),
        created_on: z.iso.datetime({ offset: true }).exactOptional(),
        updated_on: z.iso.datetime({ offset: true }).exactOptional(),
      })
      .meta({ description: 'A commit status object.' }),
  )
  .meta({ ref: 'commitstatus' })

export type Commitstatus = z.infer<typeof CommitstatusSchema>

export const PaginatedCommitstatusesSchema = z
  .strictObject({
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    values: z
      .array(CommitstatusSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of commit status objects.' })
  .meta({ ref: 'paginated_commitstatuses' })

export type PaginatedCommitstatuses = z.infer<typeof PaginatedCommitstatusesSchema>

export const ProjectGroupPermissionSchema = z
  .looseObject({
    type: z.string(),
    links: z
      .strictObject({
        self: z
          .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
          .meta({ description: 'A link to a resource related to this object.' })
          .exactOptional(),
      })
      .exactOptional(),
    permission: z.enum(['read', 'write', 'create-repo', 'admin', 'none']).exactOptional(),
    group: GroupSchema.exactOptional(),
    project: ProjectSchema.exactOptional(),
  })
  .meta({ description: "A group's permission for a given project." })
  .meta({ ref: 'project_group_permission' })

export type ProjectGroupPermission = z.infer<typeof ProjectGroupPermissionSchema>

export const RepositoryGroupPermissionSchema = z
  .looseObject({
    type: z.string(),
    links: z
      .strictObject({
        self: z
          .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
          .meta({ description: 'A link to a resource related to this object.' })
          .exactOptional(),
      })
      .exactOptional(),
    permission: z.enum(['read', 'write', 'admin', 'none']).exactOptional(),
    group: GroupSchema.exactOptional(),
    repository: RepositorySchema.exactOptional(),
  })
  .meta({ description: "A group's permission for a given repository." })
  .meta({ ref: 'repository_group_permission' })

export type RepositoryGroupPermission = z.infer<typeof RepositoryGroupPermissionSchema>

export const PaginatedProjectGroupPermissionsSchema = z
  .strictObject({
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    values: z
      .array(ProjectGroupPermissionSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of project group permissions.' })
  .meta({ ref: 'paginated_project_group_permissions' })

export type PaginatedProjectGroupPermissions = z.infer<
  typeof PaginatedProjectGroupPermissionsSchema
>

export const UserLinksSchema = z
  .intersection(
    AccountLinksSchema,
    z
      .looseObject({
        self: LinkSchema.exactOptional(),
        html: LinkSchema.exactOptional(),
        repositories: LinkSchema.exactOptional(),
      })
      .meta({ description: 'Links related to a User.' }),
  )
  .meta({ ref: 'user_links' })

export type UserLinks = z.infer<typeof UserLinksSchema>

export const UserSchema = z
  .intersection(
    AccountSchema,
    z
      .looseObject({
        links: UserLinksSchema.exactOptional(),
        account_id: z
          .string()
          .meta({ description: "The user's Atlassian account ID." })
          .exactOptional(),
        account_status: z
          .string()
          .meta({
            description:
              'The status of the account. Currently the only possible value is "active", but more values may be added in the future.',
          })
          .exactOptional(),
        has_2fa_enabled: z.boolean().exactOptional(),
        nickname: z
          .string()
          .meta({
            description:
              'Account name defined by the owner. Should be used instead of the "username" field. Note that "nickname" cannot be used in place of "username" in URLs and queries, as "nickname" is not guaranteed to be unique.',
          })
          .exactOptional(),
        is_staff: z.boolean().exactOptional(),
      })
      .meta({ description: 'A user object.' }),
  )
  .meta({ ref: 'user' })

export type User = z.infer<typeof UserSchema>

export const ProjectUserPermissionSchema = z
  .looseObject({
    type: z.string(),
    links: z
      .strictObject({
        self: z
          .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
          .meta({ description: 'A link to a resource related to this object.' })
          .exactOptional(),
      })
      .exactOptional(),
    permission: z.enum(['read', 'write', 'create-repo', 'admin', 'none']).exactOptional(),
    user: UserSchema.exactOptional(),
    project: ProjectSchema.exactOptional(),
  })
  .meta({ description: "A user's direct permission for a given project." })
  .meta({ ref: 'project_user_permission' })

export type ProjectUserPermission = z.infer<typeof ProjectUserPermissionSchema>

export const PaginatedProjectUserPermissionsSchema = z
  .strictObject({
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    values: z
      .array(ProjectUserPermissionSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of project user permissions.' })
  .meta({ ref: 'paginated_project_user_permissions' })

export type PaginatedProjectUserPermissions = z.infer<typeof PaginatedProjectUserPermissionsSchema>

export const PaginatedRepositoryGroupPermissionsSchema = z
  .strictObject({
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    values: z
      .array(RepositoryGroupPermissionSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of repository group permissions.' })
  .meta({ ref: 'paginated_repository_group_permissions' })

export type PaginatedRepositoryGroupPermissions = z.infer<
  typeof PaginatedRepositoryGroupPermissionsSchema
>

export const RepositoryPermissionSchema = z
  .looseObject({
    type: z.string(),
    permission: z.enum(['read', 'write', 'admin', 'none']).exactOptional(),
    user: UserSchema.exactOptional(),
    repository: RepositorySchema.exactOptional(),
  })
  .meta({ description: "A user's permission for a given repository." })
  .meta({ ref: 'repository_permission' })

export type RepositoryPermission = z.infer<typeof RepositoryPermissionSchema>

export const PaginatedRepositoryPermissionsSchema = z
  .strictObject({
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    values: z
      .array(RepositoryPermissionSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of repository permissions.' })
  .meta({ ref: 'paginated_repository_permissions' })

export type PaginatedRepositoryPermissions = z.infer<typeof PaginatedRepositoryPermissionsSchema>

export const RepositoryUserPermissionSchema = z
  .looseObject({
    type: z.string(),
    permission: z.enum(['read', 'write', 'admin', 'none']).exactOptional(),
    user: UserSchema.exactOptional(),
    repository: RepositorySchema.exactOptional(),
    links: z
      .strictObject({
        self: z
          .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
          .meta({ description: 'A link to a resource related to this object.' })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ description: "A user's direct permission for a given repository." })
  .meta({ ref: 'repository_user_permission' })

export type RepositoryUserPermission = z.infer<typeof RepositoryUserPermissionSchema>

export const PaginatedRepositoryUserPermissionsSchema = z
  .strictObject({
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    values: z
      .array(RepositoryUserPermissionSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of repository user permissions.' })
  .meta({ ref: 'paginated_repository_user_permissions' })

export type PaginatedRepositoryUserPermissions = z.infer<
  typeof PaginatedRepositoryUserPermissionsSchema
>

export const PaginatedProjectsSchema = z
  .strictObject({
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    values: z
      .array(ProjectSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of projects' })
  .meta({ ref: 'paginated_projects' })

export type PaginatedProjects = z.infer<typeof PaginatedProjectsSchema>

export const CommentResolutionSchema = z
  .looseObject({
    type: z.string(),
    user: AccountSchema.exactOptional(),
    created_on: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The ISO8601 timestamp the resolution was created.' })
      .exactOptional(),
  })
  .meta({ description: 'The resolution object for a Comment.' })
  .meta({ ref: 'comment_resolution' })

export type CommentResolution = z.infer<typeof CommentResolutionSchema>

export const DefaultReviewerAndTypeSchema = z
  .looseObject({
    type: z.string(),
    reviewer_type: z.string().exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({
    description: 'Object containing a user that is a default reviewer and the type of reviewer',
  })
  .meta({ ref: 'default_reviewer_and_type' })

export type DefaultReviewerAndType = z.infer<typeof DefaultReviewerAndTypeSchema>

export const PaginatedDefaultReviewerAndTypeSchema = z
  .strictObject({
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    values: z
      .array(DefaultReviewerAndTypeSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of default reviewers with reviewer type.' })
  .meta({ ref: 'paginated_default_reviewer_and_type' })

export type PaginatedDefaultReviewerAndType = z.infer<typeof PaginatedDefaultReviewerAndTypeSchema>

export const PullrequestCommentSchema = z
  .intersection(
    CommentSchema,
    z
      .looseObject({
        pullrequest: PullrequestSchema.exactOptional(),
        resolution: CommentResolutionSchema.exactOptional(),
        pending: z.boolean().exactOptional(),
      })
      .meta({ description: 'A pullrequest comment.' }),
  )
  .meta({ ref: 'pullrequest_comment' })

export type PullrequestComment = z.infer<typeof PullrequestCommentSchema>

export const PaginatedPullrequestCommentsSchema = z
  .strictObject({
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    values: z
      .array(PullrequestCommentSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of pullrequest comments.' })
  .meta({ ref: 'paginated_pullrequest_comments' })

export type PaginatedPullrequestComments = z.infer<typeof PaginatedPullrequestCommentsSchema>

export const PullrequestTaskSchema = z
  .intersection(
    TaskSchema,
    z
      .strictObject({
        links: z
          .strictObject({
            self: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            html: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .meta({ description: 'A pull request task.' }),
  )
  .meta({ ref: 'pullrequest_task' })

export type PullrequestTask = z.infer<typeof PullrequestTaskSchema>

export const PullrequestCommentTaskSchema = z
  .intersection(
    PullrequestTaskSchema,
    z
      .strictObject({ comment: CommentSchema.exactOptional() })
      .meta({ description: 'A pullrequest comment task' }),
  )
  .meta({ ref: 'pullrequest_comment_task' })

export type PullrequestCommentTask = z.infer<typeof PullrequestCommentTaskSchema>

export const PaginatedTasksSchema = z
  .strictObject({
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    values: z
      .array(PullrequestCommentTaskSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of tasks.' })
  .meta({ ref: 'paginated_tasks' })

export type PaginatedTasks = z.infer<typeof PaginatedTasksSchema>

export const PullrequestMergeParametersSchema = z
  .looseObject({
    type: z.string(),
    message: z
      .string()
      .meta({
        description:
          'The commit message that will be used on the resulting commit. Note that the size of the message is limited to 128 KiB.',
      })
      .exactOptional(),
    close_source_branch: z
      .boolean()
      .meta({
        description:
          'Whether the source branch should be deleted. If this is not provided, we fallback to the value used when the pull request was created, which defaults to False',
      })
      .exactOptional(),
    merge_strategy: z
      .enum([
        'merge_commit',
        'squash',
        'fast_forward',
        'squash_fast_forward',
        'rebase_fast_forward',
        'rebase_merge',
      ])
      .default('merge_commit')
      .meta({ description: 'The merge strategy that will be used to merge the pull request.' })
      .exactOptional(),
  })
  .meta({ description: 'The metadata that describes a pull request merge.' })
  .meta({ ref: 'pullrequest_merge_parameters' })

export type PullrequestMergeParameters = z.infer<typeof PullrequestMergeParametersSchema>

export const FileConflictSchema = z
  .looseObject({
    type: z.string(),
    path: z.string().exactOptional(),
    scenario: z
      .enum([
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
      ])
      .exactOptional(),
    message: z.string().exactOptional(),
  })
  .meta({ description: 'A file conflict object.' })
  .meta({ ref: 'file_conflict' })

export type FileConflict = z.infer<typeof FileConflictSchema>

export const PaginatedFileConflictsSchema = z
  .strictObject({
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    values: z
      .array(FileConflictSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of file conflicts.' })
  .meta({ ref: 'paginated_file_conflicts' })

export type PaginatedFileConflicts = z.infer<typeof PaginatedFileConflictsSchema>

export const PaginatedChangesetSchema = z
  .strictObject({
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    values: z
      .array(BaseCommitSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of commits.' })
  .meta({ ref: 'paginated_changeset' })

export type PaginatedChangeset = z.infer<typeof PaginatedChangesetSchema>

export const CommitCommentSchema = z
  .intersection(
    CommentSchema,
    z
      .looseObject({ commit: CommitSchema.exactOptional() })
      .meta({ description: 'A commit comment.' }),
  )
  .meta({ ref: 'commit_comment' })

export type CommitComment = z.infer<typeof CommitCommentSchema>

export const PaginatedCommitCommentsSchema = z
  .strictObject({
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    values: z
      .array(CommitCommentSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of commit comments.' })
  .meta({ ref: 'paginated_commit_comments' })

export type PaginatedCommitComments = z.infer<typeof PaginatedCommitCommentsSchema>

export const CommitFileSchema = z
  .looseObject({
    type: z.string(),
    path: z.string().meta({ description: 'The path in the repository' }).exactOptional(),
    commit: CommitSchema.exactOptional(),
    attributes: z.enum(['link', 'executable', 'subrepository', 'binary', 'lfs']).exactOptional(),
    escaped_path: z
      .string()
      .meta({
        description:
          'The escaped version of the path as it appears in a diff. If the path does not require escaping this will be the same as path.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A file object, representing a file at a commit in a repository' })
  .meta({ ref: 'commit_file' })

export type CommitFile = z.infer<typeof CommitFileSchema>

export const DiffstatSchema = z
  .looseObject({
    type: z.string(),
    status: z.enum(['added', 'removed', 'modified', 'renamed']).exactOptional(),
    lines_added: z.int().exactOptional(),
    lines_removed: z.int().exactOptional(),
    old: CommitFileSchema.exactOptional(),
    new: CommitFileSchema.exactOptional(),
  })
  .meta({
    description:
      'A diffstat object that includes a summary of changes made to a file between two commits.',
  })
  .meta({ ref: 'diffstat' })

export type Diffstat = z.infer<typeof DiffstatSchema>

export const PaginatedDiffstatsSchema = z
  .strictObject({
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 500 with 5000 being the maximum allowed value.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    values: z
      .array(DiffstatSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of diffstats.' })
  .meta({ ref: 'paginated_diffstats' })

export type PaginatedDiffstats = z.infer<typeof PaginatedDiffstatsSchema>

export const PaginatedFilesSchema = z
  .strictObject({
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    values: z
      .array(CommitFileSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of commit_file objects.' })
  .meta({ ref: 'paginated_files' })

export type PaginatedFiles = z.infer<typeof PaginatedFilesSchema>

export const PaginatedRefsSchema = z
  .strictObject({
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    values: z
      .array(RefSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of refs.' })
  .meta({ ref: 'paginated_refs' })

export type PaginatedRefs = z.infer<typeof PaginatedRefsSchema>

export const TreeentrySchema = z
  .looseObject({
    type: z.string(),
    path: z.string().meta({ description: 'The path in the repository' }).exactOptional(),
    commit: CommitSchema.exactOptional(),
  })
  .meta({
    description:
      "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
  })
  .meta({ ref: 'treeentry' })

export type Treeentry = z.infer<typeof TreeentrySchema>

export const PaginatedTreeentriesSchema = z
  .strictObject({
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    values: z
      .array(TreeentrySchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of commit_file and/or commit_directory objects.' })
  .meta({ ref: 'paginated_treeentries' })

export type PaginatedTreeentries = z.infer<typeof PaginatedTreeentriesSchema>

export const SnippetSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        id: z.int().min(0).exactOptional(),
        title: z.string().exactOptional(),
        scm: z
          .literal('git')
          .meta({ description: 'The DVCS used to store the snippet.' })
          .exactOptional(),
        created_on: z.iso.datetime({ offset: true }).exactOptional(),
        updated_on: z.iso.datetime({ offset: true }).exactOptional(),
        owner: AccountSchema.exactOptional(),
        creator: AccountSchema.exactOptional(),
        is_private: z.boolean().exactOptional(),
      })
      .meta({ description: 'A snippet object.' }),
  )
  .meta({ ref: 'snippet' })

export type Snippet = z.infer<typeof SnippetSchema>

export const SnippetCommitSchema = z
  .intersection(
    BaseCommitSchema,
    z
      .looseObject({
        links: z
          .strictObject({
            self: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            html: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            diff: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
          })
          .exactOptional(),
        snippet: SnippetSchema.exactOptional(),
      })
      .meta({ description: '' }),
  )
  .meta({ ref: 'snippet_commit' })

export type SnippetCommit = z.infer<typeof SnippetCommitSchema>

export const PaginatedSnippetCommitSchema = z
  .strictObject({
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    values: z.array(SnippetCommitSchema).min(0).exactOptional(),
  })
  .meta({ description: 'A paginated list of snippet commits.' })
  .meta({ ref: 'paginated_snippet_commit' })

export type PaginatedSnippetCommit = z.infer<typeof PaginatedSnippetCommitSchema>

export const SnippetCommentSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        links: z
          .strictObject({
            self: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            html: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
          })
          .exactOptional(),
        snippet: SnippetSchema.exactOptional(),
      })
      .meta({ description: 'A comment on a snippet.' }),
  )
  .meta({ ref: 'snippet_comment' })

export type SnippetComment = z.infer<typeof SnippetCommentSchema>

export const PaginatedSnippetCommentsSchema = z
  .strictObject({
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    values: z
      .array(SnippetCommentSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of snippet comments.' })
  .meta({ ref: 'paginated_snippet_comments' })

export type PaginatedSnippetComments = z.infer<typeof PaginatedSnippetCommentsSchema>

export const PaginatedSnippetsSchema = z
  .strictObject({
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    values: z
      .array(SnippetSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of snippets.' })
  .meta({ ref: 'paginated_snippets' })

export type PaginatedSnippets = z.infer<typeof PaginatedSnippetsSchema>

export const DeployKeySchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        key: z.string().meta({ description: 'The deploy key value.' }).exactOptional(),
        repository: RepositorySchema.exactOptional(),
        comment: z
          .string()
          .meta({ description: 'The comment parsed from the deploy key (if present)' })
          .exactOptional(),
        label: z
          .string()
          .meta({ description: 'The user-defined label for the deploy key' })
          .exactOptional(),
        added_on: z.iso.datetime({ offset: true }).exactOptional(),
        last_used: z.iso.datetime({ offset: true }).exactOptional(),
        links: z
          .strictObject({
            self: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
          })
          .exactOptional(),
        owner: AccountSchema.exactOptional(),
      })
      .meta({ description: 'Represents deploy key for a repository.' }),
  )
  .meta({ ref: 'deploy_key' })

export type DeployKey = z.infer<typeof DeployKeySchema>

type GPGAccountKeyType = z.infer<typeof ObjectSchema> & {
  owner?: z.infer<typeof AccountSchema>
  key?: string
  key_id?: string
  fingerprint?: string
  parent_fingerprint?: string
  name?: string
  expires_on?: string
  created_on?: string
  added_on?: string
  last_used?: string
  subkeys?: GPGAccountKeyType[]
  links?: { self?: { href?: string; name?: string } }
}

export const GPGAccountKeySchema: z.ZodType<GPGAccountKeyType> = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        owner: AccountSchema.exactOptional(),
        key: z.string().meta({ description: 'The GPG key value in X format.' }).exactOptional(),
        key_id: z
          .string()
          .meta({ description: 'The unique identifier for the GPG key' })
          .exactOptional(),
        fingerprint: z.string().meta({ description: 'The GPG key fingerprint.' }).exactOptional(),
        parent_fingerprint: z
          .string()
          .meta({
            description:
              'The fingerprint of the parent key. This value is null unless the current key is a subkey.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The user-defined label for the GPG key' })
          .exactOptional(),
        expires_on: z.iso.datetime({ offset: true }).exactOptional(),
        created_on: z.iso.datetime({ offset: true }).exactOptional(),
        added_on: z.iso.datetime({ offset: true }).exactOptional(),
        last_used: z.iso.datetime({ offset: true }).exactOptional(),
        subkeys: z
          .array(z.lazy(() => GPGAccountKeySchema))
          .min(0)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        links: z
          .strictObject({
            self: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .meta({ description: 'Represents a GPG public key for a user.' }),
  )
  .meta({ ref: 'GPG_account_key' })

export type GPGAccountKey = z.infer<typeof GPGAccountKeySchema>

export const PaginatedDeployKeysSchema = z
  .strictObject({
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    values: z
      .array(DeployKeySchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of deploy keys.' })
  .meta({ ref: 'paginated_deploy_keys' })

export type PaginatedDeployKeys = z.infer<typeof PaginatedDeployKeysSchema>

export const PaginatedGpgUserKeysSchema = z
  .strictObject({
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    values: z
      .array(GPGAccountKeySchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of GPG keys.' })
  .meta({ ref: 'paginated_gpg_user_keys' })

export type PaginatedGpgUserKeys = z.infer<typeof PaginatedGpgUserKeysSchema>

export const ProjectDeployKeySchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        key: z.string().meta({ description: 'The deploy key value.' }).exactOptional(),
        project: ProjectSchema.exactOptional(),
        comment: z
          .string()
          .meta({ description: 'The comment parsed from the deploy key (if present)' })
          .exactOptional(),
        label: z
          .string()
          .meta({ description: 'The user-defined label for the deploy key' })
          .exactOptional(),
        added_on: z.iso.datetime({ offset: true }).exactOptional(),
        last_used: z.iso.datetime({ offset: true }).exactOptional(),
        links: z
          .strictObject({
            self: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
          })
          .exactOptional(),
        created_by: AccountSchema.exactOptional(),
      })
      .meta({ description: 'Represents deploy key for a project.' }),
  )
  .meta({ ref: 'project_deploy_key' })

export type ProjectDeployKey = z.infer<typeof ProjectDeployKeySchema>

export const PaginatedProjectDeployKeysSchema = z
  .strictObject({
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    values: z
      .array(ProjectDeployKeySchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of project deploy keys.' })
  .meta({ ref: 'paginated_project_deploy_keys' })

export type PaginatedProjectDeployKeys = z.infer<typeof PaginatedProjectDeployKeysSchema>

export const SshKeySchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        uuid: z.string().meta({ description: "The SSH key's immutable ID." }).exactOptional(),
        key: z
          .string()
          .meta({ description: 'The SSH public key value in OpenSSH format.' })
          .exactOptional(),
        comment: z
          .string()
          .meta({ description: 'The comment parsed from the SSH key (if present)' })
          .exactOptional(),
        label: z
          .string()
          .meta({ description: 'The user-defined label for the SSH key' })
          .exactOptional(),
        created_on: z.iso.datetime({ offset: true }).exactOptional(),
        last_used: z.iso.datetime({ offset: true }).exactOptional(),
        links: z
          .strictObject({
            self: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .meta({ description: 'Base type for representing SSH public keys.' }),
  )
  .meta({ ref: 'ssh_key' })

export type SshKey = z.infer<typeof SshKeySchema>

export const SshAccountKeySchema = z
  .intersection(
    SshKeySchema,
    z
      .looseObject({
        owner: AccountSchema.exactOptional(),
        expires_on: z.iso.datetime({ offset: true }).exactOptional(),
        fingerprint: z
          .string()
          .meta({ description: 'The SSH key fingerprint in SHA-256 format.' })
          .exactOptional(),
      })
      .meta({ description: 'Represents an SSH public key for a user.' }),
  )
  .meta({ ref: 'ssh_account_key' })

export type SshAccountKey = z.infer<typeof SshAccountKeySchema>

export const PaginatedSshUserKeysSchema = z
  .strictObject({
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    values: z
      .array(SshAccountKeySchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of SSH keys.' })
  .meta({ ref: 'paginated_ssh_user_keys' })

export type PaginatedSshUserKeys = z.infer<typeof PaginatedSshUserKeysSchema>

export const WorkspaceBaseSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        links: z
          .strictObject({
            avatar: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            self: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
          })
          .exactOptional(),
        uuid: z.string().meta({ description: "The workspace's immutable id." }).exactOptional(),
        slug: z
          .string()
          .meta({ description: 'The short label that identifies this workspace.' })
          .exactOptional(),
      })
      .meta({
        description:
          'A Bitbucket workspace.\n            Workspaces are used to organize repositories.',
      }),
  )
  .meta({ ref: 'workspace_base' })

export type WorkspaceBase = z.infer<typeof WorkspaceBaseSchema>

export const WorkspaceAccessSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        administrator: z
          .boolean()
          .meta({
            description:
              'The permission level the user has for the workspace. True if the user is an administrator, otherwise False.',
          })
          .exactOptional(),
        workspace: WorkspaceBaseSchema.exactOptional(),
      })
      .meta({ description: 'A Bitbucket workspace permission for a user.' }),
  )
  .meta({ ref: 'workspace_access' })

export type WorkspaceAccess = z.infer<typeof WorkspaceAccessSchema>

export const PaginatedWorkspaceAccessSchema = z
  .strictObject({
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    values: z
      .array(WorkspaceAccessSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of workspace permissions.' })
  .meta({ ref: 'paginated_workspace_access' })

export type PaginatedWorkspaceAccess = z.infer<typeof PaginatedWorkspaceAccessSchema>

export const WorkspaceMembershipSchema = z
  .intersection(
    ObjectSchema,
    z
      .looseObject({
        links: z
          .strictObject({
            self: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
          })
          .exactOptional(),
        user: AccountSchema.exactOptional(),
        workspace: WorkspaceSchema.exactOptional(),
      })
      .meta({
        description: 'A Bitbucket workspace membership.\n            Links a user to a workspace.',
      }),
  )
  .meta({ ref: 'workspace_membership' })

export type WorkspaceMembership = z.infer<typeof WorkspaceMembershipSchema>

export const PaginatedWorkspaceMembershipsSchema = z
  .strictObject({
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    values: z
      .array(WorkspaceMembershipSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of workspace memberships.' })
  .meta({ ref: 'paginated_workspace_memberships' })

export type PaginatedWorkspaceMemberships = z.infer<typeof PaginatedWorkspaceMembershipsSchema>

export const AppUserSchema = z
  .intersection(
    AccountSchema,
    z
      .looseObject({
        account_id: z
          .string()
          .meta({ description: "The user's Atlassian account ID." })
          .exactOptional(),
        account_status: z
          .string()
          .meta({
            description:
              'The status of the account. Currently the only possible value is "active", but more values may be added in the future.',
          })
          .exactOptional(),
        kind: z.string().meta({ description: 'The kind of App User.' }).exactOptional(),
      })
      .meta({ description: 'An app user object.' }),
  )
  .meta({ ref: 'app_user' })

export type AppUser = z.infer<typeof AppUserSchema>

export const PaginatedBranchesSchema = z
  .strictObject({
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    values: z
      .array(BranchSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of branches.' })
  .meta({ ref: 'paginated_branches' })

export type PaginatedBranches = z.infer<typeof PaginatedBranchesSchema>

export const TagSchema = z
  .intersection(
    RefSchema,
    z
      .looseObject({
        message: z
          .string()
          .meta({ description: 'The message associated with the tag, if available.' })
          .exactOptional(),
        date: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The date that the tag was created, if available' })
          .exactOptional(),
        tagger: AuthorSchema.exactOptional(),
      })
      .meta({ description: 'A tag object, representing a tag in a repository.' }),
  )
  .meta({ ref: 'tag' })

export type Tag = z.infer<typeof TagSchema>

export const PaginatedTagsSchema = z
  .strictObject({
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    values: z
      .array(TagSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of tags.' })
  .meta({ ref: 'paginated_tags' })

export type PaginatedTags = z.infer<typeof PaginatedTagsSchema>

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
