import { defineHandler } from 'hono/factory'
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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

export type Diff = Schema.Schema.Type<typeof DiffSchema>

export const ErrorSchema = Schema.Struct({
  message: Schema.String,
  extensions: Schema.Struct({ code: Schema.String }),
})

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
})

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
})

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
})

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
})

export type Operations = Schema.Schema.Type<typeof OperationsSchema>

export const ItemsSchema = Schema.Struct({})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

export type Settings = Schema.Schema.Type<typeof SettingsSchema>

export const IdParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const UUIdParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'],
})
export const CollectionParamsSchema = Schema.String
export const BacklinkParamsSchema = Schema.String.check(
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
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
export const ExportParamsSchema = Schema.Literals(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])
export const FieldsParamsSchema = Schema.Unknown.pipe(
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
)
export const GroupByParamsSchema = Schema.Unknown.pipe(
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
)
export const LimitParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1))
export const MetaParamsSchema = Schema.Union([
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
])
export const OffsetParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
export const PageParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
export const SearchParamsSchema = Schema.String
export const SortParamsSchema = Schema.Unknown.pipe(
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
)
export const VersionParamsSchema = Schema.String
export const VersionRawParamsSchema = Schema.String.check(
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
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))

export const KeyAuthSecurityScheme = { type: 'apiKey', in: 'query', name: 'access_token' }
export const AuthSecurityScheme = { type: 'apiKey', in: 'header', name: 'Authorization' }

export const BadRequestErrorResponse = {
  description: 'Error: Bad request.',
  content: {
    'application/json': {
      schema: Schema.Struct({ errors: Schema.optionalKey(Schema.Array(ErrorSchema)) }),
    },
  },
}
export const ForbiddenErrorResponse = {
  description: 'Error: Forbidden.',
  content: {
    'application/json': {
      schema: Schema.Struct({ errors: Schema.optionalKey(Schema.Array(ErrorSchema)) }),
    },
  },
}
export const NoContentResponseResponse = { description: 'No content' }
export const NotFoundErrorResponse = {
  description: 'Error: Not found.',
  content: {
    'application/json': {
      schema: Schema.Struct({ errors: Schema.optionalKey(Schema.Array(ErrorSchema)) }),
    },
  },
}
export const RedirectResponseResponse = {
  description: 'Redirect to another location',
  headers: {
    Location: {
      description: 'URL the client is redirected to.',
      schema: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    },
  },
}
export const TooManyRequestsErrorResponse = {
  description: 'Error: Too many requests.',
  content: {
    'application/json': {
      schema: Schema.Struct({ errors: Schema.optionalKey(Schema.Array(ErrorSchema)) }),
    },
  },
}
export const UnauthorizedErrorResponse = {
  description: 'Error: Unauthorized request.',
  content: {
    'application/json': {
      schema: Schema.Struct({ errors: Schema.optionalKey(Schema.Array(ErrorSchema)) }),
    },
  },
}

export const getActivityHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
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
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      page: Schema.optionalKey(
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
      groupBy: Schema.optionalKey(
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
      export: Schema.optionalKey(Schema.Literals(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
      backlink: Schema.String.check(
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
      meta: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(ActivitySchema)),
      meta: Schema.optionalKey(MetadataSchema),
    }),
  ),
})

export const getActivityIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ActivitySchema) })),
})

export const getAssetsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.optionalKey(Schema.String),
      transforms: Schema.optionalKey(Schema.String),
      download: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const postAuthLoginHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.String.annotate({
        description: "Email address of the user you're retrieving the access token for.",
        jsonSchemaExamples: ['admin@example.com'],
      }),
      password: Schema.String.annotate({
        description: 'Password of the user.',
        jsonSchemaExamples: ['password'],
      }),
      mode: Schema.Literals(['json', 'cookie', 'session'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('json')))
        .annotate({
          description:
            'Whether to retrieve the refresh token in the JSON response, or in a httpOnly cookie.',
        }),
      otp: Schema.optionalKey(
        Schema.String.annotate({
          description: "The user's one-time-password (if MFA is enabled).",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          access_token: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['eyJhbGciOiJI...'] }),
          ),
          expires: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [900] }),
          ),
          refresh_token: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['yuOJkjdPXMd...'] }),
          ),
        }),
      ),
    }),
  ),
})

