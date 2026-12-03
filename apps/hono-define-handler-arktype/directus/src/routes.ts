import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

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
}).export().FoldersSchema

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
})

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
}).export().UsersSchema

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
}).export().FilesSchema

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
})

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
})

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
})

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
})

export type Diff = typeof DiffSchema.infer

export const ErrorSchema = type({
  message: 'string',
  extensions: type({ code: 'string', '+': 'delete' }),
})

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
})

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
})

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
}).export().FlowsSchema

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
}).export().OperationsSchema

export type Operations = typeof OperationsSchema.infer

export const ItemsSchema = type({})

export type Items = typeof ItemsSchema.infer

export const MetadataSchema = type({
  'total_count?': type('number.integer').describe(
    "Returns the total item count of the collection you're querying.",
  ),
  'filter_count?': type('number.integer').describe(
    "Returns the item count of the collection you're querying, taking the current filter/search parameters into account.",
  ),
})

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
})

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
})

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
})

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
})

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
})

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
})

export type Revisions = typeof RevisionsSchema.infer

export const SchemaSchema = type({
  'version?': 'number.integer',
  'directus?': 'string',
  'vendor?': 'string',
  'collections?': type(CollectionsSchema).array(),
  'fields?': type(FieldsSchema).array(),
  'relations?': type(RelationsSchema).array(),
})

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
})

export type Settings = typeof SettingsSchema.infer

export const IdParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const UUIdParamsSchema = type('string')
export const CollectionParamsSchema = type('string')
export const BacklinkParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const ExportParamsSchema = type("'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'")
export const FieldsParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const GroupByParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const LimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= -1')
export const MetaParamsSchema = type('unknown').pipe((data, ctx) => {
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
})
export const OffsetParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 0')
export const PageParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 0')
export const SearchParamsSchema = type('string')
export const SortParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const VersionParamsSchema = type('string')
export const VersionRawParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))

export const KeyAuthSecurityScheme = { type: 'apiKey', in: 'query', name: 'access_token' }
export const AuthSecurityScheme = { type: 'apiKey', in: 'header', name: 'Authorization' }

export const BadRequestErrorResponse = {
  description: 'Error: Bad request.',
  content: { 'application/json': { schema: type({ 'errors?': type(ErrorSchema).array() }) } },
}
export const ForbiddenErrorResponse = {
  description: 'Error: Forbidden.',
  content: { 'application/json': { schema: type({ 'errors?': type(ErrorSchema).array() }) } },
}
export const NoContentResponseResponse = { description: 'No content' }
export const NotFoundErrorResponse = {
  description: 'Error: Not found.',
  content: { 'application/json': { schema: type({ 'errors?': type(ErrorSchema).array() }) } },
}
export const RedirectResponseResponse = {
  description: 'Redirect to another location',
  headers: {
    Location: { description: 'URL the client is redirected to.', schema: type('string.url') },
  },
}
export const TooManyRequestsErrorResponse = {
  description: 'Error: Too many requests.',
  content: { 'application/json': { schema: type({ 'errors?': type(ErrorSchema).array() }) } },
}
export const UnauthorizedErrorResponse = {
  description: 'Error: Unauthorized request.',
  content: { 'application/json': { schema: type({ 'errors?': type(ErrorSchema).array() }) } },
}

export const getActivityHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'groupBy?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'export?': "'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'",
      'backlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'meta?': type('unknown').pipe((data, ctx) => {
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
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(ActivitySchema).array(), 'meta?': MetadataSchema })[
      '~standard'
    ],
  },
})

export const getActivityIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': ActivitySchema })['~standard'] },
})

export const getAssetsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'key?': 'string',
      'transforms?': 'string',
      'download?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postAuthLoginHandler = defineHandler({
  json: {
    '~standard': type({
      email: type('string').describe(
        "Email address of the user you're retrieving the access token for.",
      ),
      password: type('string').describe('Password of the user.'),
      'mode?': type("'json' | 'cookie' | 'session'").describe(
        'Whether to retrieve the refresh token in the JSON response, or in a httpOnly cookie.',
      ),
      'otp?': type('string').describe("The user's one-time-password (if MFA is enabled)."),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type({
        'access_token?': 'string',
        'expires?': 'number.integer',
        'refresh_token?': 'string',
      }),
    })['~standard'],
  },
})

