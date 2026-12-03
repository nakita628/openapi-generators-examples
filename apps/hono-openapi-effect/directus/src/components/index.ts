import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

type FoldersType = {
  id?: string
  name?: string
  parent?: string | FoldersType
  type?: 'files' | 'flows'
}

export const FoldersSchema: Schema.Codec<FoldersType, unknown> = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the folder.',
      jsonSchemaExamples: ['0cf0e03d-4364-45df-b77b-ca61f61869d2'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the folder.',
      jsonSchemaExamples: ['New York'],
    }),
  ),
  parent: Schema.optionalKey(
    Schema.NullOr(Schema.Union([Schema.String, Schema.suspend(() => FoldersSchema)])).annotate({
      description: 'Unique identifier of the parent folder. This allows for nested folders.',
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.Literals(['files', 'flows'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('files')))
    .annotate({
      description: 'The type of folder. One of `files` (file library) or `flows`.',
      jsonSchemaExamples: ['files'],
    }),
}).annotate({ identifier: 'Folders' })

export type Folders = Schema.Schema.Type<typeof FoldersSchema>

export const RolesSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the role.',
      jsonSchemaExamples: ['2f24211d-d928-469a-aea3-3c8f53d4e426'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the role.',
      jsonSchemaExamples: ['Administrator'],
    }),
  ),
  icon: Schema.optionalKey(
    Schema.String.annotate({
      description: "The role's icon.",
      jsonSchemaExamples: ['verified_user'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Description of the role.',
      jsonSchemaExamples: ['Admins have access to all managed data within the system by default'],
    }),
  ),
  ip_access: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Array of IP addresses that are allowed to connect to the API as a user of this role.',
      jsonSchemaExamples: [[]],
    }),
  ),
  enforce_tfa: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not this role enforces the use of 2FA.',
      jsonSchemaExamples: [false],
    }),
  ),
  admin_access: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Admin role. If true, skips all permission checks.',
      jsonSchemaExamples: [false],
    }),
  ),
  app_access: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The users in the role are allowed to use the app.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ identifier: 'Roles' })

export type Roles = Schema.Schema.Type<typeof RolesSchema>

type UsersType = {
  id?: string
  first_name?: string
  last_name?: string
  email?: string
  password?: string
  location?: string | null
  title?: string | null
  description?: string | null
  tags?: readonly string[] | null
  avatar?: string | Schema.Schema.Type<typeof FilesSchema>
  language?: string
  theme?: 'light' | 'dark' | 'auto'
  tfa_secret?: string | null
  status?: 'active' | 'invited' | 'draft' | 'suspended' | 'deleted'
  role?: string | Schema.Schema.Type<typeof RolesSchema>
  token?: string | null
  last_access?: string | null
  last_page?: string | null
}

export const UsersSchema: Schema.Codec<UsersType, unknown> = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the user.',
      jsonSchemaExamples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
    }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'First name of the user.',
      jsonSchemaExamples: ['Admin'],
    }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Last name of the user.', jsonSchemaExamples: ['User'] }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({
      description: 'Unique email address for the user.',
      jsonSchemaExamples: ['admin@example.com'],
    }),
  ),
  password: Schema.optionalKey(Schema.String.annotate({ description: 'Password of the user.' })),
  location: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "The user's location.",
      jsonSchemaExamples: [null],
    }),
  ),
  title: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "The user's title.",
      jsonSchemaExamples: [null],
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "The user's description.",
      jsonSchemaExamples: [null],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: "The user's tags.",
      jsonSchemaExamples: [null],
    }),
  ),
  avatar: Schema.optionalKey(
    Schema.NullOr(Schema.Union([Schema.String, Schema.suspend(() => FilesSchema)])).annotate({
      description: "The user's avatar.",
      jsonSchemaExamples: [null],
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user's language used in Directus.",
      jsonSchemaExamples: ['en-US'],
    }),
  ),
  theme: Schema.optionalKey(
    Schema.Literals(['light', 'dark', 'auto']).annotate({
      description: 'What theme the user is using.',
      jsonSchemaExamples: ['auto'],
    }),
  ),
  tfa_secret: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "The 2FA secret string that's used to generate one time passwords.",
      jsonSchemaExamples: [null],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['active', 'invited', 'draft', 'suspended', 'deleted']).annotate({
      description: 'Status of the user.',
      jsonSchemaExamples: ['active'],
    }),
  ),
  role: Schema.optionalKey(
    Schema.Union([Schema.String, RolesSchema]).annotate({
      description: 'Unique identifier of the role of this user.',
      jsonSchemaExamples: ['2f24211d-d928-469a-aea3-3c8f53d4e426'],
    }),
  ),
  token: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Static token for the user.' }),
  ),
  last_access: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'When this user used the API last.',
      jsonSchemaExamples: ['2020-05-31T14:32:37Z'],
    }),
  ),
  last_page: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Last page that the user was on.',
      jsonSchemaExamples: ['/my-project/settings/collections/a'],
    }),
  ),
}).annotate({ identifier: 'Users' })

export type Users = Schema.Schema.Type<typeof UsersSchema>

