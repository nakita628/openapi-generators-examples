import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const FoldersSchema = Type.Cyclic(
  {
    FoldersSchema: Type.Object({
      id: Type.Optional(
        Type.String({
          description: 'Unique identifier for the folder.',
          examples: ['0cf0e03d-4364-45df-b77b-ca61f61869d2'],
        }),
      ),
      name: Type.Optional(
        Type.String({ description: 'Name of the folder.', examples: ['New York'] }),
      ),
      parent: Type.Optional(
        Type.Union([
          Type.Union([Type.String(), Type.Ref('FoldersSchema')], {
            description: 'Unique identifier of the parent folder. This allows for nested folders.',
            examples: [null],
          }),
          Type.Null(),
        ]),
      ),
      type: Type.Optional(
        Type.Union([Type.Literal('files'), Type.Literal('flows')], {
          description: 'The type of folder. One of `files` (file library) or `flows`.',
          examples: ['files'],
          default: 'files',
        }),
      ),
    }),
  },
  'FoldersSchema',
  { ref: 'Folders' },
)

export type Folders = Static<typeof FoldersSchema>

export const RolesSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'Unique identifier for the role.',
        examples: ['2f24211d-d928-469a-aea3-3c8f53d4e426'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of the role.', examples: ['Administrator'] }),
    ),
    icon: Type.Optional(
      Type.String({ description: "The role's icon.", examples: ['verified_user'] }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Description of the role.',
          examples: ['Admins have access to all managed data within the system by default'],
        }),
        Type.Null(),
      ]),
    ),
    ip_access: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Array of IP addresses that are allowed to connect to the API as a user of this role.',
        examples: [[]],
      }),
    ),
    enforce_tfa: Type.Optional(
      Type.Boolean({
        description: 'Whether or not this role enforces the use of 2FA.',
        examples: [false],
      }),
    ),
    admin_access: Type.Optional(
      Type.Boolean({
        description: 'Admin role. If true, skips all permission checks.',
        examples: [false],
      }),
    ),
    app_access: Type.Optional(
      Type.Boolean({
        description: 'The users in the role are allowed to use the app.',
        examples: [true],
      }),
    ),
  },
  { ref: 'Roles' },
)

export type Roles = Static<typeof RolesSchema>

export const UsersSchema = Type.Cyclic(
  {
    FilesSchema: Type.Object({
      id: Type.Optional(
        Type.String({
          description: 'Unique identifier for the file.',
          examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'],
        }),
      ),
      storage: Type.Optional(
        Type.String({
          description:
            'Where the file is stored. Either `local` for the local filesystem or the name of the storage adapter (for example `s3`).',
          examples: ['local'],
        }),
      ),
      filename_disk: Type.Optional(
        Type.String({
          description:
            'Name of the file on disk. By default, Directus uses a random hash for the filename.',
          examples: ['a88c3b72-ac58-5436-a4ec-b2858531333a.jpg'],
        }),
      ),
      filename_download: Type.Optional(
        Type.String({
          description: "How you want to the file to be named when it's being downloaded.",
          examples: ['avatar.jpg'],
        }),
      ),
      title: Type.Optional(
        Type.String({
          description:
            'Title for the file. Is extracted from the filename on upload, but can be edited by the user.',
          examples: ['User Avatar'],
        }),
      ),
      type: Type.Optional(
        Type.String({ description: 'MIME type of the file.', examples: ['image/jpeg'] }),
      ),
      folder: Type.Optional(
        Type.Union([
          Type.Union([Type.String(), FoldersSchema], {
            description: 'Virtual folder where this file resides in.',
            examples: [null],
          }),
          Type.Null(),
        ]),
      ),
      created_on: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When the file was created.',
          examples: ['2019-12-03T00:10:15+00:00'],
        }),
      ),
      uploaded_by: Type.Optional(
        Type.Union([Type.String(), Type.Ref('UsersSchema')], {
          description: 'Who uploaded the file.',
          examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
        }),
      ),
      uploaded_on: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When the file was last uploaded/replaced.',
          examples: ['2019-12-03T00:10:15+00:00'],
        }),
      ),
      charset: Type.Optional(
        Type.Union([
          Type.String({ description: 'Character set of the file.', examples: ['binary'] }),
          Type.Null(),
        ]),
      ),
      filesize: Type.Optional(
        Type.Integer({ description: 'Size of the file in bytes.', examples: [137862] }),
      ),
      width: Type.Optional(
        Type.Union([
          Type.Integer({
            description: 'Width of the file in pixels. Only applies to images.',
            examples: [800],
          }),
          Type.Null(),
        ]),
      ),
      height: Type.Optional(
        Type.Union([
          Type.Integer({
            description: 'Height of the file in pixels. Only applies to images.',
            examples: [838],
          }),
          Type.Null(),
        ]),
      ),
      duration: Type.Optional(
        Type.Union([
          Type.Integer({
            description: 'Duration of the file in seconds. Only applies to audio and video.',
            examples: [0],
          }),
          Type.Null(),
        ]),
      ),
      embed: Type.Optional(
        Type.Union([
          Type.String({ description: 'Where the file was embedded from.', examples: [null] }),
          Type.Null(),
        ]),
      ),
      description: Type.Optional(
        Type.Union([Type.String({ description: 'Description for the file.' }), Type.Null()]),
      ),
      location: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'Where the file was created. Is automatically populated based on Exif data for images.',
          }),
          Type.Null(),
        ]),
      ),
      tags: Type.Optional(
        Type.Union([
          Type.Array(Type.String(), {
            description:
              'Tags for the file. Is automatically populated based on Exif data for images.',
          }),
          Type.Null(),
        ]),
      ),
      metadata: Type.Optional(
        Type.Union([
          Type.Object({}, { description: 'IPTC, Exif, and ICC metadata extracted from file' }),
          Type.Null(),
        ]),
      ),
    }),
    UsersSchema: Type.Object({
      id: Type.Optional(
        Type.String({
          description: 'Unique identifier for the user.',
          examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
        }),
      ),
      first_name: Type.Optional(
        Type.String({ description: 'First name of the user.', examples: ['Admin'] }),
      ),
      last_name: Type.Optional(
        Type.String({ description: 'Last name of the user.', examples: ['User'] }),
      ),
      email: Type.Optional(
        Type.String({
          format: 'email',
          description: 'Unique email address for the user.',
          examples: ['admin@example.com'],
        }),
      ),
      password: Type.Optional(Type.String({ description: 'Password of the user.' })),
      location: Type.Optional(
        Type.Union([
          Type.String({ description: "The user's location.", examples: [null] }),
          Type.Null(),
        ]),
      ),
      title: Type.Optional(
        Type.Union([
          Type.String({ description: "The user's title.", examples: [null] }),
          Type.Null(),
        ]),
      ),
      description: Type.Optional(
        Type.Union([
          Type.String({ description: "The user's description.", examples: [null] }),
          Type.Null(),
        ]),
      ),
      tags: Type.Optional(
        Type.Union([
          Type.Array(Type.String(), { description: "The user's tags.", examples: [null] }),
          Type.Null(),
        ]),
      ),
      avatar: Type.Optional(
        Type.Union([
          Type.Union([Type.String(), Type.Ref('FilesSchema')], {
            description: "The user's avatar.",
            examples: [null],
          }),
          Type.Null(),
        ]),
      ),
      language: Type.Optional(
        Type.String({ description: "The user's language used in Directus.", examples: ['en-US'] }),
      ),
      theme: Type.Optional(
        Type.Union([Type.Literal('light'), Type.Literal('dark'), Type.Literal('auto')], {
          description: 'What theme the user is using.',
          examples: ['auto'],
        }),
      ),
      tfa_secret: Type.Optional(
        Type.Union([
          Type.String({
            description: "The 2FA secret string that's used to generate one time passwords.",
            examples: [null],
          }),
          Type.Null(),
        ]),
      ),
      status: Type.Optional(
        Type.Union(
          [
            Type.Literal('active'),
            Type.Literal('invited'),
            Type.Literal('draft'),
            Type.Literal('suspended'),
            Type.Literal('deleted'),
          ],
          { description: 'Status of the user.', examples: ['active'] },
        ),
      ),
      role: Type.Optional(
        Type.Union([Type.String(), RolesSchema], {
          description: 'Unique identifier of the role of this user.',
          examples: ['2f24211d-d928-469a-aea3-3c8f53d4e426'],
        }),
      ),
      token: Type.Optional(
        Type.Union([Type.String({ description: 'Static token for the user.' }), Type.Null()]),
      ),
      last_access: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'When this user used the API last.',
            examples: ['2020-05-31T14:32:37Z'],
          }),
          Type.Null(),
        ]),
      ),
      last_page: Type.Optional(
        Type.Union([
          Type.String({
            description: 'Last page that the user was on.',
            examples: ['/my-project/settings/collections/a'],
          }),
          Type.Null(),
        ]),
      ),
    }),
  },
  'UsersSchema',
  { ref: 'Users' },
)