export const postAuthRefreshHandler = defineHandler({
  json: {
    '~standard': type({
      'refresh_token?': type('string').describe(
        "JWT access token you want to refresh. This token can't be expired.",
      ),
      'mode?': type("'json' | 'cookie' | 'session'").describe(
        'Whether to submit and retrieve the refresh token in the JSON response, or in a httpOnly cookie.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type({
        'access_token?': 'string',
        'expires?': 'number.integer',
        'refresh_token?': 'string',
      }),
    })['~standard'],
  },
})

export const postAuthLogoutHandler = defineHandler({
  json: {
    '~standard': type({
      'refresh_token?': type('string').describe(
        "The refresh token to invalidate. If you have the refresh token in a cookie through /auth/login, you don't have to submit it here.",
      ),
      'mode?': type("'json' | 'cookie' | 'session'").describe(
        'Whether the refresh token is submitted in the JSON response, or in a httpOnly cookie.',
      ),
    })['~standard'],
  },
})

export const postAuthPasswordRequestHandler = defineHandler({
  json: {
    '~standard': type({
      email: type('string').describe("Email address of the user you're requesting a reset for."),
    })['~standard'],
  },
})

export const postAuthPasswordResetHandler = defineHandler({
  json: {
    '~standard': type({
      token: type('string').describe('One-time use JWT token that is used to verify the user.'),
      password: type('string').describe('New password for the user.'),
    })['~standard'],
  },
})

export const getAuthOauthHandler = defineHandler({
  response: { '~standard': type({ 'public?': 'boolean', 'data?': 'string[]' })['~standard'] },
})

export const getAuthOauthProviderHandler = defineHandler({
  param: { '~standard': type({ provider: 'string' })['~standard'] },
  query: { '~standard': type({ 'redirect?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'public?': 'boolean', 'data?': type({ 'token?': 'string' }) })['~standard'],
  },
})

export const getItemsCollectionHandler = defineHandler({
  param: { '~standard': type({ collection: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'groupBy?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'export?': "'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'",
      'version?': 'string',
      'backlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'meta?': type('unknown').pipe((data, ctx) => {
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
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(type({})).array(), 'meta?': MetadataSchema })['~standard'],
  },
})

export const postItemsCollectionHandler = defineHandler({
  param: { '~standard': type({ collection: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const deleteItemsCollectionHandler = defineHandler({
  param: { '~standard': type({ collection: 'string' })['~standard'] },
})

export const patchItemsCollectionHandler = defineHandler({
  param: { '~standard': type({ collection: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(type({})).array() })['~standard'] },
})

export const getItemsCollectionIdHandler = defineHandler({
  param: {
    '~standard': type({
      collection: 'string',
      id: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe('Incremental index of the item.'),
          type('string').describe('Unique identifier of the item.'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'version?': 'string',
      'versionRaw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type({}) })['~standard'] },
})

export const deleteItemsCollectionIdHandler = defineHandler({
  param: {
    '~standard': type({
      collection: 'string',
      id: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe('Incremental index of the item.'),
          type('string').describe('Unique identifier of the item.'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
})

export const patchItemsCollectionIdHandler = defineHandler({
  param: {
    '~standard': type({
      collection: 'string',
      id: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe('Incremental index of the item.'),
          type('string').describe('Unique identifier of the item.'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({})['~standard'] },
  response: { '~standard': type({ 'data?': type({}) })['~standard'] },
})

export const getPresetsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'groupBy?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'export?': "'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'",
      'backlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'meta?': type('unknown').pipe((data, ctx) => {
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
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(PresetsSchema).array(), 'meta?': MetadataSchema })[
      '~standard'
    ],
  },
})

export const postPresetsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      collection: type('string').describe('What collection this collection preset is used for.'),
      'title?': type('string').describe(
        'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
      ),
      'role?': type('string').describe(
        'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
      ),
      'search?': type('string').describe(
        'What the user searched for in search/filter in the header bar.',
      ),
      'filters?': type(
        type({
          'key?': 'string',
          'field?': 'string',
          'operator?': 'string',
          'value?': 'number.integer',
        }),
      ).array(),
      'layout?': type('string').describe('Name of the view type that is used.'),
      'layout_query?': type('string').describe(
        "Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
      ),
      'layout_options?': type('string').describe(
        'Options of the views. The properties in here are controlled by the layout.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': PresetsSchema })['~standard'] },
})

export const deletePresetsHandler = defineHandler({})

export const patchPresetsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'keys?': 'string[]',
      'data?': type({
        collection: type('string').describe('What collection this collection preset is used for.'),
        'title?': type('string').describe(
          'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
        ),
        'role?': type('string').describe(
          'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
        ),
        'search?': type('string').describe(
          'What the user searched for in search/filter in the header bar.',
        ),
        'filters?': type(
          type({
            'key?': 'string',
            'field?': 'string',
            'operator?': 'string',
            'value?': 'number.integer',
          }),
        ).array(),
        'layout?': type('string').describe('Name of the view type that is used.'),
        'layout_query?': type('string').describe(
          "Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
        ),
        'layout_options?': type('string').describe(
          'Options of the views. The properties in here are controlled by the layout.',
        ),
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(PresetsSchema).array() })['~standard'] },
})

export const getPresetsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': PresetsSchema })['~standard'] },
})

export const deletePresetsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchPresetsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      collection: type('string').describe('What collection this collection preset is used for.'),
      'title?': type('string').describe(
        'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
      ),
      'role?': type('number.integer').describe(
        'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
      ),
      'search_query?': type('string').describe(
        'What the user searched for in search/filter in the header bar.',
      ),
      'filters?': type(
        type({ 'field?': 'string', 'operator?': 'string', 'value?': 'number.integer' }),
      ).array(),
      'view_type?': type('string').describe(
        'Name of the view type that is used. Defaults to tabular.',
      ),
      'view_query?': type('string').describe(
        "View query that's saved per view type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
      ),
      'view_options?': type('string').describe(
        'Options of the views. The properties in here are controlled by the layout.',
      ),
      'translation?': type({}).describe(
        'Key value pair of language-translation. Can be used to translate the bookmark title in multiple languages.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': PresetsSchema })['~standard'] },
})

