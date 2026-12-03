import { t } from 'elysia'

export const FoldersSchema = t.Recursive((Self) =>
  t.Object({
    id: t.Optional(
      t.String({
        example: '0cf0e03d-4364-45df-b77b-ca61f61869d2',
        description: 'Unique identifier for the folder.',
      }),
    ),
    name: t.Optional(t.String({ example: 'New York', description: 'Name of the folder.' })),
    parent: t.Optional(
      t.Union([
        t.Union([t.String(), Self], {
          example: null,
          description: 'Unique identifier of the parent folder. This allows for nested folders.',
        }),
        t.Null(),
      ]),
    ),
    type: t.Optional(
      t.UnionEnum(['files', 'flows'], {
        example: 'files',
        description: 'The type of folder. One of `files` (file library) or `flows`.',
        default: 'files',
      }),
    ),
  }),
)

export const RolesSchema = t.Object({
  id: t.Optional(
    t.String({
      example: '2f24211d-d928-469a-aea3-3c8f53d4e426',
      description: 'Unique identifier for the role.',
    }),
  ),
  name: t.Optional(t.String({ example: 'Administrator', description: 'Name of the role.' })),
  icon: t.Optional(t.String({ example: 'verified_user', description: "The role's icon." })),
  description: t.Optional(
    t.Union([
      t.String({
        example: 'Admins have access to all managed data within the system by default',
        description: 'Description of the role.',
      }),
      t.Null(),
    ]),
  ),
  ip_access: t.Optional(
    t.Array(t.String(), {
      example: [],
      description:
        'Array of IP addresses that are allowed to connect to the API as a user of this role.',
    }),
  ),
  enforce_tfa: t.Optional(
    t.Boolean({ example: false, description: 'Whether or not this role enforces the use of 2FA.' }),
  ),
  admin_access: t.Optional(
    t.Boolean({ example: false, description: 'Admin role. If true, skips all permission checks.' }),
  ),
  app_access: t.Optional(
    t.Boolean({ example: true, description: 'The users in the role are allowed to use the app.' }),
  ),
})

export const FilesSchema = t.Recursive((Self) =>
  t.Object({
    id: t.Optional(
      t.String({
        example: '8cbb43fe-4cdf-4991-8352-c461779cec02',
        description: 'Unique identifier for the file.',
      }),
    ),
    storage: t.Optional(
      t.String({
        example: 'local',
        description:
          'Where the file is stored. Either `local` for the local filesystem or the name of the storage adapter (for example `s3`).',
      }),
    ),
    filename_disk: t.Optional(
      t.String({
        example: 'a88c3b72-ac58-5436-a4ec-b2858531333a.jpg',
        description:
          'Name of the file on disk. By default, Directus uses a random hash for the filename.',
      }),
    ),
    filename_download: t.Optional(
      t.String({
        example: 'avatar.jpg',
        description: "How you want to the file to be named when it's being downloaded.",
      }),
    ),
    title: t.Optional(
      t.String({
        example: 'User Avatar',
        description:
          'Title for the file. Is extracted from the filename on upload, but can be edited by the user.',
      }),
    ),
    type: t.Optional(t.String({ example: 'image/jpeg', description: 'MIME type of the file.' })),
    folder: t.Optional(
      t.Union([
        t.Union([t.String(), FoldersSchema], {
          example: null,
          description: 'Virtual folder where this file resides in.',
        }),
        t.Null(),
      ]),
    ),
    created_on: t.Optional(
      t.Date({ example: '2019-12-03T00:10:15+00:00', description: 'When the file was created.' }),
    ),
    uploaded_by: t.Optional(
      t.Union(
        [
          t.String(),
          t.Object({
            id: t.Optional(
              t.String({
                example: '63716273-0f29-4648-8a2a-2af2948f6f78',
                description: 'Unique identifier for the user.',
              }),
            ),
            first_name: t.Optional(
              t.String({ example: 'Admin', description: 'First name of the user.' }),
            ),
            last_name: t.Optional(
              t.String({ example: 'User', description: 'Last name of the user.' }),
            ),
            email: t.Optional(
              t.String({
                format: 'email',
                example: 'admin@example.com',
                description: 'Unique email address for the user.',
              }),
            ),
            password: t.Optional(t.String({ description: 'Password of the user.' })),
            location: t.Optional(
              t.Union([t.String({ example: null, description: "The user's location." }), t.Null()]),
            ),
            title: t.Optional(
              t.Union([t.String({ example: null, description: "The user's title." }), t.Null()]),
            ),
            description: t.Optional(
              t.Union([
                t.String({ example: null, description: "The user's description." }),
                t.Null(),
              ]),
            ),
            tags: t.Optional(
              t.Union([
                t.Array(t.String(), { example: null, description: "The user's tags." }),
                t.Null(),
              ]),
            ),
            avatar: t.Optional(
              t.Union([
                t.Union([t.String(), Self], { example: null, description: "The user's avatar." }),
                t.Null(),
              ]),
            ),
            language: t.Optional(
              t.String({ example: 'en-US', description: "The user's language used in Directus." }),
            ),
            theme: t.Optional(
              t.UnionEnum(['light', 'dark', 'auto'], {
                example: 'auto',
                description: 'What theme the user is using.',
                default: undefined,
              }),
            ),
            tfa_secret: t.Optional(
              t.Union([
                t.String({
                  example: null,
                  description: "The 2FA secret string that's used to generate one time passwords.",
                }),
                t.Null(),
              ]),
            ),
            status: t.Optional(
              t.UnionEnum(['active', 'invited', 'draft', 'suspended', 'deleted'], {
                example: 'active',
                description: 'Status of the user.',
                default: undefined,
              }),
            ),
            role: t.Optional(
              t.Union([t.String(), RolesSchema], {
                example: '2f24211d-d928-469a-aea3-3c8f53d4e426',
                description: 'Unique identifier of the role of this user.',
              }),
            ),
            token: t.Optional(
              t.Union([t.String({ description: 'Static token for the user.' }), t.Null()]),
            ),
            last_access: t.Optional(
              t.Union([
                t.Date({
                  example: '2020-05-31T14:32:37Z',
                  description: 'When this user used the API last.',
                }),
                t.Null(),
              ]),
            ),
            last_page: t.Optional(
              t.Union([
                t.String({
                  example: '/my-project/settings/collections/a',
                  description: 'Last page that the user was on.',
                }),
                t.Null(),
              ]),
            ),
          }),
        ],
        { example: '63716273-0f29-4648-8a2a-2af2948f6f78', description: 'Who uploaded the file.' },
      ),
    ),
    uploaded_on: t.Optional(
      t.Date({
        example: '2019-12-03T00:10:15+00:00',
        description: 'When the file was last uploaded/replaced.',
      }),
    ),
    charset: t.Optional(
      t.Union([
        t.String({ example: 'binary', description: 'Character set of the file.' }),
        t.Null(),
      ]),
    ),
    filesize: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 137862,
        description: 'Size of the file in bytes.',
      }),
    ),
    width: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 800,
          description: 'Width of the file in pixels. Only applies to images.',
        }),
        t.Null(),
      ]),
    ),
    height: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 838,
          description: 'Height of the file in pixels. Only applies to images.',
        }),
        t.Null(),
      ]),
    ),
    duration: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 0,
          description: 'Duration of the file in seconds. Only applies to audio and video.',
        }),
        t.Null(),
      ]),
    ),
    embed: t.Optional(
      t.Union([
        t.String({ example: null, description: 'Where the file was embedded from.' }),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.Union([t.String({ description: 'Description for the file.' }), t.Null()]),
    ),
    location: t.Optional(
      t.Union([
        t.String({
          description:
            'Where the file was created. Is automatically populated based on Exif data for images.',
        }),
        t.Null(),
      ]),
    ),
    tags: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Tags for the file. Is automatically populated based on Exif data for images.',
        }),
        t.Null(),
      ]),
    ),
    metadata: t.Optional(
      t.Union([
        t.Object({}, { description: 'IPTC, Exif, and ICC metadata extracted from file' }),
        t.Null(),
      ]),
    ),
  }),
)