type FilesType = {
  id?: string
  storage?: string
  filename_disk?: string
  filename_download?: string
  title?: string
  type?: string
  folder?: string | Schema.Schema.Type<typeof FoldersSchema>
  created_on?: string
  uploaded_by?: string | Schema.Schema.Type<typeof UsersSchema>
  uploaded_on?: string
  charset?: string | null
  filesize?: number
  width?: number | null
  height?: number | null
  duration?: number | null
  embed?: string | null
  description?: string | null
  location?: string | null
  tags?: readonly string[] | null
  metadata?: { [key: string]: unknown } | null
}

export const FilesSchema: Schema.Codec<FilesType, unknown> = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the file.',
      jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'],
    }),
  ),
  storage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Where the file is stored. Either `local` for the local filesystem or the name of the storage adapter (for example `s3`).',
      jsonSchemaExamples: ['local'],
    }),
  ),
  filename_disk: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the file on disk. By default, Directus uses a random hash for the filename.',
      jsonSchemaExamples: ['a88c3b72-ac58-5436-a4ec-b2858531333a.jpg'],
    }),
  ),
  filename_download: Schema.optionalKey(
    Schema.String.annotate({
      description: "How you want to the file to be named when it's being downloaded.",
      jsonSchemaExamples: ['avatar.jpg'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Title for the file. Is extracted from the filename on upload, but can be edited by the user.',
      jsonSchemaExamples: ['User Avatar'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'MIME type of the file.',
      jsonSchemaExamples: ['image/jpeg'],
    }),
  ),
  folder: Schema.optionalKey(
    Schema.NullOr(Schema.Union([Schema.String, FoldersSchema])).annotate({
      description: 'Virtual folder where this file resides in.',
      jsonSchemaExamples: [null],
    }),
  ),
  created_on: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the file was created.',
      jsonSchemaExamples: ['2019-12-03T00:10:15+00:00'],
    }),
  ),
  uploaded_by: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.suspend(() => UsersSchema)]).annotate({
      description: 'Who uploaded the file.',
      jsonSchemaExamples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
    }),
  ),
  uploaded_on: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the file was last uploaded/replaced.',
      jsonSchemaExamples: ['2019-12-03T00:10:15+00:00'],
    }),
  ),
  charset: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Character set of the file.',
      jsonSchemaExamples: ['binary'],
    }),
  ),
  filesize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Size of the file in bytes.',
      jsonSchemaExamples: [137862],
    }),
  ),
  width: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Width of the file in pixels. Only applies to images.',
      jsonSchemaExamples: [800],
    }),
  ),
  height: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Height of the file in pixels. Only applies to images.',
      jsonSchemaExamples: [838],
    }),
  ),
  duration: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Duration of the file in seconds. Only applies to audio and video.',
      jsonSchemaExamples: [0],
    }),
  ),
  embed: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Where the file was embedded from.',
      jsonSchemaExamples: [null],
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Description for the file.' }),
  ),
  location: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Where the file was created. Is automatically populated based on Exif data for images.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'Tags for the file. Is automatically populated based on Exif data for images.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'IPTC, Exif, and ICC metadata extracted from file',
    }),
  ),
}).annotate({ identifier: 'Files' })

export type Files = Schema.Schema.Type<typeof FilesSchema>

export const CollectionsSchema = Schema.Struct({
  collection: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The collection key.',
      jsonSchemaExamples: ['customers'],
    }),
  ),
  meta: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        collection: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The collection key.',
            jsonSchemaExamples: ['customers'],
          }),
        ),
        icon: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              "Name of a Google Material Design Icon that's assigned to this collection.",
            jsonSchemaExamples: ['people'],
          }),
        ),
        color: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Choose an accent color for this collection.',
            jsonSchemaExamples: ['#6644ff'],
          }),
        ),
        note: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'A note describing the collection.',
            jsonSchemaExamples: [null],
          }),
        ),
        display_template: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'Text representation of how items from this collection are shown across the system.',
            jsonSchemaExamples: [null],
          }),
        ),
        hidden: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Whether or not the collection is hidden from the navigation in the admin app.',
            jsonSchemaExamples: [false],
          }),
        ),
        singleton: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether or not the collection is treated as a single object.',
            jsonSchemaExamples: [false],
          }),
        ),
        translations: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              "Key value pairs of how to show this collection's name in different languages in the admin app.",
            jsonSchemaExamples: [null],
          }),
        ),
        versioning: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether or not Content Versioning is enabled for this collection.',
            jsonSchemaExamples: [false],
          }),
        ),
        archive_field: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'What field holds the archive value.',
            jsonSchemaExamples: [null],
          }),
        ),
        archive_app_filter: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'What value to use for "archived" items.',
            jsonSchemaExamples: [null],
          }),
        ),
        archive_value: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'What value to use to "unarchive" items.',
            jsonSchemaExamples: [null],
          }),
        ),
        unarchive_value: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Whether or not to show the "archived" filter.',
            jsonSchemaExamples: [null],
          }),
        ),
        sort_field: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The sort field in the collection.',
            jsonSchemaExamples: [null],
          }),
        ),
      }),
    ).annotate({ description: 'Metadata of the collection.', jsonSchemaExamples: [null] }),
  ),
  schema: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The collection key.',
          jsonSchemaExamples: ['customers'],
        }),
      ),
      schema: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Database schema (pg only).',
          jsonSchemaExamples: ['public'],
        }),
      ),
      comment: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Comment as saved in the database.',
          jsonSchemaExamples: [null],
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'Collections' })

export type Collections = Schema.Schema.Type<typeof CollectionsSchema>