export const postAuthRefreshHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      refresh_token: Schema.optionalKey(
        Schema.String.annotate({
          description: "JWT access token you want to refresh. This token can't be expired.",
          jsonSchemaExamples: ['eyJ0eXAiOiJKV...'],
        }),
      ),
      mode: Schema.Literals(['json', 'cookie', 'session'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('json')))
        .annotate({
          description:
            'Whether to submit and retrieve the refresh token in the JSON response, or in a httpOnly cookie.',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          access_token: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['eyJhbGciOiJI...'] }),
          ),
          expires: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [900] }),
          ),
          refresh_token: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Gy-caJMpmGTA...'] }),
          ),
        }),
      ),
    }),
  ),
})

export const postAuthLogoutHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      refresh_token: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The refresh token to invalidate. If you have the refresh token in a cookie through /auth/login, you don't have to submit it here.",
          jsonSchemaExamples: ['eyJ0eXAiOiJKV...'],
        }),
      ),
      mode: Schema.optionalKey(
        Schema.Literals(['json', 'cookie', 'session']).annotate({
          description:
            'Whether the refresh token is submitted in the JSON response, or in a httpOnly cookie.',
        }),
      ),
    }),
  ),
})

export const postAuthPasswordRequestHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.String.annotate({
        description: "Email address of the user you're requesting a reset for.",
        jsonSchemaExamples: ['admin@example.com'],
      }),
    }),
  ),
})

export const postAuthPasswordResetHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String.annotate({
        description: 'One-time use JWT token that is used to verify the user.',
        jsonSchemaExamples: ['eyJ0eXAiOiJKV1Qi...'],
      }),
      password: Schema.String.annotate({
        description: 'New password for the user.',
        jsonSchemaExamples: ['password'],
      }),
    }),
  ),
})

export const getAuthOauthHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      public: Schema.optionalKey(Schema.Boolean),
      data: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['github', 'facebook']] }),
      ),
    }),
  ),
})

export const getAuthOauthProviderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ provider: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ redirect: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      public: Schema.optionalKey(Schema.Boolean),
      data: Schema.optionalKey(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    }),
  ),
})

export const getItemsCollectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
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
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      page: Schema.optionalKey(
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
      groupBy: Schema.optionalKey(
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
      export: Schema.optionalKey(Schema.Literals(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
      version: Schema.optionalKey(Schema.String),
      backlink: Schema.String.check(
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
      meta: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      meta: Schema.optionalKey(MetadataSchema),
    }),
  ),
})

export const postItemsCollectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const deleteItemsCollectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String })),
})

export const patchItemsCollectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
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
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      page: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(Schema.Struct({}))) }),
  ),
})

export const getItemsCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection: Schema.String,
      id: Schema.Union([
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
          .check(Schema.isInt())
          .annotate({ description: 'Incremental index of the item.', jsonSchemaExamples: [1] }),
        Schema.String.annotate({
          description: 'Unique identifier of the item.',
          jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'],
        }),
      ]),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
      version: Schema.optionalKey(Schema.String),
      versionRaw: Schema.String.check(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Struct({})) }),
  ),
})

export const deleteItemsCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection: Schema.String,
      id: Schema.Union([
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
          .check(Schema.isInt())
          .annotate({ description: 'Incremental index of the item.', jsonSchemaExamples: [1] }),
        Schema.String.annotate({
          description: 'Unique identifier of the item.',
          jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'],
        }),
      ]),
    }),
  ),
})

export const patchItemsCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection: Schema.String,
      id: Schema.Union([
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
          .check(Schema.isInt())
          .annotate({ description: 'Incremental index of the item.', jsonSchemaExamples: [1] }),
        Schema.String.annotate({
          description: 'Unique identifier of the item.',
          jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'],
        }),
      ]),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Struct({})) }),
  ),
})

export const getPresetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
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
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      page: Schema.optionalKey(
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
      groupBy: Schema.optionalKey(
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
      export: Schema.optionalKey(Schema.Literals(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
      backlink: Schema.String.check(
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
      meta: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(PresetsSchema)),
      meta: Schema.optionalKey(MetadataSchema),
    }),
  ),
})

export const postPresetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection: Schema.String.annotate({
        description: 'What collection this collection preset is used for.',
        jsonSchemaExamples: ['articles'],
      }),
      title: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
          jsonSchemaExamples: ['Highly rated articles'],
        }),
      ),
      role: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
          jsonSchemaExamples: [null],
        }),
      ),
      search: Schema.optionalKey(
        Schema.String.annotate({
          description: 'What the user searched for in search/filter in the header bar.',
        }),
      ),
      filters: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            key: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['aHKLAakdVghzD'] }),
            ),
            field: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['rating'] })),
            operator: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['gte'] })),
            value: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [4.5] }),
            ),
          }),
        ),
      ),
      layout: Schema.optionalKey(
        Schema.String.annotate({ description: 'Name of the view type that is used.' }),
      ),
      layout_query: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
        }),
      ),
      layout_options: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Options of the views. The properties in here are controlled by the layout.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PresetsSchema) })),
})

