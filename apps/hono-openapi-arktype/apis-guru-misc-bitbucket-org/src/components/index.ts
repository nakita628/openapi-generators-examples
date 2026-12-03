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
      'created_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'display_name?': 'string',
      'links?': AccountLinksSchema,
      'username?': type('string').and(/^[a-zA-Z0-9_\-]+$/),
      'uuid?': 'string',
      '+': 'delete',
    }).describe('An account object.'),
  )
  .configure({ ref: 'account' })

export type Account = typeof AccountSchema.infer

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

export const ApplicationPropertySchema = type({
  '_attributes?': type("'public' | 'read_only'").array(),
  '+': 'delete',
})
  .describe(
    'An application property. It is a caller defined JSON object that Bitbucket will store and return. \nThe `_attributes` field at its top level can be used to control who is allowed to read and update the property. \nThe keys of the JSON object must match an allowed pattern. For details, \nsee [Application properties](/cloud/bitbucket/application-properties/).\n',
  )
  .configure({ ref: 'application_property' })

export type ApplicationProperty = typeof ApplicationPropertySchema.infer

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

export const BaseCommitSchema = scope({
  ObjectSchema: ObjectSchema,
  AuthorSchema: AuthorSchema,
  BaseCommitSchema: [
    'ObjectSchema',
    '&',
    [
      {
        'author?': 'AuthorSchema',
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'hash?': type('string').and(/[0-9a-f]{7,}?/),
        'message?': 'string',
        'parents?': ['BaseCommitSchema[]', '&', 'unknown[] >= 0'],
        'summary?': {
          'html?': ['string', '@', "The user's content rendered as HTML."],
          'markup?': [
            "'markdown' | 'creole' | 'plaintext'",
            '@',
            'The type of markup language the raw content is to be interpreted in.',
          ],
          'raw?': ['string', '@', 'The text as it was typed by a user.'],
          '+': 'reject',
        },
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

export const ParticipantSchema = type(ObjectSchema)
  .and(
    type({
      'approved?': 'boolean',
      'participated_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "The ISO8601 timestamp of the participant's action. For approvers, this is the time of their approval. For commenters and pull request reviewers who are not approvers, this is the time they last commented, or null if they have not commented.",
      ),
      'role?': "'PARTICIPANT' | 'REVIEWER'",
      'state?': "'approved' | 'changes_requested' | null",
      'user?': AccountSchema,
      '+': 'delete',
    }).describe("Object describing a user's role on resources like commits or pull requests."),
  )
  .configure({ ref: 'participant' })

export type Participant = typeof ParticipantSchema.infer

export const TeamLinksSchema = type(AccountLinksSchema)
  .and(
    type({
      'html?': LinkSchema,
      'members?': LinkSchema,
      'projects?': LinkSchema,
      'repositories?': LinkSchema,
      'self?': LinkSchema,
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
      'created_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'description?': 'string',
      'has_publicly_visible_repos?': type('boolean').describe(
        '\nIndicates whether the project contains publicly visible repositories.\nNote that private projects cannot contain public repositories.',
      ),
      'is_private?': type('boolean').describe(
        '\nIndicates whether the project is publicly accessible, or whether it is\nprivate to the team and consequently only visible to team members.\nNote that private projects cannot contain public repositories.',
      ),
      'key?': type('string').describe("The project's key."),
      'links?': type({
        'avatar?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'html?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        '+': 'reject',
      }),
      'name?': type('string').describe('The name of the project.'),
      'owner?': TeamSchema,
      'updated_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'uuid?': type('string').describe("The project's immutable id."),
      '+': 'delete',
    }).describe(
      'A Bitbucket project.\n            Projects are used by teams to organize repositories.',
    ),
  )
  .configure({ ref: 'project' })

export type Project = typeof ProjectSchema.infer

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
        'created_on?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'description?': 'string',
        'fork_policy?': [
          "'allow_forks' | 'no_public_forks' | 'no_forks'",
          '@',
          '\nControls the rules for forking this repository.\n\n* **allow_forks**: unrestricted forking\n* **no_public_forks**: restrict forking to private forks (forks cannot\n  be made public later)\n* **no_forks**: deny all forking\n',
        ],
        'full_name?': [
          'string',
          '@',
          'The concatenation of the repository owner\'s username and the slugified name, e.g. "evzijst/interruptingcow". This is the same string used in Bitbucket URLs.',
        ],
        'has_issues?': 'boolean',
        'has_wiki?': 'boolean',
        'is_private?': 'boolean',
        'language?': 'string',
        'links?': {
          'avatar?': [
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
          'commits?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'downloads?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'forks?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'hooks?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'html?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'pullrequests?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'self?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'watchers?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          '+': 'reject',
        },
        'mainbranch?': 'BranchSchema',
        'name?': 'string',
        'owner?': 'AccountSchema',
        'parent?': 'RepositorySchema',
        'project?': 'ProjectSchema',
        'scm?': "'git'",
        'size?': 'number.integer',
        'updated_on?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'uuid?': [
          'string',
          '@',
          "The repository's immutable id. This can be used as a substitute for the slug segment in URLs. Doing this guarantees your URLs will survive renaming of the repository by its owner, or even transfer of the repository to a different user.",
        ],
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
        'participants?': ['ParticipantSchema[]', '&', 'unknown[] >= 0'],
        'repository?': 'RepositorySchema',
        '+': 'delete',
      },
      '@',
      'A repository commit object.',
    ],
  ],
  RefSchema: [
    {
      'links?': {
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
        'self?': [
          { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
          '@',
          'A link to a resource related to this object.',
        ],
        '+': 'reject',
      },
      'name?': ['string', '@', 'The name of the ref.'],
      'target?': 'CommitSchema',
      type: 'string',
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
        'default_merge_strategy?': [
          'string',
          '@',
          'The default merge strategy for pull requests targeting this branch.',
        ],
        'merge_strategies?': [
          ["'merge_commit' | 'squash' | 'fast_forward'", '[]'],
          '@',
          'Available merge strategies for pull requests targeting this branch.',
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
        'created_on?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'description?': 'string',
        'fork_policy?': [
          "'allow_forks' | 'no_public_forks' | 'no_forks'",
          '@',
          '\nControls the rules for forking this repository.\n\n* **allow_forks**: unrestricted forking\n* **no_public_forks**: restrict forking to private forks (forks cannot\n  be made public later)\n* **no_forks**: deny all forking\n',
        ],
        'full_name?': [
          'string',
          '@',
          'The concatenation of the repository owner\'s username and the slugified name, e.g. "evzijst/interruptingcow". This is the same string used in Bitbucket URLs.',
        ],
        'has_issues?': 'boolean',
        'has_wiki?': 'boolean',
        'is_private?': 'boolean',
        'language?': 'string',
        'links?': {
          'avatar?': [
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
          'commits?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'downloads?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'forks?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'hooks?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'html?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'pullrequests?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'self?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'watchers?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          '+': 'reject',
        },
        'mainbranch?': 'BranchSchema',
        'name?': 'string',
        'owner?': 'AccountSchema',
        'parent?': 'RepositorySchema',
        'project?': 'ProjectSchema',
        'scm?': "'git'",
        'size?': 'number.integer',
        'updated_on?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'uuid?': [
          'string',
          '@',
          "The repository's immutable id. This can be used as a substitute for the slug segment in URLs. Doing this guarantees your URLs will survive renaming of the repository by its owner, or even transfer of the repository to a different user.",
        ],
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
        'participants?': ['ParticipantSchema[]', '&', 'unknown[] >= 0'],
        'repository?': 'RepositorySchema',
        '+': 'delete',
      },
      '@',
      'A repository commit object.',
    ],
  ],
  RefSchema: [
    {
      'links?': {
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
        'self?': [
          { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
          '@',
          'A link to a resource related to this object.',
        ],
        '+': 'reject',
      },
      'name?': ['string', '@', 'The name of the ref.'],
      'target?': 'CommitSchema',
      type: 'string',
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
        'default_merge_strategy?': [
          'string',
          '@',
          'The default merge strategy for pull requests targeting this branch.',
        ],
        'merge_strategies?': [
          ["'merge_commit' | 'squash' | 'fast_forward'", '[]'],
          '@',
          'Available merge strategies for pull requests targeting this branch.',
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
        'created_on?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'description?': 'string',
        'fork_policy?': [
          "'allow_forks' | 'no_public_forks' | 'no_forks'",
          '@',
          '\nControls the rules for forking this repository.\n\n* **allow_forks**: unrestricted forking\n* **no_public_forks**: restrict forking to private forks (forks cannot\n  be made public later)\n* **no_forks**: deny all forking\n',
        ],
        'full_name?': [
          'string',
          '@',
          'The concatenation of the repository owner\'s username and the slugified name, e.g. "evzijst/interruptingcow". This is the same string used in Bitbucket URLs.',
        ],
        'has_issues?': 'boolean',
        'has_wiki?': 'boolean',
        'is_private?': 'boolean',
        'language?': 'string',
        'links?': {
          'avatar?': [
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
          'commits?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'downloads?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'forks?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'hooks?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'html?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'pullrequests?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'self?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'watchers?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          '+': 'reject',
        },
        'mainbranch?': 'BranchSchema',
        'name?': 'string',
        'owner?': 'AccountSchema',
        'parent?': 'RepositorySchema',
        'project?': 'ProjectSchema',
        'scm?': "'git'",
        'size?': 'number.integer',
        'updated_on?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'uuid?': [
          'string',
          '@',
          "The repository's immutable id. This can be used as a substitute for the slug segment in URLs. Doing this guarantees your URLs will survive renaming of the repository by its owner, or even transfer of the repository to a different user.",
        ],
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
        'participants?': ['ParticipantSchema[]', '&', 'unknown[] >= 0'],
        'repository?': 'RepositorySchema',
        '+': 'delete',
      },
      '@',
      'A repository commit object.',
    ],
  ],
  RefSchema: [
    {
      'links?': {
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
        'self?': [
          { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
          '@',
          'A link to a resource related to this object.',
        ],
        '+': 'reject',
      },
      'name?': ['string', '@', 'The name of the ref.'],
      'target?': 'CommitSchema',
      type: 'string',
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
        'default_merge_strategy?': [
          'string',
          '@',
          'The default merge strategy for pull requests targeting this branch.',
        ],
        'merge_strategies?': [
          ["'merge_commit' | 'squash' | 'fast_forward'", '[]'],
          '@',
          'Available merge strategies for pull requests targeting this branch.',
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
        'created_on?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'description?': 'string',
        'fork_policy?': [
          "'allow_forks' | 'no_public_forks' | 'no_forks'",
          '@',
          '\nControls the rules for forking this repository.\n\n* **allow_forks**: unrestricted forking\n* **no_public_forks**: restrict forking to private forks (forks cannot\n  be made public later)\n* **no_forks**: deny all forking\n',
        ],
        'full_name?': [
          'string',
          '@',
          'The concatenation of the repository owner\'s username and the slugified name, e.g. "evzijst/interruptingcow". This is the same string used in Bitbucket URLs.',
        ],
        'has_issues?': 'boolean',
        'has_wiki?': 'boolean',
        'is_private?': 'boolean',
        'language?': 'string',
        'links?': {
          'avatar?': [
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
          'commits?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'downloads?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'forks?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'hooks?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'html?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'pullrequests?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'self?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'watchers?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          '+': 'reject',
        },
        'mainbranch?': 'BranchSchema',
        'name?': 'string',
        'owner?': 'AccountSchema',
        'parent?': 'RepositorySchema',
        'project?': 'ProjectSchema',
        'scm?': "'git'",
        'size?': 'number.integer',
        'updated_on?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'uuid?': [
          'string',
          '@',
          "The repository's immutable id. This can be used as a substitute for the slug segment in URLs. Doing this guarantees your URLs will survive renaming of the repository by its owner, or even transfer of the repository to a different user.",
        ],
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
        'participants?': ['ParticipantSchema[]', '&', 'unknown[] >= 0'],
        'repository?': 'RepositorySchema',
        '+': 'delete',
      },
      '@',
      'A repository commit object.',
    ],
  ],
  RefSchema: [
    {
      'links?': {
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
        'self?': [
          { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
          '@',
          'A link to a resource related to this object.',
        ],
        '+': 'reject',
      },
      'name?': ['string', '@', 'The name of the ref.'],
      'target?': 'CommitSchema',
      type: 'string',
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
        'default_merge_strategy?': [
          'string',
          '@',
          'The default merge strategy for pull requests targeting this branch.',
        ],
        'merge_strategies?': [
          ["'merge_commit' | 'squash' | 'fast_forward'", '[]'],
          '@',
          'Available merge strategies for pull requests targeting this branch.',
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
      'links?': type({
        'self?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        '+': 'reject',
      }),
      'production?': type({
        'enabled?': type('boolean').describe('Indicates if branch is enabled or not.'),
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
      '+': 'delete',
    }).describe("A repository's branching model settings"),
  )
  .configure({ ref: 'branching_model_settings' })

export type BranchingModelSettings = typeof BranchingModelSettingsSchema.infer

export const WorkspaceSchema = type(ObjectSchema)
  .and(
    type({
      'created_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'is_private?': type('boolean').describe(
        'Indicates whether the workspace is publicly accessible, or whether it is\nprivate to the members and consequently only visible to members.',
      ),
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
        'self?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'snippets?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        '+': 'reject',
      }),
      'name?': type('string').describe('The name of the workspace.'),
      'slug?': type('string').describe('The short label that identifies this workspace.'),
      'updated_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'uuid?': type('string').describe("The workspace's immutable id."),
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
      'full_slug?': type('string').describe(
        "The concatenation of the workspace's slug and the group's slug,\nseparated with a colon (e.g. `acme:developers`)\n",
      ),
      'links?': type({
        'html?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'self?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        '+': 'reject',
      }),
      'name?': 'string',
      'owner?': AccountSchema,
      'slug?': type('string').describe(
        'The "sluggified" version of the group\'s name. This contains only ASCII\ncharacters and can therefore be slightly different than the name',
      ),
      'workspace?': WorkspaceSchema,
      '+': 'delete',
    }).describe('A group object'),
  )
  .configure({ ref: 'group' })

export type Group = typeof GroupSchema.infer

export const BranchrestrictionSchema = type(ObjectSchema)
  .and(
    type({
      'groups?': type(type(GroupSchema).array()).and(type('unknown[] >= 0')),
      'users?': type(type(AccountSchema).array()).and(type('unknown[] >= 0')),
      '+': 'delete',
    }).describe('A branch restriction rule.'),
  )
  .configure({ ref: 'branchrestriction' })

export type Branchrestriction = typeof BranchrestrictionSchema.infer

export const CommentSchema = scope({
  ObjectSchema: ObjectSchema,
  AccountSchema: AccountSchema,
  CommentSchema: [
    'ObjectSchema',
    '&',
    [
      {
        'content?': {
          'html?': ['string', '@', "The user's content rendered as HTML."],
          'markup?': [
            "'markdown' | 'creole' | 'plaintext'",
            '@',
            'The type of markup language the raw content is to be interpreted in.',
          ],
          'raw?': ['string', '@', 'The text as it was typed by a user.'],
          '+': 'reject',
        },
        'created_on?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'deleted?': 'boolean',
        'id?': 'number.integer',
        'inline?': {
          'from?': [
            'number.integer >= 1',
            '@',
            "The comment's anchor line in the old version of the file.",
          ],
          path: ['string', '@', 'The path of the file this comment is anchored to.'],
          'to?': [
            'number.integer >= 1',
            '@',
            "The comment's anchor line in the new version of the file. If the 'from' line is also provided, this value will be removed.",
          ],
          '+': 'reject',
        },
        'links?': {
          'code?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'html?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          'self?': [
            { 'href?': 'string.url', 'name?': 'string', '+': 'reject' },
            '@',
            'A link to a resource related to this object.',
          ],
          '+': 'reject',
        },
        'parent?': 'CommentSchema',
        'updated_on?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'user?': 'AccountSchema',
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

export const CommitCommentSchema = type(CommentSchema)
  .and(type({ 'commit?': CommitSchema, '+': 'delete' }).describe('A commit comment.'))
  .configure({ ref: 'commit_comment' })

export type CommitComment = typeof CommitCommentSchema.infer

export const CommitFileSchema = type({
  'attributes?': "'link' | 'executable' | 'subrepository' | 'binary' | 'lfs'",
  'commit?': CommitSchema,
  'escaped_path?': type('string').describe(
    'The escaped version of the path as it appears in a diff. If the path does not require escaping this will be the same as path.',
  ),
  'path?': type('string').describe('The path in the repository'),
  type: 'string',
  '+': 'delete',
})
  .describe('A file object, representing a file at a commit in a repository')
  .configure({ ref: 'commit_file' })

export type CommitFile = typeof CommitFileSchema.infer

export const CommitstatusSchema = type(ObjectSchema)
  .and(
    type({
      'created_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'description?': type('string').describe(
        'A description of the build (e.g. "Unit tests in Bamboo")',
      ),
      'key?': type('string').describe(
        'An identifier for the status that\'s unique to\n        its type (current "build" is the only supported type) and the vendor,\n        e.g. BB-DEPLOY',
      ),
      'links?': type({
        'commit?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'self?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        '+': 'reject',
      }),
      'name?': type('string').describe('An identifier for the build itself, e.g. BB-DEPLOY-1'),
      'refname?': type('string').describe(
        '\nThe name of the ref that pointed to this commit at the time the status\nobject was created. Note that this the ref may since have moved off of\nthe commit. This optional field can be useful for build systems whose\nbuild triggers and configuration are branch-dependent (e.g. a Pipeline\nbuild).\nIt is legitimate for this field to not be set, or even apply (e.g. a\nstatic linting job).',
      ),
      'state?': type("'INPROGRESS' | 'SUCCESSFUL' | 'STOPPED' | 'FAILED'").describe(
        'Provides some indication of the status of this commit',
      ),
      'updated_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'url?': type('string').describe(
        'A URL linking back to the vendor or build system, for providing more information about whatever process produced this status. Accepts context variables `repository` and `commit` that Bitbucket will evaluate at runtime whenever at runtime. For example, one could use https://foo.com/builds/{repository.full_name} which Bitbucket will turn into https://foo.com/builds/foo/bar at render time.',
      ),
      'uuid?': type('string').describe("The commit status' id."),
      '+': 'delete',
    }).describe('A commit status object.'),
  )
  .configure({ ref: 'commitstatus' })

export type Commitstatus = typeof CommitstatusSchema.infer

export const ComponentSchema = type(ObjectSchema)
  .and(
    type({
      'id?': 'number.integer',
      'links?': type({
        'self?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        '+': 'reject',
      }),
      'name?': 'string',
      '+': 'delete',
    }).describe("A component as defined in a repository's issue tracker."),
  )
  .configure({ ref: 'component' })

export type Component = typeof ComponentSchema.infer

export const DdevReportSchema = type(ObjectSchema)
  .and(type('unknown').describe('A report for a commit.'))
  .configure({ ref: 'ddev_report' })

export type DdevReport = typeof DdevReportSchema.infer

export const UserLinksSchema = type(AccountLinksSchema)
  .and(
    type({
      'html?': LinkSchema,
      'repositories?': LinkSchema,
      'self?': LinkSchema,
      '+': 'delete',
    }).describe('Links related to a User.'),
  )
  .configure({ ref: 'user_links' })

export type UserLinks = typeof UserLinksSchema.infer

export const UserSchema = type(AccountSchema)
  .and(
    type({
      'account_id?': type('string').describe("The user's Atlassian account ID."),
      'account_status?': type('string').describe(
        'The status of the account. Currently the only possible value is "active", but more values may be added in the future.',
      ),
      'has_2fa_enabled?': 'boolean',
      'is_staff?': 'boolean',
      'links?': UserLinksSchema,
      'nickname?': type('string').describe(
        'Account name defined by the owner. Should be used instead of the "username" field. Note that "nickname" cannot be used in place of "username" in URLs and queries, as "nickname" is not guaranteed to be unique.',
      ),
      'website?': 'string',
      '+': 'delete',
    }).describe('A user object.'),
  )
  .configure({ ref: 'user' })

export type User = typeof UserSchema.infer

export const DefaultReviewerAndTypeSchema = type({
  'reviewer_type?': 'string',
  type: 'string',
  'user?': UserSchema,
  '+': 'delete',
})
  .describe('Object containing a user that is a default reviewer and the type of reviewer')
  .configure({ ref: 'default_reviewer_and_type' })

export type DefaultReviewerAndType = typeof DefaultReviewerAndTypeSchema.infer

export const DeployKeySchema = type(ObjectSchema)
  .and(
    type({
      'added_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'comment?': type('string').describe('The comment parsed from the deploy key (if present)'),
      'key?': type('string').describe('The deploy key value.'),
      'label?': type('string').describe('The user-defined label for the deploy key'),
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
      'repository?': RepositorySchema,
      '+': 'delete',
    }).describe('Represents deploy key for a repository.'),
  )
  .configure({ ref: 'deploy_key' })

export type DeployKey = typeof DeployKeySchema.infer

export const DeploymentEnvironmentSchema = type(ObjectSchema)
  .and(
    type({
      'name?': type('string').describe('The name of the environment.'),
      'uuid?': type('string').describe('The UUID identifying the environment.'),
      '+': 'delete',
    }).describe('A Bitbucket Deployment Environment.'),
  )
  .configure({ ref: 'deployment_environment' })

export type DeploymentEnvironment = typeof DeploymentEnvironmentSchema.infer

export const DeploymentReleaseSchema = type(ObjectSchema)
  .and(
    type({
      'commit?': CommitSchema,
      'created_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the release was created.'),
      'name?': type('string').describe('The name of the release.'),
      'url?': type('string.url').describe('Link to the pipeline that produced the release.'),
      'uuid?': type('string').describe('The UUID identifying the release.'),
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
      'environment?': DeploymentEnvironmentSchema,
      'release?': DeploymentReleaseSchema,
      'state?': DeploymentStateSchema,
      'uuid?': type('string').describe('The UUID identifying the deployment.'),
      '+': 'delete',
    }).describe('A Bitbucket Deployment.'),
  )
  .configure({ ref: 'deployment' })

export type Deployment = typeof DeploymentSchema.infer

export const DeploymentEnvironmentLockSchema = type(ObjectSchema)
  .and(
    type({
      'environmentUuid?': type('string').describe('The UUID identifying the environment.'),
      '+': 'delete',
    }).describe('A Bitbucket Deployment Environment Lock.'),
  )
  .configure({ ref: 'deployment_environment_lock' })

export type DeploymentEnvironmentLock = typeof DeploymentEnvironmentLockSchema.infer

export const DeploymentStateCompletedStatusSchema = type(ObjectSchema)
  .and(type({ '+': 'delete' }).describe('The status of a completed deployment.'))
  .configure({ ref: 'deployment_state_completed_status' })

export type DeploymentStateCompletedStatus = typeof DeploymentStateCompletedStatusSchema.infer

export const DeploymentStateCompletedSchema = type(DeploymentStateSchema)
  .and(
    type({
      'completion_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the deployment completed.'),
      'deployer?': AccountSchema,
      'name?': type("'COMPLETED'").describe('The name of deployment state (COMPLETED).'),
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the deployment was started.'),
      'status?': DeploymentStateCompletedStatusSchema,
      'url?': type('string.url').describe('Link to the deployment result.'),
      '+': 'delete',
    }).describe('A Bitbucket Deployment COMPLETED deployment state.'),
  )
  .configure({ ref: 'deployment_state_completed' })

export type DeploymentStateCompleted = typeof DeploymentStateCompletedSchema.infer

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

export const DeploymentStateInProgressSchema = type(DeploymentStateSchema)
  .and(
    type({
      'deployer?': AccountSchema,
      'name?': type("'IN_PROGRESS'").describe('The name of deployment state (IN_PROGRESS).'),
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the deployment was started.'),
      'url?': type('string.url').describe('Link to the deployment result.'),
      '+': 'delete',
    }).describe('A Bitbucket Deployment IN_PROGRESS deployment state.'),
  )
  .configure({ ref: 'deployment_state_in_progress' })

export type DeploymentStateInProgress = typeof DeploymentStateInProgressSchema.infer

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

export const DeploymentVariableSchema = type(ObjectSchema)
  .and(
    type({
      'key?': type('string').describe('The unique name of the variable.'),
      'secured?': type('boolean').describe(
        'If true, this variable will be treated as secured. The value will never be exposed in the logs or the REST API.',
      ),
      'uuid?': type('string').describe('The UUID identifying the variable.'),
      'value?': type('string').describe(
        'The value of the variable. If the variable is secured, this will be empty.',
      ),
      '+': 'delete',
    }).describe('A Pipelines deployment variable.'),
  )
  .configure({ ref: 'deployment_variable' })

export type DeploymentVariable = typeof DeploymentVariableSchema.infer

export const DeploymentsDdevDeploymentEnvironmentSchema = type(ObjectSchema)
  .and(
    type({
      'name?': type('string').describe('The name of the environment.'),
      'uuid?': type('string').describe('The UUID identifying the environment.'),
      '+': 'delete',
    }).describe('A Bitbucket Deployment Environment.'),
  )
  .configure({ ref: 'deployments_ddev_deployment_environment' })

export type DeploymentsDdevDeploymentEnvironment =
  typeof DeploymentsDdevDeploymentEnvironmentSchema.infer

export const DeploymentsDdevDeploymentEnvironmentLockSchema = type(ObjectSchema)
  .and(
    type({
      'environmentUuid?': type('string').describe('The UUID identifying the environment.'),
      '+': 'delete',
    }).describe('A Bitbucket Deployment Environment Lock.'),
  )
  .configure({ ref: 'deployments_ddev_deployment_environment_lock' })

export type DeploymentsDdevDeploymentEnvironmentLock =
  typeof DeploymentsDdevDeploymentEnvironmentLockSchema.infer

export const DeploymentsDdevPaginatedEnvironmentsSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(DeploymentsDdevDeploymentEnvironmentSchema).array())
    .and(type('unknown[] >= 0'))
    .describe('The values of the current page.'),
})
  .describe('A paged list of environments')
  .configure({ ref: 'deployments_ddev_paginated_environments' })

export type DeploymentsDdevPaginatedEnvironments =
  typeof DeploymentsDdevPaginatedEnvironmentsSchema.infer

export const DeploymentsStgWestDeploymentEnvironmentSchema = type(ObjectSchema)
  .and(
    type({
      'name?': type('string').describe('The name of the environment.'),
      'uuid?': type('string').describe('The UUID identifying the environment.'),
      '+': 'delete',
    }).describe('A Bitbucket Deployment Environment.'),
  )
  .configure({ ref: 'deployments_stg_west_deployment_environment' })

export type DeploymentsStgWestDeploymentEnvironment =
  typeof DeploymentsStgWestDeploymentEnvironmentSchema.infer

export const DeploymentsStgWestDeploymentEnvironmentLockSchema = type(ObjectSchema)
  .and(
    type({
      'environmentUuid?': type('string').describe('The UUID identifying the environment.'),
      '+': 'delete',
    }).describe('A Bitbucket Deployment Environment Lock.'),
  )
  .configure({ ref: 'deployments_stg_west_deployment_environment_lock' })

export type DeploymentsStgWestDeploymentEnvironmentLock =
  typeof DeploymentsStgWestDeploymentEnvironmentLockSchema.infer

export const DeploymentsStgWestPaginatedEnvironmentsSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(DeploymentsStgWestDeploymentEnvironmentSchema).array())
    .and(type('unknown[] >= 0'))
    .describe('The values of the current page.'),
})
  .describe('A paged list of environments')
  .configure({ ref: 'deployments_stg_west_paginated_environments' })

