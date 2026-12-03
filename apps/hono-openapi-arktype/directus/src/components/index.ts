import { resolver } from 'hono-openapi'
import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const FoldersSchema = scope({
  FoldersSchema: {
    'id?': ['string', '@', 'Unique identifier for the folder.'],
    'name?': ['string', '@', 'Name of the folder.'],
    'parent?': [
      'string | FoldersSchema | null',
      '@',
      'Unique identifier of the parent folder. This allows for nested folders.',
    ],
    'type?': [
      "'files' | 'flows'",
      '@',
      'The type of folder. One of `files` (file library) or `flows`.',
    ],
  },
})
  .export()
  .FoldersSchema.configure({ ref: 'Folders' })

export type Folders = typeof FoldersSchema.infer

export const RolesSchema = type({
  'id?': type('string').describe('Unique identifier for the role.'),
  'name?': type('string').describe('Name of the role.'),
  'icon?': type('string').describe("The role's icon."),
  'description?': type('string | null').describe('Description of the role.'),
  'ip_access?': type('string[]').describe(
    'Array of IP addresses that are allowed to connect to the API as a user of this role.',
  ),
  'enforce_tfa?': type('boolean').describe('Whether or not this role enforces the use of 2FA.'),
  'admin_access?': type('boolean').describe('Admin role. If true, skips all permission checks.'),
  'app_access?': type('boolean').describe('The users in the role are allowed to use the app.'),
}).configure({ ref: 'Roles' })

export type Roles = typeof RolesSchema.infer

export const UsersSchema = scope({
  RolesSchema: RolesSchema,
  FoldersSchema: FoldersSchema,
  UsersSchema: {
    'id?': ['string', '@', 'Unique identifier for the user.'],
    'first_name?': ['string', '@', 'First name of the user.'],
    'last_name?': ['string', '@', 'Last name of the user.'],
    'email?': ['string.email', '@', 'Unique email address for the user.'],
    'password?': ['string', '@', 'Password of the user.'],
    'location?': ['string | null', '@', "The user's location."],
    'title?': ['string | null', '@', "The user's title."],
    'description?': ['string | null', '@', "The user's description."],
    'tags?': ['string[] | null', '@', "The user's tags."],
    'avatar?': ['string | FilesSchema | null', '@', "The user's avatar."],
    'language?': ['string', '@', "The user's language used in Directus."],
    'theme?': ["'light' | 'dark' | 'auto'", '@', 'What theme the user is using.'],
    'tfa_secret?': [
      'string | null',
      '@',
      "The 2FA secret string that's used to generate one time passwords.",
    ],
    'status?': [
      "'active' | 'invited' | 'draft' | 'suspended' | 'deleted'",
      '@',
      'Status of the user.',
    ],
    'role?': ['string | RolesSchema', '@', 'Unique identifier of the role of this user.'],
    'token?': ['string | null', '@', 'Static token for the user.'],
    'last_access?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe('When this user used the API last.'),
    'last_page?': ['string | null', '@', 'Last page that the user was on.'],
  },
  FilesSchema: {
    'id?': ['string', '@', 'Unique identifier for the file.'],
    'storage?': [
      'string',
      '@',
      'Where the file is stored. Either `local` for the local filesystem or the name of the storage adapter (for example `s3`).',
    ],
    'filename_disk?': [
      'string',
      '@',
      'Name of the file on disk. By default, Directus uses a random hash for the filename.',
    ],
    'filename_download?': [
      'string',
      '@',
      "How you want to the file to be named when it's being downloaded.",
    ],
    'title?': [
      'string',
      '@',
      'Title for the file. Is extracted from the filename on upload, but can be edited by the user.',
    ],
    'type?': ['string', '@', 'MIME type of the file.'],
    'folder?': ['string | FoldersSchema | null', '@', 'Virtual folder where this file resides in.'],
    'created_on?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('When the file was created.'),
    'uploaded_by?': ['string | UsersSchema', '@', 'Who uploaded the file.'],
    'uploaded_on?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('When the file was last uploaded/replaced.'),
    'charset?': ['string | null', '@', 'Character set of the file.'],
    'filesize?': ['number.integer', '@', 'Size of the file in bytes.'],
    'width?': [
      'number.integer | null',
      '@',
      'Width of the file in pixels. Only applies to images.',
    ],
    'height?': [
      'number.integer | null',
      '@',
      'Height of the file in pixels. Only applies to images.',
    ],
    'duration?': [
      'number.integer | null',
      '@',
      'Duration of the file in seconds. Only applies to audio and video.',
    ],
    'embed?': ['string | null', '@', 'Where the file was embedded from.'],
    'description?': ['string | null', '@', 'Description for the file.'],
    'location?': [
      'string | null',
      '@',
      'Where the file was created. Is automatically populated based on Exif data for images.',
    ],
    'tags?': [
      'string[] | null',
      '@',
      'Tags for the file. Is automatically populated based on Exif data for images.',
    ],
    'metadata?': [[{}, '|', 'null'], '@', 'IPTC, Exif, and ICC metadata extracted from file'],
  },
})
  .export()
  .UsersSchema.configure({ ref: 'Users' })