export const UsersSchema = t.Object({
  id: t.Optional(
    t.String({
      example: '63716273-0f29-4648-8a2a-2af2948f6f78',
      description: 'Unique identifier for the user.',
    }),
  ),
  first_name: t.Optional(t.String({ example: 'Admin', description: 'First name of the user.' })),
  last_name: t.Optional(t.String({ example: 'User', description: 'Last name of the user.' })),
  email: t.Optional(
    t.String({
      format: 'email',
      example: 'admin@example.com',
      description: 'Unique email address for the user.',
    }),
  ),
  password: t.Optional(t.String({ description: 'Password of the user.' })),
  location: t.Optional(
    t.Union([t.String({ example: null, description: "The user's location." }), t.Null()]),
  ),
  title: t.Optional(
    t.Union([t.String({ example: null, description: "The user's title." }), t.Null()]),
  ),
  description: t.Optional(
    t.Union([t.String({ example: null, description: "The user's description." }), t.Null()]),
  ),
  tags: t.Optional(
    t.Union([t.Array(t.String(), { example: null, description: "The user's tags." }), t.Null()]),
  ),
  avatar: t.Optional(
    t.Union([
      t.Union([t.String(), FilesSchema], { example: null, description: "The user's avatar." }),
      t.Null(),
    ]),
  ),
  language: t.Optional(
    t.String({ example: 'en-US', description: "The user's language used in Directus." }),
  ),
  theme: t.Optional(
    t.UnionEnum(['light', 'dark', 'auto'], {
      example: 'auto',
      description: 'What theme the user is using.',
      default: undefined,
    }),
  ),
  tfa_secret: t.Optional(
    t.Union([
      t.String({
        example: null,
        description: "The 2FA secret string that's used to generate one time passwords.",
      }),
      t.Null(),
    ]),
  ),
  status: t.Optional(
    t.UnionEnum(['active', 'invited', 'draft', 'suspended', 'deleted'], {
      example: 'active',
      description: 'Status of the user.',
      default: undefined,
    }),
  ),
  role: t.Optional(
    t.Union([t.String(), RolesSchema], {
      example: '2f24211d-d928-469a-aea3-3c8f53d4e426',
      description: 'Unique identifier of the role of this user.',
    }),
  ),
  token: t.Optional(t.Union([t.String({ description: 'Static token for the user.' }), t.Null()])),
  last_access: t.Optional(
    t.Union([
      t.Date({ example: '2020-05-31T14:32:37Z', description: 'When this user used the API last.' }),
      t.Null(),
    ]),
  ),
  last_page: t.Optional(
    t.Union([
      t.String({
        example: '/my-project/settings/collections/a',
        description: 'Last page that the user was on.',
      }),
      t.Null(),
    ]),
  ),
})