export type DeploymentsStgWestPaginatedEnvironments =
  typeof DeploymentsStgWestPaginatedEnvironmentsSchema.infer

export const DiffstatSchema = type({
  'lines_added?': 'number.integer',
  'lines_removed?': 'number.integer',
  'new?': CommitFileSchema,
  'old?': CommitFileSchema,
  'status?': "'added' | 'removed' | 'modified' | 'renamed'",
  type: 'string',
  '+': 'delete',
})
  .describe(
    'A diffstat object that includes a summary of changes made to a file between two commits.',
  )
  .configure({ ref: 'diffstat' })

export type Diffstat = typeof DiffstatSchema.infer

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

export const ErrorSchema = type({
  'error?': type({
    'data?': type({ '+': 'delete' }).describe(
      'Optional structured data that is endpoint-specific.',
    ),
    'detail?': 'string',
    message: 'string',
    '+': 'reject',
  }),
  type: 'string',
  '+': 'delete',
})
  .describe(
    "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
  )
  .configure({ ref: 'error' })

export type Error = typeof ErrorSchema.infer

export const ExportOptionsSchema = type({
  'include_attachments?': 'boolean',
  'project_key?': 'string',
  'project_name?': 'string',
  'send_email?': 'boolean',
  type: 'string',
  '+': 'delete',
})
  .describe('Options for issue export.')
  .configure({ ref: 'export_options' })