export type Users = typeof UsersSchema.infer

export const FilesSchema = scope({
  RolesSchema: RolesSchema,
  FoldersSchema: FoldersSchema,
  UsersSchema: {
    'id?': ['string', '@', 'Unique identifier for the user.'],
    'first_name?': ['string', '@', 'First name of the user.'],
    'last_name?': ['string', '@', 'Last name of the user.'],
    'email?': ['string.email', '@', 'Unique email address for the user.'],
    'password?': ['string', '@', 'Password of the user.'],
    'location?': ['string | null', '@', "The user's location."],
    'title?': ['string | null', '@', "The user's title."],
    'description?': ['string | null', '@', "The user's description."],
    'tags?': ['string[] | null', '@', "The user's tags."],
    'avatar?': ['string | FilesSchema | null', '@', "The user's avatar."],
    'language?': ['string', '@', "The user's language used in Directus."],
    'theme?': ["'light' | 'dark' | 'auto'", '@', 'What theme the user is using.'],
    'tfa_secret?': [
      'string | null',
      '@',
      "The 2FA secret string that's used to generate one time passwords.",
    ],
    'status?': [
      "'active' | 'invited' | 'draft' | 'suspended' | 'deleted'",
      '@',
      'Status of the user.',
    ],
    'role?': ['string | RolesSchema', '@', 'Unique identifier of the role of this user.'],
    'token?': ['string | null', '@', 'Static token for the user.'],
    'last_access?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe('When this user used the API last.'),
    'last_page?': ['string | null', '@', 'Last page that the user was on.'],
  },
  FilesSchema: {
    'id?': ['string', '@', 'Unique identifier for the file.'],
    'storage?': [
      'string',
      '@',
      'Where the file is stored. Either `local` for the local filesystem or the name of the storage adapter (for example `s3`).',
    ],
    'filename_disk?': [
      'string',
      '@',
      'Name of the file on disk. By default, Directus uses a random hash for the filename.',
    ],
    'filename_download?': [
      'string',
      '@',
      "How you want to the file to be named when it's being downloaded.",
    ],
    'title?': [
      'string',
      '@',
      'Title for the file. Is extracted from the filename on upload, but can be edited by the user.',
    ],
    'type?': ['string', '@', 'MIME type of the file.'],
    'folder?': ['string | FoldersSchema | null', '@', 'Virtual folder where this file resides in.'],
    'created_on?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('When the file was created.'),
    'uploaded_by?': ['string | UsersSchema', '@', 'Who uploaded the file.'],
    'uploaded_on?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('When the file was last uploaded/replaced.'),
    'charset?': ['string | null', '@', 'Character set of the file.'],
    'filesize?': ['number.integer', '@', 'Size of the file in bytes.'],
    'width?': [
      'number.integer | null',
      '@',
      'Width of the file in pixels. Only applies to images.',
    ],
    'height?': [
      'number.integer | null',
      '@',
      'Height of the file in pixels. Only applies to images.',
    ],
    'duration?': [
      'number.integer | null',
      '@',
      'Duration of the file in seconds. Only applies to audio and video.',
    ],
    'embed?': ['string | null', '@', 'Where the file was embedded from.'],
    'description?': ['string | null', '@', 'Description for the file.'],
    'location?': [
      'string | null',
      '@',
      'Where the file was created. Is automatically populated based on Exif data for images.',
    ],
    'tags?': [
      'string[] | null',
      '@',
      'Tags for the file. Is automatically populated based on Exif data for images.',
    ],
    'metadata?': [[{}, '|', 'null'], '@', 'IPTC, Exif, and ICC metadata extracted from file'],
  },
})
  .export()
  .FilesSchema.configure({ ref: 'Files' })

export type Files = typeof FilesSchema.infer