export const CollectionsSchema = t.Object({
  collection: t.Optional(t.String({ example: 'customers', description: 'The collection key.' })),
  meta: t.Optional(
    t.Union([
      t.Object(
        {
          collection: t.Optional(
            t.String({ example: 'customers', description: 'The collection key.' }),
          ),
          icon: t.Optional(
            t.Union([
              t.String({
                example: 'people',
                description:
                  "Name of a Google Material Design Icon that's assigned to this collection.",
              }),
              t.Null(),
            ]),
          ),
          color: t.Optional(
            t.Union([
              t.String({
                example: '#6644ff',
                description: 'Choose an accent color for this collection.',
              }),
              t.Null(),
            ]),
          ),
          note: t.Optional(
            t.Union([
              t.String({ example: null, description: 'A note describing the collection.' }),
              t.Null(),
            ]),
          ),
          display_template: t.Optional(
            t.Union([
              t.String({
                example: null,
                description:
                  'Text representation of how items from this collection are shown across the system.',
              }),
              t.Null(),
            ]),
          ),
          hidden: t.Optional(
            t.Boolean({
              example: false,
              description:
                'Whether or not the collection is hidden from the navigation in the admin app.',
            }),
          ),
          singleton: t.Optional(
            t.Boolean({
              example: false,
              description: 'Whether or not the collection is treated as a single object.',
            }),
          ),
          translations: t.Optional(
            t.Union([
              t.String({
                example: null,
                description:
                  "Key value pairs of how to show this collection's name in different languages in the admin app.",
              }),
              t.Null(),
            ]),
          ),
          versioning: t.Optional(
            t.Boolean({
              example: false,
              description: 'Whether or not Content Versioning is enabled for this collection.',
            }),
          ),
          archive_field: t.Optional(
            t.Union([
              t.String({ example: null, description: 'What field holds the archive value.' }),
              t.Null(),
            ]),
          ),
          archive_app_filter: t.Optional(
            t.Union([
              t.String({ example: null, description: 'What value to use for "archived" items.' }),
              t.Null(),
            ]),
          ),
          archive_value: t.Optional(
            t.Union([
              t.String({ example: null, description: 'What value to use to "unarchive" items.' }),
              t.Null(),
            ]),
          ),
          unarchive_value: t.Optional(
            t.Union([
              t.String({
                example: null,
                description: 'Whether or not to show the "archived" filter.',
              }),
              t.Null(),
            ]),
          ),
          sort_field: t.Optional(
            t.Union([
              t.String({ example: null, description: 'The sort field in the collection.' }),
              t.Null(),
            ]),
          ),
        },
        { example: null, description: 'Metadata of the collection.' },
      ),
      t.Null(),
    ]),
  ),
  schema: t.Optional(
    t.Object({
      name: t.Optional(t.String({ example: 'customers', description: 'The collection key.' })),
      schema: t.Optional(
        t.String({ example: 'public', description: 'Database schema (pg only).' }),
      ),
      comment: t.Optional(
        t.Union([
          t.String({ example: null, description: 'Comment as saved in the database.' }),
          t.Null(),
        ]),
      ),
    }),
  ),
})

export const ActivitySchema = t.Object({
  id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description: 'Unique identifier for the object.',
    }),
  ),
  action: t.Optional(
    t.UnionEnum(['create', 'update', 'delete', 'login'], {
      example: 'update',
      description: 'Action that was performed.',
      default: undefined,
    }),
  ),
  user: t.Optional(
    t.Union([
      t.Union([t.String(), UsersSchema], { description: 'The user who performed this action.' }),
      t.Null(),
    ]),
  ),
  timestamp: t.Optional(
    t.Date({ example: '2019-12-05T22:52:09Z', description: 'When the action happened.' }),
  ),
  ip: t.Optional(t.String({ format: 'ipv4' })),
  user_agent: t.Optional(
    t.String({
      example:
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_1) AppleWebKit/537.36 (KHTML,like Gecko) Chrome/78.0.3904.108 Safari/537.36',
      description: 'User agent string of the browser the user used when the action took place.',
    }),
  ),
  origin: t.Optional(
    t.String({
      example: 'https://directus.com',
      description: 'Origin of the request when the action took place.',
    }),
  ),
  collection: t.Optional(
    t.Union([t.String(), CollectionsSchema], {
      description: 'Collection identifier in which the item resides.',
    }),
  ),
  item: t.Optional(
    t.String({
      example: '328',
      description:
        'Unique identifier for the item the action applied to. This is always a string, even for integer primary keys.',
    }),
  ),
  comment: t.Optional(
    t.Union([
      t.String({
        example: null,
        description:
          'User comment. This will store the comments that show up in the right sidebar of the item edit page in the admin app.',
      }),
      t.Null(),
    ]),
  ),
})

export const CommentsSchema = t.Object({
  id: t.Optional(
    t.String({
      example: '81dfa7e0-56d2-471f-b96a-1cf8a62bdf28',
      description: 'Unique identifier for this single collection preset.',
    }),
  ),
  collection: t.Optional(
    t.Union([t.String(), CollectionsSchema], {
      example: 'articles',
      description: 'The collection of the item the Comment is created for.',
    }),
  ),
  item: t.Optional(
    t.String({ example: '123', description: 'The item the Comment is created for.' }),
  ),
  comment: t.Optional(
    t.String({
      example: 'This is a comment',
      description:
        'User comment. This will store the comments that show up in the right sidebar of the item edit page in the admin app.',
    }),
  ),
  date_created: t.Optional(
    t.Union([
      t.Date({ example: '2024-01-23T12:34:56Z', description: 'When the Comment was created.' }),
      t.Null(),
    ]),
  ),
  date_updated: t.Optional(
    t.Union([
      t.Date({ example: '2024-01-23T12:34:56Z', description: 'When the Comment was updated.' }),
      t.Null(),
    ]),
  ),
  user_created: t.Optional(
    t.Union([t.String(), UsersSchema], {
      example: '81dfa7e0-56d2-471f-b96a-1cf8a62bdf28',
      description: 'User that created the Comment.',
    }),
  ),
  user_updated: t.Optional(
    t.Union([t.String(), UsersSchema], {
      example: '81dfa7e0-56d2-471f-b96a-1cf8a62bdf28',
      description: 'User that updated the Comment.',
    }),
  ),
})

export const DiffSchema = t.Object({
  hash: t.Optional(t.String()),
  diff: t.Optional(
    t.Object({
      collections: t.Optional(
        t.Array(
          t.Object({ collection: t.Optional(t.String()), diff: t.Optional(t.Array(t.Object({}))) }),
        ),
      ),
      fields: t.Optional(
        t.Array(
          t.Object({
            collection: t.Optional(t.String()),
            field: t.Optional(t.String()),
            diff: t.Optional(t.Array(t.Object({}))),
          }),
        ),
      ),
      relations: t.Optional(
        t.Array(
          t.Object({
            collection: t.Optional(t.String()),
            field: t.Optional(t.String()),
            related_collection: t.Optional(t.String()),
            diff: t.Optional(t.Array(t.Object({}))),
          }),
        ),
      ),
    }),
  ),
})