export type ExportOptions = typeof ExportOptionsSchema.infer

export const HookEventSchema = type({
  'category?': type('string').describe('The category this event belongs to.'),
  'description?': type('string').describe('More detailed description of the webhook event type.'),
  'event?': type
    .enumerated(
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
    )
    .describe('The event identifier.'),
  'label?': type('string').describe('Summary of the webhook event type.'),
  '+': 'reject',
})
  .describe('An event, associated with a resource or subject type.')
  .configure({ ref: 'hook_event' })

export type HookEvent = typeof HookEventSchema.infer

export const MilestoneSchema = type(ObjectSchema)
  .and(
    type({
      'id?': 'number.integer',
      'links?': type({
        'self?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        '+': 'reject',
      }),
      'name?': 'string',
      '+': 'delete',
    }).describe("A milestone as defined in a repository's issue tracker."),
  )
  .configure({ ref: 'milestone' })

export type Milestone = typeof MilestoneSchema.infer

export const VersionSchema = type(ObjectSchema)
  .and(
    type({
      'id?': 'number.integer',
      'links?': type({
        'self?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        '+': 'reject',
      }),
      'name?': 'string',
      '+': 'delete',
    }).describe("A version as defined in a repository's issue tracker."),
  )
  .configure({ ref: 'version' })

export type Version = typeof VersionSchema.infer

export const IssueSchema = type(ObjectSchema)
  .and(
    type({
      'assignee?': AccountSchema,
      'component?': ComponentSchema,
      'content?': type({
        'html?': type('string').describe("The user's content rendered as HTML."),
        'markup?': type("'markdown' | 'creole' | 'plaintext'").describe(
          'The type of markup language the raw content is to be interpreted in.',
        ),
        'raw?': type('string').describe('The text as it was typed by a user.'),
        '+': 'reject',
      }),
      'created_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'edited_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'id?': 'number.integer',
      'kind?': "'bug' | 'enhancement' | 'proposal' | 'task'",
      'links?': type({
        'attachments?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'comments?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'html?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'self?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'vote?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'watch?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        '+': 'reject',
      }),
      'milestone?': MilestoneSchema,
      'priority?': "'trivial' | 'minor' | 'major' | 'critical' | 'blocker'",
      'reporter?': AccountSchema,
      'repository?': RepositorySchema,
      'state?':
        "'new' | 'open' | 'resolved' | 'on hold' | 'invalid' | 'duplicate' | 'wontfix' | 'closed'",
      'title?': 'string',
      'updated_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'version?': VersionSchema,
      'votes?': 'number.integer',
      '+': 'delete',
    }).describe('An issue.'),
  )
  .configure({ ref: 'issue' })