export const getCollectionsHandler = defineHandler({
  response: { '~standard': type({ 'data?': type(CollectionsSchema).array() })['~standard'] },
})

export const postCollectionsHandler = defineHandler({
  json: { '~standard': type('unknown | unknown')['~standard'] },
  response: { '~standard': type({ 'data?': CollectionsSchema })['~standard'] },
})

export const getCollectionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type({ 'data?': CollectionsSchema })['~standard'] },
})

export const deleteCollectionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchCollectionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'meta?': type({
        'icon?': type('string | null').describe(
          "Name of a Google Material Design Icon that's assigned to this collection.",
        ),
        'color?': type('string | null').describe(
          'Choose the color for the icon assigned to this collection.',
        ),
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
        'translation?': type('string | null').describe(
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
      }).describe('Metadata of the collection.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': CollectionsSchema })['~standard'] },
})

export const getCommentsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'groupBy?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'export?': "'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'",
      'backlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'meta?': type('unknown').pipe((data, ctx) => {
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
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(CommentsSchema).array(), 'meta?': MetadataSchema })[
      '~standard'
    ],
  },
})

export const postCommentsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      collection: type('string').describe('Which collection this collection comment is for.'),
      item: 'string',
      comment: 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': CommentsSchema })['~standard'] },
})

export const deleteCommentsHandler = defineHandler({})

export const patchCommentsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'keys?': 'string[]',
      'data?': type({
        collection: type('string').describe('Which collection this collection comment is for.'),
        'item?': 'string',
        'comment?': 'string',
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(CommentsSchema).array() })['~standard'] },
})

export const getCommentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': CommentsSchema })['~standard'] },
})

export const deleteCommentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchCommentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      collection: type('string').describe('Which collection this comment is for.'),
      'item?': 'string',
      'comment?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': CommentsSchema })['~standard'] },
})

export const getExtensionsHandler = defineHandler({
  response: { '~standard': type({ 'data?': type(ExtensionsSchema).array() })['~standard'] },
})

export const patchExtensionsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'meta?': type({
        'enabled?': type('boolean').describe('Whether or not the extension is enabled.'),
      }).describe(
        'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': ExtensionsSchema })['~standard'] },
})