export const deletePresetsHandler = defineHandler({})

export const patchPresetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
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
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      page: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      keys: Schema.optionalKey(Schema.Array(Schema.String)),
      data: Schema.optionalKey(
        Schema.Struct({
          collection: Schema.String.annotate({
            description: 'What collection this collection preset is used for.',
            jsonSchemaExamples: ['articles'],
          }),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
              jsonSchemaExamples: ['Highly rated articles'],
            }),
          ),
          role: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
              jsonSchemaExamples: [null],
            }),
          ),
          search: Schema.optionalKey(
            Schema.String.annotate({
              description: 'What the user searched for in search/filter in the header bar.',
            }),
          ),
          filters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                key: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['aHKLAakdVghzD'] }),
                ),
                field: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['rating'] }),
                ),
                operator: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gte'] }),
                ),
                value: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [4.5] }),
                ),
              }),
            ),
          ),
          layout: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the view type that is used.' }),
          ),
          layout_query: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
            }),
          ),
          layout_options: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Options of the views. The properties in here are controlled by the layout.',
            }),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(PresetsSchema)) }),
  ),
})

export const getPresetsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PresetsSchema) })),
})

export const deletePresetsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchPresetsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection: Schema.String.annotate({
        description: 'What collection this collection preset is used for.',
        jsonSchemaExamples: ['articles'],
      }),
      title: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
          jsonSchemaExamples: ['Highly rated articles'],
        }),
      ),
      role: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
        }),
      ),
      search_query: Schema.optionalKey(
        Schema.String.annotate({
          description: 'What the user searched for in search/filter in the header bar.',
        }),
      ),
      filters: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            field: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['rating'] })),
            operator: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['gte'] })),
            value: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [4.5] }),
            ),
          }),
        ),
      ),
      view_type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Name of the view type that is used. Defaults to tabular.',
        }),
      ),
      view_query: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "View query that's saved per view type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
        }),
      ),
      view_options: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Options of the views. The properties in here are controlled by the layout.',
        }),
      ),
      translation: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            'Key value pair of language-translation. Can be used to translate the bookmark title in multiple languages.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PresetsSchema) })),
})

export const getCollectionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(CollectionsSchema)) }),
  ),
})

export const postCollectionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Union([Schema.Unknown, Schema.Unknown])),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(CollectionsSchema) }),
  ),
})

export const getCollectionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(CollectionsSchema) }),
  ),
})

export const deleteCollectionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const patchCollectionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      meta: Schema.optionalKey(
        Schema.Struct({
          icon: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Name of a Google Material Design Icon that's assigned to this collection.",
              jsonSchemaExamples: ['people'],
            }),
          ),
          color: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Choose the color for the icon assigned to this collection.',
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
          translation: Schema.optionalKey(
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
        }).annotate({ description: 'Metadata of the collection.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(CollectionsSchema) }),
  ),
})

export const getCommentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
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
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      page: Schema.optionalKey(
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
      groupBy: Schema.optionalKey(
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
      export: Schema.optionalKey(Schema.Literals(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
      backlink: Schema.String.check(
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
      meta: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(CommentsSchema)),
      meta: Schema.optionalKey(MetadataSchema),
    }),
  ),
})

export const postCommentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection: Schema.String.annotate({
        description: 'Which collection this collection comment is for.',
        jsonSchemaExamples: ['projects'],
      }),
      item: Schema.String.annotate({
        jsonSchemaExamples: ['81dfa7e0-56d2-471f-b96a-1cf8a62bdf28'],
      }),
      comment: Schema.String.annotate({ jsonSchemaExamples: ['A new comment'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CommentsSchema) })),
})

export const deleteCommentsHandler = defineHandler({})

export const patchCommentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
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
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      page: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      keys: Schema.optionalKey(Schema.Array(Schema.String)),
      data: Schema.optionalKey(
        Schema.Struct({
          collection: Schema.String.annotate({
            description: 'Which collection this collection comment is for.',
            jsonSchemaExamples: ['projects'],
          }),
          item: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['81dfa7e0-56d2-471f-b96a-1cf8a62bdf28'],
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['A new comment'] }),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(CommentsSchema)) }),
  ),
})

export const getCommentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CommentsSchema) })),
})

export const deleteCommentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
    }),
  ),
})