export type Users = Static<typeof UsersSchema>

export const FilesSchema = Type.Cyclic(
  {
    UsersSchema: Type.Object({
      id: Type.Optional(
        Type.String({
          description: 'Unique identifier for the user.',
          examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
        }),
      ),
      first_name: Type.Optional(
        Type.String({ description: 'First name of the user.', examples: ['Admin'] }),
      ),
      last_name: Type.Optional(
        Type.String({ description: 'Last name of the user.', examples: ['User'] }),
      ),
      email: Type.Optional(
        Type.String({
          format: 'email',
          description: 'Unique email address for the user.',
          examples: ['admin@example.com'],
        }),
      ),
      password: Type.Optional(Type.String({ description: 'Password of the user.' })),
      location: Type.Optional(
        Type.Union([
          Type.String({ description: "The user's location.", examples: [null] }),
          Type.Null(),
        ]),
      ),
      title: Type.Optional(
        Type.Union([
          Type.String({ description: "The user's title.", examples: [null] }),
          Type.Null(),
        ]),
      ),
      description: Type.Optional(
        Type.Union([
          Type.String({ description: "The user's description.", examples: [null] }),
          Type.Null(),
        ]),
      ),
      tags: Type.Optional(
        Type.Union([
          Type.Array(Type.String(), { description: "The user's tags.", examples: [null] }),
          Type.Null(),
        ]),
      ),
      avatar: Type.Optional(
        Type.Union([
          Type.Union([Type.String(), Type.Ref('FilesSchema')], {
            description: "The user's avatar.",
            examples: [null],
          }),
          Type.Null(),
        ]),
      ),
      language: Type.Optional(
        Type.String({ description: "The user's language used in Directus.", examples: ['en-US'] }),
      ),
      theme: Type.Optional(
        Type.Union([Type.Literal('light'), Type.Literal('dark'), Type.Literal('auto')], {
          description: 'What theme the user is using.',
          examples: ['auto'],
        }),
      ),
      tfa_secret: Type.Optional(
        Type.Union([
          Type.String({
            description: "The 2FA secret string that's used to generate one time passwords.",
            examples: [null],
          }),
          Type.Null(),
        ]),
      ),
      status: Type.Optional(
        Type.Union(
          [
            Type.Literal('active'),
            Type.Literal('invited'),
            Type.Literal('draft'),
            Type.Literal('suspended'),
            Type.Literal('deleted'),
          ],
          { description: 'Status of the user.', examples: ['active'] },
        ),
      ),
      role: Type.Optional(
        Type.Union([Type.String(), RolesSchema], {
          description: 'Unique identifier of the role of this user.',
          examples: ['2f24211d-d928-469a-aea3-3c8f53d4e426'],
        }),
      ),
      token: Type.Optional(
        Type.Union([Type.String({ description: 'Static token for the user.' }), Type.Null()]),
      ),
      last_access: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'When this user used the API last.',
            examples: ['2020-05-31T14:32:37Z'],
          }),
          Type.Null(),
        ]),
      ),
      last_page: Type.Optional(
        Type.Union([
          Type.String({
            description: 'Last page that the user was on.',
            examples: ['/my-project/settings/collections/a'],
          }),
          Type.Null(),
        ]),
      ),
    }),
    FilesSchema: Type.Object({
      id: Type.Optional(
        Type.String({
          description: 'Unique identifier for the file.',
          examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'],
        }),
      ),
      storage: Type.Optional(
        Type.String({
          description:
            'Where the file is stored. Either `local` for the local filesystem or the name of the storage adapter (for example `s3`).',
          examples: ['local'],
        }),
      ),
      filename_disk: Type.Optional(
        Type.String({
          description:
            'Name of the file on disk. By default, Directus uses a random hash for the filename.',
          examples: ['a88c3b72-ac58-5436-a4ec-b2858531333a.jpg'],
        }),
      ),
      filename_download: Type.Optional(
        Type.String({
          description: "How you want to the file to be named when it's being downloaded.",
          examples: ['avatar.jpg'],
        }),
      ),
      title: Type.Optional(
        Type.String({
          description:
            'Title for the file. Is extracted from the filename on upload, but can be edited by the user.',
          examples: ['User Avatar'],
        }),
      ),
      type: Type.Optional(
        Type.String({ description: 'MIME type of the file.', examples: ['image/jpeg'] }),
      ),
      folder: Type.Optional(
        Type.Union([
          Type.Union([Type.String(), FoldersSchema], {
            description: 'Virtual folder where this file resides in.',
            examples: [null],
          }),
          Type.Null(),
        ]),
      ),
      created_on: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When the file was created.',
          examples: ['2019-12-03T00:10:15+00:00'],
        }),
      ),
      uploaded_by: Type.Optional(
        Type.Union([Type.String(), Type.Ref('UsersSchema')], {
          description: 'Who uploaded the file.',
          examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
        }),
      ),
      uploaded_on: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When the file was last uploaded/replaced.',
          examples: ['2019-12-03T00:10:15+00:00'],
        }),
      ),
      charset: Type.Optional(
        Type.Union([
          Type.String({ description: 'Character set of the file.', examples: ['binary'] }),
          Type.Null(),
        ]),
      ),
      filesize: Type.Optional(
        Type.Integer({ description: 'Size of the file in bytes.', examples: [137862] }),
      ),
      width: Type.Optional(
        Type.Union([
          Type.Integer({
            description: 'Width of the file in pixels. Only applies to images.',
            examples: [800],
          }),
          Type.Null(),
        ]),
      ),
      height: Type.Optional(
        Type.Union([
          Type.Integer({
            description: 'Height of the file in pixels. Only applies to images.',
            examples: [838],
          }),
          Type.Null(),
        ]),
      ),
      duration: Type.Optional(
        Type.Union([
          Type.Integer({
            description: 'Duration of the file in seconds. Only applies to audio and video.',
            examples: [0],
          }),
          Type.Null(),
        ]),
      ),
      embed: Type.Optional(
        Type.Union([
          Type.String({ description: 'Where the file was embedded from.', examples: [null] }),
          Type.Null(),
        ]),
      ),
      description: Type.Optional(
        Type.Union([Type.String({ description: 'Description for the file.' }), Type.Null()]),
      ),
      location: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'Where the file was created. Is automatically populated based on Exif data for images.',
          }),
          Type.Null(),
        ]),
      ),
      tags: Type.Optional(
        Type.Union([
          Type.Array(Type.String(), {
            description:
              'Tags for the file. Is automatically populated based on Exif data for images.',
          }),
          Type.Null(),
        ]),
      ),
      metadata: Type.Optional(
        Type.Union([
          Type.Object({}, { description: 'IPTC, Exif, and ICC metadata extracted from file' }),
          Type.Null(),
        ]),
      ),
    }),
  },
  'FilesSchema',
  { ref: 'Files' },
)