export const ActivitySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Unique identifier for the object.',
      jsonSchemaExamples: [2],
    }),
  ),
  action: Schema.optionalKey(
    Schema.Literals(['create', 'update', 'delete', 'login']).annotate({
      description: 'Action that was performed.',
      jsonSchemaExamples: ['update'],
    }),
  ),
  user: Schema.optionalKey(
    Schema.NullOr(Schema.Union([Schema.String, UsersSchema])).annotate({
      description: 'The user who performed this action.',
    }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the action happened.',
      jsonSchemaExamples: ['2019-12-05T22:52:09Z'],
    }),
  ),
  ip: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
        ),
      ),
    ]).annotate({
      description: 'The IP address of the user at the time the action took place.',
      jsonSchemaExamples: ['127.0.0.1'],
    }),
  ),
  user_agent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User agent string of the browser the user used when the action took place.',
      jsonSchemaExamples: [
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_1) AppleWebKit/537.36 (KHTML,like Gecko) Chrome/78.0.3904.108 Safari/537.36',
      ],
    }),
  ),
  origin: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Origin of the request when the action took place.',
      jsonSchemaExamples: ['https://directus.com'],
    }),
  ),
  collection: Schema.optionalKey(
    Schema.Union([Schema.String, CollectionsSchema]).annotate({
      description: 'Collection identifier in which the item resides.',
    }),
  ),
  item: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier for the item the action applied to. This is always a string, even for integer primary keys.',
      jsonSchemaExamples: ['328'],
    }),
  ),
  comment: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'User comment. This will store the comments that show up in the right sidebar of the item edit page in the admin app.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ identifier: 'Activity' })

export type Activity = Schema.Schema.Type<typeof ActivitySchema>

export const CommentsSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for this single collection preset.',
      jsonSchemaExamples: ['81dfa7e0-56d2-471f-b96a-1cf8a62bdf28'],
    }),
  ),
  collection: Schema.optionalKey(
    Schema.Union([Schema.String, CollectionsSchema]).annotate({
      description: 'The collection of the item the Comment is created for.',
      jsonSchemaExamples: ['articles'],
    }),
  ),
  item: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The item the Comment is created for.',
      jsonSchemaExamples: ['123'],
    }),
  ),
  comment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User comment. This will store the comments that show up in the right sidebar of the item edit page in the admin app.',
      jsonSchemaExamples: ['This is a comment'],
    }),
  ),
  date_created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'When the Comment was created.',
      jsonSchemaExamples: ['2024-01-23T12:34:56Z'],
    }),
  ),
  date_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'When the Comment was updated.',
      jsonSchemaExamples: ['2024-01-23T12:34:56Z'],
    }),
  ),
  user_created: Schema.optionalKey(
    Schema.Union([Schema.String, UsersSchema]).annotate({
      description: 'User that created the Comment.',
      jsonSchemaExamples: ['81dfa7e0-56d2-471f-b96a-1cf8a62bdf28'],
    }),
  ),
  user_updated: Schema.optionalKey(
    Schema.Union([Schema.String, UsersSchema]).annotate({
      description: 'User that updated the Comment.',
      jsonSchemaExamples: ['81dfa7e0-56d2-471f-b96a-1cf8a62bdf28'],
    }),
  ),
}).annotate({ identifier: 'Comments' })

export type Comments = Schema.Schema.Type<typeof CommentsSchema>

export const DiffSchema = Schema.Struct({
  hash: Schema.optionalKey(Schema.String),
  diff: Schema.optionalKey(
    Schema.Struct({
      collections: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            collection: Schema.optionalKey(Schema.String),
            diff: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          }),
        ),
      ),
      fields: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            collection: Schema.optionalKey(Schema.String),
            field: Schema.optionalKey(Schema.String),
            diff: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          }),
        ),
      ),
      relations: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            collection: Schema.optionalKey(Schema.String),
            field: Schema.optionalKey(Schema.String),
            related_collection: Schema.optionalKey(Schema.String),
            diff: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          }),
        ),
      ),
    }),
  ),
}).annotate({ identifier: 'Diff' })

export type Diff = Schema.Schema.Type<typeof DiffSchema>