export const CollectionsSchema = type({
  'collection?': type('string').describe('The collection key.'),
  'meta?': type(
    type({
      'collection?': type('string').describe('The collection key.'),
      'icon?': type('string | null').describe(
        "Name of a Google Material Design Icon that's assigned to this collection.",
      ),
      'color?': type('string | null').describe('Choose an accent color for this collection.'),
      'note?': type('string | null').describe('A note describing the collection.'),
      'display_template?': type('string | null').describe(
        'Text representation of how items from this collection are shown across the system.',
      ),
      'hidden?': type('boolean').describe(
        'Whether or not the collection is hidden from the navigation in the admin app.',
      ),
      'singleton?': type('boolean').describe(
        'Whether or not the collection is treated as a single object.',
      ),
      'translations?': type('string | null').describe(
        "Key value pairs of how to show this collection's name in different languages in the admin app.",
      ),
      'versioning?': type('boolean').describe(
        'Whether or not Content Versioning is enabled for this collection.',
      ),
      'archive_field?': type('string | null').describe('What field holds the archive value.'),
      'archive_app_filter?': type('string | null').describe(
        'What value to use for "archived" items.',
      ),
      'archive_value?': type('string | null').describe('What value to use to "unarchive" items.'),
      'unarchive_value?': type('string | null').describe(
        'Whether or not to show the "archived" filter.',
      ),
      'sort_field?': type('string | null').describe('The sort field in the collection.'),
    }),
  )
    .or('null')
    .describe('Metadata of the collection.'),
  'schema?': type({
    'name?': type('string').describe('The collection key.'),
    'schema?': type('string').describe('Database schema (pg only).'),
    'comment?': type('string | null').describe('Comment as saved in the database.'),
  }),
}).configure({ ref: 'Collections' })

export type Collections = typeof CollectionsSchema.infer

export const ActivitySchema = type({
  'id?': type('number.integer').describe('Unique identifier for the object.'),
  'action?': type("'create' | 'update' | 'delete' | 'login'").describe(
    'Action that was performed.',
  ),
  'user?': type(type('string').or(UsersSchema))
    .or('null')
    .describe('The user who performed this action.'),
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the action happened.'),
  'ip?': type('string.ip.v4').describe(
    'The IP address of the user at the time the action took place.',
  ),
  'user_agent?': type('string').describe(
    'User agent string of the browser the user used when the action took place.',
  ),
  'origin?': type('string').describe('Origin of the request when the action took place.'),
  'collection?': type('string')
    .or(CollectionsSchema)
    .describe('Collection identifier in which the item resides.'),
  'item?': type('string').describe(
    'Unique identifier for the item the action applied to. This is always a string, even for integer primary keys.',
  ),
  'comment?': type('string | null').describe(
    'User comment. This will store the comments that show up in the right sidebar of the item edit page in the admin app.',
  ),
}).configure({ ref: 'Activity' })

export type Activity = typeof ActivitySchema.infer

export const CommentsSchema = type({
  'id?': type('string').describe('Unique identifier for this single collection preset.'),
  'collection?': type('string')
    .or(CollectionsSchema)
    .describe('The collection of the item the Comment is created for.'),
  'item?': type('string').describe('The item the Comment is created for.'),
  'comment?': type('string').describe(
    'User comment. This will store the comments that show up in the right sidebar of the item edit page in the admin app.',
  ),
  'date_created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the Comment was created.'),
  'date_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the Comment was updated.'),
  'user_created?': type('string').or(UsersSchema).describe('User that created the Comment.'),
  'user_updated?': type('string').or(UsersSchema).describe('User that updated the Comment.'),
}).configure({ ref: 'Comments' })

export type Comments = typeof CommentsSchema.infer

export const DiffSchema = type({
  'hash?': 'string',
  'diff?': type({
    'collections?': type(
      type({ 'collection?': 'string', 'diff?': type(type({})).array() }),
    ).array(),
    'fields?': type(
      type({ 'collection?': 'string', 'field?': 'string', 'diff?': type(type({})).array() }),
    ).array(),
    'relations?': type(
      type({
        'collection?': 'string',
        'field?': 'string',
        'related_collection?': 'string',
        'diff?': type(type({})).array(),
      }),
    ).array(),
  }),
}).configure({ ref: 'Diff' })

export type Diff = typeof DiffSchema.infer

export const ErrorSchema = type({
  message: 'string',
  extensions: type({ code: 'string', '+': 'delete' }),
}).configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const ExtensionsSchema = type({
  'bundle?': type('string | null').describe('Name of the bundle the extension is in.'),
  'name?': type('string').describe('Unique name of the extension.'),
  'meta?': type({
    'enabled?': type('boolean').describe('Whether or not the extension is enabled.'),
  }).describe(
    'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
  ),
  'schema?': type({
    'type?': type('string').describe('Type of the extension.'),
    'local?': type('boolean').describe(
      'Whether the extension exists in the local extensions folder or is loaded from `node_modules``.',
    ),
  }).describe("Information about the installed extension. Can't be changed."),
}).configure({ ref: 'Extensions' })