export type Files = Static<typeof FilesSchema>

export const CollectionsSchema = Type.Object(
  {
    collection: Type.Optional(
      Type.String({ description: 'The collection key.', examples: ['customers'] }),
    ),
    meta: Type.Optional(
      Type.Union([
        Type.Object(
          {
            collection: Type.Optional(
              Type.String({ description: 'The collection key.', examples: ['customers'] }),
            ),
            icon: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    "Name of a Google Material Design Icon that's assigned to this collection.",
                  examples: ['people'],
                }),
                Type.Null(),
              ]),
            ),
            color: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'Choose an accent color for this collection.',
                  examples: ['#6644ff'],
                }),
                Type.Null(),
              ]),
            ),
            note: Type.Optional(
              Type.Union([
                Type.String({ description: 'A note describing the collection.', examples: [null] }),
                Type.Null(),
              ]),
            ),
            display_template: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Text representation of how items from this collection are shown across the system.',
                  examples: [null],
                }),
                Type.Null(),
              ]),
            ),
            hidden: Type.Optional(
              Type.Boolean({
                description:
                  'Whether or not the collection is hidden from the navigation in the admin app.',
                examples: [false],
              }),
            ),
            singleton: Type.Optional(
              Type.Boolean({
                description: 'Whether or not the collection is treated as a single object.',
                examples: [false],
              }),
            ),
            translations: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    "Key value pairs of how to show this collection's name in different languages in the admin app.",
                  examples: [null],
                }),
                Type.Null(),
              ]),
            ),
            versioning: Type.Optional(
              Type.Boolean({
                description: 'Whether or not Content Versioning is enabled for this collection.',
                examples: [false],
              }),
            ),
            archive_field: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'What field holds the archive value.',
                  examples: [null],
                }),
                Type.Null(),
              ]),
            ),
            archive_app_filter: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'What value to use for "archived" items.',
                  examples: [null],
                }),
                Type.Null(),
              ]),
            ),
            archive_value: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'What value to use to "unarchive" items.',
                  examples: [null],
                }),
                Type.Null(),
              ]),
            ),
            unarchive_value: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'Whether or not to show the "archived" filter.',
                  examples: [null],
                }),
                Type.Null(),
              ]),
            ),
            sort_field: Type.Optional(
              Type.Union([
                Type.String({ description: 'The sort field in the collection.', examples: [null] }),
                Type.Null(),
              ]),
            ),
          },
          { description: 'Metadata of the collection.', examples: [null] },
        ),
        Type.Null(),
      ]),
    ),
    schema: Type.Optional(
      Type.Object({
        name: Type.Optional(
          Type.String({ description: 'The collection key.', examples: ['customers'] }),
        ),
        schema: Type.Optional(
          Type.String({ description: 'Database schema (pg only).', examples: ['public'] }),
        ),
        comment: Type.Optional(
          Type.Union([
            Type.String({ description: 'Comment as saved in the database.', examples: [null] }),
            Type.Null(),
          ]),
        ),
      }),
    ),
  },
  { ref: 'Collections' },
)

export type Collections = Static<typeof CollectionsSchema>

export const ActivitySchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'Unique identifier for the object.', examples: [2] }),
    ),
    action: Type.Optional(
      Type.Union(
        [
          Type.Literal('create'),
          Type.Literal('update'),
          Type.Literal('delete'),
          Type.Literal('login'),
        ],
        { description: 'Action that was performed.', examples: ['update'] },
      ),
    ),
    user: Type.Optional(
      Type.Union([
        Type.Union([Type.String(), UsersSchema], {
          description: 'The user who performed this action.',
        }),
        Type.Null(),
      ]),
    ),
    timestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the action happened.',
        examples: ['2019-12-05T22:52:09Z'],
      }),
    ),
    ip: Type.Optional(
      Type.Union([Type.String({ format: 'ipv4' })], {
        description: 'The IP address of the user at the time the action took place.',
        examples: ['127.0.0.1'],
      }),
    ),
    user_agent: Type.Optional(
      Type.String({
        description: 'User agent string of the browser the user used when the action took place.',
        examples: [
          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_1) AppleWebKit/537.36 (KHTML,like Gecko) Chrome/78.0.3904.108 Safari/537.36',
        ],
      }),
    ),
    origin: Type.Optional(
      Type.String({
        description: 'Origin of the request when the action took place.',
        examples: ['https://directus.com'],
      }),
    ),
    collection: Type.Optional(
      Type.Union([Type.String(), CollectionsSchema], {
        description: 'Collection identifier in which the item resides.',
      }),
    ),
    item: Type.Optional(
      Type.String({
        description:
          'Unique identifier for the item the action applied to. This is always a string, even for integer primary keys.',
        examples: ['328'],
      }),
    ),
    comment: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'User comment. This will store the comments that show up in the right sidebar of the item edit page in the admin app.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Activity' },
)

export type Activity = Static<typeof ActivitySchema>

export const CommentsSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'Unique identifier for this single collection preset.',
        examples: ['81dfa7e0-56d2-471f-b96a-1cf8a62bdf28'],
      }),
    ),
    collection: Type.Optional(
      Type.Union([Type.String(), CollectionsSchema], {
        description: 'The collection of the item the Comment is created for.',
        examples: ['articles'],
      }),
    ),
    item: Type.Optional(
      Type.String({ description: 'The item the Comment is created for.', examples: ['123'] }),
    ),
    comment: Type.Optional(
      Type.String({
        description:
          'User comment. This will store the comments that show up in the right sidebar of the item edit page in the admin app.',
        examples: ['This is a comment'],
      }),
    ),
    date_created: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'When the Comment was created.',
          examples: ['2024-01-23T12:34:56Z'],
        }),
        Type.Null(),
      ]),
    ),
    date_updated: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'When the Comment was updated.',
          examples: ['2024-01-23T12:34:56Z'],
        }),
        Type.Null(),
      ]),
    ),
    user_created: Type.Optional(
      Type.Union([Type.String(), UsersSchema], {
        description: 'User that created the Comment.',
        examples: ['81dfa7e0-56d2-471f-b96a-1cf8a62bdf28'],
      }),
    ),
    user_updated: Type.Optional(
      Type.Union([Type.String(), UsersSchema], {
        description: 'User that updated the Comment.',
        examples: ['81dfa7e0-56d2-471f-b96a-1cf8a62bdf28'],
      }),
    ),
  },
  { ref: 'Comments' },
)