export const ErrorSchema = t.Object({
  message: t.String(),
  extensions: t.Object({ code: t.String() }),
})

export const ExtensionsSchema = t.Object({
  bundle: t.Optional(
    t.Union([
      t.String({
        example: 'directus-extension-my-bundle',
        description: 'Name of the bundle the extension is in.',
      }),
      t.Null(),
    ]),
  ),
  name: t.Optional(
    t.String({ example: 'my-bundle-operation', description: 'Unique name of the extension.' }),
  ),
  meta: t.Optional(
    t.Object(
      {
        enabled: t.Optional(
          t.Boolean({ example: true, description: 'Whether or not the extension is enabled.' }),
        ),
      },
      {
        description:
          'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
      },
    ),
  ),
  schema: t.Optional(
    t.Object(
      {
        type: t.Optional(t.String({ example: 'operation', description: 'Type of the extension.' })),
        local: t.Optional(
          t.Boolean({
            example: true,
            description:
              'Whether the extension exists in the local extensions folder or is loaded from `node_modules``.',
          }),
        ),
      },
      { description: "Information about the installed extension. Can't be changed." },
    ),
  ),
})

export const FieldsSchema = t.Object({
  collection: t.Optional(
    t.String({
      example: 'about_us',
      description: 'Unique name of the collection this field is in.',
    }),
  ),
  field: t.Optional(
    t.String({
      example: 'id',
      description: 'Unique name of the field. Field name is unique within the collection.',
    }),
  ),
  type: t.Optional(
    t.String({
      example: 'integer',
      description: 'Directus specific data type. Used to cast values in the API.',
    }),
  ),
  schema: t.Optional(
    t.Object(
      {
        name: t.Optional(t.String({ example: 'title', description: 'The name of the field.' })),
        table: t.Optional(
          t.String({ example: 'posts', description: 'The collection of the field.' }),
        ),
        type: t.Optional(
          t.String({ example: 'string', description: 'The datatype of the field.' }),
        ),
        default_value: t.Optional(
          t.Union([
            t.String({ example: null, description: 'The default value of the field.' }),
            t.Null(),
          ]),
        ),
        max_length: t.Optional(
          t.Union([
            t.Integer({
              maximum: 9007199254740991,
              example: null,
              description: 'The max length of the field.',
            }),
            t.Null(),
          ]),
        ),
        is_nullable: t.Optional(
          t.Boolean({ example: false, description: 'If the field is nullable.' }),
        ),
        is_primary_key: t.Optional(
          t.Boolean({ example: false, description: 'If the field is primary key.' }),
        ),
        has_auto_increment: t.Optional(
          t.Boolean({ example: false, description: 'If the field has auto increment.' }),
        ),
        foreign_key_column: t.Optional(
          t.Union([
            t.String({
              example: null,
              description: 'Related column from the foreign key constraint.',
            }),
            t.Null(),
          ]),
        ),
        foreign_key_table: t.Optional(
          t.Union([
            t.String({
              example: null,
              description: 'Related table from the foreign key constraint.',
            }),
            t.Null(),
          ]),
        ),
        comment: t.Optional(
          t.Union([
            t.String({ example: null, description: 'Comment as saved in the database.' }),
            t.Null(),
          ]),
        ),
        schema: t.Optional(
          t.String({ example: 'public', description: 'Database schema (pg only).' }),
        ),
        foreign_key_schema: t.Optional(
          t.Union([
            t.String({
              example: null,
              description: 'Related schema from the foreign key constraint (pg only).',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The schema info.' },
    ),
  ),
  meta: t.Optional(
    t.Union([
      t.Object(
        {
          id: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 3,
              description: 'Unique identifier for the field in the `directus_fields` collection.',
            }),
          ),
          collection: t.Optional(
            t.String({
              example: 'posts',
              description: 'Unique name of the collection this field is in.',
            }),
          ),
          field: t.Optional(
            t.String({
              example: 'title',
              description: 'Unique name of the field. Field name is unique within the collection.',
            }),
          ),
          special: t.Optional(
            t.Union([
              t.Array(t.String(), { example: null, description: 'Transformation flags for field' }),
              t.Null(),
            ]),
          ),
          'system-interface': t.Optional(
            t.Union([
              t.String({
                example: 'primary-key',
                description:
                  'What interface is used in the admin app to edit the value for this field.',
              }),
              t.Null(),
            ]),
          ),
          options: t.Optional(
            t.Union([
              t.Object(
                {},
                {
                  example: null,
                  description:
                    "Options for the interface that's used. This format is based on the individual interface.",
                },
              ),
              t.Null(),
            ]),
          ),
          display: t.Optional(
            t.Union([
              t.String({
                example: null,
                description:
                  'What display is used in the admin app to display the value for this field.',
              }),
              t.Null(),
            ]),
          ),
          display_options: t.Optional(
            t.Union([
              t.Object(
                {},
                {
                  example: null,
                  description:
                    "Options for the display that's used. This format is based on the individual display.",
                },
              ),
              t.Null(),
            ]),
          ),
          locked: t.Optional(
            t.Boolean({
              example: true,
              description:
                'If the field can be altered by the end user. Most Directus system fields have this value set to `true`.',
            }),
          ),
          readonly: t.Optional(
            t.Boolean({
              example: false,
              description: 'Prevents the user from editing the value in the field.',
            }),
          ),
          hidden: t.Optional(
            t.Boolean({ example: true, description: 'If this field should be hidden.' }),
          ),
          sort: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                example: 1,
                description: 'Sort order of this field on the edit page of the admin app.',
              }),
              t.Null(),
            ]),
          ),
          width: t.Optional(
            t.Union([
              t.Union(
                [
                  t.Literal('half'),
                  t.Literal('half-left'),
                  t.Literal('half-right'),
                  t.Literal('full'),
                  t.Literal('fill'),
                  t.Null(),
                ],
                { example: null, description: 'Width of the field on the edit form.' },
              ),
              t.Null(),
            ]),
          ),
          group: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                example: null,
                description: 'What field group this field is part of.',
              }),
              t.Null(),
            ]),
          ),
          translations: t.Optional(
            t.Union([
              t.Object(
                {},
                {
                  example: null,
                  description:
                    'Key value pair of `<language>: <translation>` that allows the user to change the displayed name of the field in the admin app.',
                },
              ),
              t.Null(),
            ]),
          ),
          note: t.Optional(
            t.Union([
              t.String({
                example: '',
                description:
                  'A user provided note for the field. Will be rendered alongside the interface on the edit page.',
              }),
              t.Null(),
            ]),
          ),
        },
        { description: 'The meta info.' },
      ),
      t.Null(),
    ]),
  ),
})