export const patchCommentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection: Schema.String.annotate({
        description: 'Which collection this comment is for.',
        jsonSchemaExamples: ['projects'],
      }),
      item: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['81dfa7e0-56d2-471f-b96a-1cf8a62bdf28'] }),
      ),
      comment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['An updated comment'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CommentsSchema) })),
})

export const getExtensionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(ExtensionsSchema)) }),
  ),
})

export const patchExtensionsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ExtensionsSchema) }),
  ),
})

export const patchExtensionsBundleNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bundle: Schema.String, name: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ExtensionsSchema) }),
  ),
})

export const getFieldsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(FieldsSchema)) }),
  ),
})

export const getFieldsCollectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(FieldsSchema)) }),
  ),
})

export const postFieldsCollectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        field: Schema.String.annotate({
          description: 'Unique name of the field. Field name is unique within the collection.',
          jsonSchemaExamples: ['id'],
        }),
        type: Schema.String.annotate({
          description: 'Directus specific data type. Used to cast values in the API.',
          jsonSchemaExamples: ['integer'],
        }),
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
                description: 'The type of the field.',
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
                  description:
                    'Unique identifier for the field in the `directus_fields` collection.',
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
                  description:
                    'Unique name of the field. Field name is unique within the collection.',
                  jsonSchemaExamples: ['title'],
                }),
              ),
              special: Schema.optionalKey(
                Schema.NullOr(Schema.Array(Schema.String)).annotate({
                  description: 'Transformation flag for field',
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
                    'If the field can be altered by the end user. Directus system fields have this value set to `true`.',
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
              translation: Schema.optionalKey(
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
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(Schema.makeFilter((input) => ['datatype', 'length'].every((key) => key in input))),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(FieldsSchema) })),
})

export const getFieldsCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(FieldsSchema) })),
})

export const deleteFieldsCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String, id: Schema.String })),
})

export const patchFieldsCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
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
              description: 'The type of the field.',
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
                description:
                  'Unique name of the field. Field name is unique within the collection.',
                jsonSchemaExamples: ['title'],
              }),
            ),
            special: Schema.optionalKey(
              Schema.NullOr(Schema.Array(Schema.String)).annotate({
                description: 'Transformation flag for field',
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
                  'If the field can be altered by the end user. Directus system fields have this value set to `true`.',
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
            translation: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(FieldsSchema) })),
})

export const getFilesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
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
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      page: Schema.optionalKey(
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
      groupBy: Schema.optionalKey(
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
      export: Schema.optionalKey(Schema.Literals(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
      backlink: Schema.String.check(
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
      meta: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(FilesSchema)),
      meta: Schema.optionalKey(MetadataSchema),
    }),
  ),
})

export const postFilesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(FilesSchema) })),
})

export const deleteFilesHandler = defineHandler({})

export const patchFilesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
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
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      page: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Struct({ data: Schema.optionalKey(Schema.String) })),
      keys: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(FilesSchema)) }),
  ),
})

export const getFilesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(FilesSchema) })),
})

export const deleteFilesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
    }),
  ),
})

export const patchFilesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      title: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Title for the file. Is extracted from the filename on upload, but can be edited by the user.',
          jsonSchemaExamples: ['User Avatar'],
        }),
      ),
      filename_download: Schema.optionalKey(
        Schema.String.annotate({ description: 'Preferred filename when file is downloaded.' }),
      ),
      description: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Description for the file.' }),
      ),
      folder: Schema.optionalKey(
        Schema.NullOr(Schema.Union([Schema.String, FoldersSchema])).annotate({
          description: 'Virtual folder where this file resides in.',
          jsonSchemaExamples: [null],
        }),
      ),
      tags: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.String)).annotate({
          description:
            'Tags for the file. Is automatically populated based on Exif data for images.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(FilesSchema) })),
})

export const getFlowsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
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
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      page: Schema.optionalKey(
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
      groupBy: Schema.optionalKey(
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
      export: Schema.optionalKey(Schema.Literals(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
      backlink: Schema.String.check(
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
      meta: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(FlowsSchema)),
      meta: Schema.optionalKey(MetadataSchema),
    }),
  ),
})

export const postFlowsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Union([FlowsSchema])),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(FlowsSchema) })),
})

export const deleteFlowsHandler = defineHandler({})

export const patchFlowsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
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
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      page: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Union([FlowsSchema])),
      keys: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(FlowsSchema)) }),
  ),
})

export const getFlowsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(FlowsSchema) })),
})

export const deleteFlowsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
    }),
  ),
})

export const patchFlowsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Union([FlowsSchema])),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(FlowsSchema) })),
})