export type Comments = Static<typeof CommentsSchema>

export const DiffSchema = Type.Object(
  {
    hash: Type.Optional(Type.String()),
    diff: Type.Optional(
      Type.Object({
        collections: Type.Optional(
          Type.Array(
            Type.Object({
              collection: Type.Optional(Type.String()),
              diff: Type.Optional(Type.Array(Type.Object({}))),
            }),
          ),
        ),
        fields: Type.Optional(
          Type.Array(
            Type.Object({
              collection: Type.Optional(Type.String()),
              field: Type.Optional(Type.String()),
              diff: Type.Optional(Type.Array(Type.Object({}))),
            }),
          ),
        ),
        relations: Type.Optional(
          Type.Array(
            Type.Object({
              collection: Type.Optional(Type.String()),
              field: Type.Optional(Type.String()),
              related_collection: Type.Optional(Type.String()),
              diff: Type.Optional(Type.Array(Type.Object({}))),
            }),
          ),
        ),
      }),
    ),
  },
  { ref: 'Diff' },
)

export type Diff = Static<typeof DiffSchema>

export const ErrorSchema = Type.Object(
  { message: Type.String(), extensions: Type.Object({ code: Type.String() }) },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const ExtensionsSchema = Type.Object(
  {
    bundle: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Name of the bundle the extension is in.',
          examples: ['directus-extension-my-bundle'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Unique name of the extension.',
        examples: ['my-bundle-operation'],
      }),
    ),
    meta: Type.Optional(
      Type.Object(
        {
          enabled: Type.Optional(
            Type.Boolean({
              description: 'Whether or not the extension is enabled.',
              examples: [true],
            }),
          ),
        },
        {
          description:
            'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
        },
      ),
    ),
    schema: Type.Optional(
      Type.Object(
        {
          type: Type.Optional(
            Type.String({ description: 'Type of the extension.', examples: ['operation'] }),
          ),
          local: Type.Optional(
            Type.Boolean({
              description:
                'Whether the extension exists in the local extensions folder or is loaded from `node_modules``.',
              examples: [true],
            }),
          ),
        },
        { description: "Information about the installed extension. Can't be changed." },
      ),
    ),
  },
  { ref: 'Extensions' },
)

export type Extensions = Static<typeof ExtensionsSchema>

export const FieldsSchema = Type.Object(
  {
    collection: Type.Optional(
      Type.String({
        description: 'Unique name of the collection this field is in.',
        examples: ['about_us'],
      }),
    ),
    field: Type.Optional(
      Type.String({
        description: 'Unique name of the field. Field name is unique within the collection.',
        examples: ['id'],
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'Directus specific data type. Used to cast values in the API.',
        examples: ['integer'],
      }),
    ),
    schema: Type.Optional(
      Type.Object(
        {
          name: Type.Optional(
            Type.String({ description: 'The name of the field.', examples: ['title'] }),
          ),
          table: Type.Optional(
            Type.String({ description: 'The collection of the field.', examples: ['posts'] }),
          ),
          type: Type.Optional(
            Type.String({ description: 'The datatype of the field.', examples: ['string'] }),
          ),
          default_value: Type.Optional(
            Type.Union([
              Type.String({ description: 'The default value of the field.', examples: [null] }),
              Type.Null(),
            ]),
          ),
          max_length: Type.Optional(
            Type.Union([
              Type.Integer({ description: 'The max length of the field.', examples: [null] }),
              Type.Null(),
            ]),
          ),
          is_nullable: Type.Optional(
            Type.Boolean({ description: 'If the field is nullable.', examples: [false] }),
          ),
          is_primary_key: Type.Optional(
            Type.Boolean({ description: 'If the field is primary key.', examples: [false] }),
          ),
          has_auto_increment: Type.Optional(
            Type.Boolean({ description: 'If the field has auto increment.', examples: [false] }),
          ),
          foreign_key_column: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Related column from the foreign key constraint.',
                examples: [null],
              }),
              Type.Null(),
            ]),
          ),
          foreign_key_table: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Related table from the foreign key constraint.',
                examples: [null],
              }),
              Type.Null(),
            ]),
          ),
          comment: Type.Optional(
            Type.Union([
              Type.String({ description: 'Comment as saved in the database.', examples: [null] }),
              Type.Null(),
            ]),
          ),
          schema: Type.Optional(
            Type.String({ description: 'Database schema (pg only).', examples: ['public'] }),
          ),
          foreign_key_schema: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Related schema from the foreign key constraint (pg only).',
                examples: [null],
              }),
              Type.Null(),
            ]),
          ),
        },
        { description: 'The schema info.' },
      ),
    ),
    meta: Type.Optional(
      Type.Union([
        Type.Object(
          {
            id: Type.Optional(
              Type.Integer({
                description: 'Unique identifier for the field in the `directus_fields` collection.',
                examples: [3],
              }),
            ),
            collection: Type.Optional(
              Type.String({
                description: 'Unique name of the collection this field is in.',
                examples: ['posts'],
              }),
            ),
            field: Type.Optional(
              Type.String({
                description:
                  'Unique name of the field. Field name is unique within the collection.',
                examples: ['title'],
              }),
            ),
            special: Type.Optional(
              Type.Union([
                Type.Array(Type.String(), {
                  description: 'Transformation flags for field',
                  examples: [null],
                }),
                Type.Null(),
              ]),
            ),
            'system-interface': Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'What interface is used in the admin app to edit the value for this field.',
                  examples: ['primary-key'],
                }),
                Type.Null(),
              ]),
            ),
            options: Type.Optional(
              Type.Union([
                Type.Object(
                  {},
                  {
                    description:
                      "Options for the interface that's used. This format is based on the individual interface.",
                    examples: [null],
                  },
                ),
                Type.Null(),
              ]),
            ),
            display: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'What display is used in the admin app to display the value for this field.',
                  examples: [null],
                }),
                Type.Null(),
              ]),
            ),
            display_options: Type.Optional(
              Type.Union([
                Type.Object(
                  {},
                  {
                    description:
                      "Options for the display that's used. This format is based on the individual display.",
                    examples: [null],
                  },
                ),
                Type.Null(),
              ]),
            ),
            locked: Type.Optional(
              Type.Boolean({
                description:
                  'If the field can be altered by the end user. Most Directus system fields have this value set to `true`.',
                examples: [true],
              }),
            ),
            readonly: Type.Optional(
              Type.Boolean({
                description: 'Prevents the user from editing the value in the field.',
                examples: [false],
              }),
            ),
            hidden: Type.Optional(
              Type.Boolean({ description: 'If this field should be hidden.', examples: [true] }),
            ),
            sort: Type.Optional(
              Type.Union([
                Type.Integer({
                  description: 'Sort order of this field on the edit page of the admin app.',
                  examples: [1],
                }),
                Type.Null(),
              ]),
            ),
            width: Type.Optional(
              Type.Union([
                Type.Union(
                  [
                    Type.Literal('half'),
                    Type.Literal('half-left'),
                    Type.Literal('half-right'),
                    Type.Literal('full'),
                    Type.Literal('fill'),
                  ],
                  { description: 'Width of the field on the edit form.', examples: [null] },
                ),
                Type.Null(),
              ]),
            ),
            group: Type.Optional(
              Type.Union([
                Type.Integer({
                  description: 'What field group this field is part of.',
                  examples: [null],
                }),
                Type.Null(),
              ]),
            ),
            translations: Type.Optional(
              Type.Union([
                Type.Object(
                  {},
                  {
                    description:
                      'Key value pair of `<language>: <translation>` that allows the user to change the displayed name of the field in the admin app.',
                    examples: [null],
                  },
                ),
                Type.Null(),
              ]),
            ),
            note: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'A user provided note for the field. Will be rendered alongside the interface on the edit page.',
                  examples: [''],
                }),
                Type.Null(),
              ]),
            ),
          },
          { description: 'The meta info.' },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Fields' },
)