export type Extensions = typeof ExtensionsSchema.infer

export const FieldsSchema = type({
  'collection?': type('string').describe('Unique name of the collection this field is in.'),
  'field?': type('string').describe(
    'Unique name of the field. Field name is unique within the collection.',
  ),
  'type?': type('string').describe('Directus specific data type. Used to cast values in the API.'),
  'schema?': type({
    'name?': type('string').describe('The name of the field.'),
    'table?': type('string').describe('The collection of the field.'),
    'type?': type('string').describe('The datatype of the field.'),
    'default_value?': type('string | null').describe('The default value of the field.'),
    'max_length?': type('number.integer | null').describe('The max length of the field.'),
    'is_nullable?': type('boolean').describe('If the field is nullable.'),
    'is_primary_key?': type('boolean').describe('If the field is primary key.'),
    'has_auto_increment?': type('boolean').describe('If the field has auto increment.'),
    'foreign_key_column?': type('string | null').describe(
      'Related column from the foreign key constraint.',
    ),
    'foreign_key_table?': type('string | null').describe(
      'Related table from the foreign key constraint.',
    ),
    'comment?': type('string | null').describe('Comment as saved in the database.'),
    'schema?': type('string').describe('Database schema (pg only).'),
    'foreign_key_schema?': type('string | null').describe(
      'Related schema from the foreign key constraint (pg only).',
    ),
  }).describe('The schema info.'),
  'meta?': type(
    type({
      'id?': type('number.integer').describe(
        'Unique identifier for the field in the `directus_fields` collection.',
      ),
      'collection?': type('string').describe('Unique name of the collection this field is in.'),
      'field?': type('string').describe(
        'Unique name of the field. Field name is unique within the collection.',
      ),
      'special?': type('string[] | null').describe('Transformation flags for field'),
      'system-interface?': type('string | null').describe(
        'What interface is used in the admin app to edit the value for this field.',
      ),
      'options?': type(type({}))
        .or('null')
        .describe(
          "Options for the interface that's used. This format is based on the individual interface.",
        ),
      'display?': type('string | null').describe(
        'What display is used in the admin app to display the value for this field.',
      ),
      'display_options?': type(type({}))
        .or('null')
        .describe(
          "Options for the display that's used. This format is based on the individual display.",
        ),
      'locked?': type('boolean').describe(
        'If the field can be altered by the end user. Most Directus system fields have this value set to `true`.',
      ),
      'readonly?': type('boolean').describe(
        'Prevents the user from editing the value in the field.',
      ),
      'hidden?': type('boolean').describe('If this field should be hidden.'),
      'sort?': type('number.integer | null').describe(
        'Sort order of this field on the edit page of the admin app.',
      ),
      'width?': type("'half' | 'half-left' | 'half-right' | 'full' | 'fill' | null").describe(
        'Width of the field on the edit form.',
      ),
      'group?': type('number.integer | null').describe('What field group this field is part of.'),
      'translations?': type(type({}))
        .or('null')
        .describe(
          'Key value pair of `<language>: <translation>` that allows the user to change the displayed name of the field in the admin app.',
        ),
      'note?': type('string | null').describe(
        'A user provided note for the field. Will be rendered alongside the interface on the edit page.',
      ),
    }),
  )
    .or('null')
    .describe('The meta info.'),
}).configure({ ref: 'Fields' })

export type Fields = typeof FieldsSchema.infer

