import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const ObjectSchema = type({ type: 'string', '+': 'delete' }).describe(
  "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
)

export type Object = typeof ObjectSchema.infer

export const LinkSchema = type({
  'href?': 'string.url',
  'name?': 'string',
  '+': 'reject',
}).describe('A link to a resource related to this object.')

export type Link = typeof LinkSchema.infer

export const AccountLinksSchema = type({ 'avatar?': LinkSchema, '+': 'delete' }).describe(
  'Links related to an Account.',
)

export type AccountLinks = typeof AccountLinksSchema.infer

export const AccountSchema = type(ObjectSchema).and(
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

export type Account = typeof AccountSchema.infer

export const AppUserSchema = type(AccountSchema).and(
  type({
    'account_id?': type('string').describe("The user's Atlassian account ID."),
    'account_status?': type('string').describe(
      'The status of the account. Currently the only possible value is "active", but more values may be added in the future.',
    ),
    'kind?': type('string').describe('The kind of App User.'),
    '+': 'delete',
  }).describe('An app user object.'),
)

export type AppUser = typeof AppUserSchema.infer

export const ApplicationPropertySchema = type({
  '_attributes?': type("'public' | 'read_only'").array(),
  '+': 'delete',
}).describe(
  'An application property. It is a caller defined JSON object that Bitbucket will store and return. \nThe `_attributes` field at its top level can be used to control who is allowed to read and update the property. \nThe keys of the JSON object must match an allowed pattern. For details, \nsee [Application properties](/cloud/bitbucket/application-properties/).\n',
)

export type ApplicationProperty = typeof ApplicationPropertySchema.infer

export const AuthorSchema = type(ObjectSchema).and(
  type({
    'raw?': type('string').describe(
      'The raw author value from the repository. This may be the only value available if the author does not match a user in Bitbucket.',
    ),
    'user?': AccountSchema,
    '+': 'delete',
  }).describe('The author of a change in a repository'),
)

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
}).export().BaseCommitSchema

export type BaseCommit = typeof BaseCommitSchema.infer

export const ParticipantSchema = type(ObjectSchema).and(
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

export type Participant = typeof ParticipantSchema.infer

export const TeamLinksSchema = type(AccountLinksSchema).and(
  type({
    'html?': LinkSchema,
    'members?': LinkSchema,
    'projects?': LinkSchema,
    'repositories?': LinkSchema,
    'self?': LinkSchema,
    '+': 'delete',
  }).describe('Links related to a Team.'),
)

export type TeamLinks = typeof TeamLinksSchema.infer

export const TeamSchema = type(AccountSchema).and(
  type({ 'links?': TeamLinksSchema, '+': 'delete' }).describe('A team object.'),
)

export type Team = typeof TeamSchema.infer

export const ProjectSchema = type(ObjectSchema).and(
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
}).export().BranchSchema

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
}).export().RefSchema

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
}).export().CommitSchema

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
}).export().RepositorySchema

export type Repository = typeof RepositorySchema.infer

export const BranchingModelSchema = type(ObjectSchema).and(
  type({
    'branch_types?': type(
      type(
        type({
          kind: type("'feature' | 'bugfix' | 'release' | 'hotfix'").describe('The kind of branch.'),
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

export type BranchingModel = typeof BranchingModelSchema.infer

export const BranchingModelSettingsSchema = type(ObjectSchema).and(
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

export type BranchingModelSettings = typeof BranchingModelSettingsSchema.infer

export const WorkspaceSchema = type(ObjectSchema).and(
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
  }).describe('A Bitbucket workspace.\n            Workspaces are used to organize repositories.'),
)

export type Workspace = typeof WorkspaceSchema.infer

export const GroupSchema = type(ObjectSchema).and(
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

export type Group = typeof GroupSchema.infer

export const BranchrestrictionSchema = type(ObjectSchema).and(
  type({
    'groups?': type(type(GroupSchema).array()).and(type('unknown[] >= 0')),
    'users?': type(type(AccountSchema).array()).and(type('unknown[] >= 0')),
    '+': 'delete',
  }).describe('A branch restriction rule.'),
)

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
}).export().CommentSchema

export type Comment = typeof CommentSchema.infer

export const CommitCommentSchema = type(CommentSchema).and(
  type({ 'commit?': CommitSchema, '+': 'delete' }).describe('A commit comment.'),
)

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
}).describe('A file object, representing a file at a commit in a repository')

export type CommitFile = typeof CommitFileSchema.infer

export const CommitstatusSchema = type(ObjectSchema).and(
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

export type Commitstatus = typeof CommitstatusSchema.infer

export const ComponentSchema = type(ObjectSchema).and(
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

export type Component = typeof ComponentSchema.infer

export const DdevReportSchema = type(ObjectSchema).and(
  type('unknown').describe('A report for a commit.'),
)

export type DdevReport = typeof DdevReportSchema.infer

export const UserLinksSchema = type(AccountLinksSchema).and(
  type({
    'html?': LinkSchema,
    'repositories?': LinkSchema,
    'self?': LinkSchema,
    '+': 'delete',
  }).describe('Links related to a User.'),
)

export type UserLinks = typeof UserLinksSchema.infer

export const UserSchema = type(AccountSchema).and(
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

export type User = typeof UserSchema.infer

export const DefaultReviewerAndTypeSchema = type({
  'reviewer_type?': 'string',
  type: 'string',
  'user?': UserSchema,
  '+': 'delete',
}).describe('Object containing a user that is a default reviewer and the type of reviewer')

export type DefaultReviewerAndType = typeof DefaultReviewerAndTypeSchema.infer

export const DeployKeySchema = type(ObjectSchema).and(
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

export type DeployKey = typeof DeployKeySchema.infer

export const DeploymentEnvironmentSchema = type(ObjectSchema).and(
  type({
    'name?': type('string').describe('The name of the environment.'),
    'uuid?': type('string').describe('The UUID identifying the environment.'),
    '+': 'delete',
  }).describe('A Bitbucket Deployment Environment.'),
)

export type DeploymentEnvironment = typeof DeploymentEnvironmentSchema.infer

export const DeploymentReleaseSchema = type(ObjectSchema).and(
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

export type DeploymentRelease = typeof DeploymentReleaseSchema.infer

export const DeploymentStateSchema = type(ObjectSchema).and(
  type({ '+': 'delete' }).describe('The representation of the progress state of a deployment.'),
)

export type DeploymentState = typeof DeploymentStateSchema.infer

export const DeploymentSchema = type(ObjectSchema).and(
  type({
    'environment?': DeploymentEnvironmentSchema,
    'release?': DeploymentReleaseSchema,
    'state?': DeploymentStateSchema,
    'uuid?': type('string').describe('The UUID identifying the deployment.'),
    '+': 'delete',
  }).describe('A Bitbucket Deployment.'),
)

export type Deployment = typeof DeploymentSchema.infer

export const DeploymentEnvironmentLockSchema = type(ObjectSchema).and(
  type({
    'environmentUuid?': type('string').describe('The UUID identifying the environment.'),
    '+': 'delete',
  }).describe('A Bitbucket Deployment Environment Lock.'),
)

export type DeploymentEnvironmentLock = typeof DeploymentEnvironmentLockSchema.infer

export const DeploymentStateCompletedStatusSchema = type(ObjectSchema).and(
  type({ '+': 'delete' }).describe('The status of a completed deployment.'),
)

export type DeploymentStateCompletedStatus = typeof DeploymentStateCompletedStatusSchema.infer

export const DeploymentStateCompletedSchema = type(DeploymentStateSchema).and(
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

export type DeploymentStateCompleted = typeof DeploymentStateCompletedSchema.infer

export const DeploymentStateCompletedStatusFailedSchema = type(
  DeploymentStateCompletedStatusSchema,
).and(
  type({
    'name?': type("'FAILED'").describe('The name of the completed deployment status (FAILED).'),
    '+': 'delete',
  }).describe('A FAILED completed deployment status.'),
)

export type DeploymentStateCompletedStatusFailed =
  typeof DeploymentStateCompletedStatusFailedSchema.infer

export const DeploymentStateCompletedStatusStoppedSchema = type(
  DeploymentStateCompletedStatusSchema,
).and(
  type({
    'name?': type("'STOPPED'").describe('The name of the completed deployment status (STOPPED).'),
    '+': 'delete',
  }).describe('A STOPPED completed deployment status.'),
)

export type DeploymentStateCompletedStatusStopped =
  typeof DeploymentStateCompletedStatusStoppedSchema.infer

export const DeploymentStateCompletedStatusSuccessfulSchema = type(
  DeploymentStateCompletedStatusSchema,
).and(
  type({
    'name?': type("'SUCCESSFUL'").describe(
      'The name of the completed deployment status (SUCCESSFUL).',
    ),
    '+': 'delete',
  }).describe('A SUCCESSFUL completed deployment status.'),
)

export type DeploymentStateCompletedStatusSuccessful =
  typeof DeploymentStateCompletedStatusSuccessfulSchema.infer

export const DeploymentStateInProgressSchema = type(DeploymentStateSchema).and(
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

export type DeploymentStateInProgress = typeof DeploymentStateInProgressSchema.infer

export const DeploymentStateUndeployedSchema = type(DeploymentStateSchema).and(
  type({
    'name?': type("'UNDEPLOYED'").describe('The name of deployment state (UNDEPLOYED).'),
    'trigger_url?': type('string.url').describe('Link to trigger the deployment.'),
    '+': 'delete',
  }).describe('A Bitbucket Deployment UNDEPLOYED deployment state.'),
)

export type DeploymentStateUndeployed = typeof DeploymentStateUndeployedSchema.infer

export const DeploymentVariableSchema = type(ObjectSchema).and(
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

export type DeploymentVariable = typeof DeploymentVariableSchema.infer

export const DeploymentsDdevDeploymentEnvironmentSchema = type(ObjectSchema).and(
  type({
    'name?': type('string').describe('The name of the environment.'),
    'uuid?': type('string').describe('The UUID identifying the environment.'),
    '+': 'delete',
  }).describe('A Bitbucket Deployment Environment.'),
)

export type DeploymentsDdevDeploymentEnvironment =
  typeof DeploymentsDdevDeploymentEnvironmentSchema.infer

export const DeploymentsDdevDeploymentEnvironmentLockSchema = type(ObjectSchema).and(
  type({
    'environmentUuid?': type('string').describe('The UUID identifying the environment.'),
    '+': 'delete',
  }).describe('A Bitbucket Deployment Environment Lock.'),
)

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
}).describe('A paged list of environments')

export type DeploymentsDdevPaginatedEnvironments =
  typeof DeploymentsDdevPaginatedEnvironmentsSchema.infer

export const DeploymentsStgWestDeploymentEnvironmentSchema = type(ObjectSchema).and(
  type({
    'name?': type('string').describe('The name of the environment.'),
    'uuid?': type('string').describe('The UUID identifying the environment.'),
    '+': 'delete',
  }).describe('A Bitbucket Deployment Environment.'),
)

export type DeploymentsStgWestDeploymentEnvironment =
  typeof DeploymentsStgWestDeploymentEnvironmentSchema.infer

export const DeploymentsStgWestDeploymentEnvironmentLockSchema = type(ObjectSchema).and(
  type({
    'environmentUuid?': type('string').describe('The UUID identifying the environment.'),
    '+': 'delete',
  }).describe('A Bitbucket Deployment Environment Lock.'),
)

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
}).describe('A paged list of environments')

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
}).describe(
  'A diffstat object that includes a summary of changes made to a file between two commits.',
)

export type Diffstat = typeof DiffstatSchema.infer

export const EffectiveRepoBranchingModelSchema = type(ObjectSchema).and(
  type({
    'branch_types?': type(
      type(
        type({
          kind: type("'feature' | 'bugfix' | 'release' | 'hotfix'").describe('The kind of branch.'),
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
}).describe(
  "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
)

export type Error = typeof ErrorSchema.infer

export const ExportOptionsSchema = type({
  'include_attachments?': 'boolean',
  'project_key?': 'string',
  'project_name?': 'string',
  'send_email?': 'boolean',
  type: 'string',
  '+': 'delete',
}).describe('Options for issue export.')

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
}).describe('An event, associated with a resource or subject type.')

export type HookEvent = typeof HookEventSchema.infer

export const MilestoneSchema = type(ObjectSchema).and(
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

export type Milestone = typeof MilestoneSchema.infer

export const VersionSchema = type(ObjectSchema).and(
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

export type Version = typeof VersionSchema.infer

export const IssueSchema = type(ObjectSchema).and(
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

export type Issue = typeof IssueSchema.infer

export const IssueAttachmentSchema = type(ObjectSchema).and(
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
}).describe('An issue change.')

export type IssueChange = typeof IssueChangeSchema.infer

export const IssueCommentSchema = type(CommentSchema).and(
  type({ 'issue?': IssueSchema, '+': 'delete' }).describe('A issue comment.'),
)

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
}).describe('The status of an import or export job')

export type IssueJobStatus = typeof IssueJobStatusSchema.infer

export const JiraProjectSchema = type(ObjectSchema).and(type('unknown').describe('A Jira Project.'))

export type JiraProject = typeof JiraProjectSchema.infer

export const JiraSiteSchema = type(ObjectSchema).and(type('unknown').describe('A Jira Site.'))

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
})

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
}).describe('A paginated list of accounts.')

export type PaginatedAccounts = typeof PaginatedAccountsSchema.infer

export const ReportAnnotationSchema = type(ObjectSchema).and(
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
}).describe('A paginated list of annotations.')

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
}).describe('A paginated list of branches.')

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
}).describe('A paginated list of branch restriction rules.')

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
}).describe('A paginated list of commits.')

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
}).describe('A paginated list of commit comments.')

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
}).describe('A paginated list of commit status objects.')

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
}).describe('A paginated list of issue tracker components.')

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
}).describe('A paginated list of default reviewers with reviewer type.')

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
}).describe('A paginated list of deploy keys.')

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
}).describe('A paged list of deployment variables.')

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
}).describe('A paged list of deployments')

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
}).describe('A paginated list of diffstats.')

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
}).describe('A paged list of environments')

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
}).describe('A paginated list of commit_file objects.')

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
}).describe('A paginated list of webhook types available to subscribe on.')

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
}).describe('A paginated list of issue attachments.')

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
}).describe('A paginated list of issue comments.')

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
}).describe('A paginated list of issues.')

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
}).describe('A paginated list of issue changes.')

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
}).describe('A paginated list of issue tracker milestones.')