export type Fields = Static<typeof FieldsSchema>

export const FlowsSchema = Type.Cyclic(
  {
    OperationsSchema: Type.Object({
      id: Type.Optional(
        Type.String({
          description: 'Unique identifier for the operation.',
          examples: ['2f24211d-d928-469a-aea3-3c8f53d4e426'],
        }),
      ),
      name: Type.Optional(
        Type.String({ description: 'The name of the operation.', examples: ['Log to Console'] }),
      ),
      key: Type.Optional(
        Type.String({
          description: 'Key for the operation. Must be unique within a given flow.',
          examples: ['log_console'],
        }),
      ),
      type: Type.Optional(
        Type.String({
          description:
            'Type of operation. One of `log`, `mail`, `notification`, `create`, `read`, `request`, `sleep`, `transform`, `trigger`, `condition`, or any type of custom operation extensions.',
          examples: ['log'],
        }),
      ),
      options: Type.Optional(
        Type.Union([
          Type.Object(
            {},
            { description: 'Options depending on the type of the operation.', examples: [null] },
          ),
          Type.Null(),
        ]),
      ),
      position_x: Type.Optional(
        Type.Integer({
          description: 'Position of the operation on the X axis within the flow workspace.',
          examples: [12],
        }),
      ),
      position_y: Type.Optional(
        Type.Integer({
          description: 'Position of the operation on the Y axis within the flow workspace.',
          examples: [12],
        }),
      ),
      date_created: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'Timestamp in ISO8601 when the operation was created.',
            examples: ['2022-05-11T13:14:52Z'],
          }),
          Type.Null(),
        ]),
      ),
      user_created: Type.Optional(
        Type.Union([Type.String(), UsersSchema], {
          description: 'The user who created the operation.',
          examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
        }),
      ),
      resolve: Type.Optional(
        Type.Union([Type.String(), Type.Ref('OperationsSchema')], {
          description:
            'The operation triggered when the current operation succeeds (or `then` logic of a condition operation).',
          examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
        }),
      ),
      reject: Type.Optional(
        Type.Union([Type.String(), Type.Ref('OperationsSchema')], {
          description:
            'The operation triggered when the current operation fails (or `otherwise` logic of a condition operation).',
          examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
        }),
      ),
      operation: Type.Optional(
        Type.Union([Type.String(), Type.Ref('FlowsSchema')], {
          description: 'The flow containing this operation.',
          examples: ['92e82998-e421-412f-a513-13701e83e4ce'],
        }),
      ),
    }),
    FlowsSchema: Type.Object({
      id: Type.Optional(
        Type.String({
          description: 'Unique identifier for the flow.',
          examples: ['2f24211d-d928-469a-aea3-3c8f53d4e426'],
        }),
      ),
      name: Type.Optional(
        Type.String({ description: 'The name of the flow.', examples: ['Update Articles Flow'] }),
      ),
      icon: Type.Optional(
        Type.String({
          description: 'Icon displayed in the Admin App for the flow.',
          examples: ['bolt'],
        }),
      ),
      color: Type.Optional(
        Type.Union([
          Type.String({
            description: 'Color of the icon displayed in the Admin App for the flow.',
            examples: ['#112233'],
          }),
          Type.Null(),
        ]),
      ),
      note: Type.Optional(
        Type.String({
          description: 'Short description displayed in the Admin App.',
          examples: ['This flow is used to update articles periodically.'],
        }),
      ),
      status: Type.Optional(
        Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
          description: 'Current status of the flow.',
          examples: ['active'],
          default: 'active',
        }),
      ),
      trigger: Type.Optional(
        Type.String({
          description:
            'Type of trigger for the flow. One of `hook`, `webhook`, `operation`, `schedule`, `manual`.',
          examples: ['manual'],
        }),
      ),
      options: Type.Optional(
        Type.Union([
          Type.Object(
            {},
            { description: 'Options of the selected trigger for the flow.', examples: [null] },
          ),
          Type.Null(),
        ]),
      ),
      accountability: Type.Optional(
        Type.String({
          description:
            'The permission used during the flow. One of `$public`, `$trigger`, `$full`, or UUID of a role.',
          examples: ['$trigger'],
        }),
      ),
      date_created: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'Timestamp in ISO8601 when the flow was created.',
            examples: ['2022-05-11T13:14:52Z'],
          }),
          Type.Null(),
        ]),
      ),
      user_created: Type.Optional(
        Type.Union([Type.String(), UsersSchema], {
          description: 'The user who created the flow.',
          examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
        }),
      ),
      operation: Type.Optional(
        Type.Union([Type.String(), Type.Ref('OperationsSchema')], {
          description: 'UUID of the operation connected to the trigger in the flow.',
          examples: ['92e82998-e421-412f-a513-13701e83e4ce'],
        }),
      ),
      folder: Type.Optional(
        Type.Union([
          Type.Union([Type.String(), FoldersSchema], {
            description: 'The UUID of the folder containing the flow.',
            examples: ['0cf0e03d-4364-45df-b77b-ca61f61869d2'],
          }),
          Type.Null(),
        ]),
      ),
    }),
  },
  'FlowsSchema',
  { ref: 'Flows' },
)

export type Flows = Static<typeof FlowsSchema>