export type Issue = typeof IssueSchema.infer

export const IssueAttachmentSchema = type(ObjectSchema)
  .and(
    type({
      'links?': type({
        'self?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        '+': 'reject',
      }),
      'name?': 'string',
      '+': 'delete',
    }).describe(
      "An issue file attachment's meta data. Note this does not contain the file's actual contents.",
    ),
  )
  .configure({ ref: 'issue_attachment' })

export type IssueAttachment = typeof IssueAttachmentSchema.infer

export const IssueChangeSchema = type({
  'changes?': type({
    'assignee?': type({ 'new?': 'string', 'old?': 'string', '+': 'reject' }),
    'component?': type({ 'new?': 'string', 'old?': 'string', '+': 'reject' }),
    'content?': type({ 'new?': 'string', 'old?': 'string', '+': 'reject' }),
    'kind?': type({ 'new?': 'string', 'old?': 'string', '+': 'reject' }),
    'milestone?': type({ 'new?': 'string', 'old?': 'string', '+': 'reject' }),
    'priority?': type({ 'new?': 'string', 'old?': 'string', '+': 'reject' }),
    'state?': type({ 'new?': 'string', 'old?': 'string', '+': 'reject' }),
    'title?': type({ 'new?': 'string', 'old?': 'string', '+': 'reject' }),
    'version?': type({ 'new?': 'string', 'old?': 'string', '+': 'reject' }),
    '+': 'reject',
  }),
  'created_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'issue?': IssueSchema,
  'links?': type({
    'issue?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
      'A link to a resource related to this object.',
    ),
    'self?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
      'A link to a resource related to this object.',
    ),
    '+': 'reject',
  }),
  'message?': type({
    'html?': type('string').describe("The user's content rendered as HTML."),
    'markup?': type("'markdown' | 'creole' | 'plaintext'").describe(
      'The type of markup language the raw content is to be interpreted in.',
    ),
    'raw?': type('string').describe('The text as it was typed by a user.'),
    '+': 'reject',
  }),
  'name?': 'string',
  type: 'string',
  'user?': AccountSchema,
  '+': 'delete',
})
  .describe('An issue change.')
  .configure({ ref: 'issue_change' })

export type IssueChange = typeof IssueChangeSchema.infer

export const IssueCommentSchema = type(CommentSchema)
  .and(type({ 'issue?': IssueSchema, '+': 'delete' }).describe('A issue comment.'))
  .configure({ ref: 'issue_comment' })

export type IssueComment = typeof IssueCommentSchema.infer

export const IssueJobStatusSchema = type({
  'count?': type('number.integer').describe('The total number of issues already imported/exported'),
  'pct?': type('number >= 0 & number <= 100').describe(
    'The percentage of issues already imported/exported',
  ),
  'phase?': type('string').describe('The phase of the import/export job'),
  'status?': type("'ACCEPTED' | 'STARTED' | 'RUNNING' | 'FAILURE'").describe(
    'The status of the import/export job',
  ),
  'total?': type('number.integer').describe('The total number of issues being imported/exported'),
  'type?': 'string',
  '+': 'reject',
})
  .describe('The status of an import or export job')
  .configure({ ref: 'issue_job_status' })

export type IssueJobStatus = typeof IssueJobStatusSchema.infer

export const JiraProjectSchema = type(ObjectSchema)
  .and(type('unknown').describe('A Jira Project.'))
  .configure({ ref: 'jira_project' })

export type JiraProject = typeof JiraProjectSchema.infer

export const JiraSiteSchema = type(ObjectSchema)
  .and(type('unknown').describe('A Jira Site.'))
  .configure({ ref: 'jira_site' })

export type JiraSite = typeof JiraSiteSchema.infer

export const PageSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  '+': 'reject',
}).configure({ ref: 'page' })

export type Page = typeof PageSchema.infer

export const PaginatedAccountsSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(AccountSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of accounts.')
  .configure({ ref: 'paginated_accounts' })

export type PaginatedAccounts = typeof PaginatedAccountsSchema.infer

export const ReportAnnotationSchema = type(ObjectSchema)
  .and(
    type({
      'annotation_type?': type("'VULNERABILITY' | 'CODE_SMELL' | 'BUG'").describe(
        'The type of the report.',
      ),
      'created_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the report was created.'),
      'details?': type('string').describe(
        'The details to show to users when clicking on the annotation.',
      ),
      'external_id?': type('string').describe(
        "ID of the annotation provided by the annotation creator. It can be used to identify the annotation as an alternative to it's generated uuid. It is not used by Bitbucket, but only by the annotation creator for updating or deleting this specific annotation. Needs to be unique.",
      ),
      'line?': type('number.integer >= 1').describe(
        'The line number that the annotation should belong to. If no line number is provided, then it will default to 0 and in a pull request it will appear at the top of the file specified by the path field.',
      ),
      'link?': type('string.url').describe('A URL linking to the annotation in an external tool.'),
      'path?': type('string').describe(
        'The path of the file on which this annotation should be placed. This is the path of the file relative to the git repository. If no path is provided, then it will appear in the overview modal on all pull requests where the tip of the branch is the given commit, regardless of which files were modified.',
      ),
      'result?': type("'PASSED' | 'FAILED' | 'SKIPPED' | 'IGNORED'").describe(
        'The state of the report. May be set to PENDING and later updated.',
      ),
      'severity?': type("'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'").describe(
        'The severity of the annotation.',
      ),
      'summary?': type('string').describe('The message to display to users.'),
      'updated_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the report was updated.'),
      'uuid?': type('string').describe('The UUID that can be used to identify the annotation.'),
      '+': 'delete',
    }).describe('A report for a commit.'),
  )
  .configure({ ref: 'report_annotation' })

export type ReportAnnotation = typeof ReportAnnotationSchema.infer

export const PaginatedAnnotationsSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(ReportAnnotationSchema).array())
    .and(type('unknown[] >= 0'))
    .describe('The values of the current page.'),
})
  .describe('A paginated list of annotations.')
  .configure({ ref: 'paginated_annotations' })

export type PaginatedAnnotations = typeof PaginatedAnnotationsSchema.infer

export const PaginatedBranchesSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(BranchSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of branches.')
  .configure({ ref: 'paginated_branches' })

export type PaginatedBranches = typeof PaginatedBranchesSchema.infer

export const PaginatedBranchrestrictionsSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(BranchrestrictionSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of branch restriction rules.')
  .configure({ ref: 'paginated_branchrestrictions' })

export type PaginatedBranchrestrictions = typeof PaginatedBranchrestrictionsSchema.infer

export const PaginatedChangesetSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(BaseCommitSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of commits.')
  .configure({ ref: 'paginated_changeset' })

export type PaginatedChangeset = typeof PaginatedChangesetSchema.infer

export const PaginatedCommitCommentsSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(CommitCommentSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of commit comments.')
  .configure({ ref: 'paginated_commit_comments' })

export type PaginatedCommitComments = typeof PaginatedCommitCommentsSchema.infer

export const PaginatedCommitstatusesSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(CommitstatusSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of commit status objects.')
  .configure({ ref: 'paginated_commitstatuses' })

export type PaginatedCommitstatuses = typeof PaginatedCommitstatusesSchema.infer

export const PaginatedComponentsSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(ComponentSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of issue tracker components.')
  .configure({ ref: 'paginated_components' })

export type PaginatedComponents = typeof PaginatedComponentsSchema.infer

export const PaginatedDefaultReviewerAndTypeSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(DefaultReviewerAndTypeSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of default reviewers with reviewer type.')
  .configure({ ref: 'paginated_default_reviewer_and_type' })

export type PaginatedDefaultReviewerAndType = typeof PaginatedDefaultReviewerAndTypeSchema.infer

export const PaginatedDeployKeysSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(DeployKeySchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of deploy keys.')
  .configure({ ref: 'paginated_deploy_keys' })

export type PaginatedDeployKeys = typeof PaginatedDeployKeysSchema.infer

export const PaginatedDeploymentVariableSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(DeploymentVariableSchema).array())
    .and(type('unknown[] >= 0'))
    .describe('The values of the current page.'),
})
  .describe('A paged list of deployment variables.')
  .configure({ ref: 'paginated_deployment_variable' })

export type PaginatedDeploymentVariable = typeof PaginatedDeploymentVariableSchema.infer

export const PaginatedDeploymentsSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(DeploymentSchema).array())
    .and(type('unknown[] >= 0'))
    .describe('The values of the current page.'),
})
  .describe('A paged list of deployments')
  .configure({ ref: 'paginated_deployments' })

export type PaginatedDeployments = typeof PaginatedDeploymentsSchema.infer

export const PaginatedDiffstatsSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 500 with 5000 being the maximum allowed value.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(DiffstatSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of diffstats.')
  .configure({ ref: 'paginated_diffstats' })

export type PaginatedDiffstats = typeof PaginatedDiffstatsSchema.infer

export const PaginatedEnvironmentsSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(DeploymentEnvironmentSchema).array())
    .and(type('unknown[] >= 0'))
    .describe('The values of the current page.'),
})
  .describe('A paged list of environments')
  .configure({ ref: 'paginated_environments' })

export type PaginatedEnvironments = typeof PaginatedEnvironmentsSchema.infer

export const PaginatedFilesSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(CommitFileSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of commit_file objects.')
  .configure({ ref: 'paginated_files' })

export type PaginatedFiles = typeof PaginatedFilesSchema.infer

export const PaginatedHookEventsSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(HookEventSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of webhook types available to subscribe on.')
  .configure({ ref: 'paginated_hook_events' })

export type PaginatedHookEvents = typeof PaginatedHookEventsSchema.infer

export const PaginatedIssueAttachmentsSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(IssueAttachmentSchema).array()).and(type('unknown[] >= 0')),
  '+': 'reject',
})
  .describe('A paginated list of issue attachments.')
  .configure({ ref: 'paginated_issue_attachments' })