export const FlowsSchema = scope({
  UsersSchema: UsersSchema,
  FoldersSchema: FoldersSchema,
  OperationsSchema: {
    'id?': ['string', '@', 'Unique identifier for the operation.'],
    'name?': ['string', '@', 'The name of the operation.'],
    'key?': ['string', '@', 'Key for the operation. Must be unique within a given flow.'],
    'type?': [
      'string',
      '@',
      'Type of operation. One of `log`, `mail`, `notification`, `create`, `read`, `request`, `sleep`, `transform`, `trigger`, `condition`, or any type of custom operation extensions.',
    ],
    'options?': [[{}, '|', 'null'], '@', 'Options depending on the type of the operation.'],
    'position_x?': [
      'number.integer',
      '@',
      'Position of the operation on the X axis within the flow workspace.',
    ],
    'position_y?': [
      'number.integer',
      '@',
      'Position of the operation on the Y axis within the flow workspace.',
    ],
    'date_created?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe('Timestamp in ISO8601 when the operation was created.'),
    'user_created?': ['string | UsersSchema', '@', 'The user who created the operation.'],
    'resolve?': [
      'string | OperationsSchema',
      '@',
      'The operation triggered when the current operation succeeds (or `then` logic of a condition operation).',
    ],
    'reject?': [
      'string | OperationsSchema',
      '@',
      'The operation triggered when the current operation fails (or `otherwise` logic of a condition operation).',
    ],
    'operation?': ['string | FlowsSchema', '@', 'The flow containing this operation.'],
  },
  FlowsSchema: {
    'id?': ['string', '@', 'Unique identifier for the flow.'],
    'name?': ['string', '@', 'The name of the flow.'],
    'icon?': ['string', '@', 'Icon displayed in the Admin App for the flow.'],
    'color?': ['string | null', '@', 'Color of the icon displayed in the Admin App for the flow.'],
    'note?': ['string', '@', 'Short description displayed in the Admin App.'],
    'status?': ["'active' | 'inactive'", '@', 'Current status of the flow.'],
    'trigger?': [
      'string',
      '@',
      'Type of trigger for the flow. One of `hook`, `webhook`, `operation`, `schedule`, `manual`.',
    ],
    'options?': [[{}, '|', 'null'], '@', 'Options of the selected trigger for the flow.'],
    'accountability?': [
      'string',
      '@',
      'The permission used during the flow. One of `$public`, `$trigger`, `$full`, or UUID of a role.',
    ],
    'date_created?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe('Timestamp in ISO8601 when the flow was created.'),
    'user_created?': ['string | UsersSchema', '@', 'The user who created the flow.'],
    'operation?': [
      'string | OperationsSchema',
      '@',
      'UUID of the operation connected to the trigger in the flow.',
    ],
    'folder?': [
      'string | FoldersSchema | null',
      '@',
      'The UUID of the folder containing the flow.',
    ],
  },
})
  .export()
  .FlowsSchema.configure({ ref: 'Flows' })

export type Flows = typeof FlowsSchema.infer

export const OperationsSchema = scope({
  UsersSchema: UsersSchema,
  FoldersSchema: FoldersSchema,
  OperationsSchema: {
    'id?': ['string', '@', 'Unique identifier for the operation.'],
    'name?': ['string', '@', 'The name of the operation.'],
    'key?': ['string', '@', 'Key for the operation. Must be unique within a given flow.'],
    'type?': [
      'string',
      '@',
      'Type of operation. One of `log`, `mail`, `notification`, `create`, `read`, `request`, `sleep`, `transform`, `trigger`, `condition`, or any type of custom operation extensions.',
    ],
    'options?': [[{}, '|', 'null'], '@', 'Options depending on the type of the operation.'],
    'position_x?': [
      'number.integer',
      '@',
      'Position of the operation on the X axis within the flow workspace.',
    ],
    'position_y?': [
      'number.integer',
      '@',
      'Position of the operation on the Y axis within the flow workspace.',
    ],
    'date_created?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe('Timestamp in ISO8601 when the operation was created.'),
    'user_created?': ['string | UsersSchema', '@', 'The user who created the operation.'],
    'resolve?': [
      'string | OperationsSchema',
      '@',
      'The operation triggered when the current operation succeeds (or `then` logic of a condition operation).',
    ],
    'reject?': [
      'string | OperationsSchema',
      '@',
      'The operation triggered when the current operation fails (or `otherwise` logic of a condition operation).',
    ],
    'operation?': ['string | FlowsSchema', '@', 'The flow containing this operation.'],
  },
  FlowsSchema: {
    'id?': ['string', '@', 'Unique identifier for the flow.'],
    'name?': ['string', '@', 'The name of the flow.'],
    'icon?': ['string', '@', 'Icon displayed in the Admin App for the flow.'],
    'color?': ['string | null', '@', 'Color of the icon displayed in the Admin App for the flow.'],
    'note?': ['string', '@', 'Short description displayed in the Admin App.'],
    'status?': ["'active' | 'inactive'", '@', 'Current status of the flow.'],
    'trigger?': [
      'string',
      '@',
      'Type of trigger for the flow. One of `hook`, `webhook`, `operation`, `schedule`, `manual`.',
    ],
    'options?': [[{}, '|', 'null'], '@', 'Options of the selected trigger for the flow.'],
    'accountability?': [
      'string',
      '@',
      'The permission used during the flow. One of `$public`, `$trigger`, `$full`, or UUID of a role.',
    ],
    'date_created?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe('Timestamp in ISO8601 when the flow was created.'),
    'user_created?': ['string | UsersSchema', '@', 'The user who created the flow.'],
    'operation?': [
      'string | OperationsSchema',
      '@',
      'UUID of the operation connected to the trigger in the flow.',
    ],
    'folder?': [
      'string | FoldersSchema | null',
      '@',
      'The UUID of the folder containing the flow.',
    ],
  },
})
  .export()
  .OperationsSchema.configure({ ref: 'Operations' })