export const patchExtensionsBundleNameHandler = defineHandler({
  param: { '~standard': type({ bundle: 'string', name: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'meta?': type({
        'enabled?': type('boolean').describe('Whether or not the extension is enabled.'),
      }).describe(
        'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': ExtensionsSchema })['~standard'] },
})

export const getFieldsHandler = defineHandler({
  response: { '~standard': type({ 'data?': type(FieldsSchema).array() })['~standard'] },
})

export const getFieldsCollectionHandler = defineHandler({
  param: { '~standard': type({ collection: 'string' })['~standard'] },
  response: { '~standard': type({ 'data?': type(FieldsSchema).array() })['~standard'] },
})

export const postFieldsCollectionHandler = defineHandler({
  param: { '~standard': type({ collection: 'string' })['~standard'] },
  json: {
    '~standard': type({
      field: type('string').describe(
        'Unique name of the field. Field name is unique within the collection.',
      ),
      type: type('string').describe('Directus specific data type. Used to cast values in the API.'),
      'schema?': type({
        'name?': type('string').describe('The name of the field.'),
        'table?': type('string').describe('The collection of the field.'),
        'type?': type('string').describe('The type of the field.'),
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
          'special?': type('string[] | null').describe('Transformation flag for field'),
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
            'If the field can be altered by the end user. Directus system fields have this value set to `true`.',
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
          'group?': type('number.integer | null').describe(
            'What field group this field is part of.',
          ),
          'translation?': type(type({}))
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
      datatype: 'unknown',
      length: 'unknown',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': FieldsSchema })['~standard'] },
})

export const getFieldsCollectionIdHandler = defineHandler({
  param: { '~standard': type({ collection: 'string', id: 'string' })['~standard'] },
  response: { '~standard': type({ 'data?': FieldsSchema })['~standard'] },
})

export const deleteFieldsCollectionIdHandler = defineHandler({
  param: { '~standard': type({ collection: 'string', id: 'string' })['~standard'] },
})

export const patchFieldsCollectionIdHandler = defineHandler({
  param: { '~standard': type({ collection: 'string', id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'field?': type('string').describe(
        'Unique name of the field. Field name is unique within the collection.',
      ),
      'type?': type('string').describe(
        'Directus specific data type. Used to cast values in the API.',
      ),
      'schema?': type({
        'name?': type('string').describe('The name of the field.'),
        'table?': type('string').describe('The collection of the field.'),
        'type?': type('string').describe('The type of the field.'),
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
          'special?': type('string[] | null').describe('Transformation flag for field'),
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
            'If the field can be altered by the end user. Directus system fields have this value set to `true`.',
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
          'group?': type('number.integer | null').describe(
            'What field group this field is part of.',
          ),
          'translation?': type(type({}))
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
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': FieldsSchema })['~standard'] },
})

export const getFilesHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'groupBy?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'export?': "'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'",
      'backlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'meta?': type('unknown').pipe((data, ctx) => {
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
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(FilesSchema).array(), 'meta?': MetadataSchema })['~standard'],
  },
})

export const postFilesHandler = defineHandler({
  json: { '~standard': type({ 'data?': 'string' })['~standard'] },
  response: { '~standard': type({ 'data?': FilesSchema })['~standard'] },
})

export const deleteFilesHandler = defineHandler({})

export const patchFilesHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  json: {
    '~standard': type({ 'data?': type({ 'data?': 'string' }), 'keys?': 'string[]' })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(FilesSchema).array() })['~standard'] },
})

export const getFilesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': FilesSchema })['~standard'] },
})

export const deleteFilesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchFilesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'title?': type('string').describe(
        'Title for the file. Is extracted from the filename on upload, but can be edited by the user.',
      ),
      'filename_download?': type('string').describe('Preferred filename when file is downloaded.'),
      'description?': type('string | null').describe('Description for the file.'),
      'folder?': type(type('string').or(FoldersSchema))
        .or('null')
        .describe('Virtual folder where this file resides in.'),
      'tags?': type('string[] | null').describe(
        'Tags for the file. Is automatically populated based on Exif data for images.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': FilesSchema })['~standard'] },
})

export const getFlowsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'groupBy?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'export?': "'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'",
      'backlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'meta?': type('unknown').pipe((data, ctx) => {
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
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(FlowsSchema).array(), 'meta?': MetadataSchema })['~standard'],
  },
})

export const postFlowsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': FlowsSchema['~standard'] },
  response: { '~standard': type({ 'data?': FlowsSchema })['~standard'] },
})

export const deleteFlowsHandler = defineHandler({})

export const patchFlowsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': FlowsSchema, 'keys?': 'string[]' })['~standard'] },
  response: { '~standard': type({ 'data?': type(FlowsSchema).array() })['~standard'] },
})

export const getFlowsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type({ 'data?': FlowsSchema })['~standard'] },
})

export const deleteFlowsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchFlowsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': FlowsSchema['~standard'] },
  response: { '~standard': type({ 'data?': FlowsSchema })['~standard'] },
})

export const getFoldersHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'groupBy?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'export?': "'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'",
      'backlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'meta?': type('unknown').pipe((data, ctx) => {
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
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(FoldersSchema).array(), 'meta?': MetadataSchema })[
      '~standard'
    ],
  },
})