export type PaginatedIssueAttachments = typeof PaginatedIssueAttachmentsSchema.infer

export const PaginatedIssueCommentsSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(IssueCommentSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of issue comments.')
  .configure({ ref: 'paginated_issue_comments' })

export type PaginatedIssueComments = typeof PaginatedIssueCommentsSchema.infer

export const PaginatedIssuesSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(IssueSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of issues.')
  .configure({ ref: 'paginated_issues' })

export type PaginatedIssues = typeof PaginatedIssuesSchema.infer

export const PaginatedLogEntriesSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(IssueChangeSchema).array()).and(type('unknown[] >= 0')),
  '+': 'reject',
})
  .describe('A paginated list of issue changes.')
  .configure({ ref: 'paginated_log_entries' })

export type PaginatedLogEntries = typeof PaginatedLogEntriesSchema.infer

export const PaginatedMilestonesSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(MilestoneSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of issue tracker milestones.')
  .configure({ ref: 'paginated_milestones' })

export type PaginatedMilestones = typeof PaginatedMilestonesSchema.infer

export const PipelineCacheSchema = type(ObjectSchema)
  .and(
    type({
      'created_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the cache was created.'),
      'file_size_bytes?': type('number.integer').describe(
        'The size of the file containing the archive of the cache.',
      ),
      'key_hash?': type('string').describe('The key hash of the cache version.'),
      'name?': type('string').describe('The name of the cache.'),
      'path?': type('string').describe('The path where the cache contents were retrieved from.'),
      'pipeline_uuid?': type('string').describe('The UUID of the pipeline that created the cache.'),
      'step_uuid?': type('string').describe('The uuid of the step that created the cache.'),
      'uuid?': type('string').describe('The UUID identifying the pipeline cache.'),
      '+': 'delete',
    }).describe('A representation of metadata for a pipeline cache for given repository.'),
  )
  .configure({ ref: 'pipeline_cache' })

export type PipelineCache = typeof PipelineCacheSchema.infer

export const PaginatedPipelineCachesSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(PipelineCacheSchema).array())
    .and(type('unknown[] >= 0'))
    .describe('The values of the current page.'),
})
  .describe('A paged list of pipeline caches')
  .configure({ ref: 'paginated_pipeline_caches' })

export type PaginatedPipelineCaches = typeof PaginatedPipelineCachesSchema.infer

export const PipelineSshPublicKeySchema = type(ObjectSchema)
  .and(
    type({
      'key?': type('string').describe('The base64 encoded public key.'),
      'key_type?': type('string').describe('The type of the public key.'),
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
      'hostname?': type('string').describe('The hostname of the known host.'),
      'public_key?': PipelineSshPublicKeySchema,
      'uuid?': type('string').describe('The UUID identifying the known host.'),
      '+': 'delete',
    }).describe('A Pipelines known host.'),
  )
  .configure({ ref: 'pipeline_known_host' })

export type PipelineKnownHost = typeof PipelineKnownHostSchema.infer

export const PaginatedPipelineKnownHostsSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(PipelineKnownHostSchema).array())
    .and(type('unknown[] >= 0'))
    .describe('The values of the current page.'),
})
  .describe('A paged list of known hosts.')
  .configure({ ref: 'paginated_pipeline_known_hosts' })

export type PaginatedPipelineKnownHosts = typeof PaginatedPipelineKnownHostsSchema.infer

export const PipelineScheduleExecutionSchema = type(ObjectSchema)
  .and(type({ '+': 'delete' }).describe('A Pipelines schedule execution.'))
  .configure({ ref: 'pipeline_schedule_execution' })

export type PipelineScheduleExecution = typeof PipelineScheduleExecutionSchema.infer

export const PaginatedPipelineScheduleExecutionsSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(PipelineScheduleExecutionSchema).array())
    .and(type('unknown[] >= 0'))
    .describe('The values of the current page.'),
})
  .describe('A paged list of the executions of a schedule.')
  .configure({ ref: 'paginated_pipeline_schedule_executions' })

export type PaginatedPipelineScheduleExecutions =
  typeof PaginatedPipelineScheduleExecutionsSchema.infer

export const PipelineSelectorSchema = type(ObjectSchema)
  .and(
    type({
      'pattern?': type('string').describe('The name of the matching pipeline definition.'),
      'type?': type("'branches' | 'tags' | 'bookmarks' | 'default' | 'custom'").describe(
        'The type of selector.',
      ),
      '+': 'delete',
    }).describe(
      'A representation of the selector that was used to identify the pipeline in the YML file.',
    ),
  )
  .configure({ ref: 'pipeline_selector' })

export type PipelineSelector = typeof PipelineSelectorSchema.infer

export const PipelineTargetSchema = type(ObjectSchema)
  .and(
    type({ '+': 'delete' }).describe('A representation of the target that a pipeline executes on.'),
  )
  .configure({ ref: 'pipeline_target' })

export type PipelineTarget = typeof PipelineTargetSchema.infer

export const PipelineScheduleSchema = type(ObjectSchema)
  .and(
    type({
      'created_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the schedule was created.'),
      'cron_pattern?': type('string').describe('The cron expression that the schedule applies.'),
      'enabled?': type('boolean').describe('Whether the schedule is enabled.'),
      'selector?': PipelineSelectorSchema,
      'target?': PipelineTargetSchema,
      'updated_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the schedule was updated.'),
      'uuid?': type('string').describe('The UUID identifying the schedule.'),
      '+': 'delete',
    }).describe('A Pipelines schedule.'),
  )
  .configure({ ref: 'pipeline_schedule' })

export type PipelineSchedule = typeof PipelineScheduleSchema.infer

export const PaginatedPipelineSchedulesSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(PipelineScheduleSchema).array())
    .and(type('unknown[] >= 0'))
    .describe('The values of the current page.'),
})
  .describe('A paged list of schedules')
  .configure({ ref: 'paginated_pipeline_schedules' })

export type PaginatedPipelineSchedules = typeof PaginatedPipelineSchedulesSchema.infer

export const PipelineImageSchema = type({
  'email?': type('string').describe(
    'The email needed to authenticate with the Docker registry. Only required when using a private Docker image.',
  ),
  'name?': type('string').describe(
    'The name of the image. If the image is hosted on DockerHub the short name can be used, otherwise the fully qualified name is required here.',
  ),
  'password?': type('string').describe(
    'The password needed to authenticate with the Docker registry. Only required when using a private Docker image.',
  ),
  'username?': type('string').describe(
    'The username needed to authenticate with the Docker registry. Only required when using a private Docker image.',
  ),
})
  .describe(
    'The definition of a Docker image that can be used for a Bitbucket Pipelines step execution context.',
  )
  .configure({ ref: 'pipeline_image' })

export type PipelineImage = typeof PipelineImageSchema.infer

export const PipelineCommandSchema = type({
  'command?': type('string').describe('The executable command.'),
  'name?': type('string').describe('The name of the command.'),
})
  .describe('An executable pipeline command.')
  .configure({ ref: 'pipeline_command' })

export type PipelineCommand = typeof PipelineCommandSchema.infer

export const PipelineStepStateSchema = type(ObjectSchema)
  .and(
    type({ '+': 'delete' }).describe(
      'The representation of the progress state of a pipeline step.',
    ),
  )
  .configure({ ref: 'pipeline_step_state' })

export type PipelineStepState = typeof PipelineStepStateSchema.infer

export const PipelineStepSchema = type(ObjectSchema)
  .and(
    type({
      'completed_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The timestamp when the step execution was completed. This is not set if the step is still in progress.',
      ),
      'image?': PipelineImageSchema,
      'script_commands?': type(PipelineCommandSchema)
        .array()
        .describe(
          'The list of build commands. These commands are executed in the build container.',
        ),
      'setup_commands?': type(PipelineCommandSchema)
        .array()
        .describe(
          'The list of commands that are executed as part of the setup phase of the build. These commands are executed outside the build container.',
        ),
      'started_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "The timestamp when the step execution was started. This is not set when the step hasn't executed yet.",
      ),
      'state?': PipelineStepStateSchema,
      'uuid?': type('string').describe('The UUID identifying the step.'),
      '+': 'delete',
    }).describe(
      'A step of a Bitbucket pipeline. This represents the actual result of the step execution.',
    ),
  )
  .configure({ ref: 'pipeline_step' })

export type PipelineStep = typeof PipelineStepSchema.infer

export const PaginatedPipelineStepsSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(PipelineStepSchema).array())
    .and(type('unknown[] >= 0'))
    .describe('The values of the current page.'),
})
  .describe('A paged list of pipeline steps.')
  .configure({ ref: 'paginated_pipeline_steps' })

export type PaginatedPipelineSteps = typeof PaginatedPipelineStepsSchema.infer

export const PipelineVariableSchema = type(ObjectSchema)
  .and(
    type({
      'key?': type('string').describe('The unique name of the variable.'),
      'secured?': type('boolean').describe(
        'If true, this variable will be treated as secured. The value will never be exposed in the logs or the REST API.',
      ),
      'uuid?': type('string').describe('The UUID identifying the variable.'),
      'value?': type('string').describe(
        'The value of the variable. If the variable is secured, this will be empty.',
      ),
      '+': 'delete',
    }).describe('A Pipelines variable.'),
  )
  .configure({ ref: 'pipeline_variable' })

export type PipelineVariable = typeof PipelineVariableSchema.infer

export const PaginatedPipelineVariablesSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(PipelineVariableSchema).array())
    .and(type('unknown[] >= 0'))
    .describe('The values of the current page.'),
})
  .describe('A paged list of variables.')
  .configure({ ref: 'paginated_pipeline_variables' })

export type PaginatedPipelineVariables = typeof PaginatedPipelineVariablesSchema.infer

export const PipelineStateSchema = type(ObjectSchema)
  .and(type({ '+': 'delete' }).describe('The representation of the progress state of a pipeline.'))
  .configure({ ref: 'pipeline_state' })

export type PipelineState = typeof PipelineStateSchema.infer

export const PipelineTriggerSchema = type(ObjectSchema)
  .and(type({ '+': 'delete' }).describe('A representation of the trigger used for a pipeline.'))
  .configure({ ref: 'pipeline_trigger' })

export type PipelineTrigger = typeof PipelineTriggerSchema.infer