export type Operations = typeof OperationsSchema.infer

export const ItemsSchema = type({}).configure({ ref: 'Items' })

export type Items = typeof ItemsSchema.infer

export const MetadataSchema = type({
  'total_count?': type('number.integer').describe(
    "Returns the total item count of the collection you're querying.",
  ),
  'filter_count?': type('number.integer').describe(
    "Returns the item count of the collection you're querying, taking the current filter/search parameters into account.",
  ),
}).configure({ ref: 'Metadata' })

export type Metadata = typeof MetadataSchema.infer

export const PermissionsSchema = type({
  'id?': type('number.integer').describe('Unique identifier for the permission.'),
  'role?': type('string | null').describe(
    'Unique identifier of the role this permission applies to.',
  ),
  'collection?': type('string').describe('What collection this permission applies to.'),
  'action?': type("'create' | 'read' | 'update' | 'delete'").describe(
    'What action this permission applies to.',
  ),
  'permissions?': type(type({}))
    .or('null')
    .describe('JSON structure containing the permissions checks for this permission.'),
  'validation?': type(type({}))
    .or('null')
    .describe('JSON structure containing the validation checks for this permission.'),
  'presets?': type(type({}))
    .or('null')
    .describe('JSON structure containing the preset value for created/updated items.'),
  'fields?': type('string[] | null').describe(
    'CSV of fields that the user is allowed to interact with.',
  ),
}).configure({ ref: 'Permissions' })

export type Permissions = typeof PermissionsSchema.infer

export const PresetsSchema = type({
  'id?': type('number.integer').describe('Unique identifier for this single collection preset.'),
  'bookmark?': type('string | null').describe(
    'Name for the bookmark. If this is set, the preset will be considered a bookmark.',
  ),
  'user?': type(type('string').or(UsersSchema))
    .or('null')
    .describe('The unique identifier of the user to whom this collection preset applies.'),
  'role?': type(type('string').or(RolesSchema))
    .or('null')
    .describe(
      'The unique identifier of a role in the platform. If `user` is null, this will be used to apply the collection preset or bookmark for all users in the role.',
    ),
  'collection?': type('string')
    .or(CollectionsSchema)
    .describe('What collection this collection preset is used for.'),
  'search?': type('string | null').describe('Search query.'),
  'filters?': type(type(type({})).array())
    .or('null')
    .describe('The filters that the user applied.'),
  'layout?': type('string').describe('Key of the layout that is used.'),
  'layout_query?': type('unknown | null').describe(
    "Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
  ),
  'layout_options?': type('unknown | null').describe(
    'Options of the views. The properties in here are controlled by the layout.',
  ),
}).configure({ ref: 'Presets' })

export type Presets = typeof PresetsSchema.infer

export const QuerySchema = type({
  'fields?': type('string[]').describe(
    'Control what fields are returned in the response. Supports dot notation for related fields, wildcards (`*`, `*.*`), Many-to-Any (M2A) collection-scoping (`field:collection.field`), and field functions (`year(date_published)`).\n',
  ),
  'filter?': type({}).describe(
    'Select items in the collection that match the given filter conditions.',
  ),
  'search?': type('string').describe(
    'Filter by items that contain the given search query. Matches case-insensitively against `string`/`text` fields; relational fields are not searched. If the value parses as a number or UUID, numeric and UUID fields are also matched exactly.\n',
  ),
  'sort?': type('string[]').describe(
    'How to sort the returned items. Prefix a field with `-` for descending order. Supports dot notation for related fields and field functions (`year(date_created)`).\n',
  ),
  'limit?': type('number.integer >= -1').describe(
    'Set the maximum number of items that will be returned. Defaults to 100. `-1` returns all items.\n',
  ),
  'offset?': type('number.integer >= 0').describe(
    'How many items to skip when fetching data. Can be used for pagination. Overridden by `page` if both are provided.\n',
  ),
  'page?': type('number.integer >= 0').describe(
    'An alternative to `offset`. Pages through results in `limit`-sized increments starting at page `1`. Overrides `offset` if both are provided.\n',
  ),
  'meta?': type('string')
    .or(type("'total_count' | 'filter_count'").array())
    .describe(
      'What metadata to return. `*` is shorthand for both `total_count` and `filter_count`.\n',
    ),
  'aggregate?': type({
    'count?': 'string | string[]',
    'countDistinct?': 'string | string[]',
    'sum?': 'string | string[]',
    'sumDistinct?': 'string | string[]',
    'avg?': 'string | string[]',
    'avgDistinct?': 'string | string[]',
    'min?': 'string | string[]',
    'max?': 'string | string[]',
  }).describe(
    'Perform calculations on a set of values. Each key is an aggregate function name, and each value is the field(s) to apply it to. `count` also accepts `*` to count all items regardless of field.\n',
  ),
  'groupBy?': type('string[]').describe('Group the returned items by the given field(s).'),
  'deep?': type({}).describe(
    'Set any other query parameter, except `fields` and `deep` itself, on a nested relational dataset.',
  ),
  'alias?': type({}).describe(
    'Rename fields on the fly, so the same field can be requested multiple times under different paths, filters, or aggregations. The alias must reference a same-collection field or field function; it cannot contain a period.\n',
  ),
  'export?': type("'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'").describe(
    'Saves the API response to a file.',
  ),
  'version?': type('string').describe(
    'Retrieve an item\'s state from a specific Content Version. The value corresponds to the "key" of the Content Version.\n',
  ),
  'versionRaw?': type('boolean').describe(
    'When used with `version`, returns the raw revision data instead of the merged item data.',
  ),
  'backlink?': type('boolean').describe(
    'Toggle whether reverse-relational fields are included when expanding a `*.*` wildcard. Explicitly specified field names are not affected.\n',
  ),
}).configure({ ref: 'Query' })