export const ErrorSchema = Schema.Struct({
  message: Schema.String,
  extensions: Schema.Struct({ code: Schema.String }),
}).annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ExtensionsSchema = Schema.Struct({
  bundle: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Name of the bundle the extension is in.',
      jsonSchemaExamples: ['directus-extension-my-bundle'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique name of the extension.',
      jsonSchemaExamples: ['my-bundle-operation'],
    }),
  ),
  meta: Schema.optionalKey(
    Schema.Struct({
      enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether or not the extension is enabled.',
          jsonSchemaExamples: [true],
        }),
      ),
    }).annotate({
      description:
        'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
    }),
  ),
  schema: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Type of the extension.',
          jsonSchemaExamples: ['operation'],
        }),
      ),
      local: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the extension exists in the local extensions folder or is loaded from `node_modules``.',
          jsonSchemaExamples: [true],
        }),
      ),
    }).annotate({ description: "Information about the installed extension. Can't be changed." }),
  ),
}).annotate({ identifier: 'Extensions' })

export type Extensions = Schema.Schema.Type<typeof ExtensionsSchema>

export const FieldsSchema = Schema.Struct({
  collection: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique name of the collection this field is in.',
      jsonSchemaExamples: ['about_us'],
    }),
  ),
  field: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique name of the field. Field name is unique within the collection.',
      jsonSchemaExamples: ['id'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Directus specific data type. Used to cast values in the API.',
      jsonSchemaExamples: ['integer'],
    }),
  ),
  schema: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the field.',
          jsonSchemaExamples: ['title'],
        }),
      ),
      table: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The collection of the field.',
          jsonSchemaExamples: ['posts'],
        }),
      ),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The datatype of the field.',
          jsonSchemaExamples: ['string'],
        }),
      ),
      default_value: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The default value of the field.',
          jsonSchemaExamples: [null],
        }),
      ),
      max_length: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description: 'The max length of the field.',
          jsonSchemaExamples: [null],
        }),
      ),
      is_nullable: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If the field is nullable.',
          jsonSchemaExamples: [false],
        }),
      ),
      is_primary_key: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If the field is primary key.',
          jsonSchemaExamples: [false],
        }),
      ),
      has_auto_increment: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If the field has auto increment.',
          jsonSchemaExamples: [false],
        }),
      ),
      foreign_key_column: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Related column from the foreign key constraint.',
          jsonSchemaExamples: [null],
        }),
      ),
      foreign_key_table: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Related table from the foreign key constraint.',
          jsonSchemaExamples: [null],
        }),
      ),
      comment: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Comment as saved in the database.',
          jsonSchemaExamples: [null],
        }),
      ),
      schema: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Database schema (pg only).',
          jsonSchemaExamples: ['public'],
        }),
      ),
      foreign_key_schema: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Related schema from the foreign key constraint (pg only).',
          jsonSchemaExamples: [null],
        }),
      ),
    }).annotate({ description: 'The schema info.' }),
  ),
  meta: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Unique identifier for the field in the `directus_fields` collection.',
            jsonSchemaExamples: [3],
          }),
        ),
        collection: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Unique name of the collection this field is in.',
            jsonSchemaExamples: ['posts'],
          }),
        ),
        field: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Unique name of the field. Field name is unique within the collection.',
            jsonSchemaExamples: ['title'],
          }),
        ),
        special: Schema.optionalKey(
          Schema.NullOr(Schema.Array(Schema.String)).annotate({
            description: 'Transformation flags for field',
            jsonSchemaExamples: [null],
          }),
        ),
        'system-interface': Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'What interface is used in the admin app to edit the value for this field.',
            jsonSchemaExamples: ['primary-key'],
          }),
        ),
        options: Schema.optionalKey(
          Schema.NullOr(Schema.Struct({})).annotate({
            description:
              "Options for the interface that's used. This format is based on the individual interface.",
            jsonSchemaExamples: [null],
          }),
        ),
        display: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'What display is used in the admin app to display the value for this field.',
            jsonSchemaExamples: [null],
          }),
        ),
        display_options: Schema.optionalKey(
          Schema.NullOr(Schema.Struct({})).annotate({
            description:
              "Options for the display that's used. This format is based on the individual display.",
            jsonSchemaExamples: [null],
          }),
        ),
        locked: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If the field can be altered by the end user. Most Directus system fields have this value set to `true`.',
            jsonSchemaExamples: [true],
          }),
        ),
        readonly: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Prevents the user from editing the value in the field.',
            jsonSchemaExamples: [false],
          }),
        ),
        hidden: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'If this field should be hidden.',
            jsonSchemaExamples: [true],
          }),
        ),
        sort: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description: 'Sort order of this field on the edit page of the admin app.',
            jsonSchemaExamples: [1],
          }),
        ),
        width: Schema.optionalKey(
          Schema.NullOr(
            Schema.Literals(['half', 'half-left', 'half-right', 'full', 'fill']),
          ).annotate({
            description: 'Width of the field on the edit form.',
            jsonSchemaExamples: [null],
          }),
        ),
        group: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description: 'What field group this field is part of.',
            jsonSchemaExamples: [null],
          }),
        ),
        translations: Schema.optionalKey(
          Schema.NullOr(Schema.Struct({})).annotate({
            description:
              'Key value pair of `<language>: <translation>` that allows the user to change the displayed name of the field in the admin app.',
            jsonSchemaExamples: [null],
          }),
        ),
        note: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'A user provided note for the field. Will be rendered alongside the interface on the edit page.',
            jsonSchemaExamples: [''],
          }),
        ),
      }),
    ).annotate({ description: 'The meta info.' }),
  ),
}).annotate({ identifier: 'Fields' })

export type Fields = Schema.Schema.Type<typeof FieldsSchema>

type FlowsType = {
  id?: string
  name?: string
  icon?: string
  color?: string | null
  note?: string
  status?: 'active' | 'inactive'
  trigger?: string
  options?: { [key: string]: unknown } | null
  accountability?: string
  date_created?: string | null
  user_created?: string | Schema.Schema.Type<typeof UsersSchema>
  operation?: string | Schema.Schema.Type<typeof OperationsSchema>
  folder?: string | Schema.Schema.Type<typeof FoldersSchema>
}

export const FlowsSchema: Schema.Codec<FlowsType, unknown> = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the flow.',
      jsonSchemaExamples: ['2f24211d-d928-469a-aea3-3c8f53d4e426'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the flow.',
      jsonSchemaExamples: ['Update Articles Flow'],
    }),
  ),
  icon: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Icon displayed in the Admin App for the flow.',
      jsonSchemaExamples: ['bolt'],
    }),
  ),
  color: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Color of the icon displayed in the Admin App for the flow.',
      jsonSchemaExamples: ['#112233'],
    }),
  ),
  note: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Short description displayed in the Admin App.',
      jsonSchemaExamples: ['This flow is used to update articles periodically.'],
    }),
  ),
  status: Schema.Literals(['active', 'inactive'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
    .annotate({ description: 'Current status of the flow.', jsonSchemaExamples: ['active'] }),
  trigger: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type of trigger for the flow. One of `hook`, `webhook`, `operation`, `schedule`, `manual`.',
      jsonSchemaExamples: ['manual'],
    }),
  ),
  options: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'Options of the selected trigger for the flow.',
      jsonSchemaExamples: [null],
    }),
  ),
  accountability: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The permission used during the flow. One of `$public`, `$trigger`, `$full`, or UUID of a role.',
      jsonSchemaExamples: ['$trigger'],
    }),
  ),
  date_created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'Timestamp in ISO8601 when the flow was created.',
      jsonSchemaExamples: ['2022-05-11T13:14:52Z'],
    }),
  ),
  user_created: Schema.optionalKey(
    Schema.Union([Schema.String, UsersSchema]).annotate({
      description: 'The user who created the flow.',
      jsonSchemaExamples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
    }),
  ),
  operation: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.suspend(() => OperationsSchema)]).annotate({
      description: 'UUID of the operation connected to the trigger in the flow.',
      jsonSchemaExamples: ['92e82998-e421-412f-a513-13701e83e4ce'],
    }),
  ),
  folder: Schema.optionalKey(
    Schema.NullOr(Schema.Union([Schema.String, FoldersSchema])).annotate({
      description: 'The UUID of the folder containing the flow.',
      jsonSchemaExamples: ['0cf0e03d-4364-45df-b77b-ca61f61869d2'],
    }),
  ),
}).annotate({ identifier: 'Flows' })

export type Flows = Schema.Schema.Type<typeof FlowsSchema>

type OperationsType = {
  id?: string
  name?: string
  key?: string
  type?: string
  options?: { [key: string]: unknown } | null
  position_x?: number
  position_y?: number
  date_created?: string | null
  user_created?: string | Schema.Schema.Type<typeof UsersSchema>
  resolve?: string | OperationsType
  reject?: string | OperationsType
  operation?: string | Schema.Schema.Type<typeof FlowsSchema>
}

export const OperationsSchema: Schema.Codec<OperationsType, unknown> = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the operation.',
      jsonSchemaExamples: ['2f24211d-d928-469a-aea3-3c8f53d4e426'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the operation.',
      jsonSchemaExamples: ['Log to Console'],
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Key for the operation. Must be unique within a given flow.',
      jsonSchemaExamples: ['log_console'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type of operation. One of `log`, `mail`, `notification`, `create`, `read`, `request`, `sleep`, `transform`, `trigger`, `condition`, or any type of custom operation extensions.',
      jsonSchemaExamples: ['log'],
    }),
  ),
  options: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'Options depending on the type of the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  position_x: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Position of the operation on the X axis within the flow workspace.',
      jsonSchemaExamples: [12],
    }),
  ),
  position_y: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Position of the operation on the Y axis within the flow workspace.',
      jsonSchemaExamples: [12],
    }),
  ),
  date_created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'Timestamp in ISO8601 when the operation was created.',
      jsonSchemaExamples: ['2022-05-11T13:14:52Z'],
    }),
  ),
  user_created: Schema.optionalKey(
    Schema.Union([Schema.String, UsersSchema]).annotate({
      description: 'The user who created the operation.',
      jsonSchemaExamples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
    }),
  ),
  resolve: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.suspend(() => OperationsSchema)]).annotate({
      description:
        'The operation triggered when the current operation succeeds (or `then` logic of a condition operation).',
      jsonSchemaExamples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
    }),
  ),
  reject: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.suspend(() => OperationsSchema)]).annotate({
      description:
        'The operation triggered when the current operation fails (or `otherwise` logic of a condition operation).',
      jsonSchemaExamples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
    }),
  ),
  operation: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.suspend(() => FlowsSchema)]).annotate({
      description: 'The flow containing this operation.',
      jsonSchemaExamples: ['92e82998-e421-412f-a513-13701e83e4ce'],
    }),
  ),
}).annotate({ identifier: 'Operations' })

export type Operations = Schema.Schema.Type<typeof OperationsSchema>

export const ItemsSchema = Schema.Struct({}).annotate({ identifier: 'Items' })

export type Items = Schema.Schema.Type<typeof ItemsSchema>

export const MetadataSchema = Schema.Struct({
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "Returns the total item count of the collection you're querying.",
    }),
  ),
  filter_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Returns the item count of the collection you're querying, taking the current filter/search parameters into account.",
    }),
  ),
}).annotate({ identifier: 'Metadata' })

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const PermissionsSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Unique identifier for the permission.',
      jsonSchemaExamples: [1],
    }),
  ),
  role: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Unique identifier of the role this permission applies to.',
      jsonSchemaExamples: ['2f24211d-d928-469a-aea3-3c8f53d4e426'],
    }),
  ),
  collection: Schema.optionalKey(
    Schema.String.annotate({
      description: 'What collection this permission applies to.',
      jsonSchemaExamples: ['customers'],
    }),
  ),
  action: Schema.optionalKey(
    Schema.Literals(['create', 'read', 'update', 'delete']).annotate({
      description: 'What action this permission applies to.',
      jsonSchemaExamples: ['create'],
    }),
  ),
  permissions: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'JSON structure containing the permissions checks for this permission.',
    }),
  ),
  validation: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'JSON structure containing the validation checks for this permission.',
    }),
  ),
  presets: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'JSON structure containing the preset value for created/updated items.',
    }),
  ),
  fields: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'CSV of fields that the user is allowed to interact with.',
    }),
  ),
}).annotate({ identifier: 'Permissions' })

export type Permissions = Schema.Schema.Type<typeof PermissionsSchema>

export const PresetsSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Unique identifier for this single collection preset.',
      jsonSchemaExamples: [155],
    }),
  ),
  bookmark: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Name for the bookmark. If this is set, the preset will be considered a bookmark.',
    }),
  ),
  user: Schema.optionalKey(
    Schema.NullOr(Schema.Union([Schema.String, UsersSchema])).annotate({
      description: 'The unique identifier of the user to whom this collection preset applies.',
      jsonSchemaExamples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
    }),
  ),
  role: Schema.optionalKey(
    Schema.NullOr(Schema.Union([Schema.String, RolesSchema])).annotate({
      description:
        'The unique identifier of a role in the platform. If `user` is null, this will be used to apply the collection preset or bookmark for all users in the role.',
      jsonSchemaExamples: ['50419801-0f30-8644-2b3c-9bc2d980d0a0'],
    }),
  ),
  collection: Schema.optionalKey(
    Schema.Union([Schema.String, CollectionsSchema]).annotate({
      description: 'What collection this collection preset is used for.',
      jsonSchemaExamples: ['articles'],
    }),
  ),
  search: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Search query.' }),
  ),
  filters: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Struct({}))).annotate({
      description: 'The filters that the user applied.',
      jsonSchemaExamples: [
        [{ key: '7RwVrquB5dPmfbrI1rcWy', field: 'title', operator: 'contains', value: 'Hello' }],
      ],
    }),
  ),
  layout: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Key of the layout that is used.',
      jsonSchemaExamples: [null],
    }),
  ),
  layout_query: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description:
        "Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
      jsonSchemaExamples: [{ cards: { sort: '-published_on' } }],
    }),
  ),
  layout_options: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'Options of the views. The properties in here are controlled by the layout.',
      jsonSchemaExamples: [
        {
          cards: {
            icon: 'account_circle',
            title: '{{ first_name }} {{ last_name }}',
            subtitle: '{{ title }}',
            size: 3,
          },
        },
      ],
    }),
  ),
}).annotate({ identifier: 'Presets' })

export type Presets = Schema.Schema.Type<typeof PresetsSchema>

export const QuerySchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Control what fields are returned in the response. Supports dot notation for related fields, wildcards (`*`, `*.*`), Many-to-Any (M2A) collection-scoping (`field:collection.field`), and field functions (`year(date_published)`).\n',
      jsonSchemaExamples: [['title', 'author.name', '*.*']],
    }),
  ),
  filter: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Select items in the collection that match the given filter conditions.',
      jsonSchemaExamples: [{ title: { _eq: 'Hello' } }],
    }),
  ),
  search: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Filter by items that contain the given search query. Matches case-insensitively against `string`/`text` fields; relational fields are not searched. If the value parses as a number or UUID, numeric and UUID fields are also matched exactly.\n',
    }),
  ),
  sort: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'How to sort the returned items. Prefix a field with `-` for descending order. Supports dot notation for related fields and field functions (`year(date_created)`).\n',
      jsonSchemaExamples: [['-date_created']],
    }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)).annotate({
      description:
        'Set the maximum number of items that will be returned. Defaults to 100. `-1` returns all items.\n',
      jsonSchemaExamples: [50],
    }),
  ),
  offset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'How many items to skip when fetching data. Can be used for pagination. Overridden by `page` if both are provided.\n',
      jsonSchemaExamples: [100],
    }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'An alternative to `offset`. Pages through results in `limit`-sized increments starting at page `1`. Overrides `offset` if both are provided.\n',
      jsonSchemaExamples: [2],
    }),
  ),
  meta: Schema.optionalKey(
    Schema.Union([
      Schema.String,
      Schema.Array(Schema.Literals(['total_count', 'filter_count'])),
    ]).annotate({
      description:
        'What metadata to return. `*` is shorthand for both `total_count` and `filter_count`.\n',
      jsonSchemaExamples: ['*'],
    }),
  ),
  aggregate: Schema.optionalKey(
    Schema.Struct({
      count: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
      countDistinct: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
      sum: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
      sumDistinct: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
      avg: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
      avgDistinct: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
      min: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
      max: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
    }).annotate({
      description:
        'Perform calculations on a set of values. Each key is an aggregate function name, and each value is the field(s) to apply it to. `count` also accepts `*` to count all items regardless of field.\n',
      jsonSchemaExamples: [{ count: ['*'] }],
    }),
  ),
  groupBy: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Group the returned items by the given field(s).',
      jsonSchemaExamples: [['status']],
    }),
  ),
  deep: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Set any other query parameter, except `fields` and `deep` itself, on a nested relational dataset.',
      jsonSchemaExamples: [{ related_articles: { _limit: 3 } }],
    }),
  ),
  alias: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Rename fields on the fly, so the same field can be requested multiple times under different paths, filters, or aggregations. The alias must reference a same-collection field or field function; it cannot contain a period.\n',
      jsonSchemaExamples: [{ author_name: 'author.name' }],
    }),
  ),
  export: Schema.optionalKey(
    Schema.Literals(['csv', 'csv_utf8', 'json', 'xml', 'yaml']).annotate({
      description: 'Saves the API response to a file.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Retrieve an item\'s state from a specific Content Version. The value corresponds to the "key" of the Content Version.\n',
      jsonSchemaExamples: ['site-redesign-2027'],
    }),
  ),
  versionRaw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'When used with `version`, returns the raw revision data instead of the merged item data.',
  }),
  backlink: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'Toggle whether reverse-relational fields are included when expanding a `*.*` wildcard. Explicitly specified field names are not affected.\n',
  }),
}).annotate({ identifier: 'Query' })

export type Query = Schema.Schema.Type<typeof QuerySchema>

export const RelationsSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Unique identifier for the relation.',
      jsonSchemaExamples: [1],
    }),
  ),
  many_collection: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Collection that has the field that holds the foreign key.',
      jsonSchemaExamples: ['directus_activity'],
    }),
  ),
  many_field: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Foreign key. Field that holds the primary key of the related collection.',
      jsonSchemaExamples: ['user'],
    }),
  ),
  many_primary: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The primary key field of the current collection.',
      jsonSchemaExamples: ['id'],
    }),
  ),
  one_collection: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Collection on the _one_ side of the relationship.',
      jsonSchemaExamples: ['directus_users'],
    }),
  ),
  one_field: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Alias column that serves as the _one_ side of the relationship.',
      jsonSchemaExamples: [null],
    }),
  ),
  one_primary: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The primary key field of the related collection.',
      jsonSchemaExamples: ['id'],
    }),
  ),
  junction_field: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Field on the junction table that holds the many field of the related relation.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ identifier: 'Relations' })

export type Relations = Schema.Schema.Type<typeof RelationsSchema>

export const VersionsSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Primary key of the Content Version.',
      jsonSchemaExamples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Key of the Content Version, used as the value for the "version" query parameter.',
      jsonSchemaExamples: ['draft'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Descriptive name of the Content Version.',
      jsonSchemaExamples: ['My Draft'],
    }),
  ),
  collection: Schema.optionalKey(
    Schema.Union([Schema.String, CollectionsSchema]).annotate({
      description: 'Name of the collection the Content Version is created on.',
      jsonSchemaExamples: ['articles'],
    }),
  ),
  item: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The item the Content Version is created on.',
      jsonSchemaExamples: ['168'],
    }),
  ),
  date_created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'When the Content Version was created.',
      jsonSchemaExamples: ['2022-05-11T13:14:52Z'],
    }),
  ),
  date_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'When the Content Version was last updated.',
      jsonSchemaExamples: ['2022-05-11T13:14:53Z'],
    }),
  ),
  user_created: Schema.optionalKey(
    Schema.Union([Schema.String, UsersSchema]).annotate({
      description: 'User that created the Content Version.',
      jsonSchemaExamples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
    }),
  ),
  user_updated: Schema.optionalKey(
    Schema.Union([Schema.String, UsersSchema]).annotate({
      description: 'User that last updated the Content Version.',
      jsonSchemaExamples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
    }),
  ),
  delta: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'The current changes compared to the main version of the item.',
      jsonSchemaExamples: [{ my_field: 'Updated Value' }],
    }),
  ),
}).annotate({ identifier: 'Versions' })

export type Versions = Schema.Schema.Type<typeof VersionsSchema>

export const RevisionsSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Unique identifier for the revision.',
      jsonSchemaExamples: [1],
    }),
  ),
  activity: Schema.optionalKey(
    Schema.Union([Schema.Number.check(Schema.isInt()), ActivitySchema]).annotate({
      description: 'Unique identifier for the activity record.',
      jsonSchemaExamples: [2],
    }),
  ),
  collection: Schema.optionalKey(
    Schema.Union([Schema.String, CollectionsSchema]).annotate({
      description: 'Collection of the updated item.',
      jsonSchemaExamples: ['articles'],
    }),
  ),
  item: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Primary key of updated item.',
      jsonSchemaExamples: ['168'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'Copy of item state at time of update.',
      jsonSchemaExamples: [
        {
          author: 1,
          body: 'This is my first post',
          featured_image: 15,
          id: '168',
          title: 'Hello, World!',
        },
      ],
    }),
  ),
  delta: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Changes between the previous and the current revision.',
      jsonSchemaExamples: [{ title: 'Hello, World!' }],
    }),
  ),
  parent: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'If the current item was updated relationally, this is the id of the parent revision record',
      jsonSchemaExamples: [null],
    }),
  ),
  version: Schema.optionalKey(
    Schema.Union([Schema.String, VersionsSchema]).annotate({
      description: 'Associated version of this revision.',
      jsonSchemaExamples: ['draft'],
    }),
  ),
}).annotate({ identifier: 'Revisions' })

export type Revisions = Schema.Schema.Type<typeof RevisionsSchema>

export const SchemaSchema = Schema.Struct({
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  directus: Schema.optionalKey(Schema.String),
  vendor: Schema.optionalKey(Schema.String),
  collections: Schema.optionalKey(Schema.Array(CollectionsSchema)),
  fields: Schema.optionalKey(Schema.Array(FieldsSchema)),
  relations: Schema.optionalKey(Schema.Array(RelationsSchema)),
}).annotate({ identifier: 'Schema' })

export type SchemaType = Schema.Schema.Type<typeof SchemaSchema>

export const SettingsSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Unique identifier for the setting.',
      jsonSchemaExamples: [1],
    }),
  ),
  project_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the project.',
      jsonSchemaExamples: ['Directus'],
    }),
  ),
  project_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The url of the project.',
      jsonSchemaExamples: [null],
    }),
  ),
  project_color: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The brand color of the project.',
      jsonSchemaExamples: [null],
    }),
  ),
  project_logo: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The logo of the project.',
      jsonSchemaExamples: [null],
    }),
  ),
  public_foreground: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The foreground of the project.',
      jsonSchemaExamples: [null],
    }),
  ),
  public_background: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(Schema.String),
      }),
    ).annotate({ description: 'The background of the project.', jsonSchemaExamples: [null] }),
  ),
  public_note: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Note rendered on the public pages of the app.',
      jsonSchemaExamples: [null],
    }),
  ),
  auth_login_attempts: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Allowed authentication login attempts before the user's status is set to blocked.",
      jsonSchemaExamples: [25],
    }),
  ),
  auth_password_policy: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Authentication password policy.' }),
  ),
  storage_default_folder: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Default folder to place files' }),
  ),
  default_exports_folder: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Default folder to place exported files',
    }),
  ),
  storage_asset_transform: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['all', 'none', 'presets'])).annotate({
      description: 'What transformations are allowed in the assets endpoint.',
      jsonSchemaExamples: ['all'],
    }),
  ),
  storage_asset_presets: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Key for the asset. Used in the assets endpoint.',
            }),
          ),
          fit: Schema.optionalKey(
            Schema.Literals(['cover', 'contain', 'inside', 'outside']).annotate({
              description:
                'Whether to crop the thumbnail to match the size, or maintain the aspect ratio.',
            }),
          ),
          width: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Width of the thumbnail.',
            }),
          ),
          height: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Height of the thumbnail.',
            }),
          ),
          withoutEnlargement: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'No image upscale' }),
          ),
          quality: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Quality of the compression used.',
            }),
          ),
          format: Schema.optionalKey(
            Schema.Literals(['', 'jpeg', 'png', 'webp', 'tiff', 'avif']).annotate({
              description: 'Reformat output image',
            }),
          ),
          transforms: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.Struct({
                  method: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The Sharp method name' }),
                  ),
                  arguments: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.Array(
                        Schema.Struct({
                          argument: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'A JSON representation of the argument value',
                            }),
                          ),
                        }),
                      ),
                    ).annotate({ description: 'A list of arguments to pass to the Sharp method' }),
                  ),
                }),
              ),
            ).annotate({ description: 'Additional transformations to apply' }),
          ),
        }),
      ),
    ).annotate({ description: 'Array of allowed', jsonSchemaExamples: [null] }),
  ),
}).annotate({ identifier: 'Settings' })

export type Settings = Schema.Schema.Type<typeof SettingsSchema>

export const IdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt()),
  ),
)
export const UUIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
  ),
)
export const CollectionParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const BacklinkParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    )
      .pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      )
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
  ),
)
export const ExportParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
)
export const FieldsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    ),
  ),
)
export const GroupByParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    ),
  ),
)
export const LimitParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
  ),
)
export const MetaParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.String,
      Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.Literals(['total_count', 'filter_count']))),
      ),
    ]),
  ),
)
export const OffsetParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
)
export const PageParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
)
export const SearchParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const SortParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    ),
  ),
)
export const VersionParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const VersionRawParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    )
      .pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      )
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
  ),
)

export const KeyAuthSecurityScheme = { type: 'apiKey', in: 'query', name: 'access_token' }
export const AuthSecurityScheme = { type: 'apiKey', in: 'header', name: 'Authorization' }

export const BadRequestErrorResponse = {
  description: 'Error: Bad request.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({ errors: Schema.optionalKey(Schema.Array(ErrorSchema)) }),
        ),
      ),
    },
  },
}
export const ForbiddenErrorResponse = {
  description: 'Error: Forbidden.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({ errors: Schema.optionalKey(Schema.Array(ErrorSchema)) }),
        ),
      ),
    },
  },
}
export const NoContentResponseResponse = { description: 'No content' }
export const NotFoundErrorResponse = {
  description: 'Error: Not found.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({ errors: Schema.optionalKey(Schema.Array(ErrorSchema)) }),
        ),
      ),
    },
  },
}
export const RedirectResponseResponse = {
  description: 'Redirect to another location',
  headers: {
    Location: {
      description: 'URL the client is redirected to.',
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ),
      ),
    },
  },
}
export const TooManyRequestsErrorResponse = {
  description: 'Error: Too many requests.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({ errors: Schema.optionalKey(Schema.Array(ErrorSchema)) }),
        ),
      ),
    },
  },
}
export const UnauthorizedErrorResponse = {
  description: 'Error: Unauthorized request.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({ errors: Schema.optionalKey(Schema.Array(ErrorSchema)) }),
        ),
      ),
    },
  },
}