export const OperationsSchema = t.Recursive((Self) =>
  t.Object({
    id: t.Optional(
      t.String({
        example: '2f24211d-d928-469a-aea3-3c8f53d4e426',
        description: 'Unique identifier for the operation.',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'Log to Console', description: 'The name of the operation.' }),
    ),
    key: t.Optional(
      t.String({
        example: 'log_console',
        description: 'Key for the operation. Must be unique within a given flow.',
      }),
    ),
    type: t.Optional(
      t.String({
        example: 'log',
        description:
          'Type of operation. One of `log`, `mail`, `notification`, `create`, `read`, `request`, `sleep`, `transform`, `trigger`, `condition`, or any type of custom operation extensions.',
      }),
    ),
    options: t.Optional(
      t.Union([
        t.Object(
          {},
          { example: null, description: 'Options depending on the type of the operation.' },
        ),
        t.Null(),
      ]),
    ),
    position_x: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 12,
        description: 'Position of the operation on the X axis within the flow workspace.',
      }),
    ),
    position_y: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 12,
        description: 'Position of the operation on the Y axis within the flow workspace.',
      }),
    ),
    date_created: t.Optional(
      t.Union([
        t.Date({
          example: '2022-05-11T13:14:52Z',
          description: 'Timestamp in ISO8601 when the operation was created.',
        }),
        t.Null(),
      ]),
    ),
    user_created: t.Optional(
      t.Union([t.String(), UsersSchema], {
        example: '63716273-0f29-4648-8a2a-2af2948f6f78',
        description: 'The user who created the operation.',
      }),
    ),
    resolve: t.Optional(
      t.Union([t.String(), Self], {
        example: '63716273-0f29-4648-8a2a-2af2948f6f78',
        description:
          'The operation triggered when the current operation succeeds (or `then` logic of a condition operation).',
      }),
    ),
    reject: t.Optional(
      t.Union([t.String(), Self], {
        example: '63716273-0f29-4648-8a2a-2af2948f6f78',
        description:
          'The operation triggered when the current operation fails (or `otherwise` logic of a condition operation).',
      }),
    ),
    operation: t.Optional(
      t.Union(
        [
          t.String(),
          t.Object({
            id: t.Optional(
              t.String({
                example: '2f24211d-d928-469a-aea3-3c8f53d4e426',
                description: 'Unique identifier for the flow.',
              }),
            ),
            name: t.Optional(
              t.String({ example: 'Update Articles Flow', description: 'The name of the flow.' }),
            ),
            icon: t.Optional(
              t.String({
                example: 'bolt',
                description: 'Icon displayed in the Admin App for the flow.',
              }),
            ),
            color: t.Optional(
              t.Union([
                t.String({
                  example: '#112233',
                  description: 'Color of the icon displayed in the Admin App for the flow.',
                }),
                t.Null(),
              ]),
            ),
            note: t.Optional(
              t.String({
                example: 'This flow is used to update articles periodically.',
                description: 'Short description displayed in the Admin App.',
              }),
            ),
            status: t.Optional(
              t.UnionEnum(['active', 'inactive'], {
                example: 'active',
                description: 'Current status of the flow.',
                default: 'active',
              }),
            ),
            trigger: t.Optional(
              t.String({
                example: 'manual',
                description:
                  'Type of trigger for the flow. One of `hook`, `webhook`, `operation`, `schedule`, `manual`.',
              }),
            ),
            options: t.Optional(
              t.Union([
                t.Object(
                  {},
                  { example: null, description: 'Options of the selected trigger for the flow.' },
                ),
                t.Null(),
              ]),
            ),
            accountability: t.Optional(
              t.String({
                example: '$trigger',
                description:
                  'The permission used during the flow. One of `$public`, `$trigger`, `$full`, or UUID of a role.',
              }),
            ),
            date_created: t.Optional(
              t.Union([
                t.Date({
                  example: '2022-05-11T13:14:52Z',
                  description: 'Timestamp in ISO8601 when the flow was created.',
                }),
                t.Null(),
              ]),
            ),
            user_created: t.Optional(
              t.Union([t.String(), UsersSchema], {
                example: '63716273-0f29-4648-8a2a-2af2948f6f78',
                description: 'The user who created the flow.',
              }),
            ),
            operation: t.Optional(
              t.Union([t.String(), Self], {
                example: '92e82998-e421-412f-a513-13701e83e4ce',
                description: 'UUID of the operation connected to the trigger in the flow.',
              }),
            ),
            folder: t.Optional(
              t.Union([
                t.Union([t.String(), FoldersSchema], {
                  example: '0cf0e03d-4364-45df-b77b-ca61f61869d2',
                  description: 'The UUID of the folder containing the flow.',
                }),
                t.Null(),
              ]),
            ),
          }),
        ],
        {
          example: '92e82998-e421-412f-a513-13701e83e4ce',
          description: 'The flow containing this operation.',
        },
      ),
    ),
  }),
)