export type PaginatedMilestones = typeof PaginatedMilestonesSchema.infer

export const PipelineCacheSchema = type(ObjectSchema).and(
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
}).describe('A paged list of pipeline caches')

export type PaginatedPipelineCaches = typeof PaginatedPipelineCachesSchema.infer

export const PipelineSshPublicKeySchema = type(ObjectSchema).and(
  type({
    'key?': type('string').describe('The base64 encoded public key.'),
    'key_type?': type('string').describe('The type of the public key.'),
    'md5_fingerprint?': type('string').describe('The MD5 fingerprint of the public key.'),
    'sha256_fingerprint?': type('string').describe('The SHA-256 fingerprint of the public key.'),
    '+': 'delete',
  }).describe('A Pipelines known host public key.'),
)

export type PipelineSshPublicKey = typeof PipelineSshPublicKeySchema.infer

export const PipelineKnownHostSchema = type(ObjectSchema).and(
  type({
    'hostname?': type('string').describe('The hostname of the known host.'),
    'public_key?': PipelineSshPublicKeySchema,
    'uuid?': type('string').describe('The UUID identifying the known host.'),
    '+': 'delete',
  }).describe('A Pipelines known host.'),
)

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
}).describe('A paged list of known hosts.')

export type PaginatedPipelineKnownHosts = typeof PaginatedPipelineKnownHostsSchema.infer

export const PipelineScheduleExecutionSchema = type(ObjectSchema).and(
  type({ '+': 'delete' }).describe('A Pipelines schedule execution.'),
)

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
}).describe('A paged list of the executions of a schedule.')

export type PaginatedPipelineScheduleExecutions =
  typeof PaginatedPipelineScheduleExecutionsSchema.infer

export const PipelineSelectorSchema = type(ObjectSchema).and(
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

export type PipelineSelector = typeof PipelineSelectorSchema.infer

export const PipelineTargetSchema = type(ObjectSchema).and(
  type({ '+': 'delete' }).describe('A representation of the target that a pipeline executes on.'),
)

export type PipelineTarget = typeof PipelineTargetSchema.infer

export const PipelineScheduleSchema = type(ObjectSchema).and(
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
}).describe('A paged list of schedules')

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
}).describe(
  'The definition of a Docker image that can be used for a Bitbucket Pipelines step execution context.',
)

export type PipelineImage = typeof PipelineImageSchema.infer

export const PipelineCommandSchema = type({
  'command?': type('string').describe('The executable command.'),
  'name?': type('string').describe('The name of the command.'),
}).describe('An executable pipeline command.')

export type PipelineCommand = typeof PipelineCommandSchema.infer

export const PipelineStepStateSchema = type(ObjectSchema).and(
  type({ '+': 'delete' }).describe('The representation of the progress state of a pipeline step.'),
)

export type PipelineStepState = typeof PipelineStepStateSchema.infer

export const PipelineStepSchema = type(ObjectSchema).and(
  type({
    'completed_on?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'The timestamp when the step execution was completed. This is not set if the step is still in progress.',
    ),
    'image?': PipelineImageSchema,
    'script_commands?': type(PipelineCommandSchema)
      .array()
      .describe('The list of build commands. These commands are executed in the build container.'),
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
}).describe('A paged list of pipeline steps.')

export type PaginatedPipelineSteps = typeof PaginatedPipelineStepsSchema.infer

export const PipelineVariableSchema = type(ObjectSchema).and(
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
}).describe('A paged list of variables.')

export type PaginatedPipelineVariables = typeof PaginatedPipelineVariablesSchema.infer

export const PipelineStateSchema = type(ObjectSchema).and(
  type({ '+': 'delete' }).describe('The representation of the progress state of a pipeline.'),
)

export type PipelineState = typeof PipelineStateSchema.infer

export const PipelineTriggerSchema = type(ObjectSchema).and(
  type({ '+': 'delete' }).describe('A representation of the trigger used for a pipeline.'),
)

export type PipelineTrigger = typeof PipelineTriggerSchema.infer

export const PipelineSchema = type(ObjectSchema).and(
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
}).describe('A paged list of pipelines')

export type PaginatedPipelines = typeof PaginatedPipelinesSchema.infer

export const ProjectDeployKeySchema = type(ObjectSchema).and(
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
}).describe('A paginated list of project deploy keys.')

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
}).describe('A paginated list of projects')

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
})

export type PullrequestEndpoint = typeof PullrequestEndpointSchema.infer

export const PullrequestSchema = type(ObjectSchema).and(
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

export type Pullrequest = typeof PullrequestSchema.infer

export const PullrequestCommentSchema = type(CommentSchema).and(
  type({ 'pullrequest?': PullrequestSchema, '+': 'delete' }).describe('A pullrequest comment.'),
)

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
}).describe('A paginated list of pullrequest comments.')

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
}).describe('A paginated list of pullrequests.')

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
}).describe('A paginated list of refs.')

export type PaginatedRefs = typeof PaginatedRefsSchema.infer

export const ReportDataSchema = type({
  'title?': type('string').describe('A string describing what this data field represents.'),
  'type?': type(
    "'BOOLEAN' | 'DATE' | 'DURATION' | 'LINK' | 'NUMBER' | 'PERCENTAGE' | 'TEXT'",
  ).describe(
    'The type of data contained in the value field. If not provided, then the value will be detected as a boolean, number or string.',
  ),
  'value?': type({}).describe('The value of the data element.'),
}).describe('A key-value element that will be displayed along with the report.')

export type ReportData = typeof ReportDataSchema.infer

export const ReportSchema = type(ObjectSchema).and(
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
}).describe('A paginated list of reports.')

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
}).describe('A paginated list of repositories.')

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
}).describe("A group's permission for a given repository.")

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
}).describe('A paginated list of repository group permissions.')

export type PaginatedRepositoryGroupPermissions =
  typeof PaginatedRepositoryGroupPermissionsSchema.infer

export const RepositoryPermissionSchema = type({
  'permission?': "'read' | 'write' | 'admin' | 'none'",
  'repository?': RepositorySchema,
  type: 'string',
  'user?': UserSchema,
  '+': 'delete',
}).describe("A user's permission for a given repository.")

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
}).describe('A paginated list of repository permissions.')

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
}).describe("A user's direct permission for a given repository.")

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
}).describe('A paginated list of repository user permissions.')

export type PaginatedRepositoryUserPermissions =
  typeof PaginatedRepositoryUserPermissionsSchema.infer

export const SnippetSchema = type(ObjectSchema).and(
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

export type Snippet = typeof SnippetSchema.infer

export const SnippetCommentSchema = type(ObjectSchema).and(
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
}).describe('A paginated list of snippet comments.')

export type PaginatedSnippetComments = typeof PaginatedSnippetCommentsSchema.infer

export const SnippetCommitSchema = type(BaseCommitSchema).and(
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
}).describe('A paginated list of snippet commits.')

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
}).describe('A paginated list of snippets.')

export type PaginatedSnippets = typeof PaginatedSnippetsSchema.infer

export const SshKeySchema = type(ObjectSchema).and(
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

export type SshKey = typeof SshKeySchema.infer

export const SshAccountKeySchema = type(SshKeySchema).and(
  type({ 'owner?': AccountSchema, '+': 'delete' }).describe(
    'Represents an SSH public key for a user.',
  ),
)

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
}).describe('A paginated list of SSH keys.')

export type PaginatedSshUserKeys = typeof PaginatedSshUserKeysSchema.infer

export const TagSchema = type(RefSchema).and(
  type({
    'date?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The date that the tag was created, if available'),
    'message?': type('string').describe('The message associated with the tag, if available.'),
    'tagger?': AuthorSchema,
    '+': 'delete',
  }).describe('A tag object, representing a tag in a repository.'),
)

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
}).describe('A paginated list of tags.')

export type PaginatedTags = typeof PaginatedTagsSchema.infer

export const TreeentrySchema = type({
  'commit?': CommitSchema,
  'path?': type('string').describe('The path in the repository'),
  type: 'string',
  '+': 'delete',
}).describe(
  "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
)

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
}).describe('A paginated list of commit_file and/or commit_directory objects.')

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
}).describe('A paginated list of issue tracker versions.')

export type PaginatedVersions = typeof PaginatedVersionsSchema.infer

export const WebhookSubscriptionSchema = type(ObjectSchema).and(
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
}).describe('A paginated list of webhook subscriptions')

export type PaginatedWebhookSubscriptions = typeof PaginatedWebhookSubscriptionsSchema.infer

export const WorkspaceMembershipSchema = type(ObjectSchema).and(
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
}).describe('A paginated list of workspace memberships.')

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
}).describe('A paginated list of workspaces.')

export type PaginatedWorkspaces = typeof PaginatedWorkspacesSchema.infer

export const PipelineBuildNumberSchema = type(ObjectSchema).and(
  type({
    'next?': type('number.integer').describe('The next number that will be used as build number.'),
    '+': 'delete',
  }).describe('A Pipelines build number.'),
)

export type PipelineBuildNumber = typeof PipelineBuildNumberSchema.infer

export const PipelineCacheContentUriSchema = type({
  'uri?': type('string.url').describe('The uri for pipeline cache content.'),
}).describe('A representation of the location of pipeline cache content.')

export type PipelineCacheContentUri = typeof PipelineCacheContentUriSchema.infer

export const PipelineCommitTargetSchema = type(PipelineTargetSchema).and(
  type({ 'commit?': CommitSchema, 'selector?': PipelineSelectorSchema, '+': 'delete' }).describe(
    'A Bitbucket Pipelines commit target.',
  ),
)

export type PipelineCommitTarget = typeof PipelineCommitTargetSchema.infer

export const PipelineErrorSchema = type(ObjectSchema).and(
  type({
    'key?': type('string').describe('The error key.'),
    'message?': type('string').describe('The error message.'),
    '+': 'delete',
  }).describe('An error causing a pipeline failure.'),
)

export type PipelineError = typeof PipelineErrorSchema.infer