export const getFoldersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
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
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      page: Schema.optionalKey(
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
      groupBy: Schema.optionalKey(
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
      export: Schema.optionalKey(Schema.Literals(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
      backlink: Schema.String.check(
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
      meta: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(FoldersSchema)),
      meta: Schema.optionalKey(MetadataSchema),
    }),
  ),
})

export const postFoldersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({
        description: 'Name of the folder.',
        jsonSchemaExamples: ['Amsterdam'],
      }),
      parent: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Unique identifier of the parent folder. This allows for nested folders.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(FoldersSchema) })),
})

export const deleteFoldersHandler = defineHandler({})

export const patchFoldersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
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
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      page: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'Name of the folder.',
            jsonSchemaExamples: ['Amsterdam'],
          }),
          parent: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Unique identifier of the parent folder. This allows for nested folders.',
            }),
          ),
        }),
      ),
      keys: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(FoldersSchema)) }),
  ),
})

export const getFoldersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(FoldersSchema) })),
})

export const deleteFoldersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
    }),
  ),
})

export const patchFoldersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({ description: "Name of the folder. Can't be null or empty." }),
      ),
      parent: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Unique identifier of the parent folder. This allows for nested folders.',
          jsonSchemaExamples: [3],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(FoldersSchema) })),
})

export const getOperationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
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
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      page: Schema.optionalKey(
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
      groupBy: Schema.optionalKey(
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
      export: Schema.optionalKey(Schema.Literals(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
      backlink: Schema.String.check(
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
      meta: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(OperationsSchema)),
      meta: Schema.optionalKey(MetadataSchema),
    }),
  ),
})

export const postOperationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Union([OperationsSchema])),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(OperationsSchema) }),
  ),
})

export const deleteOperationsHandler = defineHandler({})

export const patchOperationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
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
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      page: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Union([OperationsSchema])),
      keys: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(OperationsSchema)) }),
  ),
})

export const getOperationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(OperationsSchema) }),
  ),
})

export const deleteOperationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
    }),
  ),
})

export const patchOperationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Union([OperationsSchema])),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(OperationsSchema) }),
  ),
})

export const getPermissionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      groupBy: Schema.optionalKey(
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
      export: Schema.optionalKey(Schema.Literals(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
      backlink: Schema.String.check(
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
      meta: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(PermissionsSchema)),
      meta: Schema.optionalKey(MetadataSchema),
    }),
  ),
})

export const postPermissionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection: Schema.optionalKey(
        Schema.String.annotate({
          description: 'What collection this permission applies to.',
          jsonSchemaExamples: ['customers'],
        }),
      ),
      comment: Schema.optionalKey(
        Schema.Literals(['none', 'create', 'update', 'full']).annotate({
          description: 'If the user can post comments.',
        }),
      ),
      create: Schema.optionalKey(
        Schema.Literals(['none', 'full']).annotate({
          description: 'If the user can create items.',
        }),
      ),
      delete: Schema.optionalKey(
        Schema.Literals(['none', 'mine', 'role', 'full']).annotate({
          description: 'If the user can update items.',
        }),
      ),
      explain: Schema.optionalKey(
        Schema.Literals(['none', 'create', 'update', 'always']).annotate({
          description: 'If the user is required to leave a comment explaining what was changed.',
        }),
      ),
      read: Schema.optionalKey(
        Schema.Literals(['none', 'mine', 'role', 'full']).annotate({
          description: 'If the user can read items.',
        }),
      ),
      role: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Unique identifier of the role this permission applies to.',
          jsonSchemaExamples: [3],
        }),
      ),
      read_field_blacklist: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Explicitly denies read access for specific fields.',
          jsonSchemaExamples: [['featured_image']],
        }),
      ),
      status: Schema.optionalKey(
        Schema.String.annotate({ description: 'What status this permission applies to.' }),
      ),
      status_blacklist: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Explicitly denies specific statuses to be used.',
        }),
      ),
      update: Schema.optionalKey(
        Schema.Literals(['none', 'mine', 'role', 'full']).annotate({
          description: 'If the user can update items.',
        }),
      ),
      write_field_blacklist: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Explicitly denies write access for specific fields.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(PermissionsSchema) }),
  ),
})

export const deletePermissionsHandler = defineHandler({})