export type Query = typeof QuerySchema.infer

export const RelationsSchema = type({
  'id?': type('number.integer').describe('Unique identifier for the relation.'),
  'many_collection?': type('string').describe(
    'Collection that has the field that holds the foreign key.',
  ),
  'many_field?': type('string').describe(
    'Foreign key. Field that holds the primary key of the related collection.',
  ),
  'many_primary?': type('string').describe('The primary key field of the current collection.'),
  'one_collection?': type('string').describe('Collection on the _one_ side of the relationship.'),
  'one_field?': type('string | null').describe(
    'Alias column that serves as the _one_ side of the relationship.',
  ),
  'one_primary?': type('string').describe('The primary key field of the related collection.'),
  'junction_field?': type('string | null').describe(
    'Field on the junction table that holds the many field of the related relation.',
  ),
}).configure({ ref: 'Relations' })

export type Relations = typeof RelationsSchema.infer

export const VersionsSchema = type({
  'id?': type('string').describe('Primary key of the Content Version.'),
  'key?': type('string').describe(
    'Key of the Content Version, used as the value for the "version" query parameter.',
  ),
  'name?': type('string').describe('Descriptive name of the Content Version.'),
  'collection?': type('string')
    .or(CollectionsSchema)
    .describe('Name of the collection the Content Version is created on.'),
  'item?': type('string').describe('The item the Content Version is created on.'),
  'date_created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the Content Version was created.'),
  'date_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the Content Version was last updated.'),
  'user_created?': type('string')
    .or(UsersSchema)
    .describe('User that created the Content Version.'),
  'user_updated?': type('string')
    .or(UsersSchema)
    .describe('User that last updated the Content Version.'),
  'delta?': type({}).describe('The current changes compared to the main version of the item.'),
}).configure({ ref: 'Versions' })

export type Versions = typeof VersionsSchema.infer

export const RevisionsSchema = type({
  'id?': type('number.integer').describe('Unique identifier for the revision.'),
  'activity?': type('number.integer')
    .or(ActivitySchema)
    .describe('Unique identifier for the activity record.'),
  'collection?': type('string').or(CollectionsSchema).describe('Collection of the updated item.'),
  'item?': type('string').describe('Primary key of updated item.'),
  'data?': type(type({})).or('null').describe('Copy of item state at time of update.'),
  'delta?': type({}).describe('Changes between the previous and the current revision.'),
  'parent?': type('number.integer | null').describe(
    'If the current item was updated relationally, this is the id of the parent revision record',
  ),
  'version?': type('string').or(VersionsSchema).describe('Associated version of this revision.'),
}).configure({ ref: 'Revisions' })

export type Revisions = typeof RevisionsSchema.infer

export const SchemaSchema = type({
  'version?': 'number.integer',
  'directus?': 'string',
  'vendor?': 'string',
  'collections?': type(CollectionsSchema).array(),
  'fields?': type(FieldsSchema).array(),
  'relations?': type(RelationsSchema).array(),
}).configure({ ref: 'Schema' })

export type Schema = typeof SchemaSchema.infer