export const FlowsSchema = t.Object({
  id: t.Optional(
    t.String({
      example: '2f24211d-d928-469a-aea3-3c8f53d4e426',
      description: 'Unique identifier for the flow.',
    }),
  ),
  name: t.Optional(
    t.String({ example: 'Update Articles Flow', description: 'The name of the flow.' }),
  ),
  icon: t.Optional(
    t.String({ example: 'bolt', description: 'Icon displayed in the Admin App for the flow.' }),
  ),
  color: t.Optional(
    t.Union([
      t.String({
        example: '#112233',
        description: 'Color of the icon displayed in the Admin App for the flow.',
      }),
      t.Null(),
    ]),
  ),
  note: t.Optional(
    t.String({
      example: 'This flow is used to update articles periodically.',
      description: 'Short description displayed in the Admin App.',
    }),
  ),
  status: t.Optional(
    t.UnionEnum(['active', 'inactive'], {
      example: 'active',
      description: 'Current status of the flow.',
      default: 'active',
    }),
  ),
  trigger: t.Optional(
    t.String({
      example: 'manual',
      description:
        'Type of trigger for the flow. One of `hook`, `webhook`, `operation`, `schedule`, `manual`.',
    }),
  ),
  options: t.Optional(
    t.Union([
      t.Object({}, { example: null, description: 'Options of the selected trigger for the flow.' }),
      t.Null(),
    ]),
  ),
  accountability: t.Optional(
    t.String({
      example: '$trigger',
      description:
        'The permission used during the flow. One of `$public`, `$trigger`, `$full`, or UUID of a role.',
    }),
  ),
  date_created: t.Optional(
    t.Union([
      t.Date({
        example: '2022-05-11T13:14:52Z',
        description: 'Timestamp in ISO8601 when the flow was created.',
      }),
      t.Null(),
    ]),
  ),
  user_created: t.Optional(
    t.Union([t.String(), UsersSchema], {
      example: '63716273-0f29-4648-8a2a-2af2948f6f78',
      description: 'The user who created the flow.',
    }),
  ),
  operation: t.Optional(
    t.Union([t.String(), OperationsSchema], {
      example: '92e82998-e421-412f-a513-13701e83e4ce',
      description: 'UUID of the operation connected to the trigger in the flow.',
    }),
  ),
  folder: t.Optional(
    t.Union([
      t.Union([t.String(), FoldersSchema], {
        example: '0cf0e03d-4364-45df-b77b-ca61f61869d2',
        description: 'The UUID of the folder containing the flow.',
      }),
      t.Null(),
    ]),
  ),
})

export const ItemsSchema = t.Object({})

export const MetadataSchema = t.Object({
  total_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: "Returns the total item count of the collection you're querying.",
    }),
  ),
  filter_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "Returns the item count of the collection you're querying, taking the current filter/search parameters into account.",
    }),
  ),
})

export const PermissionsSchema = t.Object({
  id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Unique identifier for the permission.',
    }),
  ),
  role: t.Optional(
    t.Union([
      t.String({
        example: '2f24211d-d928-469a-aea3-3c8f53d4e426',
        description: 'Unique identifier of the role this permission applies to.',
      }),
      t.Null(),
    ]),
  ),
  collection: t.Optional(
    t.String({ example: 'customers', description: 'What collection this permission applies to.' }),
  ),
  action: t.Optional(
    t.UnionEnum(['create', 'read', 'update', 'delete'], {
      example: 'create',
      description: 'What action this permission applies to.',
      default: undefined,
    }),
  ),
  permissions: t.Optional(
    t.Union([
      t.Object(
        {},
        { description: 'JSON structure containing the permissions checks for this permission.' },
      ),
      t.Null(),
    ]),
  ),
  validation: t.Optional(
    t.Union([
      t.Object(
        {},
        { description: 'JSON structure containing the validation checks for this permission.' },
      ),
      t.Null(),
    ]),
  ),
  presets: t.Optional(
    t.Union([
      t.Object(
        {},
        { description: 'JSON structure containing the preset value for created/updated items.' },
      ),
      t.Null(),
    ]),
  ),
  fields: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description: 'CSV of fields that the user is allowed to interact with.',
      }),
      t.Null(),
    ]),
  ),
})

export const PresetsSchema = t.Object({
  id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 155,
      description: 'Unique identifier for this single collection preset.',
    }),
  ),
  bookmark: t.Optional(
    t.Union([
      t.String({
        description:
          'Name for the bookmark. If this is set, the preset will be considered a bookmark.',
      }),
      t.Null(),
    ]),
  ),
  user: t.Optional(
    t.Union([
      t.Union([t.String(), UsersSchema], {
        example: '63716273-0f29-4648-8a2a-2af2948f6f78',
        description: 'The unique identifier of the user to whom this collection preset applies.',
      }),
      t.Null(),
    ]),
  ),
  role: t.Optional(
    t.Union([
      t.Union([t.String(), RolesSchema], {
        example: '50419801-0f30-8644-2b3c-9bc2d980d0a0',
        description:
          'The unique identifier of a role in the platform. If `user` is null, this will be used to apply the collection preset or bookmark for all users in the role.',
      }),
      t.Null(),
    ]),
  ),
  collection: t.Optional(
    t.Union([t.String(), CollectionsSchema], {
      example: 'articles',
      description: 'What collection this collection preset is used for.',
    }),
  ),
  search: t.Optional(t.Union([t.String({ description: 'Search query.' }), t.Null()])),
  filters: t.Optional(
    t.Union([
      t.Array(t.Object({}), {
        example: [
          { key: '7RwVrquB5dPmfbrI1rcWy', field: 'title', operator: 'contains', value: 'Hello' },
        ],
        description: 'The filters that the user applied.',
      }),
      t.Null(),
    ]),
  ),
  layout: t.Optional(t.String({ example: null, description: 'Key of the layout that is used.' })),
  layout_query: t.Optional(t.Unknown()),
  layout_options: t.Optional(t.Unknown()),
})