export const postFoldersHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string').describe('Name of the folder.'),
      'parent?': type('number.integer').describe(
        'Unique identifier of the parent folder. This allows for nested folders.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': FoldersSchema })['~standard'] },
})

export const deleteFoldersHandler = defineHandler({})

export const patchFoldersHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'data?': type({
        name: type('string').describe('Name of the folder.'),
        'parent?': type('number.integer').describe(
          'Unique identifier of the parent folder. This allows for nested folders.',
        ),
      }),
      'keys?': 'string[]',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(FoldersSchema).array() })['~standard'] },
})

export const getFoldersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': FoldersSchema })['~standard'] },
})

export const deleteFoldersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchFoldersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': type('string').describe("Name of the folder. Can't be null or empty."),
      'parent?': type('number.integer').describe(
        'Unique identifier of the parent folder. This allows for nested folders.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': FoldersSchema })['~standard'] },
})

export const getOperationsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'groupBy?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'export?': "'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'",
      'backlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'meta?': type('unknown').pipe((data, ctx) => {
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
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(OperationsSchema).array(), 'meta?': MetadataSchema })[
      '~standard'
    ],
  },
})

export const postOperationsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': OperationsSchema['~standard'] },
  response: { '~standard': type({ 'data?': OperationsSchema })['~standard'] },
})

export const deleteOperationsHandler = defineHandler({})

export const patchOperationsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': OperationsSchema, 'keys?': 'string[]' })['~standard'] },
  response: { '~standard': type({ 'data?': type(OperationsSchema).array() })['~standard'] },
})

export const getOperationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type({ 'data?': OperationsSchema })['~standard'] },
})

export const deleteOperationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchOperationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': OperationsSchema['~standard'] },
  response: { '~standard': type({ 'data?': OperationsSchema })['~standard'] },
})

export const getPermissionsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'groupBy?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'export?': "'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'",
      'backlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'meta?': type('unknown').pipe((data, ctx) => {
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
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(PermissionsSchema).array(), 'meta?': MetadataSchema })[
      '~standard'
    ],
  },
})

export const postPermissionsHandler = defineHandler({
  json: {
    '~standard': type({
      'collection?': type('string').describe('What collection this permission applies to.'),
      'comment?': type("'none' | 'create' | 'update' | 'full'").describe(
        'If the user can post comments.',
      ),
      'create?': type("'none' | 'full'").describe('If the user can create items.'),
      'delete?': type("'none' | 'mine' | 'role' | 'full'").describe(
        'If the user can update items.',
      ),
      'explain?': type("'none' | 'create' | 'update' | 'always'").describe(
        'If the user is required to leave a comment explaining what was changed.',
      ),
      'read?': type("'none' | 'mine' | 'role' | 'full'").describe('If the user can read items.'),
      'role?': type('number.integer').describe(
        'Unique identifier of the role this permission applies to.',
      ),
      'read_field_blacklist?': type('string[]').describe(
        'Explicitly denies read access for specific fields.',
      ),
      'status?': type('string').describe('What status this permission applies to.'),
      'status_blacklist?': type('string[]').describe(
        'Explicitly denies specific statuses to be used.',
      ),
      'update?': type("'none' | 'mine' | 'role' | 'full'").describe(
        'If the user can update items.',
      ),
      'write_field_blacklist?': type('string[]').describe(
        'Explicitly denies write access for specific fields.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': PermissionsSchema })['~standard'] },
})

export const deletePermissionsHandler = defineHandler({})

export const patchPermissionsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'keys?': 'string[]',
      'data?': type({
        'collection?': type('string').describe('What collection this permission applies to.'),
        'comment?': type("'none' | 'create' | 'update' | 'full'").describe(
          'If the user can post comments.',
        ),
        'create?': type("'none' | 'full'").describe('If the user can create items.'),
        'delete?': type("'none' | 'mine' | 'role' | 'full'").describe(
          'If the user can update items.',
        ),
        'explain?': type("'none' | 'create' | 'update' | 'always'").describe(
          'If the user is required to leave a comment explaining what was changed.',
        ),
        'read?': type("'none' | 'mine' | 'role' | 'full'").describe('If the user can read items.'),
        'role?': type('number.integer').describe(
          'Unique identifier of the role this permission applies to.',
        ),
        'read_field_blacklist?': type('string[]').describe(
          'Explicitly denies read access for specific fields.',
        ),
        'status?': type('string').describe('What status this permission applies to.'),
        'status_blacklist?': type('string[]').describe(
          'Explicitly denies specific statuses to be used.',
        ),
        'update?': type("'none' | 'mine' | 'role' | 'full'").describe(
          'If the user can update items.',
        ),
        'write_field_blacklist?': type('string[]').describe(
          'Explicitly denies write access for specific fields.',
        ),
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(PermissionsSchema).array() })['~standard'] },
})