export const patchPermissionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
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
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      page: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      keys: Schema.optionalKey(Schema.Array(Schema.String)),
      data: Schema.optionalKey(
        Schema.Struct({
          collection: Schema.optionalKey(
            Schema.String.annotate({
              description: 'What collection this permission applies to.',
              jsonSchemaExamples: ['customers'],
            }),
          ),
          comment: Schema.optionalKey(
            Schema.Literals(['none', 'create', 'update', 'full']).annotate({
              description: 'If the user can post comments.',
            }),
          ),
          create: Schema.optionalKey(
            Schema.Literals(['none', 'full']).annotate({
              description: 'If the user can create items.',
            }),
          ),
          delete: Schema.optionalKey(
            Schema.Literals(['none', 'mine', 'role', 'full']).annotate({
              description: 'If the user can update items.',
            }),
          ),
          explain: Schema.optionalKey(
            Schema.Literals(['none', 'create', 'update', 'always']).annotate({
              description:
                'If the user is required to leave a comment explaining what was changed.',
            }),
          ),
          read: Schema.optionalKey(
            Schema.Literals(['none', 'mine', 'role', 'full']).annotate({
              description: 'If the user can read items.',
            }),
          ),
          role: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Unique identifier of the role this permission applies to.',
              jsonSchemaExamples: [3],
            }),
          ),
          read_field_blacklist: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Explicitly denies read access for specific fields.',
              jsonSchemaExamples: [['featured_image']],
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({ description: 'What status this permission applies to.' }),
          ),
          status_blacklist: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Explicitly denies specific statuses to be used.',
            }),
          ),
          update: Schema.optionalKey(
            Schema.Literals(['none', 'mine', 'role', 'full']).annotate({
              description: 'If the user can update items.',
            }),
          ),
          write_field_blacklist: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Explicitly denies write access for specific fields.',
            }),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(PermissionsSchema)) }),
  ),
})

export const getPermissionsMeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(PermissionsSchema)) }),
  ),
})

export const getPermissionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(PermissionsSchema) }),
  ),
})

export const deletePermissionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchPermissionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: 'What collection this permission applies to.' }),
      ),
      comment: Schema.optionalKey(
        Schema.Literals(['none', 'create', 'update']).annotate({
          description: 'If the user can post comments. `full`.',
        }),
      ),
      create: Schema.optionalKey(
        Schema.Literals(['none', 'full']).annotate({
          description: 'If the user can create items.',
        }),
      ),
      delete: Schema.optionalKey(
        Schema.Literals(['none', 'mine', 'role', 'full']).annotate({
          description: 'If the user can update items.',
        }),
      ),
      explain: Schema.optionalKey(
        Schema.Literals(['none', 'create', 'update', 'always']).annotate({
          description: 'If the user is required to leave a comment explaining what was changed.',
        }),
      ),
      read: Schema.optionalKey(
        Schema.Literals(['none', 'mine', 'role', 'full']).annotate({
          description: 'If the user can read items.',
        }),
      ),
      read_field_blacklist: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'Explicitly denies read access for specific fields.',
        }),
      ),
      role: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'Unique identifier of the role this permission applies to.',
        }),
      ),
      status: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: 'What status this permission applies to.' }),
      ),
      status_blacklist: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'Explicitly denies specific statuses to be used.',
        }),
      ),
      update: Schema.optionalKey(
        Schema.Literals(['none', 'mine', 'role', 'full']).annotate({
          description: 'If the user can update items.',
        }),
      ),
      write_field_blacklist: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'Explicitly denies write access for specific fields.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(PermissionsSchema) }),
  ),
})

export const getRelationsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(RelationsSchema)) }),
  ),
})

export const postRelationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_many: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Collection that has the field that holds the foreign key.',
          jsonSchemaExamples: ['articles'],
        }),
      ),
      collection_one: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Collection on the _one_ side of the relationship.',
          jsonSchemaExamples: ['authors'],
        }),
      ),
      field_many: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Foreign key. Field that holds the primary key of the related collection.',
          jsonSchemaExamples: ['author'],
        }),
      ),
      field_one: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Alias column that serves as the _one_ side of the relationship.',
          jsonSchemaExamples: ['books'],
        }),
      ),
      junction_field: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Field on the junction table that holds the primary key of the related collection.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(RelationsSchema) })),
})

export const getRelationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(RelationsSchema) })),
})

export const deleteRelationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchRelationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_many: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Collection that has the field that holds the foreign key.',
        }),
      ),
      collection_one: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Collection on the _one_ side of the relationship.',
        }),
      ),
      field_many: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Foreign key. Field that holds the primary key of the related collection.',
        }),
      ),
      field_one: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Alias column that serves as the _one_ side of the relationship.',
          jsonSchemaExamples: ['books'],
        }),
      ),
      junction_field: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Field on the junction table that holds the primary key of the related collection.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(RelationsSchema) })),
})

export const getRevisionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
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
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      page: Schema.optionalKey(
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
      groupBy: Schema.optionalKey(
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
      export: Schema.optionalKey(Schema.Literals(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
      backlink: Schema.String.check(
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
      meta: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(RevisionsSchema)),
      meta: Schema.optionalKey(MetadataSchema),
    }),
  ),
})