export const OperationsSchema = Type.Cyclic(
  {
    FlowsSchema: Type.Object({
      id: Type.Optional(
        Type.String({
          description: 'Unique identifier for the flow.',
          examples: ['2f24211d-d928-469a-aea3-3c8f53d4e426'],
        }),
      ),
      name: Type.Optional(
        Type.String({ description: 'The name of the flow.', examples: ['Update Articles Flow'] }),
      ),
      icon: Type.Optional(
        Type.String({
          description: 'Icon displayed in the Admin App for the flow.',
          examples: ['bolt'],
        }),
      ),
      color: Type.Optional(
        Type.Union([
          Type.String({
            description: 'Color of the icon displayed in the Admin App for the flow.',
            examples: ['#112233'],
          }),
          Type.Null(),
        ]),
      ),
      note: Type.Optional(
        Type.String({
          description: 'Short description displayed in the Admin App.',
          examples: ['This flow is used to update articles periodically.'],
        }),
      ),
      status: Type.Optional(
        Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
          description: 'Current status of the flow.',
          examples: ['active'],
          default: 'active',
        }),
      ),
      trigger: Type.Optional(
        Type.String({
          description:
            'Type of trigger for the flow. One of `hook`, `webhook`, `operation`, `schedule`, `manual`.',
          examples: ['manual'],
        }),
      ),
      options: Type.Optional(
        Type.Union([
          Type.Object(
            {},
            { description: 'Options of the selected trigger for the flow.', examples: [null] },
          ),
          Type.Null(),
        ]),
      ),
      accountability: Type.Optional(
        Type.String({
          description:
            'The permission used during the flow. One of `$public`, `$trigger`, `$full`, or UUID of a role.',
          examples: ['$trigger'],
        }),
      ),
      date_created: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'Timestamp in ISO8601 when the flow was created.',
            examples: ['2022-05-11T13:14:52Z'],
          }),
          Type.Null(),
        ]),
      ),
      user_created: Type.Optional(
        Type.Union([Type.String(), UsersSchema], {
          description: 'The user who created the flow.',
          examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
        }),
      ),
      operation: Type.Optional(
        Type.Union([Type.String(), Type.Ref('OperationsSchema')], {
          description: 'UUID of the operation connected to the trigger in the flow.',
          examples: ['92e82998-e421-412f-a513-13701e83e4ce'],
        }),
      ),
      folder: Type.Optional(
        Type.Union([
          Type.Union([Type.String(), FoldersSchema], {
            description: 'The UUID of the folder containing the flow.',
            examples: ['0cf0e03d-4364-45df-b77b-ca61f61869d2'],
          }),
          Type.Null(),
        ]),
      ),
    }),
    OperationsSchema: Type.Object({
      id: Type.Optional(
        Type.String({
          description: 'Unique identifier for the operation.',
          examples: ['2f24211d-d928-469a-aea3-3c8f53d4e426'],
        }),
      ),
      name: Type.Optional(
        Type.String({ description: 'The name of the operation.', examples: ['Log to Console'] }),
      ),
      key: Type.Optional(
        Type.String({
          description: 'Key for the operation. Must be unique within a given flow.',
          examples: ['log_console'],
        }),
      ),
      type: Type.Optional(
        Type.String({
          description:
            'Type of operation. One of `log`, `mail`, `notification`, `create`, `read`, `request`, `sleep`, `transform`, `trigger`, `condition`, or any type of custom operation extensions.',
          examples: ['log'],
        }),
      ),
      options: Type.Optional(
        Type.Union([
          Type.Object(
            {},
            { description: 'Options depending on the type of the operation.', examples: [null] },
          ),
          Type.Null(),
        ]),
      ),
      position_x: Type.Optional(
        Type.Integer({
          description: 'Position of the operation on the X axis within the flow workspace.',
          examples: [12],
        }),
      ),
      position_y: Type.Optional(
        Type.Integer({
          description: 'Position of the operation on the Y axis within the flow workspace.',
          examples: [12],
        }),
      ),
      date_created: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'Timestamp in ISO8601 when the operation was created.',
            examples: ['2022-05-11T13:14:52Z'],
          }),
          Type.Null(),
        ]),
      ),
      user_created: Type.Optional(
        Type.Union([Type.String(), UsersSchema], {
          description: 'The user who created the operation.',
          examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
        }),
      ),
      resolve: Type.Optional(
        Type.Union([Type.String(), Type.Ref('OperationsSchema')], {
          description:
            'The operation triggered when the current operation succeeds (or `then` logic of a condition operation).',
          examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
        }),
      ),
      reject: Type.Optional(
        Type.Union([Type.String(), Type.Ref('OperationsSchema')], {
          description:
            'The operation triggered when the current operation fails (or `otherwise` logic of a condition operation).',
          examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
        }),
      ),
      operation: Type.Optional(
        Type.Union([Type.String(), Type.Ref('FlowsSchema')], {
          description: 'The flow containing this operation.',
          examples: ['92e82998-e421-412f-a513-13701e83e4ce'],
        }),
      ),
    }),
  },
  'OperationsSchema',
  { ref: 'Operations' },
)

export type Operations = Static<typeof OperationsSchema>

export const ItemsSchema = Type.Object({}, { ref: 'Items' })

export type Items = Static<typeof ItemsSchema>

export const MetadataSchema = Type.Object(
  {
    total_count: Type.Optional(
      Type.Integer({
        description: "Returns the total item count of the collection you're querying.",
      }),
    ),
    filter_count: Type.Optional(
      Type.Integer({
        description:
          "Returns the item count of the collection you're querying, taking the current filter/search parameters into account.",
      }),
    ),
  },
  { ref: 'Metadata' },
)

export type Metadata = Static<typeof MetadataSchema>

export const PermissionsSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'Unique identifier for the permission.', examples: [1] }),
    ),
    role: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Unique identifier of the role this permission applies to.',
          examples: ['2f24211d-d928-469a-aea3-3c8f53d4e426'],
        }),
        Type.Null(),
      ]),
    ),
    collection: Type.Optional(
      Type.String({
        description: 'What collection this permission applies to.',
        examples: ['customers'],
      }),
    ),
    action: Type.Optional(
      Type.Union(
        [
          Type.Literal('create'),
          Type.Literal('read'),
          Type.Literal('update'),
          Type.Literal('delete'),
        ],
        { description: 'What action this permission applies to.', examples: ['create'] },
      ),
    ),
    permissions: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          { description: 'JSON structure containing the permissions checks for this permission.' },
        ),
        Type.Null(),
      ]),
    ),
    validation: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          { description: 'JSON structure containing the validation checks for this permission.' },
        ),
        Type.Null(),
      ]),
    ),
    presets: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          { description: 'JSON structure containing the preset value for created/updated items.' },
        ),
        Type.Null(),
      ]),
    ),
    fields: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'CSV of fields that the user is allowed to interact with.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Permissions' },
)

export type Permissions = Static<typeof PermissionsSchema>