export const PipelineRefTargetSchema = type(PipelineTargetSchema).and(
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

export type PipelineRefTarget = typeof PipelineRefTargetSchema.infer

export const PipelineScheduleExecutionErroredSchema = type(PipelineScheduleExecutionSchema).and(
  type({ 'error?': PipelineErrorSchema, '+': 'delete' }).describe(
    'A Pipelines schedule execution that failed to be executed.',
  ),
)

export type PipelineScheduleExecutionErrored = typeof PipelineScheduleExecutionErroredSchema.infer

export const PipelineScheduleExecutionExecutedSchema = type(PipelineScheduleExecutionSchema).and(
  type({ 'pipeline?': PipelineSchema, '+': 'delete' }).describe(
    'A Pipelines executed schedule execution.',
  ),
)

export type PipelineScheduleExecutionExecuted = typeof PipelineScheduleExecutionExecutedSchema.infer

export const PipelineSshKeyPairSchema = type(ObjectSchema).and(
  type({
    'private_key?': type('string').describe(
      'The SSH private key. This value will be empty when retrieving the SSH key pair.',
    ),
    'public_key?': type('string').describe('The SSH public key.'),
    '+': 'delete',
  }).describe('A Pipelines SSH key pair.'),
)

export type PipelineSshKeyPair = typeof PipelineSshKeyPairSchema.infer

export const PipelineStateCompletedResultSchema = type(ObjectSchema).and(
  type({ '+': 'delete' }).describe('A result of a completed pipeline state.'),
)

export type PipelineStateCompletedResult = typeof PipelineStateCompletedResultSchema.infer

export const PipelineStateCompletedSchema = type(PipelineStateSchema).and(
  type({
    'name?': type("'COMPLETED'").describe('The name of pipeline state (COMPLETED).'),
    'result?': PipelineStateCompletedResultSchema,
    '+': 'delete',
  }).describe('A Bitbucket Pipelines COMPLETED pipeline state.'),
)

export type PipelineStateCompleted = typeof PipelineStateCompletedSchema.infer

export const PipelineStateCompletedErrorSchema = type(PipelineStateCompletedResultSchema).and(
  type({
    'error?': PipelineErrorSchema,
    'name?': type("'ERROR'").describe('The name of the result (ERROR)'),
    '+': 'delete',
  }).describe('A Bitbucket Pipelines ERROR pipeline result.'),
)

export type PipelineStateCompletedError = typeof PipelineStateCompletedErrorSchema.infer

export const PipelineStateCompletedExpiredSchema = type(PipelineStateCompletedResultSchema).and(
  type({
    'name?': type("'EXPIRED'").describe('The name of the stopped result (EXPIRED).'),
    '+': 'delete',
  }).describe('A Bitbucket Pipelines EXPIRED pipeline result.'),
)

export type PipelineStateCompletedExpired = typeof PipelineStateCompletedExpiredSchema.infer

export const PipelineStateCompletedFailedSchema = type(PipelineStateCompletedResultSchema).and(
  type({
    'name?': type("'FAILED'").describe('The name of the failed result (FAILED).'),
    '+': 'delete',
  }).describe('A Bitbucket Pipelines FAILED pipeline result.'),
)

export type PipelineStateCompletedFailed = typeof PipelineStateCompletedFailedSchema.infer

export const PipelineStateCompletedStoppedSchema = type(PipelineStateCompletedResultSchema).and(
  type({
    'name?': type("'STOPPED'").describe('The name of the stopped result (STOPPED).'),
    '+': 'delete',
  }).describe('A Bitbucket Pipelines STOPPED pipeline result.'),
)

export type PipelineStateCompletedStopped = typeof PipelineStateCompletedStoppedSchema.infer

export const PipelineStateCompletedSuccessfulSchema = type(PipelineStateCompletedResultSchema).and(
  type({
    'name?': type("'SUCCESSFUL'").describe('The name of the successful result (SUCCESSFUL).'),
    '+': 'delete',
  }).describe('A Bitbucket Pipelines SUCCESSFUL pipeline result.'),
)

export type PipelineStateCompletedSuccessful = typeof PipelineStateCompletedSuccessfulSchema.infer

export const PipelineStateInProgressStageSchema = type(ObjectSchema).and(
  type({ '+': 'delete' }).describe('A result of an in progress pipeline state.'),
)

export type PipelineStateInProgressStage = typeof PipelineStateInProgressStageSchema.infer

export const PipelineStateInProgressSchema = type(PipelineStateSchema).and(
  type({
    'name?': type("'IN_PROGRESS'").describe('The name of pipeline state (IN_PROGRESS).'),
    'stage?': PipelineStateInProgressStageSchema,
    '+': 'delete',
  }).describe('A Bitbucket Pipelines IN_PROGRESS pipeline state.'),
)

export type PipelineStateInProgress = typeof PipelineStateInProgressSchema.infer

export const PipelineStateInProgressPausedSchema = type(PipelineStateInProgressStageSchema).and(
  type({
    'name?': type("'PAUSED'").describe('The name of the stage (PAUSED)'),
    '+': 'delete',
  }).describe('A Bitbucket Pipelines PAUSED stage of a pipeline that is in progress.'),
)

export type PipelineStateInProgressPaused = typeof PipelineStateInProgressPausedSchema.infer

export const PipelineStateInProgressRunningSchema = type(PipelineStateInProgressStageSchema).and(
  type({
    'name?': type("'RUNNING'").describe('The name of the stage (RUNNING)'),
    '+': 'delete',
  }).describe('A Bitbucket Pipelines RUNNING stage of a pipeline that is in progress.'),
)

export type PipelineStateInProgressRunning = typeof PipelineStateInProgressRunningSchema.infer

export const PipelineStatePendingSchema = type(PipelineStateSchema).and(
  type({
    'name?': type("'PENDING'").describe('The name of pipeline state (PENDING).'),
    '+': 'delete',
  }).describe('A Bitbucket Pipelines PENDING pipeline state.'),
)

export type PipelineStatePending = typeof PipelineStatePendingSchema.infer

export const PipelineStepErrorSchema = type(ObjectSchema).and(
  type({
    'key?': type('string').describe('The error key.'),
    'message?': type('string').describe('The error message.'),
    '+': 'delete',
  }).describe('An error causing a step failure.'),
)

export type PipelineStepError = typeof PipelineStepErrorSchema.infer

export const PipelineStepStateCompletedResultSchema = type(ObjectSchema).and(
  type({ '+': 'delete' }).describe('A result of a completed pipeline step state.'),
)

export type PipelineStepStateCompletedResult = typeof PipelineStepStateCompletedResultSchema.infer

export const PipelineStepStateCompletedSchema = type(PipelineStepStateSchema).and(
  type({
    'name?': type("'COMPLETED'").describe('The name of pipeline step state (COMPLETED).'),
    'result?': PipelineStepStateCompletedResultSchema,
    '+': 'delete',
  }).describe('A Bitbucket Pipelines COMPLETED pipeline step state.'),
)

export type PipelineStepStateCompleted = typeof PipelineStepStateCompletedSchema.infer

export const PipelineStepStateCompletedErrorSchema = type(
  PipelineStepStateCompletedResultSchema,
).and(
  type({
    'error?': PipelineStepErrorSchema,
    'name?': type("'ERROR'").describe('The name of the result (ERROR)'),
    '+': 'delete',
  }).describe('A Bitbucket Pipelines ERROR pipeline step result.'),
)

export type PipelineStepStateCompletedError = typeof PipelineStepStateCompletedErrorSchema.infer

export const PipelineStepStateCompletedExpiredSchema = type(
  PipelineStepStateCompletedResultSchema,
).and(
  type({
    'name?': type("'EXPIRED'").describe('The name of the result (EXPIRED)'),
    '+': 'delete',
  }).describe('A Bitbucket Pipelines EXPIRED pipeline step result.'),
)

export type PipelineStepStateCompletedExpired = typeof PipelineStepStateCompletedExpiredSchema.infer

export const PipelineStepStateCompletedFailedSchema = type(
  PipelineStepStateCompletedResultSchema,
).and(
  type({
    'name?': type("'FAILED'").describe('The name of the result (FAILED)'),
    '+': 'delete',
  }).describe('A Bitbucket Pipelines FAILED pipeline step result.'),
)

export type PipelineStepStateCompletedFailed = typeof PipelineStepStateCompletedFailedSchema.infer

export const PipelineStepStateCompletedNotRunSchema = type(
  PipelineStepStateCompletedResultSchema,
).and(
  type({
    'name?': type("'NOT_RUN'").describe('The name of the result (NOT_RUN)'),
    '+': 'delete',
  }).describe('A Bitbucket Pipelines NOT_RUN pipeline step result.'),
)

export type PipelineStepStateCompletedNotRun = typeof PipelineStepStateCompletedNotRunSchema.infer

export const PipelineStepStateCompletedStoppedSchema = type(
  PipelineStepStateCompletedResultSchema,
).and(
  type({
    'name?': type("'STOPPED'").describe('The name of the result (STOPPED)'),
    '+': 'delete',
  }).describe('A Bitbucket Pipelines STOPPED pipeline step result.'),
)

export type PipelineStepStateCompletedStopped = typeof PipelineStepStateCompletedStoppedSchema.infer

export const PipelineStepStateCompletedSuccessfulSchema = type(
  PipelineStepStateCompletedResultSchema,
).and(
  type({
    'name?': type("'SUCCESSFUL'").describe('The name of the result (SUCCESSFUL)'),
    '+': 'delete',
  }).describe('A Bitbucket Pipelines SUCCESSFUL pipeline step result.'),
)

export type PipelineStepStateCompletedSuccessful =
  typeof PipelineStepStateCompletedSuccessfulSchema.infer

export const PipelineStepStateInProgressSchema = type(PipelineStepStateSchema).and(
  type({
    'name?': type("'IN_PROGRESS'").describe('The name of pipeline step state (IN_PROGRESS).'),
    '+': 'delete',
  }).describe('A Bitbucket Pipelines IN_PROGRESS pipeline step state.'),
)

export type PipelineStepStateInProgress = typeof PipelineStepStateInProgressSchema.infer

export const PipelineStepStatePendingSchema = type(PipelineStepStateSchema).and(
  type({
    'name?': type("'PENDING'").describe('The name of pipeline step state (PENDING).'),
    '+': 'delete',
  }).describe('A Bitbucket Pipelines PENDING pipeline step state.'),
)

export type PipelineStepStatePending = typeof PipelineStepStatePendingSchema.infer

export const PipelineStepStateReadySchema = type(PipelineStepStateSchema).and(
  type({
    'name?': type("'READY'").describe('The name of pipeline step state (READY).'),
    '+': 'delete',
  }).describe('A Bitbucket Pipelines READY pipeline step state.'),
)

export type PipelineStepStateReady = typeof PipelineStepStateReadySchema.infer

export const PipelineTriggerManualSchema = type(PipelineTriggerSchema).and(
  type({ '+': 'delete' }).describe('A Bitbucket Pipelines MANUAL trigger.'),
)

export type PipelineTriggerManual = typeof PipelineTriggerManualSchema.infer

export const PipelineTriggerPushSchema = type(PipelineTriggerSchema).and(
  type({ '+': 'delete' }).describe('A Bitbucket Pipelines PUSH trigger.'),
)

export type PipelineTriggerPush = typeof PipelineTriggerPushSchema.infer

export const PipelinesConfigSchema = type(ObjectSchema).and(
  type({
    'enabled?': type('boolean').describe('Whether Pipelines is enabled for the repository.'),
    'repository?': RepositorySchema,
    '+': 'delete',
  }).describe('The Pipelines configuration for a repository.'),
)

export type PipelinesConfig = typeof PipelinesConfigSchema.infer

export const PipelinesDdevPipelineStepSchema = type(ObjectSchema).and(
  type('unknown').describe(
    'A step of a Bitbucket pipeline. This represents the actual result of the step execution.',
  ),
)

export type PipelinesDdevPipelineStep = typeof PipelinesDdevPipelineStepSchema.infer

export const PipelinesStgWestPipelineStepSchema = type(ObjectSchema).and(
  type('unknown').describe(
    'A step of a Bitbucket pipeline. This represents the actual result of the step execution.',
  ),
)

export type PipelinesStgWestPipelineStep = typeof PipelinesStgWestPipelineStepSchema.infer

export const ProjectBranchingModelSchema = type(ObjectSchema).and(
  type({
    'branch_types?': type(
      type(
        type({
          kind: type("'feature' | 'bugfix' | 'release' | 'hotfix'").describe('The kind of branch.'),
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
}).describe('The metadata that describes a pull request merge.')

export type PullrequestMergeParameters = typeof PullrequestMergeParametersSchema.infer

export const RepositoryInheritanceStateSchema = type({
  'override_settings?': type({}),
  type: 'string',
  '+': 'delete',
}).describe("A json object representing the repository's inheritance state values")

export type RepositoryInheritanceState = typeof RepositoryInheritanceStateSchema.infer

export const SearchSegmentSchema = type({ 'match?': 'boolean', 'text?': 'string' })

export type SearchSegment = typeof SearchSegmentSchema.infer

export const SearchLineSchema = type({
  'line?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'segments?': type(SearchSegmentSchema).array(),
})

export type SearchLine = typeof SearchLineSchema.infer

export const SearchContentMatchSchema = type({ 'lines?': type(SearchLineSchema).array() })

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
})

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
})

export type SearchResultPage = typeof SearchResultPageSchema.infer

export const StgWestReportSchema = type(ObjectSchema).and(
  type('unknown').describe('A report for a commit.'),
)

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
}).describe('The mapping of resource/subject types pointing to their individual event types.')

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
  content: { 'application/json': { schema: ApplicationPropertySchema } },
  description: 'The application property to create or update.',
  required: true,
}
export const PipelineVariableRequestBody = {
  content: { 'application/json': { schema: PipelineVariableSchema } },
  description: 'The updated variable.',
  required: true,
}
export const PipelineVariable2RequestBody = {
  content: { 'application/json': { schema: PipelineVariableSchema } },
  description: 'The variable to create.',
}
export const ProjectRequestBody = {
  content: { 'application/json': { schema: ProjectSchema } },
  required: true,
}
export const SnippetRequestBody = {
  content: { 'application/json': { schema: SnippetSchema } },
  description: 'The new snippet object.',
  required: true,
}