export const getPermissionsMeHandler = defineHandler({
  response: { '~standard': type({ 'data?': type(PermissionsSchema).array() })['~standard'] },
})

export const getPermissionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': PermissionsSchema })['~standard'] },
})

export const deletePermissionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchPermissionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'collection?': type({}).describe('What collection this permission applies to.'),
      'comment?': type("'none' | 'create' | 'update'").describe(
        'If the user can post comments. `full`.',
      ),
      'create?': type("'none' | 'full'").describe('If the user can create items.'),
      'delete?': type("'none' | 'mine' | 'role' | 'full'").describe(
        'If the user can update items.',
      ),
      'explain?': type("'none' | 'create' | 'update' | 'always'").describe(
        'If the user is required to leave a comment explaining what was changed.',
      ),
      'read?': type("'none' | 'mine' | 'role' | 'full'").describe('If the user can read items.'),
      'read_field_blacklist?': type({}).describe(
        'Explicitly denies read access for specific fields.',
      ),
      'role?': type({}).describe('Unique identifier of the role this permission applies to.'),
      'status?': type({}).describe('What status this permission applies to.'),
      'status_blacklist?': type({}).describe('Explicitly denies specific statuses to be used.'),
      'update?': type("'none' | 'mine' | 'role' | 'full'").describe(
        'If the user can update items.',
      ),
      'write_field_blacklist?': type({}).describe(
        'Explicitly denies write access for specific fields.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': PermissionsSchema })['~standard'] },
})

export const getRelationsHandler = defineHandler({
  response: { '~standard': type({ 'data?': type(RelationsSchema).array() })['~standard'] },
})

export const postRelationsHandler = defineHandler({
  json: {
    '~standard': type({
      'collection_many?': type('string').describe(
        'Collection that has the field that holds the foreign key.',
      ),
      'collection_one?': type('string').describe(
        'Collection on the _one_ side of the relationship.',
      ),
      'field_many?': type('string').describe(
        'Foreign key. Field that holds the primary key of the related collection.',
      ),
      'field_one?': type('string').describe(
        'Alias column that serves as the _one_ side of the relationship.',
      ),
      'junction_field?': type('string').describe(
        'Field on the junction table that holds the primary key of the related collection.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': RelationsSchema })['~standard'] },
})

export const getRelationsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': RelationsSchema })['~standard'] },
})

export const deleteRelationsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchRelationsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'collection_many?': type('string').describe(
        'Collection that has the field that holds the foreign key.',
      ),
      'collection_one?': type('string').describe(
        'Collection on the _one_ side of the relationship.',
      ),
      'field_many?': type('string').describe(
        'Foreign key. Field that holds the primary key of the related collection.',
      ),
      'field_one?': type('string').describe(
        'Alias column that serves as the _one_ side of the relationship.',
      ),
      'junction_field?': type('string').describe(
        'Field on the junction table that holds the primary key of the related collection.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': RelationsSchema })['~standard'] },
})

export const getRevisionsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'groupBy?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'export?': "'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'",
      'backlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'meta?': type('unknown').pipe((data, ctx) => {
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
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(RevisionsSchema).array(), 'meta?': MetadataSchema })[
      '~standard'
    ],
  },
})

export const getRevisionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': RevisionsSchema })['~standard'] },
})

export const getRolesHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'groupBy?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'export?': "'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'",
      'backlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'meta?': type('unknown').pipe((data, ctx) => {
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
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(RolesSchema).array(), 'meta?': MetadataSchema })['~standard'],
  },
})

export const postRolesHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'description?': type('string').describe('Description of the role.'),
      'enforce_tfa?': type('boolean').describe('Whether or not this role enforces the use of 2FA.'),
      'external_id?': type('string').describe('ID used with external services in SCIM.'),
      'ip_access?': type('string[]').describe(
        'Array of IP addresses that are allowed to connect to the API as a user of this role.',
      ),
      'module_listing?': type('string').describe(
        'Custom override for the admin app module bar navigation.',
      ),
      'name?': type('string').describe('Name of the role.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': RolesSchema })['~standard'] },
})

export const deleteRolesHandler = defineHandler({})