export const PipelineSchema = type(ObjectSchema)
  .and(
    type({
      'build_number?': type('number.integer').describe('The build number of the pipeline.'),
      'build_seconds_used?': type('number.integer').describe(
        'The number of build seconds used by this pipeline.',
      ),
      'completed_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The timestamp when the Pipeline was completed. This is not set if the pipeline is still in progress.',
      ),
      'created_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the pipeline was created.'),
      'creator?': AccountSchema,
      'repository?': RepositorySchema,
      'state?': PipelineStateSchema,
      'target?': PipelineTargetSchema,
      'trigger?': PipelineTriggerSchema,
      'uuid?': type('string').describe('The UUID identifying the pipeline.'),
      '+': 'delete',
    }).describe('A Bitbucket Pipeline. This represents an actual pipeline result.'),
  )
  .configure({ ref: 'pipeline' })

export type Pipeline = typeof PipelineSchema.infer

export const PaginatedPipelinesSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(PipelineSchema).array())
    .and(type('unknown[] >= 0'))
    .describe('The values of the current page.'),
})
  .describe('A paged list of pipelines')
  .configure({ ref: 'paginated_pipelines' })

export type PaginatedPipelines = typeof PaginatedPipelinesSchema.infer

export const ProjectDeployKeySchema = type(ObjectSchema)
  .and(
    type({
      'added_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'comment?': type('string').describe('The comment parsed from the deploy key (if present)'),
      'created_by?': AccountSchema,
      'key?': type('string').describe('The deploy key value.'),
      'label?': type('string').describe('The user-defined label for the deploy key'),
      'last_used?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'links?': type({
        'self?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        '+': 'reject',
      }),
      'project?': ProjectSchema,
      '+': 'delete',
    }).describe('Represents deploy key for a project.'),
  )
  .configure({ ref: 'project_deploy_key' })

export type ProjectDeployKey = typeof ProjectDeployKeySchema.infer

export const PaginatedProjectDeployKeysSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(ProjectDeployKeySchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of project deploy keys.')
  .configure({ ref: 'paginated_project_deploy_keys' })

export type PaginatedProjectDeployKeys = typeof PaginatedProjectDeployKeysSchema.infer

export const PaginatedProjectsSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(ProjectSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of projects')
  .configure({ ref: 'paginated_projects' })

export type PaginatedProjects = typeof PaginatedProjectsSchema.infer

export const PullrequestEndpointSchema = type({
  'branch?': type({
    'default_merge_strategy?': type('string').describe(
      'The default merge strategy, when this endpoint is the destination of the pull request.',
    ),
    'merge_strategies?': type("'merge_commit' | 'squash' | 'fast_forward'")
      .array()
      .describe(
        'Available merge strategies, when this endpoint is the destination of the pull request.',
      ),
    'name?': 'string',
    '+': 'reject',
  }),
  'commit?': type({ 'hash?': type('string').and(/[0-9a-f]{7,}?/), '+': 'reject' }),
  'repository?': RepositorySchema,
  '+': 'reject',
}).configure({ ref: 'pullrequest_endpoint' })

export type PullrequestEndpoint = typeof PullrequestEndpointSchema.infer

export const PullrequestSchema = type(ObjectSchema)
  .and(
    type({
      'author?': AccountSchema,
      'close_source_branch?': type('boolean').describe(
        'A boolean flag indicating if merging the pull request closes the source branch.',
      ),
      'closed_by?': AccountSchema,
      'comment_count?': type('number.integer >= 0').describe(
        'The number of comments for a specific pull request.',
      ),
      'created_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The ISO8601 timestamp the request was created.'),
      'destination?': PullrequestEndpointSchema,
      'id?': type('number.integer').describe(
        "The pull request's unique ID. Note that pull request IDs are only unique within their associated repository.",
      ),
      'links?': type({
        'activity?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'approve?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'comments?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'commits?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'decline?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'diff?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'diffstat?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'html?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'merge?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'self?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        '+': 'reject',
      }),
      'merge_commit?': type({ 'hash?': type('string').and(/[0-9a-f]{7,}?/), '+': 'reject' }),
      'participants?': type(ParticipantSchema)
        .array()
        .describe(
          "        The list of users that are collaborating on this pull request.\n        Collaborators are user that:\n\n        * are added to the pull request as a reviewer (part of the reviewers\n          list)\n        * are not explicit reviewers, but have commented on the pull request\n        * are not explicit reviewers, but have approved the pull request\n\n        Each user is wrapped in an object that indicates the user's role and\n        whether they have approved the pull request. For performance reasons,\n        the API only returns this list when an API requests a pull request by\n        id.\n        ",
        ),
      'reason?': type('string').describe(
        'Explains why a pull request was declined. This field is only applicable to pull requests in rejected state.',
      ),
      'rendered?': type({
        'description?': type({
          'html?': type('string').describe("The user's content rendered as HTML."),
          'markup?': type("'markdown' | 'creole' | 'plaintext'").describe(
            'The type of markup language the raw content is to be interpreted in.',
          ),
          'raw?': type('string').describe('The text as it was typed by a user.'),
          '+': 'reject',
        }),
        'reason?': type({
          'html?': type('string').describe("The user's content rendered as HTML."),
          'markup?': type("'markdown' | 'creole' | 'plaintext'").describe(
            'The type of markup language the raw content is to be interpreted in.',
          ),
          'raw?': type('string').describe('The text as it was typed by a user.'),
          '+': 'reject',
        }),
        'title?': type({
          'html?': type('string').describe("The user's content rendered as HTML."),
          'markup?': type("'markdown' | 'creole' | 'plaintext'").describe(
            'The type of markup language the raw content is to be interpreted in.',
          ),
          'raw?': type('string').describe('The text as it was typed by a user.'),
          '+': 'reject',
        }),
        '+': 'reject',
      }).describe(
        'User provided pull request text, interpreted in a markup language and rendered in HTML',
      ),
      'reviewers?': type(AccountSchema)
        .array()
        .describe(
          "The list of users that were added as reviewers on this pull request when it was created. For performance reasons, the API only includes this list on a pull request's `self` URL.",
        ),
      'source?': PullrequestEndpointSchema,
      'state?': type("'OPEN' | 'MERGED' | 'DECLINED' | 'SUPERSEDED'").describe(
        "The pull request's current status.",
      ),
      'summary?': type({
        'html?': type('string').describe("The user's content rendered as HTML."),
        'markup?': type("'markdown' | 'creole' | 'plaintext'").describe(
          'The type of markup language the raw content is to be interpreted in.',
        ),
        'raw?': type('string').describe('The text as it was typed by a user.'),
        '+': 'reject',
      }),
      'task_count?': type('number.integer >= 0').describe(
        'The number of open tasks for a specific pull request.',
      ),
      'title?': type('string').describe('Title of the pull request.'),
      'updated_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The ISO8601 timestamp the request was last updated.'),
      '+': 'delete',
    }).describe('A pull request object.'),
  )
  .configure({ ref: 'pullrequest' })

export type Pullrequest = typeof PullrequestSchema.infer

export const PullrequestCommentSchema = type(CommentSchema)
  .and(
    type({ 'pullrequest?': PullrequestSchema, '+': 'delete' }).describe('A pullrequest comment.'),
  )
  .configure({ ref: 'pullrequest_comment' })

export type PullrequestComment = typeof PullrequestCommentSchema.infer

export const PaginatedPullrequestCommentsSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(PullrequestCommentSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of pullrequest comments.')
  .configure({ ref: 'paginated_pullrequest_comments' })

export type PaginatedPullrequestComments = typeof PaginatedPullrequestCommentsSchema.infer

export const PaginatedPullrequestsSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(PullrequestSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of pullrequests.')
  .configure({ ref: 'paginated_pullrequests' })

export type PaginatedPullrequests = typeof PaginatedPullrequestsSchema.infer

export const PaginatedRefsSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(RefSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of refs.')
  .configure({ ref: 'paginated_refs' })

export type PaginatedRefs = typeof PaginatedRefsSchema.infer

export const ReportDataSchema = type({
  'title?': type('string').describe('A string describing what this data field represents.'),
  'type?': type(
    "'BOOLEAN' | 'DATE' | 'DURATION' | 'LINK' | 'NUMBER' | 'PERCENTAGE' | 'TEXT'",
  ).describe(
    'The type of data contained in the value field. If not provided, then the value will be detected as a boolean, number or string.',
  ),
  'value?': type({}).describe('The value of the data element.'),
})
  .describe('A key-value element that will be displayed along with the report.')
  .configure({ ref: 'report_data' })

export type ReportData = typeof ReportDataSchema.infer

export const ReportSchema = type(ObjectSchema)
  .and(
    type({
      'created_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the report was created.'),
      'data?': type(ReportDataSchema)
        .array()
        .describe('An array of data fields to display information on the report. Maximum 10.'),
      'details?': type('string').describe('A string to describe the purpose of the report.'),
      'external_id?': type('string').describe(
        "ID of the report provided by the report creator. It can be used to identify the report as an alternative to it's generated uuid. It is not used by Bitbucket, but only by the report creator for updating or deleting this specific report. Needs to be unique.",
      ),
      'link?': type('string.url').describe(
        'A URL linking to the results of the report in an external tool.',
      ),
      'logo_url?': type('string.url').describe(
        'A URL to the report logo. If none is provided, the default insights logo will be used.',
      ),
      'remote_link_enabled?': type('boolean').describe(
        'If enabled, a remote link is created in Jira for the issue associated with the commit the report belongs to.',
      ),
      'report_type?': type("'SECURITY' | 'COVERAGE' | 'TEST' | 'BUG'").describe(
        'The type of the report.',
      ),
      'reporter?': type('string').describe(
        'A string to describe the tool or company who created the report.',
      ),
      'result?': type("'PASSED' | 'FAILED' | 'PENDING'").describe(
        'The state of the report. May be set to PENDING and later updated.',
      ),
      'title?': type('string').describe('The title of the report.'),
      'updated_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the report was updated.'),
      'uuid?': type('string').describe('The UUID that can be used to identify the report.'),
      '+': 'delete',
    }).describe('A report for a commit.'),
  )
  .configure({ ref: 'report' })

export type Report = typeof ReportSchema.infer

export const PaginatedReportsSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(ReportSchema).array())
    .and(type('unknown[] >= 0'))
    .describe('The values of the current page.'),
})
  .describe('A paginated list of reports.')
  .configure({ ref: 'paginated_reports' })

export type PaginatedReports = typeof PaginatedReportsSchema.infer