export const putAddonHandler = defineHandler({})

export const deleteAddonHandler = defineHandler({})

export const getAddonLinkersHandler = defineHandler({})

export const getAddonLinkersLinkerKeyHandler = defineHandler({
  param: { '~standard': type({ linker_key: 'string' })['~standard'] },
})

export const getAddonLinkersLinkerKeyValuesHandler = defineHandler({
  param: { '~standard': type({ linker_key: 'string' })['~standard'] },
})

export const putAddonLinkersLinkerKeyValuesHandler = defineHandler({
  param: { '~standard': type({ linker_key: 'string' })['~standard'] },
})

export const postAddonLinkersLinkerKeyValuesHandler = defineHandler({
  param: { '~standard': type({ linker_key: 'string' })['~standard'] },
})

export const deleteAddonLinkersLinkerKeyValuesHandler = defineHandler({
  param: { '~standard': type({ linker_key: 'string' })['~standard'] },
})

export const getAddonLinkersLinkerKeyValuesValueIdHandler = defineHandler({
  param: {
    '~standard': type({
      linker_key: 'string',
      value_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const deleteAddonLinkersLinkerKeyValuesValueIdHandler = defineHandler({
  param: {
    '~standard': type({
      linker_key: 'string',
      value_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getHookEventsHandler = defineHandler({
  response: { '~standard': SubjectTypesSchema['~standard'] },
})

export const getHookEventsSubjectTypeHandler = defineHandler({
  param: { '~standard': type({ subject_type: "'repository' | 'workspace'" })['~standard'] },
  response: { '~standard': PaginatedHookEventsSchema['~standard'] },
})

export const getPullrequestsSelectedUserHandler = defineHandler({
  param: { '~standard': type({ selected_user: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'state?': "'OPEN' | 'MERGED' | 'DECLINED' | 'SUPERSEDED'" })['~standard'],
  },
  response: { '~standard': PaginatedPullrequestsSchema['~standard'] },
})

export const getRepositoriesHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': 'string',
      'role?': "'admin' | 'contributor' | 'member' | 'owner'",
      'q?': 'string',
      'sort?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedRepositoriesSchema['~standard'] },
})

export const getRepositoriesWorkspaceHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'role?': "'admin' | 'contributor' | 'member' | 'owner'",
      'q?': 'string',
      'sort?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedRepositoriesSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': RepositorySchema['~standard'] },
})

export const putRepositoriesWorkspaceRepoSlugHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  json: { '~standard': RepositorySchema['~standard'] },
  response: { '~standard': RepositorySchema['~standard'] },
})

export const postRepositoriesWorkspaceRepoSlugHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  json: { '~standard': RepositorySchema['~standard'] },
  response: { '~standard': RepositorySchema['~standard'] },
})

export const deleteRepositoriesWorkspaceRepoSlugHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  query: { '~standard': type({ 'redirect_to?': 'string' })['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugBranchRestrictionsHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  query: { '~standard': type({ 'kind?': 'string', 'pattern?': 'string' })['~standard'] },
  response: { '~standard': PaginatedBranchrestrictionsSchema['~standard'] },
})

export const postRepositoriesWorkspaceRepoSlugBranchRestrictionsHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  json: { '~standard': BranchrestrictionSchema['~standard'] },
  response: { '~standard': BranchrestrictionSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugBranchRestrictionsIdHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', repo_slug: 'string', workspace: 'string' })['~standard'],
  },
  response: { '~standard': BranchrestrictionSchema['~standard'] },
})

export const putRepositoriesWorkspaceRepoSlugBranchRestrictionsIdHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', repo_slug: 'string', workspace: 'string' })['~standard'],
  },
  json: { '~standard': BranchrestrictionSchema['~standard'] },
  response: { '~standard': BranchrestrictionSchema['~standard'] },
})

export const deleteRepositoriesWorkspaceRepoSlugBranchRestrictionsIdHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', repo_slug: 'string', workspace: 'string' })['~standard'],
  },
})

export const getRepositoriesWorkspaceRepoSlugBranchingModelHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': BranchingModelSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugBranchingModelSettingsHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': BranchingModelSettingsSchema['~standard'] },
})

export const putRepositoriesWorkspaceRepoSlugBranchingModelSettingsHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': BranchingModelSettingsSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugCommitCommitHandler = defineHandler({
  param: {
    '~standard': type({ commit: 'string', repo_slug: 'string', workspace: 'string' })['~standard'],
  },
  response: { '~standard': CommitSchema['~standard'] },
})

export const postRepositoriesWorkspaceRepoSlugCommitCommitApproveHandler = defineHandler({
  param: {
    '~standard': type({ commit: 'string', repo_slug: 'string', workspace: 'string' })['~standard'],
  },
  response: { '~standard': ParticipantSchema['~standard'] },
})

export const deleteRepositoriesWorkspaceRepoSlugCommitCommitApproveHandler = defineHandler({
  param: {
    '~standard': type({ commit: 'string', repo_slug: 'string', workspace: 'string' })['~standard'],
  },
})

export const getRepositoriesWorkspaceRepoSlugCommitCommitCommentsHandler = defineHandler({
  param: {
    '~standard': type({ commit: 'string', repo_slug: 'string', workspace: 'string' })['~standard'],
  },
  query: { '~standard': type({ 'q?': 'string', 'sort?': 'string' })['~standard'] },
  response: { '~standard': PaginatedCommitCommentsSchema['~standard'] },
})

export const postRepositoriesWorkspaceRepoSlugCommitCommitCommentsHandler = defineHandler({
  param: {
    '~standard': type({ commit: 'string', repo_slug: 'string', workspace: 'string' })['~standard'],
  },
  json: { '~standard': CommitCommentSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentIdHandler = defineHandler({
  param: {
    '~standard': type({
      comment_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      commit: 'string',
      repo_slug: 'string',
      workspace: 'string',
    })['~standard'],
  },
  response: { '~standard': CommitCommentSchema['~standard'] },
})

export const putRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentIdHandler = defineHandler({
  param: {
    '~standard': type({
      comment_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      commit: 'string',
      repo_slug: 'string',
      workspace: 'string',
    })['~standard'],
  },
  json: { '~standard': CommitCommentSchema['~standard'] },
})

export const deleteRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        comment_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        commit: 'string',
        repo_slug: 'string',
        workspace: 'string',
      })['~standard'],
    },
  })

export const getRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyNameHandler =
  defineHandler({
    param: {
      '~standard': type({
        workspace: 'string',
        repo_slug: 'string',
        commit: 'string',
        app_key: 'string',
        property_name: 'string',
      })['~standard'],
    },
    response: { '~standard': ApplicationPropertySchema['~standard'] },
  })

export const putRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyNameHandler =
  defineHandler({
    param: {
      '~standard': type({
        workspace: 'string',
        repo_slug: 'string',
        commit: 'string',
        app_key: 'string',
        property_name: 'string',
      })['~standard'],
    },
    json: { '~standard': ApplicationPropertySchema['~standard'] },
  })

export const deleteRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyNameHandler =
  defineHandler({
    param: {
      '~standard': type({
        workspace: 'string',
        repo_slug: 'string',
        commit: 'string',
        app_key: 'string',
        property_name: 'string',
      })['~standard'],
    },
  })

export const getRepositoriesWorkspaceRepoSlugCommitCommitPullrequestsHandler = defineHandler({
  param: {
    '~standard': type({ workspace: 'string', repo_slug: 'string', commit: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pagelen?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PaginatedPullrequestsSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugCommitCommitReportsHandler = defineHandler({
  param: {
    '~standard': type({ workspace: 'string', repo_slug: 'string', commit: 'string' })['~standard'],
  },
  response: { '~standard': PaginatedReportsSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdHandler = defineHandler({
  param: {
    '~standard': type({
      workspace: 'string',
      repo_slug: 'string',
      commit: 'string',
      reportId: 'string',
    })['~standard'],
  },
  response: { '~standard': ReportSchema['~standard'] },
})

export const putRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdHandler = defineHandler({
  param: {
    '~standard': type({
      workspace: 'string',
      repo_slug: 'string',
      commit: 'string',
      reportId: 'string',
    })['~standard'],
  },
  json: { '~standard': ReportSchema['~standard'] },
  response: { '~standard': ReportSchema['~standard'] },
})

export const deleteRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdHandler = defineHandler({
  param: {
    '~standard': type({
      workspace: 'string',
      repo_slug: 'string',
      commit: 'string',
      reportId: 'string',
    })['~standard'],
  },
})

export const getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsHandler =
  defineHandler({
    param: {
      '~standard': type({
        workspace: 'string',
        repo_slug: 'string',
        commit: 'string',
        reportId: 'string',
      })['~standard'],
    },
    response: { '~standard': PaginatedAnnotationsSchema['~standard'] },
  })

export const postRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsHandler =
  defineHandler({
    param: {
      '~standard': type({
        workspace: 'string',
        repo_slug: 'string',
        commit: 'string',
        reportId: 'string',
      })['~standard'],
    },
    json: {
      '~standard': type(type(ReportAnnotationSchema).array()).and(type('1 <= unknown[] <= 100'))[
        '~standard'
      ],
    },
    response: { '~standard': type(ReportAnnotationSchema).array()['~standard'] },
  })

export const getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        workspace: 'string',
        repo_slug: 'string',
        commit: 'string',
        reportId: 'string',
        annotationId: 'string',
      })['~standard'],
    },
    response: { '~standard': ReportAnnotationSchema['~standard'] },
  })

export const putRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        workspace: 'string',
        repo_slug: 'string',
        commit: 'string',
        reportId: 'string',
        annotationId: 'string',
      })['~standard'],
    },
    json: { '~standard': ReportAnnotationSchema['~standard'] },
    response: { '~standard': ReportAnnotationSchema['~standard'] },
  })

export const deleteRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        workspace: 'string',
        repo_slug: 'string',
        commit: 'string',
        reportId: 'string',
        annotationId: 'string',
      })['~standard'],
    },
  })

export const getRepositoriesWorkspaceRepoSlugCommitCommitStatusesHandler = defineHandler({
  param: {
    '~standard': type({ commit: 'string', repo_slug: 'string', workspace: 'string' })['~standard'],
  },
  query: { '~standard': type({ 'q?': 'string', 'sort?': 'string' })['~standard'] },
  response: { '~standard': PaginatedCommitstatusesSchema['~standard'] },
})