export const patchRolesHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'keys?': 'string[]',
      'data?': type({
        'description?': type('string').describe('Description of the role.'),
        'enforce_tfa?': type('boolean').describe(
          'Whether or not this role enforces the use of 2FA.',
        ),
        'external_id?': type('string').describe('ID used with external services in SCIM.'),
        'ip_access?': type('string[]').describe(
          'Array of IP addresses that are allowed to connect to the API as a user of this role.',
        ),
        'module_listing?': type('string').describe(
          'Custom override for the admin app module bar navigation.',
        ),
        'name?': type('string').describe('Name of the role.'),
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(RolesSchema).array() })['~standard'] },
})

export const getRolesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': RolesSchema })['~standard'] },
})

export const deleteRolesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchRolesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'description?': type('string').describe('Description of the role.'),
      'enforce_tfa?': type('boolean').describe('Whether or not this role enforces the use of 2FA.'),
      'external_id?': type('string').describe('ID used with external services in SCIM.'),
      'ip_access?': type('string[]').describe(
        'Array of IP addresses that are allowed to connect to the API as a user of this role.',
      ),
      'module_listing?': type('string').describe(
        'Custom override for the admin app module bar navigation.',
      ),
      'name?': type('string').describe('Name of the role.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': RolesSchema })['~standard'] },
})

export const getSchemaSnapshotHandler = defineHandler({
  query: {
    '~standard': type({
      'export?': "'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'",
      'includeCollections?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'excludeCollections?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': SchemaSchema })['~standard'] },
})

export const postSchemaApplyHandler = defineHandler({
  form: { '~standard': type({ 'file?': 'File' })['~standard'] },
  json: { '~standard': type({ 'data?': DiffSchema })['~standard'] },
})

export const postSchemaDiffHandler = defineHandler({
  query: {
    '~standard': type({
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'mode?': "'merge' | 'mirror'",
    })['~standard'],
  },
  form: { '~standard': type({ 'file?': 'File' })['~standard'] },
  json: { '~standard': type({ 'data?': SchemaSchema })['~standard'] },
  response: { '~standard': type({ 'data?': DiffSchema })['~standard'] },
})

export const getServerInfoHandler = defineHandler({
  response: { '~standard': type({ 'data?': type({}) })['~standard'] },
})

export const getServerPingHandler = defineHandler({})

export const getSettingsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': SettingsSchema })['~standard'] },
})

export const patchSettingsHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
  response: { '~standard': type({ 'data?': SettingsSchema })['~standard'] },
})

export const getUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'groupBy?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'export?': "'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'",
      'backlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'meta?': type('unknown').pipe((data, ctx) => {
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
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(UsersSchema).array(), 'meta?': MetadataSchema })['~standard'],
  },
})

export const postUsersHandler = defineHandler({
  json: { '~standard': UsersSchema['~standard'] },
  response: { '~standard': type({ 'data?': UsersSchema })['~standard'] },
})

export const deleteUsersHandler = defineHandler({})

export const patchUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': UsersSchema, 'keys?': 'string[]' })['~standard'] },
  response: { '~standard': type({ 'data?': type(UsersSchema).array() })['~standard'] },
})

export const getUsersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': UsersSchema })['~standard'] },
})

export const deleteUsersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchUsersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': UsersSchema['~standard'] },
  response: { '~standard': type({ 'data?': type({}) })['~standard'] },
})

export const postUsersIdTfaDisableHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postUsersInviteHandler = defineHandler({
  json: {
    '~standard': type({
      'email?': type('string').describe(
        'Email address or array of email addresses of the to-be-invited user(s).',
      ),
    })['~standard'],
  },
})

export const postUsersInviteAcceptHandler = defineHandler({
  json: {
    '~standard': type({
      'token?': type('string').describe('Accept invite token.'),
      'password?': type('string').describe('Password of the user.'),
    })['~standard'],
  },
})

export const getUsersMeHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': UsersSchema })['~standard'] },
})

export const patchUsersMeHandler = defineHandler({
  response: { '~standard': type({ 'data?': UsersSchema })['~standard'] },
})

export const postUsersMeTfaDisableHandler = defineHandler({})

export const postUsersMeTfaEnableHandler = defineHandler({
  json: {
    '~standard': type({
      secret: type('string').describe('The secret from the tfa/generate endpoint.'),
      otp: type('string').describe("One-time-password from the user's authenticator app."),
    })['~standard'],
  },
})