export const PresetsSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'Unique identifier for this single collection preset.',
        examples: [155],
      }),
    ),
    bookmark: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Name for the bookmark. If this is set, the preset will be considered a bookmark.',
        }),
        Type.Null(),
      ]),
    ),
    user: Type.Optional(
      Type.Union([
        Type.Union([Type.String(), UsersSchema], {
          description: 'The unique identifier of the user to whom this collection preset applies.',
          examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
        }),
        Type.Null(),
      ]),
    ),
    role: Type.Optional(
      Type.Union([
        Type.Union([Type.String(), RolesSchema], {
          description:
            'The unique identifier of a role in the platform. If `user` is null, this will be used to apply the collection preset or bookmark for all users in the role.',
          examples: ['50419801-0f30-8644-2b3c-9bc2d980d0a0'],
        }),
        Type.Null(),
      ]),
    ),
    collection: Type.Optional(
      Type.Union([Type.String(), CollectionsSchema], {
        description: 'What collection this collection preset is used for.',
        examples: ['articles'],
      }),
    ),
    search: Type.Optional(Type.Union([Type.String({ description: 'Search query.' }), Type.Null()])),
    filters: Type.Optional(
      Type.Union([
        Type.Array(Type.Object({}), {
          description: 'The filters that the user applied.',
          examples: [
            [
              {
                key: '7RwVrquB5dPmfbrI1rcWy',
                field: 'title',
                operator: 'contains',
                value: 'Hello',
              },
            ],
          ],
        }),
        Type.Null(),
      ]),
    ),
    layout: Type.Optional(
      Type.String({ description: 'Key of the layout that is used.', examples: [null] }),
    ),
    layout_query: Type.Optional(
      Type.Union([
        Type.Any({
          description:
            "Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
          examples: [{ cards: { sort: '-published_on' } }],
        }),
        Type.Null(),
      ]),
    ),
    layout_options: Type.Optional(
      Type.Union([
        Type.Any({
          description: 'Options of the views. The properties in here are controlled by the layout.',
          examples: [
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
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Presets' },
)

export type Presets = Static<typeof PresetsSchema>

export const QuerySchema = Type.Object(
  {
    fields: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Control what fields are returned in the response. Supports dot notation for related fields, wildcards (`*`, `*.*`), Many-to-Any (M2A) collection-scoping (`field:collection.field`), and field functions (`year(date_published)`).\n',
        examples: [['title', 'author.name', '*.*']],
      }),
    ),
    filter: Type.Optional(
      Type.Object(
        {},
        {
          description: 'Select items in the collection that match the given filter conditions.',
          examples: [{ title: { _eq: 'Hello' } }],
        },
      ),
    ),
    search: Type.Optional(
      Type.String({
        description:
          'Filter by items that contain the given search query. Matches case-insensitively against `string`/`text` fields; relational fields are not searched. If the value parses as a number or UUID, numeric and UUID fields are also matched exactly.\n',
      }),
    ),
    sort: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'How to sort the returned items. Prefix a field with `-` for descending order. Supports dot notation for related fields and field functions (`year(date_created)`).\n',
        examples: [['-date_created']],
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        minimum: -1,
        description:
          'Set the maximum number of items that will be returned. Defaults to 100. `-1` returns all items.\n',
        examples: [50],
      }),
    ),
    offset: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'How many items to skip when fetching data. Can be used for pagination. Overridden by `page` if both are provided.\n',
        examples: [100],
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'An alternative to `offset`. Pages through results in `limit`-sized increments starting at page `1`. Overrides `offset` if both are provided.\n',
        examples: [2],
      }),
    ),
    meta: Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Array(Type.Union([Type.Literal('total_count'), Type.Literal('filter_count')])),
        ],
        {
          description:
            'What metadata to return. `*` is shorthand for both `total_count` and `filter_count`.\n',
          examples: ['*'],
        },
      ),
    ),
    aggregate: Type.Optional(
      Type.Object(
        {
          count: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
          countDistinct: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
          sum: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
          sumDistinct: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
          avg: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
          avgDistinct: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
          min: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
          max: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
        },
        {
          description:
            'Perform calculations on a set of values. Each key is an aggregate function name, and each value is the field(s) to apply it to. `count` also accepts `*` to count all items regardless of field.\n',
          examples: [{ count: ['*'] }],
        },
      ),
    ),
    groupBy: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Group the returned items by the given field(s).',
        examples: [['status']],
      }),
    ),
    deep: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Set any other query parameter, except `fields` and `deep` itself, on a nested relational dataset.',
          examples: [{ related_articles: { _limit: 3 } }],
        },
      ),
    ),
    alias: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Rename fields on the fly, so the same field can be requested multiple times under different paths, filters, or aggregations. The alias must reference a same-collection field or field function; it cannot contain a period.\n',
          examples: [{ author_name: 'author.name' }],
        },
      ),
    ),
    export: Type.Optional(
      Type.Union(
        [
          Type.Literal('csv'),
          Type.Literal('csv_utf8'),
          Type.Literal('json'),
          Type.Literal('xml'),
          Type.Literal('yaml'),
        ],
        { description: 'Saves the API response to a file.' },
      ),
    ),
    version: Type.Optional(
      Type.String({
        description:
          'Retrieve an item\'s state from a specific Content Version. The value corresponds to the "key" of the Content Version.\n',
        examples: ['site-redesign-2027'],
      }),
    ),
    versionRaw: Type.Optional(
      Type.Boolean({
        description:
          'When used with `version`, returns the raw revision data instead of the merged item data.',
        default: false,
      }),
    ),
    backlink: Type.Optional(
      Type.Boolean({
        description:
          'Toggle whether reverse-relational fields are included when expanding a `*.*` wildcard. Explicitly specified field names are not affected.\n',
        default: true,
      }),
    ),
  },
  { ref: 'Query' },
)

export type Query = Static<typeof QuerySchema>

export const RelationsSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'Unique identifier for the relation.', examples: [1] }),
    ),
    many_collection: Type.Optional(
      Type.String({
        description: 'Collection that has the field that holds the foreign key.',
        examples: ['directus_activity'],
      }),
    ),
    many_field: Type.Optional(
      Type.String({
        description: 'Foreign key. Field that holds the primary key of the related collection.',
        examples: ['user'],
      }),
    ),
    many_primary: Type.Optional(
      Type.String({
        description: 'The primary key field of the current collection.',
        examples: ['id'],
      }),
    ),
    one_collection: Type.Optional(
      Type.String({
        description: 'Collection on the _one_ side of the relationship.',
        examples: ['directus_users'],
      }),
    ),
    one_field: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Alias column that serves as the _one_ side of the relationship.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    one_primary: Type.Optional(
      Type.String({
        description: 'The primary key field of the related collection.',
        examples: ['id'],
      }),
    ),
    junction_field: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Field on the junction table that holds the many field of the related relation.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Relations' },
)

export type Relations = Static<typeof RelationsSchema>

export const VersionsSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'Primary key of the Content Version.',
        examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
      }),
    ),
    key: Type.Optional(
      Type.String({
        description:
          'Key of the Content Version, used as the value for the "version" query parameter.',
        examples: ['draft'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Descriptive name of the Content Version.',
        examples: ['My Draft'],
      }),
    ),
    collection: Type.Optional(
      Type.Union([Type.String(), CollectionsSchema], {
        description: 'Name of the collection the Content Version is created on.',
        examples: ['articles'],
      }),
    ),
    item: Type.Optional(
      Type.String({
        description: 'The item the Content Version is created on.',
        examples: ['168'],
      }),
    ),
    date_created: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'When the Content Version was created.',
          examples: ['2022-05-11T13:14:52Z'],
        }),
        Type.Null(),
      ]),
    ),
    date_updated: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'When the Content Version was last updated.',
          examples: ['2022-05-11T13:14:53Z'],
        }),
        Type.Null(),
      ]),
    ),
    user_created: Type.Optional(
      Type.Union([Type.String(), UsersSchema], {
        description: 'User that created the Content Version.',
        examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
      }),
    ),
    user_updated: Type.Optional(
      Type.Union([Type.String(), UsersSchema], {
        description: 'User that last updated the Content Version.',
        examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
      }),
    ),
    delta: Type.Optional(
      Type.Object(
        {},
        {
          description: 'The current changes compared to the main version of the item.',
          examples: [{ my_field: 'Updated Value' }],
        },
      ),
    ),
  },
  { ref: 'Versions' },
)

export type Versions = Static<typeof VersionsSchema>