export const postRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildHandler = defineHandler({
  param: {
    '~standard': type({ commit: 'string', repo_slug: 'string', workspace: 'string' })['~standard'],
  },
  json: { '~standard': CommitstatusSchema['~standard'] },
  response: { '~standard': CommitstatusSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildKeyHandler = defineHandler({
  param: {
    '~standard': type({
      commit: 'string',
      key: 'string',
      repo_slug: 'string',
      workspace: 'string',
    })['~standard'],
  },
  response: { '~standard': CommitstatusSchema['~standard'] },
})

export const putRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildKeyHandler = defineHandler({
  param: {
    '~standard': type({
      commit: 'string',
      key: 'string',
      repo_slug: 'string',
      workspace: 'string',
    })['~standard'],
  },
  json: { '~standard': CommitstatusSchema['~standard'] },
  response: { '~standard': CommitstatusSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugCommitsHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': PaginatedChangesetSchema['~standard'] },
})

export const postRepositoriesWorkspaceRepoSlugCommitsHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': PaginatedChangesetSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugCommitsRevisionHandler = defineHandler({
  param: {
    '~standard': type({ repo_slug: 'string', revision: 'string', workspace: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': PaginatedChangesetSchema['~standard'] },
})

export const postRepositoriesWorkspaceRepoSlugCommitsRevisionHandler = defineHandler({
  param: {
    '~standard': type({ repo_slug: 'string', revision: 'string', workspace: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': PaginatedChangesetSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugComponentsHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': PaginatedComponentsSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugComponentsComponentIdHandler = defineHandler({
  param: {
    '~standard': type({
      component_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      repo_slug: 'string',
      workspace: 'string',
    })['~standard'],
  },
  response: { '~standard': ComponentSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugDefaultReviewersHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': PaginatedAccountsSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsernameHandler = defineHandler({
  param: {
    '~standard': type({ repo_slug: 'string', target_username: 'string', workspace: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': AccountSchema['~standard'] },
})

export const putRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsernameHandler = defineHandler({
  param: {
    '~standard': type({ repo_slug: 'string', target_username: 'string', workspace: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': AccountSchema['~standard'] },
})

export const deleteRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsernameHandler =
  defineHandler({
    param: {
      '~standard': type({ repo_slug: 'string', target_username: 'string', workspace: 'string' })[
        '~standard'
      ],
    },
  })

export const getRepositoriesWorkspaceRepoSlugDeployKeysHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': PaginatedDeployKeysSchema['~standard'] },
})

export const postRepositoriesWorkspaceRepoSlugDeployKeysHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': DeployKeySchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugDeployKeysKeyIdHandler = defineHandler({
  param: {
    '~standard': type({ key_id: 'string', repo_slug: 'string', workspace: 'string' })['~standard'],
  },
  response: { '~standard': DeployKeySchema['~standard'] },
})

export const putRepositoriesWorkspaceRepoSlugDeployKeysKeyIdHandler = defineHandler({
  param: {
    '~standard': type({ key_id: 'string', repo_slug: 'string', workspace: 'string' })['~standard'],
  },
  response: { '~standard': DeployKeySchema['~standard'] },
})

export const deleteRepositoriesWorkspaceRepoSlugDeployKeysKeyIdHandler = defineHandler({
  param: {
    '~standard': type({ key_id: 'string', repo_slug: 'string', workspace: 'string' })['~standard'],
  },
})

export const getRepositoriesWorkspaceRepoSlugDeploymentsIndexHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string', repo_slug: 'string' })['~standard'] },
  response: { '~standard': PaginatedDeploymentsSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugDeploymentsDeploymentUuidHandler = defineHandler({
  param: {
    '~standard': type({ workspace: 'string', repo_slug: 'string', deployment_uuid: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': DeploymentSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesHandler =
  defineHandler({
    param: {
      '~standard': type({ workspace: 'string', repo_slug: 'string', environment_uuid: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': PaginatedDeploymentVariableSchema['~standard'] },
  })

export const postRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesHandler =
  defineHandler({
    param: {
      '~standard': type({ workspace: 'string', repo_slug: 'string', environment_uuid: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': DeploymentVariableSchema['~standard'] },
    response: { '~standard': DeploymentVariableSchema['~standard'] },
  })

export const putRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesVariableUuidHandler =
  defineHandler({
    param: {
      '~standard': type({
        workspace: 'string',
        repo_slug: 'string',
        environment_uuid: 'string',
        variable_uuid: 'string',
      })['~standard'],
    },
    json: { '~standard': DeploymentVariableSchema['~standard'] },
    response: { '~standard': DeploymentVariableSchema['~standard'] },
  })

export const deleteRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesVariableUuidHandler =
  defineHandler({
    param: {
      '~standard': type({
        workspace: 'string',
        repo_slug: 'string',
        environment_uuid: 'string',
        variable_uuid: 'string',
      })['~standard'],
    },
  })

export const getRepositoriesWorkspaceRepoSlugDiffSpecHandler = defineHandler({
  param: {
    '~standard': type({ repo_slug: 'string', spec: 'string', workspace: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'context?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'path?': 'string',
      'ignore_whitespace?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'binary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'renames?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'merge?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'topic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getRepositoriesWorkspaceRepoSlugDiffstatSpecHandler = defineHandler({
  param: {
    '~standard': type({ repo_slug: 'string', spec: 'string', workspace: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'ignore_whitespace?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'merge?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'path?': 'string',
      'renames?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'topic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': PaginatedDiffstatsSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugDownloadsHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
})

export const postRepositoriesWorkspaceRepoSlugDownloadsHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugDownloadsFilenameHandler = defineHandler({
  param: {
    '~standard': type({ filename: 'string', repo_slug: 'string', workspace: 'string' })[
      '~standard'
    ],
  },
})

export const deleteRepositoriesWorkspaceRepoSlugDownloadsFilenameHandler = defineHandler({
  param: {
    '~standard': type({ filename: 'string', repo_slug: 'string', workspace: 'string' })[
      '~standard'
    ],
  },
})

export const getRepositoriesWorkspaceRepoSlugEffectiveBranchingModelHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': EffectiveRepoBranchingModelSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugEffectiveDefaultReviewersHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': PaginatedDefaultReviewerAndTypeSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugEnvironmentsIndexHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string', repo_slug: 'string' })['~standard'] },
  response: { '~standard': PaginatedEnvironmentsSchema['~standard'] },
})

export const postRepositoriesWorkspaceRepoSlugEnvironmentsIndexHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string', repo_slug: 'string' })['~standard'] },
  json: { '~standard': DeploymentEnvironmentSchema['~standard'] },
  response: { '~standard': DeploymentEnvironmentSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuidHandler = defineHandler({
  param: {
    '~standard': type({ workspace: 'string', repo_slug: 'string', environment_uuid: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': DeploymentEnvironmentSchema['~standard'] },
})

export const deleteRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuidHandler = defineHandler({
  param: {
    '~standard': type({ workspace: 'string', repo_slug: 'string', environment_uuid: 'string' })[
      '~standard'
    ],
  },
})

export const postRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuidChangesIndexHandler =
  defineHandler({
    param: {
      '~standard': type({ workspace: 'string', repo_slug: 'string', environment_uuid: 'string' })[
        '~standard'
      ],
    },
  })

export const getRepositoriesWorkspaceRepoSlugFilehistoryCommitPathHandler = defineHandler({
  param: {
    '~standard': type({
      commit: 'string',
      path: 'string',
      repo_slug: 'string',
      workspace: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({ 'renames?': 'string', 'q?': 'string', 'sort?': 'string' })['~standard'],
  },
  response: { '~standard': PaginatedFilesSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugForksHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'role?': "'admin' | 'contributor' | 'member' | 'owner'",
      'q?': 'string',
      'sort?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedRepositoriesSchema['~standard'] },
})

export const postRepositoriesWorkspaceRepoSlugForksHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  json: { '~standard': RepositorySchema['~standard'] },
  response: { '~standard': RepositorySchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugHooksHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': PaginatedWebhookSubscriptionsSchema['~standard'] },
})

export const postRepositoriesWorkspaceRepoSlugHooksHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': WebhookSubscriptionSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugHooksUidHandler = defineHandler({
  param: {
    '~standard': type({ repo_slug: 'string', uid: 'string', workspace: 'string' })['~standard'],
  },
  response: { '~standard': WebhookSubscriptionSchema['~standard'] },
})

export const putRepositoriesWorkspaceRepoSlugHooksUidHandler = defineHandler({
  param: {
    '~standard': type({ repo_slug: 'string', uid: 'string', workspace: 'string' })['~standard'],
  },
  response: { '~standard': WebhookSubscriptionSchema['~standard'] },
})

export const deleteRepositoriesWorkspaceRepoSlugHooksUidHandler = defineHandler({
  param: {
    '~standard': type({ repo_slug: 'string', uid: 'string', workspace: 'string' })['~standard'],
  },
})

export const getRepositoriesWorkspaceRepoSlugIssuesHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': PaginatedIssuesSchema['~standard'] },
})

export const postRepositoriesWorkspaceRepoSlugIssuesHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  json: { '~standard': IssueSchema['~standard'] },
  response: { '~standard': IssueSchema['~standard'] },
})

export const postRepositoriesWorkspaceRepoSlugIssuesExportHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  json: { '~standard': ExportOptionsSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugIssuesExportRepoNameIssuesTaskIdZipHandler =
  defineHandler({
    param: {
      '~standard': type({
        repo_name: 'string',
        repo_slug: 'string',
        task_id: 'string',
        workspace: 'string',
      })['~standard'],
    },
    response: { '~standard': IssueJobStatusSchema['~standard'] },
  })

export const getRepositoriesWorkspaceRepoSlugIssuesImportHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': IssueJobStatusSchema['~standard'] },
})

export const postRepositoriesWorkspaceRepoSlugIssuesImportHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': IssueJobStatusSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugIssuesIssueIdHandler = defineHandler({
  param: {
    '~standard': type({ issue_id: 'string', repo_slug: 'string', workspace: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': IssueSchema['~standard'] },
})

export const putRepositoriesWorkspaceRepoSlugIssuesIssueIdHandler = defineHandler({
  param: {
    '~standard': type({ issue_id: 'string', repo_slug: 'string', workspace: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': IssueSchema['~standard'] },
})

export const deleteRepositoriesWorkspaceRepoSlugIssuesIssueIdHandler = defineHandler({
  param: {
    '~standard': type({ issue_id: 'string', repo_slug: 'string', workspace: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': IssueSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugIssuesIssueIdAttachmentsHandler = defineHandler({
  param: {
    '~standard': type({ issue_id: 'string', repo_slug: 'string', workspace: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': PaginatedIssueAttachmentsSchema['~standard'] },
})

export const postRepositoriesWorkspaceRepoSlugIssuesIssueIdAttachmentsHandler = defineHandler({
  param: {
    '~standard': type({ issue_id: 'string', repo_slug: 'string', workspace: 'string' })[
      '~standard'
    ],
  },
})

export const getRepositoriesWorkspaceRepoSlugIssuesIssueIdAttachmentsPathHandler = defineHandler({
  param: {
    '~standard': type({
      issue_id: 'string',
      path: 'string',
      repo_slug: 'string',
      workspace: 'string',
    })['~standard'],
  },
})

export const deleteRepositoriesWorkspaceRepoSlugIssuesIssueIdAttachmentsPathHandler = defineHandler(
  {
    param: {
      '~standard': type({
        issue_id: 'string',
        path: 'string',
        repo_slug: 'string',
        workspace: 'string',
      })['~standard'],
    },
  },
)

export const getRepositoriesWorkspaceRepoSlugIssuesIssueIdChangesHandler = defineHandler({
  param: {
    '~standard': type({ issue_id: 'string', repo_slug: 'string', workspace: 'string' })[
      '~standard'
    ],
  },
  query: { '~standard': type({ 'q?': 'string', 'sort?': 'string' })['~standard'] },
  response: { '~standard': PaginatedLogEntriesSchema['~standard'] },
})

export const postRepositoriesWorkspaceRepoSlugIssuesIssueIdChangesHandler = defineHandler({
  param: {
    '~standard': type({ issue_id: 'string', repo_slug: 'string', workspace: 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': IssueChangeSchema['~standard'] },
  response: { '~standard': IssueChangeSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugIssuesIssueIdChangesChangeIdHandler = defineHandler({
  param: {
    '~standard': type({
      change_id: 'string',
      issue_id: 'string',
      repo_slug: 'string',
      workspace: 'string',
    })['~standard'],
  },
  response: { '~standard': IssueChangeSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugIssuesIssueIdCommentsHandler = defineHandler({
  param: {
    '~standard': type({ issue_id: 'string', repo_slug: 'string', workspace: 'string' })[
      '~standard'
    ],
  },
  query: { '~standard': type({ 'q?': 'string' })['~standard'] },
  response: { '~standard': PaginatedIssueCommentsSchema['~standard'] },
})

export const postRepositoriesWorkspaceRepoSlugIssuesIssueIdCommentsHandler = defineHandler({
  param: {
    '~standard': type({ issue_id: 'string', repo_slug: 'string', workspace: 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': IssueCommentSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugIssuesIssueIdCommentsCommentIdHandler = defineHandler({
  param: {
    '~standard': type({
      comment_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      issue_id: 'string',
      repo_slug: 'string',
      workspace: 'string',
    })['~standard'],
  },
  response: { '~standard': IssueCommentSchema['~standard'] },
})

export const putRepositoriesWorkspaceRepoSlugIssuesIssueIdCommentsCommentIdHandler = defineHandler({
  param: {
    '~standard': type({
      comment_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      issue_id: 'string',
      repo_slug: 'string',
      workspace: 'string',
    })['~standard'],
  },
  json: { '~standard': IssueCommentSchema['~standard'] },
  response: { '~standard': IssueCommentSchema['~standard'] },
})

export const deleteRepositoriesWorkspaceRepoSlugIssuesIssueIdCommentsCommentIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        comment_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        issue_id: 'string',
        repo_slug: 'string',
        workspace: 'string',
      })['~standard'],
    },
  })

export const getRepositoriesWorkspaceRepoSlugIssuesIssueIdVoteHandler = defineHandler({
  param: {
    '~standard': type({ issue_id: 'string', repo_slug: 'string', workspace: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': ErrorSchema['~standard'] },
})

export const putRepositoriesWorkspaceRepoSlugIssuesIssueIdVoteHandler = defineHandler({
  param: {
    '~standard': type({ issue_id: 'string', repo_slug: 'string', workspace: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': ErrorSchema['~standard'] },
})

export const deleteRepositoriesWorkspaceRepoSlugIssuesIssueIdVoteHandler = defineHandler({
  param: {
    '~standard': type({ issue_id: 'string', repo_slug: 'string', workspace: 'string' })[
      '~standard'
    ],
  },
})

export const getRepositoriesWorkspaceRepoSlugIssuesIssueIdWatchHandler = defineHandler({
  param: {
    '~standard': type({ issue_id: 'string', repo_slug: 'string', workspace: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': ErrorSchema['~standard'] },
})

export const putRepositoriesWorkspaceRepoSlugIssuesIssueIdWatchHandler = defineHandler({
  param: {
    '~standard': type({ issue_id: 'string', repo_slug: 'string', workspace: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': ErrorSchema['~standard'] },
})

export const deleteRepositoriesWorkspaceRepoSlugIssuesIssueIdWatchHandler = defineHandler({
  param: {
    '~standard': type({ issue_id: 'string', repo_slug: 'string', workspace: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': ErrorSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugMergeBaseRevspecHandler = defineHandler({
  param: {
    '~standard': type({ repo_slug: 'string', revspec: 'string', workspace: 'string' })['~standard'],
  },
  response: { '~standard': CommitSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugMilestonesHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': PaginatedMilestonesSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugMilestonesMilestoneIdHandler = defineHandler({
  param: {
    '~standard': type({
      milestone_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      repo_slug: 'string',
      workspace: 'string',
    })['~standard'],
  },
  response: { '~standard': MilestoneSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugOverrideSettingsHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': RepositoryInheritanceStateSchema['~standard'] },
})

export const putRepositoriesWorkspaceRepoSlugOverrideSettingsHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugPatchSpecHandler = defineHandler({
  param: {
    '~standard': type({ repo_slug: 'string', spec: 'string', workspace: 'string' })['~standard'],
  },
})

export const getRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': PaginatedRepositoryGroupPermissionsSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlugHandler =
  defineHandler({
    param: {
      '~standard': type({ group_slug: 'string', repo_slug: 'string', workspace: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': RepositoryGroupPermissionSchema['~standard'] },
  })

export const putRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlugHandler =
  defineHandler({
    param: {
      '~standard': type({ group_slug: 'string', repo_slug: 'string', workspace: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': RepositoryGroupPermissionSchema['~standard'] },
  })

export const deleteRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlugHandler =
  defineHandler({
    param: {
      '~standard': type({ group_slug: 'string', repo_slug: 'string', workspace: 'string' })[
        '~standard'
      ],
    },
  })

export const getRepositoriesWorkspaceRepoSlugPermissionsConfigUsersHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': PaginatedRepositoryUserPermissionsSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserIdHandler =
  defineHandler({
    param: {
      '~standard': type({ repo_slug: 'string', selected_user_id: 'string', workspace: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': RepositoryUserPermissionSchema['~standard'] },
  })

export const putRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserIdHandler =
  defineHandler({
    param: {
      '~standard': type({ repo_slug: 'string', selected_user_id: 'string', workspace: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': RepositoryUserPermissionSchema['~standard'] },
  })

export const deleteRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserIdHandler =
  defineHandler({
    param: {
      '~standard': type({ repo_slug: 'string', selected_user_id: 'string', workspace: 'string' })[
        '~standard'
      ],
    },
  })

export const deleteRepositoriesWorkspaceRepoSlugPipelinesConfigCachesHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string', repo_slug: 'string' })['~standard'] },
  query: { '~standard': type({ name: 'string' })['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugPipelinesConfigCachesIndexHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string', repo_slug: 'string' })['~standard'] },
  response: { '~standard': PaginatedPipelineCachesSchema['~standard'] },
})

export const deleteRepositoriesWorkspaceRepoSlugPipelinesConfigCachesCacheUuidHandler =
  defineHandler({
    param: {
      '~standard': type({ workspace: 'string', repo_slug: 'string', cache_uuid: 'string' })[
        '~standard'
      ],
    },
  })

export const getRepositoriesWorkspaceRepoSlugPipelinesConfigCachesCacheUuidContentUriHandler =
  defineHandler({
    param: {
      '~standard': type({ workspace: 'string', repo_slug: 'string', cache_uuid: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': PipelineCacheContentUriSchema['~standard'] },
  })

export const getRepositoriesWorkspaceRepoSlugPipelinesIndexHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string', repo_slug: 'string' })['~standard'] },
  response: { '~standard': PaginatedPipelinesSchema['~standard'] },
})

export const postRepositoriesWorkspaceRepoSlugPipelinesIndexHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string', repo_slug: 'string' })['~standard'] },
  json: { '~standard': PipelineSchema['~standard'] },
  response: { '~standard': PipelineSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidHandler = defineHandler({
  param: {
    '~standard': type({ workspace: 'string', repo_slug: 'string', pipeline_uuid: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': PipelineSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsIndexHandler = defineHandler(
  {
    param: {
      '~standard': type({ workspace: 'string', repo_slug: 'string', pipeline_uuid: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': PaginatedPipelineStepsSchema['~standard'] },
  },
)

export const getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidHandler =
  defineHandler({
    param: {
      '~standard': type({
        workspace: 'string',
        repo_slug: 'string',
        pipeline_uuid: 'string',
        step_uuid: 'string',
      })['~standard'],
    },
    response: { '~standard': PipelineStepSchema['~standard'] },
  })

export const getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidLogHandler =
  defineHandler({
    param: {
      '~standard': type({
        workspace: 'string',
        repo_slug: 'string',
        pipeline_uuid: 'string',
        step_uuid: 'string',
      })['~standard'],
    },
  })

export const getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidLogsLogUuidHandler =
  defineHandler({
    param: {
      '~standard': type({
        workspace: 'string',
        repo_slug: 'string',
        pipeline_uuid: 'string',
        step_uuid: 'string',
        log_uuid: 'string',
      })['~standard'],
    },
  })

export const getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsHandler =
  defineHandler({
    param: {
      '~standard': type({
        workspace: 'string',
        repo_slug: 'string',
        pipeline_uuid: 'string',
        step_uuid: 'string',
      })['~standard'],
    },
  })

export const getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsTestCasesHandler =
  defineHandler({
    param: {
      '~standard': type({
        workspace: 'string',
        repo_slug: 'string',
        pipeline_uuid: 'string',
        step_uuid: 'string',
      })['~standard'],
    },
  })

export const getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsTestCasesTestCaseUuidTestCaseReasonsHandler =
  defineHandler({
    param: {
      '~standard': type({
        workspace: 'string',
        repo_slug: 'string',
        pipeline_uuid: 'string',
        step_uuid: 'string',
        test_case_uuid: 'string',
      })['~standard'],
    },
  })

export const postRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStopPipelineHandler =
  defineHandler({
    param: {
      '~standard': type({ workspace: 'string', repo_slug: 'string', pipeline_uuid: 'string' })[
        '~standard'
      ],
    },
  })

export const getRepositoriesWorkspaceRepoSlugPipelinesConfigHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string', repo_slug: 'string' })['~standard'] },
  response: { '~standard': PipelinesConfigSchema['~standard'] },
})

export const putRepositoriesWorkspaceRepoSlugPipelinesConfigHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string', repo_slug: 'string' })['~standard'] },
  json: { '~standard': PipelinesConfigSchema['~standard'] },
  response: { '~standard': PipelinesConfigSchema['~standard'] },
})

export const putRepositoriesWorkspaceRepoSlugPipelinesConfigBuildNumberHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string', repo_slug: 'string' })['~standard'] },
  json: { '~standard': PipelineBuildNumberSchema['~standard'] },
  response: { '~standard': PipelineBuildNumberSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesIndexHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string', repo_slug: 'string' })['~standard'] },
  response: { '~standard': PaginatedPipelineSchedulesSchema['~standard'] },
})

export const postRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesIndexHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string', repo_slug: 'string' })['~standard'] },
  json: { '~standard': PipelineScheduleSchema['~standard'] },
  response: { '~standard': PipelineScheduleSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidHandler =
  defineHandler({
    param: {
      '~standard': type({ workspace: 'string', repo_slug: 'string', schedule_uuid: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': PipelineScheduleSchema['~standard'] },
  })

export const putRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidHandler =
  defineHandler({
    param: {
      '~standard': type({ workspace: 'string', repo_slug: 'string', schedule_uuid: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': PipelineScheduleSchema['~standard'] },
    response: { '~standard': PipelineScheduleSchema['~standard'] },
  })

export const deleteRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidHandler =
  defineHandler({
    param: {
      '~standard': type({ workspace: 'string', repo_slug: 'string', schedule_uuid: 'string' })[
        '~standard'
      ],
    },
  })

export const getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidExecutionsIndexHandler =
  defineHandler({
    param: {
      '~standard': type({ workspace: 'string', repo_slug: 'string', schedule_uuid: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': PaginatedPipelineScheduleExecutionsSchema['~standard'] },
  })

export const getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPairHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string', repo_slug: 'string' })['~standard'] },
  response: { '~standard': PipelineSshKeyPairSchema['~standard'] },
})

export const putRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPairHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string', repo_slug: 'string' })['~standard'] },
  json: { '~standard': PipelineSshKeyPairSchema['~standard'] },
  response: { '~standard': PipelineSshKeyPairSchema['~standard'] },
})

export const deleteRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPairHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string', repo_slug: 'string' })['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsIndexHandler =
  defineHandler({
    param: { '~standard': type({ workspace: 'string', repo_slug: 'string' })['~standard'] },
    response: { '~standard': PaginatedPipelineKnownHostsSchema['~standard'] },
  })

export const postRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsIndexHandler =
  defineHandler({
    param: { '~standard': type({ workspace: 'string', repo_slug: 'string' })['~standard'] },
    json: { '~standard': PipelineKnownHostSchema['~standard'] },
    response: { '~standard': PipelineKnownHostSchema['~standard'] },
  })

export const getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuidHandler =
  defineHandler({
    param: {
      '~standard': type({ workspace: 'string', repo_slug: 'string', known_host_uuid: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': PipelineKnownHostSchema['~standard'] },
  })

export const putRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuidHandler =
  defineHandler({
    param: {
      '~standard': type({ workspace: 'string', repo_slug: 'string', known_host_uuid: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': PipelineKnownHostSchema['~standard'] },
    response: { '~standard': PipelineKnownHostSchema['~standard'] },
  })

export const deleteRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuidHandler =
  defineHandler({
    param: {
      '~standard': type({ workspace: 'string', repo_slug: 'string', known_host_uuid: 'string' })[
        '~standard'
      ],
    },
  })

export const getRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesIndexHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string', repo_slug: 'string' })['~standard'] },
  response: { '~standard': PaginatedPipelineVariablesSchema['~standard'] },
})

export const postRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesIndexHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string', repo_slug: 'string' })['~standard'] },
  json: { '~standard': PipelineVariableSchema['~standard'] },
  response: { '~standard': PipelineVariableSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuidHandler =
  defineHandler({
    param: {
      '~standard': type({ workspace: 'string', repo_slug: 'string', variable_uuid: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': PipelineVariableSchema['~standard'] },
  })

export const putRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuidHandler =
  defineHandler({
    param: {
      '~standard': type({ workspace: 'string', repo_slug: 'string', variable_uuid: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': PipelineVariableSchema['~standard'] },
    response: { '~standard': PipelineVariableSchema['~standard'] },
  })

export const deleteRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuidHandler =
  defineHandler({
    param: {
      '~standard': type({ workspace: 'string', repo_slug: 'string', variable_uuid: 'string' })[
        '~standard'
      ],
    },
  })

export const getRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyNameHandler = defineHandler({
  param: {
    '~standard': type({
      workspace: 'string',
      repo_slug: 'string',
      app_key: 'string',
      property_name: 'string',
    })['~standard'],
  },
  response: { '~standard': ApplicationPropertySchema['~standard'] },
})

export const putRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyNameHandler = defineHandler({
  param: {
    '~standard': type({
      workspace: 'string',
      repo_slug: 'string',
      app_key: 'string',
      property_name: 'string',
    })['~standard'],
  },
  json: { '~standard': ApplicationPropertySchema['~standard'] },
})

export const deleteRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyNameHandler = defineHandler(
  {
    param: {
      '~standard': type({
        workspace: 'string',
        repo_slug: 'string',
        app_key: 'string',
        property_name: 'string',
      })['~standard'],
    },
  },
)

export const getRepositoriesWorkspaceRepoSlugPullrequestsHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'state?': "'OPEN' | 'MERGED' | 'DECLINED' | 'SUPERSEDED'" })['~standard'],
  },
  response: { '~standard': PaginatedPullrequestsSchema['~standard'] },
})

export const postRepositoriesWorkspaceRepoSlugPullrequestsHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  json: { '~standard': PullrequestSchema['~standard'] },
  response: { '~standard': PullrequestSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugPullrequestsActivityHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdHandler = defineHandler({
  param: {
    '~standard': type({
      pull_request_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      repo_slug: 'string',
      workspace: 'string',
    })['~standard'],
  },
  response: { '~standard': PullrequestSchema['~standard'] },
})

export const putRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdHandler = defineHandler({
  param: {
    '~standard': type({
      pull_request_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      repo_slug: 'string',
      workspace: 'string',
    })['~standard'],
  },
  json: { '~standard': PullrequestSchema['~standard'] },
  response: { '~standard': PullrequestSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdActivityHandler =
  defineHandler({
    param: {
      '~standard': type({
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      })['~standard'],
    },
  })

export const postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdApproveHandler =
  defineHandler({
    param: {
      '~standard': type({
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      })['~standard'],
    },
    response: { '~standard': ParticipantSchema['~standard'] },
  })

export const deleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdApproveHandler =
  defineHandler({
    param: {
      '~standard': type({
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      })['~standard'],
    },
  })

export const getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsHandler =
  defineHandler({
    param: {
      '~standard': type({
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      })['~standard'],
    },
    response: { '~standard': PaginatedPullrequestCommentsSchema['~standard'] },
  })

export const postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsHandler =
  defineHandler({
    param: {
      '~standard': type({
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      })['~standard'],
    },
    json: { '~standard': PullrequestCommentSchema['~standard'] },
    response: { '~standard': PullrequestCommentSchema['~standard'] },
  })

export const getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        comment_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      })['~standard'],
    },
    response: { '~standard': PullrequestCommentSchema['~standard'] },
  })

export const putRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        comment_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      })['~standard'],
    },
    json: { '~standard': PullrequestCommentSchema['~standard'] },
    response: { '~standard': PullrequestCommentSchema['~standard'] },
  })

export const deleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        comment_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      })['~standard'],
    },
  })

export const getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommitsHandler =
  defineHandler({
    param: {
      '~standard': type({
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      })['~standard'],
    },
  })

export const postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDeclineHandler =
  defineHandler({
    param: {
      '~standard': type({
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      })['~standard'],
    },
    response: { '~standard': PullrequestSchema['~standard'] },
  })

export const getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDiffHandler = defineHandler({
  param: {
    '~standard': type({
      pull_request_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      repo_slug: 'string',
      workspace: 'string',
    })['~standard'],
  },
})

export const getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDiffstatHandler =
  defineHandler({
    param: {
      '~standard': type({
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      })['~standard'],
    },
  })

export const postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMergeHandler = defineHandler(
  {
    param: {
      '~standard': type({
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'async?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    json: { '~standard': PullrequestMergeParametersSchema['~standard'] },
    response: { '~standard': PullrequestSchema['~standard'] },
  },
)

export const getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMergeTaskStatusTaskIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        task_id: 'string',
        workspace: 'string',
      })['~standard'],
    },
  })

export const getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdPatchHandler = defineHandler({
  param: {
    '~standard': type({
      pull_request_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      repo_slug: 'string',
      workspace: 'string',
    })['~standard'],
  },
})

export const postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdRequestChangesHandler =
  defineHandler({
    param: {
      '~standard': type({
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      })['~standard'],
    },
    response: { '~standard': ParticipantSchema['~standard'] },
  })

export const deleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdRequestChangesHandler =
  defineHandler({
    param: {
      '~standard': type({
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      })['~standard'],
    },
  })

export const getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdStatusesHandler =
  defineHandler({
    param: {
      '~standard': type({
        pull_request_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        repo_slug: 'string',
        workspace: 'string',
      })['~standard'],
    },
    query: { '~standard': type({ 'q?': 'string', 'sort?': 'string' })['~standard'] },
    response: { '~standard': PaginatedCommitstatusesSchema['~standard'] },
  })

export const getRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyNameHandler =
  defineHandler({
    param: {
      '~standard': type({
        workspace: 'string',
        repo_slug: 'string',
        pullrequest_id: 'string',
        app_key: 'string',
        property_name: 'string',
      })['~standard'],
    },
    response: { '~standard': ApplicationPropertySchema['~standard'] },
  })

export const putRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyNameHandler =
  defineHandler({
    param: {
      '~standard': type({
        workspace: 'string',
        repo_slug: 'string',
        pullrequest_id: 'string',
        app_key: 'string',
        property_name: 'string',
      })['~standard'],
    },
    json: { '~standard': ApplicationPropertySchema['~standard'] },
  })

export const deleteRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyNameHandler =
  defineHandler({
    param: {
      '~standard': type({
        workspace: 'string',
        repo_slug: 'string',
        pullrequest_id: 'string',
        app_key: 'string',
        property_name: 'string',
      })['~standard'],
    },
  })

export const getRepositoriesWorkspaceRepoSlugRefsHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  query: { '~standard': type({ 'q?': 'string', 'sort?': 'string' })['~standard'] },
  response: { '~standard': PaginatedRefsSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugRefsBranchesHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  query: { '~standard': type({ 'q?': 'string', 'sort?': 'string' })['~standard'] },
  response: { '~standard': PaginatedBranchesSchema['~standard'] },
})

export const postRepositoriesWorkspaceRepoSlugRefsBranchesHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': BranchSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugRefsBranchesNameHandler = defineHandler({
  param: {
    '~standard': type({ name: 'string', repo_slug: 'string', workspace: 'string' })['~standard'],
  },
  response: { '~standard': BranchSchema['~standard'] },
})

export const deleteRepositoriesWorkspaceRepoSlugRefsBranchesNameHandler = defineHandler({
  param: {
    '~standard': type({ name: 'string', repo_slug: 'string', workspace: 'string' })['~standard'],
  },
})

export const getRepositoriesWorkspaceRepoSlugRefsTagsHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  query: { '~standard': type({ 'q?': 'string', 'sort?': 'string' })['~standard'] },
  response: { '~standard': PaginatedTagsSchema['~standard'] },
})

export const postRepositoriesWorkspaceRepoSlugRefsTagsHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  json: { '~standard': TagSchema['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugRefsTagsNameHandler = defineHandler({
  param: {
    '~standard': type({ name: 'string', repo_slug: 'string', workspace: 'string' })['~standard'],
  },
  response: { '~standard': TagSchema['~standard'] },
})

export const deleteRepositoriesWorkspaceRepoSlugRefsTagsNameHandler = defineHandler({
  param: {
    '~standard': type({ name: 'string', repo_slug: 'string', workspace: 'string' })['~standard'],
  },
})

export const getRepositoriesWorkspaceRepoSlugSrcHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  query: { '~standard': type({ 'format?': "'meta'" })['~standard'] },
  response: { '~standard': PaginatedTreeentriesSchema['~standard'] },
})

export const postRepositoriesWorkspaceRepoSlugSrcHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'message?': 'string',
      'author?': 'string',
      'parents?': 'string',
      'files?': 'string',
      'branch?': 'string',
    })['~standard'],
  },
})

export const getRepositoriesWorkspaceRepoSlugSrcCommitPathHandler = defineHandler({
  param: {
    '~standard': type({
      commit: 'string',
      path: 'string',
      repo_slug: 'string',
      workspace: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'meta' | 'rendered'",
      'q?': 'string',
      'sort?': 'string',
      'max_depth?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PaginatedTreeentriesSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugVersionsHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': PaginatedVersionsSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugVersionsVersionIdHandler = defineHandler({
  param: {
    '~standard': type({
      repo_slug: 'string',
      version_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      workspace: 'string',
    })['~standard'],
  },
  response: { '~standard': VersionSchema['~standard'] },
})

export const getRepositoriesWorkspaceRepoSlugWatchersHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': PaginatedAccountsSchema['~standard'] },
})

export const getSnippetsHandler = defineHandler({
  query: { '~standard': type({ 'role?': "'owner' | 'contributor' | 'member'" })['~standard'] },
  response: { '~standard': PaginatedSnippetsSchema['~standard'] },
})

export const postSnippetsHandler = defineHandler({
  json: { '~standard': SnippetSchema['~standard'] },
  response: { '~standard': SnippetSchema['~standard'] },
})

export const getSnippetsWorkspaceHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string' })['~standard'] },
  query: { '~standard': type({ 'role?': "'owner' | 'contributor' | 'member'" })['~standard'] },
  response: { '~standard': PaginatedSnippetsSchema['~standard'] },
})

export const postSnippetsWorkspaceHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string' })['~standard'] },
  json: { '~standard': SnippetSchema['~standard'] },
  response: { '~standard': SnippetSchema['~standard'] },
})

export const getSnippetsWorkspaceEncodedIdHandler = defineHandler({
  param: { '~standard': type({ encoded_id: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': SnippetSchema['~standard'] },
})

export const putSnippetsWorkspaceEncodedIdHandler = defineHandler({
  param: { '~standard': type({ encoded_id: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': SnippetSchema['~standard'] },
})

export const deleteSnippetsWorkspaceEncodedIdHandler = defineHandler({
  param: { '~standard': type({ encoded_id: 'string', workspace: 'string' })['~standard'] },
})

export const getSnippetsWorkspaceEncodedIdCommentsHandler = defineHandler({
  param: { '~standard': type({ encoded_id: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': PaginatedSnippetCommentsSchema['~standard'] },
})

export const postSnippetsWorkspaceEncodedIdCommentsHandler = defineHandler({
  param: { '~standard': type({ encoded_id: 'string', workspace: 'string' })['~standard'] },
  json: { '~standard': SnippetCommentSchema['~standard'] },
  response: { '~standard': SnippetCommentSchema['~standard'] },
})

export const getSnippetsWorkspaceEncodedIdCommentsCommentIdHandler = defineHandler({
  param: {
    '~standard': type({
      comment_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      encoded_id: 'string',
      workspace: 'string',
    })['~standard'],
  },
  response: { '~standard': SnippetCommentSchema['~standard'] },
})

export const putSnippetsWorkspaceEncodedIdCommentsCommentIdHandler = defineHandler({
  param: {
    '~standard': type({
      comment_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      encoded_id: 'string',
      workspace: 'string',
    })['~standard'],
  },
  json: { '~standard': SnippetCommentSchema['~standard'] },
  response: { '~standard': SnippetCommentSchema['~standard'] },
})

export const deleteSnippetsWorkspaceEncodedIdCommentsCommentIdHandler = defineHandler({
  param: {
    '~standard': type({
      comment_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      encoded_id: 'string',
      workspace: 'string',
    })['~standard'],
  },
})

export const getSnippetsWorkspaceEncodedIdCommitsHandler = defineHandler({
  param: { '~standard': type({ encoded_id: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': PaginatedSnippetCommitSchema['~standard'] },
})

export const getSnippetsWorkspaceEncodedIdCommitsRevisionHandler = defineHandler({
  param: {
    '~standard': type({ encoded_id: 'string', revision: 'string', workspace: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': SnippetCommitSchema['~standard'] },
})

export const getSnippetsWorkspaceEncodedIdFilesPathHandler = defineHandler({
  param: {
    '~standard': type({ encoded_id: 'string', path: 'string', workspace: 'string' })['~standard'],
  },
})

export const getSnippetsWorkspaceEncodedIdWatchHandler = defineHandler({
  param: { '~standard': type({ encoded_id: 'string', workspace: 'string' })['~standard'] },
})

export const putSnippetsWorkspaceEncodedIdWatchHandler = defineHandler({
  param: { '~standard': type({ encoded_id: 'string', workspace: 'string' })['~standard'] },
})

export const deleteSnippetsWorkspaceEncodedIdWatchHandler = defineHandler({
  param: { '~standard': type({ encoded_id: 'string', workspace: 'string' })['~standard'] },
})

export const getSnippetsWorkspaceEncodedIdWatchersHandler = defineHandler({
  param: { '~standard': type({ encoded_id: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': PaginatedAccountsSchema['~standard'] },
})

export const getSnippetsWorkspaceEncodedIdNodeIdHandler = defineHandler({
  param: {
    '~standard': type({ encoded_id: 'string', node_id: 'string', workspace: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': SnippetSchema['~standard'] },
})

export const putSnippetsWorkspaceEncodedIdNodeIdHandler = defineHandler({
  param: {
    '~standard': type({ encoded_id: 'string', node_id: 'string', workspace: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': SnippetSchema['~standard'] },
})

export const deleteSnippetsWorkspaceEncodedIdNodeIdHandler = defineHandler({
  param: {
    '~standard': type({ encoded_id: 'string', node_id: 'string', workspace: 'string' })[
      '~standard'
    ],
  },
})

export const getSnippetsWorkspaceEncodedIdNodeIdFilesPathHandler = defineHandler({
  param: {
    '~standard': type({
      encoded_id: 'string',
      node_id: 'string',
      path: 'string',
      workspace: 'string',
    })['~standard'],
  },
})

export const getSnippetsWorkspaceEncodedIdRevisionDiffHandler = defineHandler({
  param: {
    '~standard': type({ encoded_id: 'string', revision: 'string', workspace: 'string' })[
      '~standard'
    ],
  },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const getSnippetsWorkspaceEncodedIdRevisionPatchHandler = defineHandler({
  param: {
    '~standard': type({ encoded_id: 'string', revision: 'string', workspace: 'string' })[
      '~standard'
    ],
  },
})

export const getTeamsUsernamePipelinesConfigVariablesIndexHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  response: { '~standard': PaginatedPipelineVariablesSchema['~standard'] },
})

export const postTeamsUsernamePipelinesConfigVariablesIndexHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  json: { '~standard': PipelineVariableSchema['~standard'] },
  response: { '~standard': PipelineVariableSchema['~standard'] },
})

export const getTeamsUsernamePipelinesConfigVariablesVariableUuidHandler = defineHandler({
  param: { '~standard': type({ username: 'string', variable_uuid: 'string' })['~standard'] },
  response: { '~standard': PipelineVariableSchema['~standard'] },
})

export const putTeamsUsernamePipelinesConfigVariablesVariableUuidHandler = defineHandler({
  param: { '~standard': type({ username: 'string', variable_uuid: 'string' })['~standard'] },
  json: { '~standard': PipelineVariableSchema['~standard'] },
  response: { '~standard': PipelineVariableSchema['~standard'] },
})

export const deleteTeamsUsernamePipelinesConfigVariablesVariableUuidHandler = defineHandler({
  param: { '~standard': type({ username: 'string', variable_uuid: 'string' })['~standard'] },
})

export const getTeamsUsernameSearchCodeHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  query: {
    '~standard': type({
      search_query: 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pagelen?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': SearchResultPageSchema['~standard'] },
})

export const getUserHandler = defineHandler({
  response: { '~standard': AccountSchema['~standard'] },
})

export const getUserEmailsHandler = defineHandler({})

export const getUserEmailsEmailHandler = defineHandler({
  param: { '~standard': type({ email: 'string' })['~standard'] },
})

export const getUserPermissionsRepositoriesHandler = defineHandler({
  query: { '~standard': type({ 'q?': 'string', 'sort?': 'string' })['~standard'] },
  response: { '~standard': PaginatedRepositoryPermissionsSchema['~standard'] },
})

export const getUserPermissionsWorkspacesHandler = defineHandler({
  query: { '~standard': type({ 'q?': 'string', 'sort?': 'string' })['~standard'] },
  response: { '~standard': PaginatedWorkspaceMembershipsSchema['~standard'] },
})

export const getUsersSelectedUserHandler = defineHandler({
  param: { '~standard': type({ selected_user: 'string' })['~standard'] },
  response: { '~standard': AccountSchema['~standard'] },
})

export const getUsersSelectedUserPipelinesConfigVariablesIndexHandler = defineHandler({
  param: { '~standard': type({ selected_user: 'string' })['~standard'] },
  response: { '~standard': PaginatedPipelineVariablesSchema['~standard'] },
})

export const postUsersSelectedUserPipelinesConfigVariablesIndexHandler = defineHandler({
  param: { '~standard': type({ selected_user: 'string' })['~standard'] },
  json: { '~standard': PipelineVariableSchema['~standard'] },
  response: { '~standard': PipelineVariableSchema['~standard'] },
})

export const getUsersSelectedUserPipelinesConfigVariablesVariableUuidHandler = defineHandler({
  param: { '~standard': type({ selected_user: 'string', variable_uuid: 'string' })['~standard'] },
  response: { '~standard': PipelineVariableSchema['~standard'] },
})

export const putUsersSelectedUserPipelinesConfigVariablesVariableUuidHandler = defineHandler({
  param: { '~standard': type({ selected_user: 'string', variable_uuid: 'string' })['~standard'] },
  json: { '~standard': PipelineVariableSchema['~standard'] },
  response: { '~standard': PipelineVariableSchema['~standard'] },
})

export const deleteUsersSelectedUserPipelinesConfigVariablesVariableUuidHandler = defineHandler({
  param: { '~standard': type({ selected_user: 'string', variable_uuid: 'string' })['~standard'] },
})

export const getUsersSelectedUserPropertiesAppKeyPropertyNameHandler = defineHandler({
  param: {
    '~standard': type({ selected_user: 'string', app_key: 'string', property_name: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': ApplicationPropertySchema['~standard'] },
})

export const putUsersSelectedUserPropertiesAppKeyPropertyNameHandler = defineHandler({
  param: {
    '~standard': type({ selected_user: 'string', app_key: 'string', property_name: 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': ApplicationPropertySchema['~standard'] },
})

export const deleteUsersSelectedUserPropertiesAppKeyPropertyNameHandler = defineHandler({
  param: {
    '~standard': type({ selected_user: 'string', app_key: 'string', property_name: 'string' })[
      '~standard'
    ],
  },
})

export const getUsersSelectedUserSearchCodeHandler = defineHandler({
  param: { '~standard': type({ selected_user: 'string' })['~standard'] },
  query: {
    '~standard': type({
      search_query: 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pagelen?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': SearchResultPageSchema['~standard'] },
})

export const getUsersSelectedUserSshKeysHandler = defineHandler({
  param: { '~standard': type({ selected_user: 'string' })['~standard'] },
  response: { '~standard': PaginatedSshUserKeysSchema['~standard'] },
})

export const postUsersSelectedUserSshKeysHandler = defineHandler({
  param: { '~standard': type({ selected_user: 'string' })['~standard'] },
  json: { '~standard': SshAccountKeySchema['~standard'] },
  response: { '~standard': SshAccountKeySchema['~standard'] },
})

export const getUsersSelectedUserSshKeysKeyIdHandler = defineHandler({
  param: { '~standard': type({ key_id: 'string', selected_user: 'string' })['~standard'] },
  response: { '~standard': SshAccountKeySchema['~standard'] },
})

export const putUsersSelectedUserSshKeysKeyIdHandler = defineHandler({
  param: { '~standard': type({ key_id: 'string', selected_user: 'string' })['~standard'] },
  json: { '~standard': SshAccountKeySchema['~standard'] },
  response: { '~standard': SshAccountKeySchema['~standard'] },
})

export const deleteUsersSelectedUserSshKeysKeyIdHandler = defineHandler({
  param: { '~standard': type({ key_id: 'string', selected_user: 'string' })['~standard'] },
})

export const getWorkspacesHandler = defineHandler({
  query: {
    '~standard': type({
      'role?': "'owner' | 'collaborator' | 'member'",
      'q?': 'string',
      'sort?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedWorkspacesSchema['~standard'] },
})

export const getWorkspacesWorkspaceHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string' })['~standard'] },
  response: { '~standard': WorkspaceSchema['~standard'] },
})

export const getWorkspacesWorkspaceHooksHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string' })['~standard'] },
  response: { '~standard': PaginatedWebhookSubscriptionsSchema['~standard'] },
})

export const postWorkspacesWorkspaceHooksHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string' })['~standard'] },
  response: { '~standard': WebhookSubscriptionSchema['~standard'] },
})

export const getWorkspacesWorkspaceHooksUidHandler = defineHandler({
  param: { '~standard': type({ uid: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': WebhookSubscriptionSchema['~standard'] },
})

export const putWorkspacesWorkspaceHooksUidHandler = defineHandler({
  param: { '~standard': type({ uid: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': WebhookSubscriptionSchema['~standard'] },
})

export const deleteWorkspacesWorkspaceHooksUidHandler = defineHandler({
  param: { '~standard': type({ uid: 'string', workspace: 'string' })['~standard'] },
})

export const getWorkspacesWorkspaceMembersHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string' })['~standard'] },
  response: { '~standard': PaginatedWorkspaceMembershipsSchema['~standard'] },
})

export const getWorkspacesWorkspaceMembersMemberHandler = defineHandler({
  param: { '~standard': type({ member: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': WorkspaceMembershipSchema['~standard'] },
})

export const getWorkspacesWorkspacePermissionsHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string' })['~standard'] },
  query: { '~standard': type({ 'q?': 'string' })['~standard'] },
  response: { '~standard': PaginatedWorkspaceMembershipsSchema['~standard'] },
})

export const getWorkspacesWorkspacePermissionsRepositoriesHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string' })['~standard'] },
  query: { '~standard': type({ 'q?': 'string', 'sort?': 'string' })['~standard'] },
  response: { '~standard': PaginatedRepositoryPermissionsSchema['~standard'] },
})

export const getWorkspacesWorkspacePermissionsRepositoriesRepoSlugHandler = defineHandler({
  param: { '~standard': type({ repo_slug: 'string', workspace: 'string' })['~standard'] },
  query: { '~standard': type({ 'q?': 'string', 'sort?': 'string' })['~standard'] },
  response: { '~standard': PaginatedRepositoryPermissionsSchema['~standard'] },
})

export const getWorkspacesWorkspacePipelinesConfigIdentityOidcWellKnownOpenidConfigurationHandler =
  defineHandler({ param: { '~standard': type({ workspace: 'string' })['~standard'] } })

export const getWorkspacesWorkspacePipelinesConfigIdentityOidcKeysJsonHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string' })['~standard'] },
})

export const getWorkspacesWorkspacePipelinesConfigVariablesHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string' })['~standard'] },
  response: { '~standard': PaginatedPipelineVariablesSchema['~standard'] },
})

export const postWorkspacesWorkspacePipelinesConfigVariablesHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string' })['~standard'] },
  json: { '~standard': PipelineVariableSchema['~standard'] },
  response: { '~standard': PipelineVariableSchema['~standard'] },
})

export const getWorkspacesWorkspacePipelinesConfigVariablesVariableUuidHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string', variable_uuid: 'string' })['~standard'] },
  response: { '~standard': PipelineVariableSchema['~standard'] },
})

export const putWorkspacesWorkspacePipelinesConfigVariablesVariableUuidHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string', variable_uuid: 'string' })['~standard'] },
  json: { '~standard': PipelineVariableSchema['~standard'] },
  response: { '~standard': PipelineVariableSchema['~standard'] },
})

export const deleteWorkspacesWorkspacePipelinesConfigVariablesVariableUuidHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string', variable_uuid: 'string' })['~standard'] },
})

export const getWorkspacesWorkspaceProjectsHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string' })['~standard'] },
  response: { '~standard': PaginatedProjectsSchema['~standard'] },
})

export const postWorkspacesWorkspaceProjectsHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string' })['~standard'] },
  json: { '~standard': ProjectSchema['~standard'] },
  response: { '~standard': ProjectSchema['~standard'] },
})

export const getWorkspacesWorkspaceProjectsProjectKeyHandler = defineHandler({
  param: { '~standard': type({ project_key: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': ProjectSchema['~standard'] },
})

export const putWorkspacesWorkspaceProjectsProjectKeyHandler = defineHandler({
  param: { '~standard': type({ project_key: 'string', workspace: 'string' })['~standard'] },
  json: { '~standard': ProjectSchema['~standard'] },
  response: { '~standard': ProjectSchema['~standard'] },
})

export const deleteWorkspacesWorkspaceProjectsProjectKeyHandler = defineHandler({
  param: { '~standard': type({ project_key: 'string', workspace: 'string' })['~standard'] },
})

export const getWorkspacesWorkspaceProjectsProjectKeyBranchingModelHandler = defineHandler({
  param: { '~standard': type({ project_key: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': ProjectBranchingModelSchema['~standard'] },
})

export const getWorkspacesWorkspaceProjectsProjectKeyBranchingModelSettingsHandler = defineHandler({
  param: { '~standard': type({ project_key: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': BranchingModelSettingsSchema['~standard'] },
})

export const putWorkspacesWorkspaceProjectsProjectKeyBranchingModelSettingsHandler = defineHandler({
  param: { '~standard': type({ project_key: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': BranchingModelSettingsSchema['~standard'] },
})

export const getWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersHandler = defineHandler({
  param: { '~standard': type({ project_key: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': PaginatedDefaultReviewerAndTypeSchema['~standard'] },
})

export const getWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUserHandler =
  defineHandler({
    param: {
      '~standard': type({ project_key: 'string', selected_user: 'string', workspace: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': UserSchema['~standard'] },
  })

export const putWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUserHandler =
  defineHandler({
    param: {
      '~standard': type({ project_key: 'string', selected_user: 'string', workspace: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': UserSchema['~standard'] },
  })

export const deleteWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUserHandler =
  defineHandler({
    param: {
      '~standard': type({ project_key: 'string', selected_user: 'string', workspace: 'string' })[
        '~standard'
      ],
    },
  })

export const getWorkspacesWorkspaceProjectsProjectKeyDeployKeysHandler = defineHandler({
  param: { '~standard': type({ project_key: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': PaginatedProjectDeployKeysSchema['~standard'] },
})

export const postWorkspacesWorkspaceProjectsProjectKeyDeployKeysHandler = defineHandler({
  param: { '~standard': type({ project_key: 'string', workspace: 'string' })['~standard'] },
  response: { '~standard': ProjectDeployKeySchema['~standard'] },
})

export const getWorkspacesWorkspaceProjectsProjectKeyDeployKeysKeyIdHandler = defineHandler({
  param: {
    '~standard': type({ key_id: 'string', project_key: 'string', workspace: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': ProjectDeployKeySchema['~standard'] },
})

export const deleteWorkspacesWorkspaceProjectsProjectKeyDeployKeysKeyIdHandler = defineHandler({
  param: {
    '~standard': type({ key_id: 'string', project_key: 'string', workspace: 'string' })[
      '~standard'
    ],
  },
})

export const getWorkspacesWorkspaceSearchCodeHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      search_query: 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pagelen?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': SearchResultPageSchema['~standard'] },
})