export const QuerySchema = t.Object({
  fields: t.Optional(
    t.Array(t.String(), {
      example: ['title', 'author.name', '*.*'],
      description:
        'Control what fields are returned in the response. Supports dot notation for related fields, wildcards (`*`, `*.*`), Many-to-Any (M2A) collection-scoping (`field:collection.field`), and field functions (`year(date_published)`).\n',
    }),
  ),
  filter: t.Optional(
    t.Object(
      {},
      {
        example: { title: { _eq: 'Hello' } },
        description: 'Select items in the collection that match the given filter conditions.',
      },
    ),
  ),
  search: t.Optional(
    t.String({
      description:
        'Filter by items that contain the given search query. Matches case-insensitively against `string`/`text` fields; relational fields are not searched. If the value parses as a number or UUID, numeric and UUID fields are also matched exactly.\n',
    }),
  ),
  sort: t.Optional(
    t.Array(t.String(), {
      example: ['-date_created'],
      description:
        'How to sort the returned items. Prefix a field with `-` for descending order. Supports dot notation for related fields and field functions (`year(date_created)`).\n',
    }),
  ),
  limit: t.Optional(
    t.Integer({
      minimum: -1,
      maximum: 9007199254740991,
      example: 50,
      description:
        'Set the maximum number of items that will be returned. Defaults to 100. `-1` returns all items.\n',
    }),
  ),
  offset: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 100,
      description:
        'How many items to skip when fetching data. Can be used for pagination. Overridden by `page` if both are provided.\n',
    }),
  ),
  page: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 2,
      description:
        'An alternative to `offset`. Pages through results in `limit`-sized increments starting at page `1`. Overrides `offset` if both are provided.\n',
    }),
  ),
  meta: t.Optional(
    t.Union(
      [t.String(), t.Array(t.UnionEnum(['total_count', 'filter_count'], { default: undefined }))],
      {
        example: '*',
        description:
          'What metadata to return. `*` is shorthand for both `total_count` and `filter_count`.\n',
      },
    ),
  ),
  aggregate: t.Optional(
    t.Object(
      {
        count: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        countDistinct: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        sum: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        sumDistinct: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        avg: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        avgDistinct: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        min: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        max: t.Optional(t.Union([t.String(), t.Array(t.String())])),
      },
      {
        example: { count: ['*'] },
        description:
          'Perform calculations on a set of values. Each key is an aggregate function name, and each value is the field(s) to apply it to. `count` also accepts `*` to count all items regardless of field.\n',
      },
    ),
  ),
  groupBy: t.Optional(
    t.Array(t.String(), {
      example: ['status'],
      description: 'Group the returned items by the given field(s).',
    }),
  ),
  deep: t.Optional(
    t.Object(
      {},
      {
        example: { related_articles: { _limit: 3 } },
        description:
          'Set any other query parameter, except `fields` and `deep` itself, on a nested relational dataset.',
      },
    ),
  ),
  alias: t.Optional(
    t.Object(
      {},
      {
        example: { author_name: 'author.name' },
        description:
          'Rename fields on the fly, so the same field can be requested multiple times under different paths, filters, or aggregations. The alias must reference a same-collection field or field function; it cannot contain a period.\n',
      },
    ),
  ),
  export: t.Optional(
    t.UnionEnum(['csv', 'csv_utf8', 'json', 'xml', 'yaml'], {
      description: 'Saves the API response to a file.',
      default: undefined,
    }),
  ),
  version: t.Optional(
    t.String({
      example: 'site-redesign-2027',
      description:
        'Retrieve an item\'s state from a specific Content Version. The value corresponds to the "key" of the Content Version.\n',
    }),
  ),
  versionRaw: t.Optional(
    t.Boolean({
      description:
        'When used with `version`, returns the raw revision data instead of the merged item data.',
      default: false,
    }),
  ),
  backlink: t.Optional(
    t.Boolean({
      description:
        'Toggle whether reverse-relational fields are included when expanding a `*.*` wildcard. Explicitly specified field names are not affected.\n',
      default: true,
    }),
  ),
})

export const RelationsSchema = t.Object({
  id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Unique identifier for the relation.',
    }),
  ),
  many_collection: t.Optional(
    t.String({
      example: 'directus_activity',
      description: 'Collection that has the field that holds the foreign key.',
    }),
  ),
  many_field: t.Optional(
    t.String({
      example: 'user',
      description: 'Foreign key. Field that holds the primary key of the related collection.',
    }),
  ),
  many_primary: t.Optional(
    t.String({ example: 'id', description: 'The primary key field of the current collection.' }),
  ),
  one_collection: t.Optional(
    t.String({
      example: 'directus_users',
      description: 'Collection on the _one_ side of the relationship.',
    }),
  ),
  one_field: t.Optional(
    t.Union([
      t.String({
        example: null,
        description: 'Alias column that serves as the _one_ side of the relationship.',
      }),
      t.Null(),
    ]),
  ),
  one_primary: t.Optional(
    t.String({ example: 'id', description: 'The primary key field of the related collection.' }),
  ),
  junction_field: t.Optional(
    t.Union([
      t.String({
        example: null,
        description:
          'Field on the junction table that holds the many field of the related relation.',
      }),
      t.Null(),
    ]),
  ),
})

export const VersionsSchema = t.Object({
  id: t.Optional(
    t.String({
      example: '63716273-0f29-4648-8a2a-2af2948f6f78',
      description: 'Primary key of the Content Version.',
    }),
  ),
  key: t.Optional(
    t.String({
      example: 'draft',
      description:
        'Key of the Content Version, used as the value for the "version" query parameter.',
    }),
  ),
  name: t.Optional(
    t.String({ example: 'My Draft', description: 'Descriptive name of the Content Version.' }),
  ),
  collection: t.Optional(
    t.Union([t.String(), CollectionsSchema], {
      example: 'articles',
      description: 'Name of the collection the Content Version is created on.',
    }),
  ),
  item: t.Optional(
    t.String({ example: '168', description: 'The item the Content Version is created on.' }),
  ),
  date_created: t.Optional(
    t.Union([
      t.Date({
        example: '2022-05-11T13:14:52Z',
        description: 'When the Content Version was created.',
      }),
      t.Null(),
    ]),
  ),
  date_updated: t.Optional(
    t.Union([
      t.Date({
        example: '2022-05-11T13:14:53Z',
        description: 'When the Content Version was last updated.',
      }),
      t.Null(),
    ]),
  ),
  user_created: t.Optional(
    t.Union([t.String(), UsersSchema], {
      example: '63716273-0f29-4648-8a2a-2af2948f6f78',
      description: 'User that created the Content Version.',
    }),
  ),
  user_updated: t.Optional(
    t.Union([t.String(), UsersSchema], {
      example: '63716273-0f29-4648-8a2a-2af2948f6f78',
      description: 'User that last updated the Content Version.',
    }),
  ),
  delta: t.Optional(
    t.Object(
      {},
      {
        example: { my_field: 'Updated Value' },
        description: 'The current changes compared to the main version of the item.',
      },
    ),
  ),
})