export const RevisionsSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'Unique identifier for the revision.', examples: [1] }),
    ),
    activity: Type.Optional(
      Type.Union([Type.Integer(), ActivitySchema], {
        description: 'Unique identifier for the activity record.',
        examples: [2],
      }),
    ),
    collection: Type.Optional(
      Type.Union([Type.String(), CollectionsSchema], {
        description: 'Collection of the updated item.',
        examples: ['articles'],
      }),
    ),
    item: Type.Optional(
      Type.String({ description: 'Primary key of updated item.', examples: ['168'] }),
    ),
    data: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description: 'Copy of item state at time of update.',
            examples: [
              {
                author: 1,
                body: 'This is my first post',
                featured_image: 15,
                id: '168',
                title: 'Hello, World!',
              },
            ],
          },
        ),
        Type.Null(),
      ]),
    ),
    delta: Type.Optional(
      Type.Object(
        {},
        {
          description: 'Changes between the previous and the current revision.',
          examples: [{ title: 'Hello, World!' }],
        },
      ),
    ),
    parent: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'If the current item was updated relationally, this is the id of the parent revision record',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    version: Type.Optional(
      Type.Union([Type.String(), VersionsSchema], {
        description: 'Associated version of this revision.',
        examples: ['draft'],
      }),
    ),
  },
  { ref: 'Revisions' },
)

export type Revisions = Static<typeof RevisionsSchema>

export const SchemaSchema = Type.Object(
  {
    version: Type.Optional(Type.Integer({ examples: [1] })),
    directus: Type.Optional(Type.String()),
    vendor: Type.Optional(Type.String()),
    collections: Type.Optional(Type.Array(CollectionsSchema)),
    fields: Type.Optional(Type.Array(FieldsSchema)),
    relations: Type.Optional(Type.Array(RelationsSchema)),
  },
  { ref: 'Schema' },
)

export type Schema = Static<typeof SchemaSchema>

export const SettingsSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'Unique identifier for the setting.', examples: [1] }),
    ),
    project_name: Type.Optional(
      Type.String({ description: 'The name of the project.', examples: ['Directus'] }),
    ),
    project_url: Type.Optional(
      Type.Union([
        Type.String({ description: 'The url of the project.', examples: [null] }),
        Type.Null(),
      ]),
    ),
    project_color: Type.Optional(
      Type.Union([
        Type.String({ description: 'The brand color of the project.', examples: [null] }),
        Type.Null(),
      ]),
    ),
    project_logo: Type.Optional(
      Type.Union([
        Type.String({ description: 'The logo of the project.', examples: [null] }),
        Type.Null(),
      ]),
    ),
    public_foreground: Type.Optional(
      Type.Union([
        Type.String({ description: 'The foreground of the project.', examples: [null] }),
        Type.Null(),
      ]),
    ),
    public_background: Type.Optional(
      Type.Union([
        Type.Object(
          { id: Type.Optional(Type.String()), type: Type.Optional(Type.String()) },
          { description: 'The background of the project.', examples: [null] },
        ),
        Type.Null(),
      ]),
    ),
    public_note: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Note rendered on the public pages of the app.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    auth_login_attempts: Type.Optional(
      Type.Integer({
        description:
          "Allowed authentication login attempts before the user's status is set to blocked.",
        examples: [25],
      }),
    ),
    auth_password_policy: Type.Optional(
      Type.Union([Type.String({ description: 'Authentication password policy.' }), Type.Null()]),
    ),
    storage_default_folder: Type.Optional(
      Type.String({ format: 'uuid', description: 'Default folder to place files' }),
    ),
    default_exports_folder: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Default folder to place exported files' }),
        Type.Null(),
      ]),
    ),
    storage_asset_transform: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('all'), Type.Literal('none'), Type.Literal('presets')], {
          description: 'What transformations are allowed in the assets endpoint.',
          examples: ['all'],
        }),
        Type.Null(),
      ]),
    ),
    storage_asset_presets: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object({
            key: Type.Optional(
              Type.String({ description: 'Key for the asset. Used in the assets endpoint.' }),
            ),
            fit: Type.Optional(
              Type.Union(
                [
                  Type.Literal('cover'),
                  Type.Literal('contain'),
                  Type.Literal('inside'),
                  Type.Literal('outside'),
                ],
                {
                  description:
                    'Whether to crop the thumbnail to match the size, or maintain the aspect ratio.',
                },
              ),
            ),
            width: Type.Optional(Type.Integer({ description: 'Width of the thumbnail.' })),
            height: Type.Optional(Type.Integer({ description: 'Height of the thumbnail.' })),
            withoutEnlargement: Type.Optional(Type.Boolean({ description: 'No image upscale' })),
            quality: Type.Optional(
              Type.Integer({ description: 'Quality of the compression used.' }),
            ),
            format: Type.Optional(
              Type.Union(
                [
                  Type.Literal(''),
                  Type.Literal('jpeg'),
                  Type.Literal('png'),
                  Type.Literal('webp'),
                  Type.Literal('tiff'),
                  Type.Literal('avif'),
                ],
                { description: 'Reformat output image' },
              ),
            ),
            transforms: Type.Optional(
              Type.Union([
                Type.Array(
                  Type.Object({
                    method: Type.Optional(Type.String({ description: 'The Sharp method name' })),
                    arguments: Type.Optional(
                      Type.Union([
                        Type.Array(
                          Type.Object({
                            argument: Type.Optional(
                              Type.String({
                                description: 'A JSON representation of the argument value',
                              }),
                            ),
                          }),
                          { description: 'A list of arguments to pass to the Sharp method' },
                        ),
                        Type.Null(),
                      ]),
                    ),
                  }),
                  { description: 'Additional transformations to apply' },
                ),
                Type.Null(),
              ]),
            ),
          }),
          { description: 'Array of allowed', examples: [null] },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Settings' },
)

export type Settings = Static<typeof SettingsSchema>

export const IdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const UUIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
)
export const CollectionParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const BacklinkParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'true',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const ExportParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('csv'),
      Type.Literal('csv_utf8'),
      Type.Literal('json'),
      Type.Literal('xml'),
      Type.Literal('yaml'),
    ]),
  ),
)
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const GroupByParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
        (value) => Number(value) >= -1,
        () => 'must be >= -1',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const MetaParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.String(),
      Type.Array(Type.Union([Type.Literal('total_count'), Type.Literal('filter_count')])),
    ]),
  ),
)
export const OffsetParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
        (value) => Number(value) >= 0,
        () => 'must be >= 0',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const PageParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
        (value) => Number(value) >= 0,
        () => 'must be >= 0',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const SearchParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SortParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const VersionParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const VersionRawParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)

export const KeyAuthSecurityScheme = { type: 'apiKey', in: 'query', name: 'access_token' }
export const AuthSecurityScheme = { type: 'apiKey', in: 'header', name: 'Authorization' }

export const BadRequestErrorResponse = {
  description: 'Error: Bad request.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ errors: Type.Optional(Type.Array(ErrorSchema)) })),
      ),
    },
  },
}
export const ForbiddenErrorResponse = {
  description: 'Error: Forbidden.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ errors: Type.Optional(Type.Array(ErrorSchema)) })),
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
        toStandardSchemaV1(Type.Object({ errors: Type.Optional(Type.Array(ErrorSchema)) })),
      ),
    },
  },
}
export const RedirectResponseResponse = {
  description: 'Redirect to another location',
  headers: {
    Location: {
      description: 'URL the client is redirected to.',
      schema: resolver(toStandardSchemaV1(Type.String({ format: 'uri' }))),
    },
  },
}
export const TooManyRequestsErrorResponse = {
  description: 'Error: Too many requests.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ errors: Type.Optional(Type.Array(ErrorSchema)) })),
      ),
    },
  },
}
export const UnauthorizedErrorResponse = {
  description: 'Error: Unauthorized request.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ errors: Type.Optional(Type.Array(ErrorSchema)) })),
      ),
    },
  },
}