export const PaginatedRepositoriesSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(RepositorySchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of repositories.')
  .configure({ ref: 'paginated_repositories' })

export type PaginatedRepositories = typeof PaginatedRepositoriesSchema.infer

export const RepositoryGroupPermissionSchema = type({
  'group?': GroupSchema,
  'links?': type({
    'self?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
      'A link to a resource related to this object.',
    ),
    '+': 'reject',
  }),
  'permission?': "'read' | 'write' | 'admin' | 'none'",
  'repository?': RepositorySchema,
  type: 'string',
  '+': 'delete',
})
  .describe("A group's permission for a given repository.")
  .configure({ ref: 'repository_group_permission' })

export type RepositoryGroupPermission = typeof RepositoryGroupPermissionSchema.infer

export const PaginatedRepositoryGroupPermissionsSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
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
  'permission?': "'read' | 'write' | 'admin' | 'none'",
  'repository?': RepositorySchema,
  type: 'string',
  'user?': UserSchema,
  '+': 'delete',
})
  .describe("A user's permission for a given repository.")
  .configure({ ref: 'repository_permission' })

export type RepositoryPermission = typeof RepositoryPermissionSchema.infer

export const PaginatedRepositoryPermissionsSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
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
  'links?': type({
    'self?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
      'A link to a resource related to this object.',
    ),
    '+': 'reject',
  }),
  'permission?': "'read' | 'write' | 'admin' | 'none'",
  'repository?': RepositorySchema,
  type: 'string',
  'user?': UserSchema,
  '+': 'delete',
})
  .describe("A user's direct permission for a given repository.")
  .configure({ ref: 'repository_user_permission' })

export type RepositoryUserPermission = typeof RepositoryUserPermissionSchema.infer

export const PaginatedRepositoryUserPermissionsSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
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

export const SnippetSchema = type(ObjectSchema)
  .and(
    type({
      'created_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'creator?': AccountSchema,
      'id?': 'number.integer >= 0',
      'is_private?': 'boolean',
      'owner?': AccountSchema,
      'scm?': type("'git'").describe('The DVCS used to store the snippet.'),
      'title?': 'string',
      'updated_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      '+': 'delete',
    }).describe('A snippet object.'),
  )
  .configure({ ref: 'snippet' })

export type Snippet = typeof SnippetSchema.infer