export const RevisionsSchema = t.Object({
  id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Unique identifier for the revision.',
    }),
  ),
  activity: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991 }), ActivitySchema], {
      example: 2,
      description: 'Unique identifier for the activity record.',
    }),
  ),
  collection: t.Optional(
    t.Union([t.String(), CollectionsSchema], {
      example: 'articles',
      description: 'Collection of the updated item.',
    }),
  ),
  item: t.Optional(t.String({ example: '168', description: 'Primary key of updated item.' })),
  data: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          example: {
            author: 1,
            body: 'This is my first post',
            featured_image: 15,
            id: '168',
            title: 'Hello, World!',
          },
          description: 'Copy of item state at time of update.',
        },
      ),
      t.Null(),
    ]),
  ),
  delta: t.Optional(
    t.Object(
      {},
      {
        example: { title: 'Hello, World!' },
        description: 'Changes between the previous and the current revision.',
      },
    ),
  ),
  parent: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: null,
        description:
          'If the current item was updated relationally, this is the id of the parent revision record',
      }),
      t.Null(),
    ]),
  ),
  version: t.Optional(
    t.Union([t.String(), VersionsSchema], {
      example: 'draft',
      description: 'Associated version of this revision.',
    }),
  ),
})

export const SchemaSchema = t.Object({
  version: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  directus: t.Optional(t.String()),
  vendor: t.Optional(t.String()),
  collections: t.Optional(t.Array(CollectionsSchema)),
  fields: t.Optional(t.Array(FieldsSchema)),
  relations: t.Optional(t.Array(RelationsSchema)),
})

export const SettingsSchema = t.Object({
  id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Unique identifier for the setting.',
    }),
  ),
  project_name: t.Optional(
    t.String({ example: 'Directus', description: 'The name of the project.' }),
  ),
  project_url: t.Optional(
    t.Union([t.String({ example: null, description: 'The url of the project.' }), t.Null()]),
  ),
  project_color: t.Optional(
    t.Union([
      t.String({ example: null, description: 'The brand color of the project.' }),
      t.Null(),
    ]),
  ),
  project_logo: t.Optional(
    t.Union([t.String({ example: null, description: 'The logo of the project.' }), t.Null()]),
  ),
  public_foreground: t.Optional(
    t.Union([t.String({ example: null, description: 'The foreground of the project.' }), t.Null()]),
  ),
  public_background: t.Optional(
    t.Union([
      t.Object(
        { id: t.Optional(t.String()), type: t.Optional(t.String()) },
        { example: null, description: 'The background of the project.' },
      ),
      t.Null(),
    ]),
  ),
  public_note: t.Optional(
    t.Union([
      t.String({ example: null, description: 'Note rendered on the public pages of the app.' }),
      t.Null(),
    ]),
  ),
  auth_login_attempts: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 25,
      description:
        "Allowed authentication login attempts before the user's status is set to blocked.",
    }),
  ),
  auth_password_policy: t.Optional(
    t.Union([t.String({ description: 'Authentication password policy.' }), t.Null()]),
  ),
  storage_default_folder: t.Optional(
    t.String({ format: 'uuid', description: 'Default folder to place files' }),
  ),
  default_exports_folder: t.Optional(
    t.Union([
      t.String({ format: 'uuid', description: 'Default folder to place exported files' }),
      t.Null(),
    ]),
  ),
  storage_asset_transform: t.Optional(
    t.Union([
      t.UnionEnum(['all', 'none', 'presets'], {
        example: 'all',
        description: 'What transformations are allowed in the assets endpoint.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  storage_asset_presets: t.Optional(
    t.Union([
      t.Array(
        t.Object({
          key: t.Optional(
            t.String({ description: 'Key for the asset. Used in the assets endpoint.' }),
          ),
          fit: t.Optional(
            t.UnionEnum(['cover', 'contain', 'inside', 'outside'], {
              description:
                'Whether to crop the thumbnail to match the size, or maintain the aspect ratio.',
              default: undefined,
            }),
          ),
          width: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Width of the thumbnail.' }),
          ),
          height: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Height of the thumbnail.' }),
          ),
          withoutEnlargement: t.Optional(t.Boolean({ description: 'No image upscale' })),
          quality: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Quality of the compression used.',
            }),
          ),
          format: t.Optional(
            t.UnionEnum(['', 'jpeg', 'png', 'webp', 'tiff', 'avif'], {
              description: 'Reformat output image',
              default: undefined,
            }),
          ),
          transforms: t.Optional(
            t.Union([
              t.Array(
                t.Object({
                  method: t.Optional(t.String({ description: 'The Sharp method name' })),
                  arguments: t.Optional(
                    t.Union([
                      t.Array(
                        t.Object({
                          argument: t.Optional(
                            t.String({
                              description: 'A JSON representation of the argument value',
                            }),
                          ),
                        }),
                        { description: 'A list of arguments to pass to the Sharp method' },
                      ),
                      t.Null(),
                    ]),
                  ),
                }),
                { description: 'Additional transformations to apply' },
              ),
              t.Null(),
            ]),
          ),
        }),
        { example: null, description: 'Array of allowed' },
      ),
      t.Null(),
    ]),
  ),
})