export const SettingsSchema = type({
  'id?': type('number.integer').describe('Unique identifier for the setting.'),
  'project_name?': type('string').describe('The name of the project.'),
  'project_url?': type('string | null').describe('The url of the project.'),
  'project_color?': type('string | null').describe('The brand color of the project.'),
  'project_logo?': type('string | null').describe('The logo of the project.'),
  'public_foreground?': type('string | null').describe('The foreground of the project.'),
  'public_background?': type(type({ 'id?': 'string', 'type?': 'string' }))
    .or('null')
    .describe('The background of the project.'),
  'public_note?': type('string | null').describe('Note rendered on the public pages of the app.'),
  'auth_login_attempts?': type('number.integer').describe(
    "Allowed authentication login attempts before the user's status is set to blocked.",
  ),
  'auth_password_policy?': type('string | null').describe('Authentication password policy.'),
  'storage_default_folder?': type('string.uuid').describe('Default folder to place files'),
  'default_exports_folder?': type('string.uuid | null').describe(
    'Default folder to place exported files',
  ),
  'storage_asset_transform?': type("'all' | 'none' | 'presets' | null").describe(
    'What transformations are allowed in the assets endpoint.',
  ),
  'storage_asset_presets?': type(
    type(
      type({
        'key?': type('string').describe('Key for the asset. Used in the assets endpoint.'),
        'fit?': type("'cover' | 'contain' | 'inside' | 'outside'").describe(
          'Whether to crop the thumbnail to match the size, or maintain the aspect ratio.',
        ),
        'width?': type('number.integer').describe('Width of the thumbnail.'),
        'height?': type('number.integer').describe('Height of the thumbnail.'),
        'withoutEnlargement?': type('boolean').describe('No image upscale'),
        'quality?': type('number.integer').describe('Quality of the compression used.'),
        'format?': type("'' | 'jpeg' | 'png' | 'webp' | 'tiff' | 'avif'").describe(
          'Reformat output image',
        ),
        'transforms?': type(
          type(
            type({
              'method?': type('string').describe('The Sharp method name'),
              'arguments?': type(
                type(
                  type({
                    'argument?': type('string').describe(
                      'A JSON representation of the argument value',
                    ),
                  }),
                ).array(),
              )
                .or('null')
                .describe('A list of arguments to pass to the Sharp method'),
            }),
          ).array(),
        )
          .or('null')
          .describe('Additional transformations to apply'),
      }),
    ).array(),
  )
    .or('null')
    .describe('Array of allowed'),
}).configure({ ref: 'Settings' })

export type Settings = typeof SettingsSchema.infer

export const IdParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const UUIdParamsSchema = resolver(type('string'))
export const CollectionParamsSchema = resolver(type('string'))
export const BacklinkParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const ExportParamsSchema = resolver(type("'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'"))
export const FieldsParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
      .to('string[]'),
  ),
)
export const GroupByParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
      .to('string[]'),
  ),
)
export const LimitParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= -1'),
)
export const MetaParamsSchema = resolver(
  type('unknown').pipe((data, ctx) => {
    for (const branch of [
      type('string'),
      type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'total_count' | 'filter_count'").array(),
      ),
    ]) {
      const out = branch(data)
      if (!(out instanceof type.errors)) return out
    }
    return ctx.error('one of the members')
  }),
)
export const OffsetParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 0'),
)
export const PageParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 0'),
)
export const SearchParamsSchema = resolver(type('string'))
export const SortParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
      .to('string[]'),
  ),
)
export const VersionParamsSchema = resolver(type('string'))
export const VersionRawParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)

export const KeyAuthSecurityScheme = { type: 'apiKey', in: 'query', name: 'access_token' }
export const AuthSecurityScheme = { type: 'apiKey', in: 'header', name: 'Authorization' }

export const BadRequestErrorResponse = {
  description: 'Error: Bad request.',
  content: {
    'application/json': { schema: resolver(type({ 'errors?': type(ErrorSchema).array() })) },
  },
}
export const ForbiddenErrorResponse = {
  description: 'Error: Forbidden.',
  content: {
    'application/json': { schema: resolver(type({ 'errors?': type(ErrorSchema).array() })) },
  },
}
export const NoContentResponseResponse = { description: 'No content' }
export const NotFoundErrorResponse = {
  description: 'Error: Not found.',
  content: {
    'application/json': { schema: resolver(type({ 'errors?': type(ErrorSchema).array() })) },
  },
}
export const RedirectResponseResponse = {
  description: 'Redirect to another location',
  headers: {
    Location: {
      description: 'URL the client is redirected to.',
      schema: resolver(type('string.url')),
    },
  },
}
export const TooManyRequestsErrorResponse = {
  description: 'Error: Too many requests.',
  content: {
    'application/json': { schema: resolver(type({ 'errors?': type(ErrorSchema).array() })) },
  },
}
export const UnauthorizedErrorResponse = {
  description: 'Error: Unauthorized request.',
  content: {
    'application/json': { schema: resolver(type({ 'errors?': type(ErrorSchema).array() })) },
  },
}