export const postUsersMeTfaGenerateHandler = defineHandler({
  json: {
    '~standard': type({
      'password?': type('string').describe(
        "The user's current password. Required when using the default authentication provider.",
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type({
        'secret?': type('string').describe(
          'Base32-encoded TOTP secret to store in the authenticator app.',
        ),
        'otpauth_url?': type('string').describe('OTPauth URI for QR code generation.'),
      }),
    })['~standard'],
  },
})

export const patchUsersMeTrackPageHandler = defineHandler({
  json: {
    '~standard': type({ 'last_page?': type('string').describe('Path of the page you used last.') })[
      '~standard'
    ],
  },
})

export const postUsersRegisterHandler = defineHandler({
  json: {
    '~standard': type({
      email: type('string.email').describe('Email address of the new user.'),
      password: type('string').describe('Password for the new user.'),
      'first_name?': type('string').describe('First name of the new user.'),
      'last_name?': type('string').describe('Last name of the new user.'),
      'verification_url?': type('string.url').describe(
        'Custom URL for the email verification link.',
      ),
    })['~standard'],
  },
})

export const getUsersRegisterVerifyEmailHandler = defineHandler({
  query: { '~standard': type({ token: 'string' })['~standard'] },
})

export const postUtilsSortCollectionHandler = defineHandler({
  param: { '~standard': type({ collection: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'item?': type('number').describe('Primary key of item to move'),
      'to?': type('number').describe('Primary key of item where to move the current item to'),
    })['~standard'],
  },
})

export const postUtilsImportHandler = defineHandler({
  query: {
    '~standard': type({
      'mode?': "'add' | 'merge'",
      'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'dangerouslyAllowDelete?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'file?': type('File').describe(
        'A JSON file containing an array of `{ collection, items }` objects.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type({
        'applied?': type('boolean').describe(
          'Whether the changes were committed. `false` for a dry run.',
        ),
        'mode?': "'add' | 'merge'",
        'collections?': type({
          '[string]': type({
            'existing?': type('string[]').describe(
              'Primary keys of pre-existing records that were matched and updated.',
            ),
            'new?': type('string[]').describe('Primary keys of newly created records.'),
            'deleted?': type('string[]').describe(
              'Primary keys of records that were deleted (only when `dangerouslyAllowDelete` is set).',
            ),
            'mapped?': type({}).describe(
              'Provided primary key -> new primary key, for records whose key was remapped.',
            ),
          }),
        }).describe('Per-collection summary of the changes made.'),
      }),
    })['~standard'],
  },
})

export const postUtilsImportCollectionHandler = defineHandler({
  param: { '~standard': type({ collection: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'background?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  form: { '~standard': type({ 'file?': 'File' })['~standard'] },
})

export const postUtilsExportCollectionHandler = defineHandler({
  param: { '~standard': type({ collection: 'string' })['~standard'] },
  json: {
    '~standard': type({
      format: type("'csv' | 'csv_utf8' | 'xml' | 'json' | 'yaml'").describe(
        'What file format to save the export to.',
      ),
      query: QuerySchema,
      'file?': FilesSchema.describe('Optional file metadata to apply to the created file.'),
    })['~standard'],
  },
})

export const postUtilsCacheClearHandler = defineHandler({})

export const getUtilsRandomStringHandler = defineHandler({
  query: {
    '~standard': type({
      'length?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': 'string' })['~standard'] },
})

export const getVersionsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'groupBy?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'export?': "'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'",
      'backlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'meta?': type('unknown').pipe((data, ctx) => {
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
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(VersionsSchema).array(), 'meta?': MetadataSchema })[
      '~standard'
    ],
  },
})

export const postVersionsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': VersionsSchema['~standard'] },
  response: { '~standard': type({ 'data?': VersionsSchema })['~standard'] },
})

export const deleteVersionsHandler = defineHandler({})

export const patchVersionsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': VersionsSchema, 'keys?': 'string[]' })['~standard'] },
  response: { '~standard': type({ 'data?': type(VersionsSchema).array() })['~standard'] },
})

export const getVersionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': VersionsSchema })['~standard'] },
})

export const deleteVersionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchVersionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': VersionsSchema['~standard'] },
  response: { '~standard': type({ 'data?': VersionsSchema })['~standard'] },
})

export const postVersionsIdSaveHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': type({})['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getVersionsIdCompareHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type({ 'data?': type({}) })['~standard'] },
})

export const postVersionsIdPromoteHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'mainHash?': type('string').describe('Hash of the main version of the item to be promoted.'),
      'fields?': type('string').describe(
        'Optional array of field names of which the values are to be promoted.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})