export const SnippetCommentSchema = type(ObjectSchema)
  .and(
    type({
      'links?': type({
        'html?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'self?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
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
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(SnippetCommentSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of snippet comments.')
  .configure({ ref: 'paginated_snippet_comments' })

export type PaginatedSnippetComments = typeof PaginatedSnippetCommentsSchema.infer

export const SnippetCommitSchema = type(BaseCommitSchema)
  .and(
    type({
      'links?': type({
        'diff?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'html?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        'self?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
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
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(SnippetCommitSchema).array()).and(type('unknown[] >= 0')),
  '+': 'reject',
})
  .describe('A paginated list of snippet commits.')
  .configure({ ref: 'paginated_snippet_commit' })

export type PaginatedSnippetCommit = typeof PaginatedSnippetCommitSchema.infer

export const PaginatedSnippetsSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(SnippetSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of snippets.')
  .configure({ ref: 'paginated_snippets' })

export type PaginatedSnippets = typeof PaginatedSnippetsSchema.infer

export const SshKeySchema = type(ObjectSchema)
  .and(
    type({
      'comment?': type('string').describe('The comment parsed from the SSH key (if present)'),
      'created_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'key?': type('string').describe('The SSH public key value in OpenSSH format.'),
      'label?': type('string').describe('The user-defined label for the SSH key'),
      'last_used?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'links?': type({
        'self?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
          'A link to a resource related to this object.',
        ),
        '+': 'reject',
      }),
      'uuid?': type('string').describe("The SSH key's immutable ID."),
      '+': 'delete',
    }).describe('Base type for representing SSH public keys.'),
  )
  .configure({ ref: 'ssh_key' })

export type SshKey = typeof SshKeySchema.infer

export const SshAccountKeySchema = type(SshKeySchema)
  .and(
    type({ 'owner?': AccountSchema, '+': 'delete' }).describe(
      'Represents an SSH public key for a user.',
    ),
  )
  .configure({ ref: 'ssh_account_key' })

export type SshAccountKey = typeof SshAccountKeySchema.infer

export const PaginatedSshUserKeysSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(SshAccountKeySchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of SSH keys.')
  .configure({ ref: 'paginated_ssh_user_keys' })

export type PaginatedSshUserKeys = typeof PaginatedSshUserKeysSchema.infer

export const TagSchema = type(RefSchema)
  .and(
    type({
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date that the tag was created, if available'),
      'message?': type('string').describe('The message associated with the tag, if available.'),
      'tagger?': AuthorSchema,
      '+': 'delete',
    }).describe('A tag object, representing a tag in a repository.'),
  )
  .configure({ ref: 'tag' })

export type Tag = typeof TagSchema.infer

export const PaginatedTagsSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(TagSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of tags.')
  .configure({ ref: 'paginated_tags' })

export type PaginatedTags = typeof PaginatedTagsSchema.infer

export const TreeentrySchema = type({
  'commit?': CommitSchema,
  'path?': type('string').describe('The path in the repository'),
  type: 'string',
  '+': 'delete',
})
  .describe(
    "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
  )
  .configure({ ref: 'treeentry' })

export type Treeentry = typeof TreeentrySchema.infer

export const PaginatedTreeentriesSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(TreeentrySchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of commit_file and/or commit_directory objects.')
  .configure({ ref: 'paginated_treeentries' })

export type PaginatedTreeentries = typeof PaginatedTreeentriesSchema.infer

export const PaginatedVersionsSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(VersionSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of issue tracker versions.')
  .configure({ ref: 'paginated_versions' })

export type PaginatedVersions = typeof PaginatedVersionsSchema.infer

export const WebhookSubscriptionSchema = type(ObjectSchema)
  .and(
    type({
      'active?': 'boolean',
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'description?': type('string').describe('A user-defined description of the webhook.'),
      'events?': type(
        type(
          type.enumerated(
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
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('The events this webhook is subscribed to.'),
      'subject?': ObjectSchema,
      'subject_type?': type("'repository' | 'workspace'").describe(
        'The type of entity. Set to either `repository` or `workspace` based on where the subscription is defined.',
      ),
      'url?': type('string.url').describe('The URL events get delivered to.'),
      'uuid?': type('string').describe("The webhook's id"),
      '+': 'delete',
    }).describe('A Webhook subscription.'),
  )
  .configure({ ref: 'webhook_subscription' })

export type WebhookSubscription = typeof WebhookSubscriptionSchema.infer

export const PaginatedWebhookSubscriptionsSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(WebhookSubscriptionSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of webhook subscriptions')
  .configure({ ref: 'paginated_webhook_subscriptions' })

export type PaginatedWebhookSubscriptions = typeof PaginatedWebhookSubscriptionsSchema.infer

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
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(WorkspaceMembershipSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of workspace memberships.')
  .configure({ ref: 'paginated_workspace_memberships' })

export type PaginatedWorkspaceMemberships = typeof PaginatedWorkspaceMembershipsSchema.infer

export const PaginatedWorkspacesSchema = type({
  'next?': type('string.url').describe(
    'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'page?': type('number.integer >= 1').describe(
    'Page number of the current results. This is an optional element that is not provided in all responses.',
  ),
  'pagelen?': type('number.integer >= 1').describe(
    'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
  ),
  'previous?': type('string.url').describe(
    'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
  ),
  'size?': type('number.integer >= 0').describe(
    'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
  ),
  'values?': type(type(WorkspaceSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})
  .describe('A paginated list of workspaces.')
  .configure({ ref: 'paginated_workspaces' })

export type PaginatedWorkspaces = typeof PaginatedWorkspacesSchema.infer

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

export const PipelineCacheContentUriSchema = type({
  'uri?': type('string.url').describe('The uri for pipeline cache content.'),
})
  .describe('A representation of the location of pipeline cache content.')
  .configure({ ref: 'pipeline_cache_content_uri' })

export type PipelineCacheContentUri = typeof PipelineCacheContentUriSchema.infer

export const PipelineCommitTargetSchema = type(PipelineTargetSchema)
  .and(
    type({ 'commit?': CommitSchema, 'selector?': PipelineSelectorSchema, '+': 'delete' }).describe(
      'A Bitbucket Pipelines commit target.',
    ),
  )
  .configure({ ref: 'pipeline_commit_target' })

export type PipelineCommitTarget = typeof PipelineCommitTargetSchema.infer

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

export const PipelineRefTargetSchema = type(PipelineTargetSchema)
  .and(
    type({
      'commit?': CommitSchema,
      'ref_name?': type('string').describe('The name of the reference.'),
      'ref_type?': type("'branch' | 'tag' | 'named_branch' | 'bookmark'").describe(
        'The type of reference (branch/tag).',
      ),
      'selector?': PipelineSelectorSchema,
      '+': 'delete',
    }).describe('A Bitbucket Pipelines reference target.'),
  )
  .configure({ ref: 'pipeline_ref_target' })

export type PipelineRefTarget = typeof PipelineRefTargetSchema.infer

export const PipelineScheduleExecutionErroredSchema = type(PipelineScheduleExecutionSchema)
  .and(
    type({ 'error?': PipelineErrorSchema, '+': 'delete' }).describe(
      'A Pipelines schedule execution that failed to be executed.',
    ),
  )
  .configure({ ref: 'pipeline_schedule_execution_errored' })

export type PipelineScheduleExecutionErrored = typeof PipelineScheduleExecutionErroredSchema.infer

export const PipelineScheduleExecutionExecutedSchema = type(PipelineScheduleExecutionSchema)
  .and(
    type({ 'pipeline?': PipelineSchema, '+': 'delete' }).describe(
      'A Pipelines executed schedule execution.',
    ),
  )
  .configure({ ref: 'pipeline_schedule_execution_executed' })

export type PipelineScheduleExecutionExecuted = typeof PipelineScheduleExecutionExecutedSchema.infer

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

export const PipelineStateCompletedErrorSchema = type(PipelineStateCompletedResultSchema)
  .and(
    type({
      'error?': PipelineErrorSchema,
      'name?': type("'ERROR'").describe('The name of the result (ERROR)'),
      '+': 'delete',
    }).describe('A Bitbucket Pipelines ERROR pipeline result.'),
  )
  .configure({ ref: 'pipeline_state_completed_error' })

export type PipelineStateCompletedError = typeof PipelineStateCompletedErrorSchema.infer

export const PipelineStateCompletedExpiredSchema = type(PipelineStateCompletedResultSchema)
  .and(
    type({
      'name?': type("'EXPIRED'").describe('The name of the stopped result (EXPIRED).'),
      '+': 'delete',
    }).describe('A Bitbucket Pipelines EXPIRED pipeline result.'),
  )
  .configure({ ref: 'pipeline_state_completed_expired' })

export type PipelineStateCompletedExpired = typeof PipelineStateCompletedExpiredSchema.infer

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

export const PipelineStateCompletedSuccessfulSchema = type(PipelineStateCompletedResultSchema)
  .and(
    type({
      'name?': type("'SUCCESSFUL'").describe('The name of the successful result (SUCCESSFUL).'),
      '+': 'delete',
    }).describe('A Bitbucket Pipelines SUCCESSFUL pipeline result.'),
  )
  .configure({ ref: 'pipeline_state_completed_successful' })

export type PipelineStateCompletedSuccessful = typeof PipelineStateCompletedSuccessfulSchema.infer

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

export const PipelineStateInProgressPausedSchema = type(PipelineStateInProgressStageSchema)
  .and(
    type({
      'name?': type("'PAUSED'").describe('The name of the stage (PAUSED)'),
      '+': 'delete',
    }).describe('A Bitbucket Pipelines PAUSED stage of a pipeline that is in progress.'),
  )
  .configure({ ref: 'pipeline_state_in_progress_paused' })

export type PipelineStateInProgressPaused = typeof PipelineStateInProgressPausedSchema.infer

export const PipelineStateInProgressRunningSchema = type(PipelineStateInProgressStageSchema)
  .and(
    type({
      'name?': type("'RUNNING'").describe('The name of the stage (RUNNING)'),
      '+': 'delete',
    }).describe('A Bitbucket Pipelines RUNNING stage of a pipeline that is in progress.'),
  )
  .configure({ ref: 'pipeline_state_in_progress_running' })

export type PipelineStateInProgressRunning = typeof PipelineStateInProgressRunningSchema.infer

export const PipelineStatePendingSchema = type(PipelineStateSchema)
  .and(
    type({
      'name?': type("'PENDING'").describe('The name of pipeline state (PENDING).'),
      '+': 'delete',
    }).describe('A Bitbucket Pipelines PENDING pipeline state.'),
  )
  .configure({ ref: 'pipeline_state_pending' })

export type PipelineStatePending = typeof PipelineStatePendingSchema.infer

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

export const PipelineStepStateCompletedErrorSchema = type(PipelineStepStateCompletedResultSchema)
  .and(
    type({
      'error?': PipelineStepErrorSchema,
      'name?': type("'ERROR'").describe('The name of the result (ERROR)'),
      '+': 'delete',
    }).describe('A Bitbucket Pipelines ERROR pipeline step result.'),
  )
  .configure({ ref: 'pipeline_step_state_completed_error' })

export type PipelineStepStateCompletedError = typeof PipelineStepStateCompletedErrorSchema.infer

export const PipelineStepStateCompletedExpiredSchema = type(PipelineStepStateCompletedResultSchema)
  .and(
    type({
      'name?': type("'EXPIRED'").describe('The name of the result (EXPIRED)'),
      '+': 'delete',
    }).describe('A Bitbucket Pipelines EXPIRED pipeline step result.'),
  )
  .configure({ ref: 'pipeline_step_state_completed_expired' })

export type PipelineStepStateCompletedExpired = typeof PipelineStepStateCompletedExpiredSchema.infer

export const PipelineStepStateCompletedFailedSchema = type(PipelineStepStateCompletedResultSchema)
  .and(
    type({
      'name?': type("'FAILED'").describe('The name of the result (FAILED)'),
      '+': 'delete',
    }).describe('A Bitbucket Pipelines FAILED pipeline step result.'),
  )
  .configure({ ref: 'pipeline_step_state_completed_failed' })

export type PipelineStepStateCompletedFailed = typeof PipelineStepStateCompletedFailedSchema.infer

export const PipelineStepStateCompletedNotRunSchema = type(PipelineStepStateCompletedResultSchema)
  .and(
    type({
      'name?': type("'NOT_RUN'").describe('The name of the result (NOT_RUN)'),
      '+': 'delete',
    }).describe('A Bitbucket Pipelines NOT_RUN pipeline step result.'),
  )
  .configure({ ref: 'pipeline_step_state_completed_not_run' })

export type PipelineStepStateCompletedNotRun = typeof PipelineStepStateCompletedNotRunSchema.infer

export const PipelineStepStateCompletedStoppedSchema = type(PipelineStepStateCompletedResultSchema)
  .and(
    type({
      'name?': type("'STOPPED'").describe('The name of the result (STOPPED)'),
      '+': 'delete',
    }).describe('A Bitbucket Pipelines STOPPED pipeline step result.'),
  )
  .configure({ ref: 'pipeline_step_state_completed_stopped' })

export type PipelineStepStateCompletedStopped = typeof PipelineStepStateCompletedStoppedSchema.infer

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

export const PipelineStepStateInProgressSchema = type(PipelineStepStateSchema)
  .and(
    type({
      'name?': type("'IN_PROGRESS'").describe('The name of pipeline step state (IN_PROGRESS).'),
      '+': 'delete',
    }).describe('A Bitbucket Pipelines IN_PROGRESS pipeline step state.'),
  )
  .configure({ ref: 'pipeline_step_state_in_progress' })

export type PipelineStepStateInProgress = typeof PipelineStepStateInProgressSchema.infer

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

export const PipelineTriggerManualSchema = type(PipelineTriggerSchema)
  .and(type({ '+': 'delete' }).describe('A Bitbucket Pipelines MANUAL trigger.'))
  .configure({ ref: 'pipeline_trigger_manual' })

export type PipelineTriggerManual = typeof PipelineTriggerManualSchema.infer

export const PipelineTriggerPushSchema = type(PipelineTriggerSchema)
  .and(type({ '+': 'delete' }).describe('A Bitbucket Pipelines PUSH trigger.'))
  .configure({ ref: 'pipeline_trigger_push' })

export type PipelineTriggerPush = typeof PipelineTriggerPushSchema.infer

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

export const PipelinesDdevPipelineStepSchema = type(ObjectSchema)
  .and(
    type('unknown').describe(
      'A step of a Bitbucket pipeline. This represents the actual result of the step execution.',
    ),
  )
  .configure({ ref: 'pipelines_ddev_pipeline_step' })

export type PipelinesDdevPipelineStep = typeof PipelinesDdevPipelineStepSchema.infer

export const PipelinesStgWestPipelineStepSchema = type(ObjectSchema)
  .and(
    type('unknown').describe(
      'A step of a Bitbucket pipeline. This represents the actual result of the step execution.',
    ),
  )
  .configure({ ref: 'pipelines_stg_west_pipeline_step' })

export type PipelinesStgWestPipelineStep = typeof PipelinesStgWestPipelineStepSchema.infer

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

export const PullrequestMergeParametersSchema = type({
  'close_source_branch?': type('boolean').describe(
    'Whether the source branch should be deleted. If this is not provided, we fallback to the value used when the pull request was created, which defaults to False',
  ),
  'merge_strategy?': type("'merge_commit' | 'squash' | 'fast_forward'").describe(
    'The merge strategy that will be used to merge the pull request.',
  ),
  'message?': type('string').describe(
    'The commit message that will be used on the resulting commit.',
  ),
  type: 'string',
  '+': 'delete',
})
  .describe('The metadata that describes a pull request merge.')
  .configure({ ref: 'pullrequest_merge_parameters' })

export type PullrequestMergeParameters = typeof PullrequestMergeParametersSchema.infer

export const RepositoryInheritanceStateSchema = type({
  'override_settings?': type({}),
  type: 'string',
  '+': 'delete',
})
  .describe("A json object representing the repository's inheritance state values")
  .configure({ ref: 'repository_inheritance_state' })

export type RepositoryInheritanceState = typeof RepositoryInheritanceStateSchema.infer

export const SearchSegmentSchema = type({ 'match?': 'boolean', 'text?': 'string' }).configure({
  ref: 'search_segment',
})

export type SearchSegment = typeof SearchSegmentSchema.infer

export const SearchLineSchema = type({
  'line?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'segments?': type(SearchSegmentSchema).array(),
}).configure({ ref: 'search_line' })

export type SearchLine = typeof SearchLineSchema.infer

export const SearchContentMatchSchema = type({
  'lines?': type(SearchLineSchema).array(),
}).configure({ ref: 'search_content_match' })

export type SearchContentMatch = typeof SearchContentMatchSchema.infer

export const SearchCodeSearchResultSchema = type({
  'content_match_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'content_matches?': type(SearchContentMatchSchema).array(),
  'file?': CommitFileSchema,
  'path_matches?': type(SearchSegmentSchema).array(),
  'type?': 'string',
}).configure({ ref: 'search_code_search_result' })

export type SearchCodeSearchResult = typeof SearchCodeSearchResultSchema.infer

export const SearchResultPageSchema = type({
  'next?': 'string.url',
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pagelen?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'previous?': 'string.url',
  'query_substituted?': 'boolean',
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'values?': type(SearchCodeSearchResultSchema).array(),
}).configure({ ref: 'search_result_page' })

export type SearchResultPage = typeof SearchResultPageSchema.infer

export const StgWestReportSchema = type(ObjectSchema)
  .and(type('unknown').describe('A report for a commit.'))
  .configure({ ref: 'stg_west_report' })

export type StgWestReport = typeof StgWestReportSchema.infer

export const SubjectTypesSchema = type({
  'repository?': type({
    'events?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
      'A link to a resource related to this object.',
    ),
    '+': 'reject',
  }),
  'workspace?': type({
    'events?': type({ 'href?': 'string.url', 'name?': 'string', '+': 'reject' }).describe(
      'A link to a resource related to this object.',
    ),
    '+': 'reject',
  }),
  '+': 'reject',
})
  .describe('The mapping of resource/subject types pointing to their individual event types.')
  .configure({ ref: 'subject_types' })

export type SubjectTypes = typeof SubjectTypesSchema.infer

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
  content: { 'application/json': { schema: resolver(ApplicationPropertySchema) } },
  description: 'The application property to create or update.',
  required: true,
}
export const PipelineVariableRequestBody = {
  content: { 'application/json': { schema: resolver(PipelineVariableSchema) } },
  description: 'The updated variable.',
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
export const SnippetRequestBody = {
  content: { 'application/json': { schema: resolver(SnippetSchema) } },
  description: 'The new snippet object.',
  required: true,
}