export const getRevisionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(RevisionsSchema) })),
})

export const getRolesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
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
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      page: Schema.optionalKey(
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
      groupBy: Schema.optionalKey(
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
      export: Schema.optionalKey(Schema.Literals(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
      backlink: Schema.String.check(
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
      meta: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(RolesSchema)),
      meta: Schema.optionalKey(MetadataSchema),
    }),
  ),
})

export const postRolesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'Description of the role.' }),
      ),
      enforce_tfa: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether or not this role enforces the use of 2FA.',
        }),
      ),
      external_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'ID used with external services in SCIM.' }),
      ),
      ip_access: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'Array of IP addresses that are allowed to connect to the API as a user of this role.',
        }),
      ),
      module_listing: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Custom override for the admin app module bar navigation.',
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Name of the role.',
          jsonSchemaExamples: ['Interns'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(RolesSchema) })),
})

export const deleteRolesHandler = defineHandler({})

export const patchRolesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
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
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      page: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      keys: Schema.optionalKey(Schema.Array(Schema.String)),
      data: Schema.optionalKey(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the role.' }),
          ),
          enforce_tfa: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether or not this role enforces the use of 2FA.',
            }),
          ),
          external_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'ID used with external services in SCIM.' }),
          ),
          ip_access: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Array of IP addresses that are allowed to connect to the API as a user of this role.',
            }),
          ),
          module_listing: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom override for the admin app module bar navigation.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the role.',
              jsonSchemaExamples: ['Interns'],
            }),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(RolesSchema)) }),
  ),
})

export const getRolesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(RolesSchema) })),
})

export const deleteRolesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
    }),
  ),
})

export const patchRolesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'Description of the role.' }),
      ),
      enforce_tfa: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether or not this role enforces the use of 2FA.',
        }),
      ),
      external_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'ID used with external services in SCIM.' }),
      ),
      ip_access: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'Array of IP addresses that are allowed to connect to the API as a user of this role.',
        }),
      ),
      module_listing: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Custom override for the admin app module bar navigation.',
        }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the role.' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(RolesSchema) })),
})

export const getSchemaSnapshotHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      export: Schema.optionalKey(Schema.Literals(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
      includeCollections: Schema.optionalKey(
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
      excludeCollections: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(SchemaSchema) })),
})

export const postSchemaApplyHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ file: Schema.optionalKey(Schema.instanceOf(File)) }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(DiffSchema) })),
})

export const postSchemaDiffHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      force: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      mode: Schema.Literals(['merge', 'mirror']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('mirror')),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ file: Schema.optionalKey(Schema.instanceOf(File)) }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(SchemaSchema) })),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(DiffSchema) })),
})

export const getServerInfoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Struct({})) }),
  ),
})

export const getServerPingHandler = defineHandler({})

export const getSettingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(SettingsSchema) })),
})

export const patchSettingsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(SettingsSchema) })),
})

export const getUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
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
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      page: Schema.optionalKey(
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
      groupBy: Schema.optionalKey(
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
      export: Schema.optionalKey(Schema.Literals(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
      backlink: Schema.String.check(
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
      meta: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(UsersSchema)),
      meta: Schema.optionalKey(MetadataSchema),
    }),
  ),
})

export const postUsersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UsersSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(UsersSchema) })),
})

export const deleteUsersHandler = defineHandler({})

export const patchUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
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
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      page: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(UsersSchema),
      keys: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(UsersSchema)) }),
  ),
})

export const getUsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(UsersSchema) })),
})

export const deleteUsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
    }),
  ),
})

export const patchUsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(UsersSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Struct({})) }),
  ),
})

export const postUsersIdTfaDisableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
    }),
  ),
})

export const postUsersInviteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Email address or array of email addresses of the to-be-invited user(s).',
        }),
      ),
    }),
  ),
})

export const postUsersInviteAcceptHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Accept invite token.',
          jsonSchemaExamples: ['eyJh...KmUk'],
        }),
      ),
      password: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Password of the user.',
          jsonSchemaExamples: ['d1r3ctu5'],
        }),
      ),
    }),
  ),
})

export const getUsersMeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(UsersSchema) })),
})

export const patchUsersMeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(UsersSchema) })),
})

export const postUsersMeTfaDisableHandler = defineHandler({})

export const postUsersMeTfaEnableHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      secret: Schema.String.annotate({
        description: 'The secret from the tfa/generate endpoint.',
        jsonSchemaExamples: ['JBSWY3DPEHPK3PXP'],
      }),
      otp: Schema.String.annotate({
        description: "One-time-password from the user's authenticator app.",
        jsonSchemaExamples: ['123456'],
      }),
    }),
  ),
})

export const postUsersMeTfaGenerateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      password: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The user's current password. Required when using the default authentication provider.",
          jsonSchemaExamples: ['password'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          secret: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Base32-encoded TOTP secret to store in the authenticator app.',
              jsonSchemaExamples: ['JBSWY3DPEHPK3PXP'],
            }),
          ),
          otpauth_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'OTPauth URI for QR code generation.',
              jsonSchemaExamples: [
                'otpauth://totp/Directus:admin%40example.com?secret=JBSWY3DPEHPK3PXP&issuer=Directus',
              ],
            }),
          ),
        }),
      ),
    }),
  ),
})

export const patchUsersMeTrackPageHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      last_page: Schema.optionalKey(
        Schema.String.annotate({ description: 'Path of the page you used last.' }),
      ),
    }),
  ),
})

export const postUsersRegisterHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({
        description: 'Email address of the new user.',
        jsonSchemaExamples: ['user@example.com'],
      }),
      password: Schema.String.annotate({
        description: 'Password for the new user.',
        jsonSchemaExamples: ['password'],
      }),
      first_name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'First name of the new user.',
          jsonSchemaExamples: ['Jane'],
        }),
      ),
      last_name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Last name of the new user.',
          jsonSchemaExamples: ['Doe'],
        }),
      ),
      verification_url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'Custom URL for the email verification link.',
          jsonSchemaExamples: ['https://example.com/verify'],
        }),
      ),
    }),
  ),
})

export const getUsersRegisterVerifyEmailHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
})

export const postUtilsSortCollectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      item: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Primary key of item to move' }),
      ),
      to: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Primary key of item where to move the current item to',
        }),
      ),
    }),
  ),
})

export const postUtilsImportHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      mode: Schema.Literals(['add', 'merge']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('add')),
      ),
      dryRun: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      dangerouslyAllowDelete: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.optionalKey(
        Schema.instanceOf(File).annotate({
          description: 'A JSON file containing an array of `{ collection, items }` objects.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          applied: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the changes were committed. `false` for a dry run.',
            }),
          ),
          mode: Schema.optionalKey(Schema.Literals(['add', 'merge'])),
          collections: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Struct({
                existing: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'Primary keys of pre-existing records that were matched and updated.',
                  }),
                ),
                new: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'Primary keys of newly created records.',
                  }),
                ),
                deleted: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'Primary keys of records that were deleted (only when `dangerouslyAllowDelete` is set).',
                  }),
                ),
                mapped: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Provided primary key -> new primary key, for records whose key was remapped.',
                  }),
                ),
              }),
            ).annotate({ description: 'Per-collection summary of the changes made.' }),
          ),
        }),
      ),
    }),
  ),
})

export const postUtilsImportCollectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      background: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ file: Schema.optionalKey(Schema.instanceOf(File)) }),
  ),
})

export const postUtilsExportCollectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['csv', 'csv_utf8', 'xml', 'json', 'yaml']).annotate({
        description: 'What file format to save the export to.',
      }),
      query: QuerySchema,
      file: Schema.optionalKey(
        FilesSchema.annotate({
          description: 'Optional file metadata to apply to the created file.',
        }),
      ),
    }),
  ),
})

export const postUtilsCacheClearHandler = defineHandler({})

export const getUtilsRandomStringHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      length: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1>M3+4oh.S'] })),
    }),
  ),
})

export const getVersionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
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
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      page: Schema.optionalKey(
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
      groupBy: Schema.optionalKey(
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
      export: Schema.optionalKey(Schema.Literals(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
      backlink: Schema.String.check(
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
      meta: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(VersionsSchema)),
      meta: Schema.optionalKey(MetadataSchema),
    }),
  ),
})

export const postVersionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Union([VersionsSchema])),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(VersionsSchema) })),
})

export const deleteVersionsHandler = defineHandler({})

export const patchVersionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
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
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      page: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Union([VersionsSchema])),
      keys: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(VersionsSchema)) }),
  ),
})

export const getVersionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(VersionsSchema) })),
})

export const deleteVersionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
    }),
  ),
})

export const patchVersionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Union([VersionsSchema])),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(VersionsSchema) })),
})

export const postVersionsIdSaveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getVersionsIdCompareHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Struct({})) }),
  ),
})

export const postVersionsIdPromoteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      mainHash: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Hash of the main version of the item to be promoted.',
        }),
      ),
      fields: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Optional array of field names of which the values are to be promoted.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})
