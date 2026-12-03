import { resolver } from 'hono-openapi'
import * as z from 'zod'

type FoldersType = {
  id?: string
  name?: string
  parent?: string | FoldersType
  type?: 'files' | 'flows'
}

export const FoldersSchema: z.ZodType<FoldersType> = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the folder.',
        examples: ['0cf0e03d-4364-45df-b77b-ca61f61869d2'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the folder.', examples: ['New York'] })
      .exactOptional(),
    parent: z
      .xor([z.string(), z.lazy(() => FoldersSchema)])
      .nullable()
      .meta({
        description: 'Unique identifier of the parent folder. This allows for nested folders.',
        examples: [null],
      })
      .exactOptional(),
    type: z
      .enum(['files', 'flows'])
      .default('files')
      .meta({
        description: 'The type of folder. One of `files` (file library) or `flows`.',
        examples: ['files'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'Folders' })

export type Folders = z.infer<typeof FoldersSchema>

export const RolesSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the role.',
        examples: ['2f24211d-d928-469a-aea3-3c8f53d4e426'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the role.', examples: ['Administrator'] })
      .exactOptional(),
    icon: z
      .string()
      .meta({ description: "The role's icon.", examples: ['verified_user'] })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'Description of the role.',
        examples: ['Admins have access to all managed data within the system by default'],
      })
      .exactOptional(),
    ip_access: z
      .array(z.string())
      .meta({
        description:
          'Array of IP addresses that are allowed to connect to the API as a user of this role.',
        examples: [[]],
      })
      .exactOptional(),
    enforce_tfa: z
      .boolean()
      .meta({ description: 'Whether or not this role enforces the use of 2FA.', examples: [false] })
      .exactOptional(),
    admin_access: z
      .boolean()
      .meta({ description: 'Admin role. If true, skips all permission checks.', examples: [false] })
      .exactOptional(),
    app_access: z
      .boolean()
      .meta({ description: 'The users in the role are allowed to use the app.', examples: [true] })
      .exactOptional(),
  })
  .meta({ ref: 'Roles' })

export type Roles = z.infer<typeof RolesSchema>

type UsersType = {
  id?: string
  first_name?: string
  last_name?: string
  email?: string
  password?: string
  location?: string | null
  title?: string | null
  description?: string | null
  tags?: string[] | null
  avatar?: string | z.infer<typeof FilesSchema>
  language?: string
  theme?: 'light' | 'dark' | 'auto'
  tfa_secret?: string | null
  status?: 'active' | 'invited' | 'draft' | 'suspended' | 'deleted'
  role?: string | z.infer<typeof RolesSchema>
  token?: string | null
  last_access?: string | null
  last_page?: string | null
}

export const UsersSchema: z.ZodType<UsersType> = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the user.',
        examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
      })
      .exactOptional(),
    first_name: z
      .string()
      .meta({ description: 'First name of the user.', examples: ['Admin'] })
      .exactOptional(),
    last_name: z
      .string()
      .meta({ description: 'Last name of the user.', examples: ['User'] })
      .exactOptional(),
    email: z
      .email()
      .meta({ description: 'Unique email address for the user.', examples: ['admin@example.com'] })
      .exactOptional(),
    password: z.string().meta({ description: 'Password of the user.' }).exactOptional(),
    location: z
      .string()
      .nullable()
      .meta({ description: "The user's location.", examples: [null] })
      .exactOptional(),
    title: z
      .string()
      .nullable()
      .meta({ description: "The user's title.", examples: [null] })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: "The user's description.", examples: [null] })
      .exactOptional(),
    tags: z
      .array(z.string())
      .nullable()
      .meta({ description: "The user's tags.", examples: [null] })
      .exactOptional(),
    avatar: z
      .xor([z.string(), z.lazy(() => FilesSchema)])
      .nullable()
      .meta({ description: "The user's avatar.", examples: [null] })
      .exactOptional(),
    language: z
      .string()
      .meta({ description: "The user's language used in Directus.", examples: ['en-US'] })
      .exactOptional(),
    theme: z
      .enum(['light', 'dark', 'auto'])
      .meta({ description: 'What theme the user is using.', examples: ['auto'] })
      .exactOptional(),
    tfa_secret: z
      .string()
      .nullable()
      .meta({
        description: "The 2FA secret string that's used to generate one time passwords.",
        examples: [null],
      })
      .exactOptional(),
    status: z
      .enum(['active', 'invited', 'draft', 'suspended', 'deleted'])
      .meta({ description: 'Status of the user.', examples: ['active'] })
      .exactOptional(),
    role: z
      .xor([z.string(), RolesSchema])
      .meta({
        description: 'Unique identifier of the role of this user.',
        examples: ['2f24211d-d928-469a-aea3-3c8f53d4e426'],
      })
      .exactOptional(),
    token: z
      .string()
      .nullable()
      .meta({ description: 'Static token for the user.' })
      .exactOptional(),
    last_access: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'When this user used the API last.',
        examples: ['2020-05-31T14:32:37Z'],
      })
      .exactOptional(),
    last_page: z
      .string()
      .nullable()
      .meta({
        description: 'Last page that the user was on.',
        examples: ['/my-project/settings/collections/a'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'Users' })

export type Users = z.infer<typeof UsersSchema>

type FilesType = {
  id?: string
  storage?: string
  filename_disk?: string
  filename_download?: string
  title?: string
  type?: string
  folder?: string | z.infer<typeof FoldersSchema>
  created_on?: string
  uploaded_by?: string | z.infer<typeof UsersSchema>
  uploaded_on?: string
  charset?: string | null
  filesize?: number
  width?: number | null
  height?: number | null
  duration?: number | null
  embed?: string | null
  description?: string | null
  location?: string | null
  tags?: string[] | null
  metadata?: { [key: string]: unknown } | null
}

export const FilesSchema: z.ZodType<FilesType> = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the file.',
        examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'],
      })
      .exactOptional(),
    storage: z
      .string()
      .meta({
        description:
          'Where the file is stored. Either `local` for the local filesystem or the name of the storage adapter (for example `s3`).',
        examples: ['local'],
      })
      .exactOptional(),
    filename_disk: z
      .string()
      .meta({
        description:
          'Name of the file on disk. By default, Directus uses a random hash for the filename.',
        examples: ['a88c3b72-ac58-5436-a4ec-b2858531333a.jpg'],
      })
      .exactOptional(),
    filename_download: z
      .string()
      .meta({
        description: "How you want to the file to be named when it's being downloaded.",
        examples: ['avatar.jpg'],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Title for the file. Is extracted from the filename on upload, but can be edited by the user.',
        examples: ['User Avatar'],
      })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'MIME type of the file.', examples: ['image/jpeg'] })
      .exactOptional(),
    folder: z
      .xor([z.string(), FoldersSchema])
      .nullable()
      .meta({ description: 'Virtual folder where this file resides in.', examples: [null] })
      .exactOptional(),
    created_on: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the file was created.', examples: ['2019-12-03T00:10:15+00:00'] })
      .exactOptional(),
    uploaded_by: z
      .xor([z.string(), z.lazy(() => UsersSchema)])
      .meta({
        description: 'Who uploaded the file.',
        examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
      })
      .exactOptional(),
    uploaded_on: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the file was last uploaded/replaced.',
        examples: ['2019-12-03T00:10:15+00:00'],
      })
      .exactOptional(),
    charset: z
      .string()
      .nullable()
      .meta({ description: 'Character set of the file.', examples: ['binary'] })
      .exactOptional(),
    filesize: z
      .int()
      .meta({ description: 'Size of the file in bytes.', examples: [137862] })
      .exactOptional(),
    width: z
      .int()
      .nullable()
      .meta({
        description: 'Width of the file in pixels. Only applies to images.',
        examples: [800],
      })
      .exactOptional(),
    height: z
      .int()
      .nullable()
      .meta({
        description: 'Height of the file in pixels. Only applies to images.',
        examples: [838],
      })
      .exactOptional(),
    duration: z
      .int()
      .nullable()
      .meta({
        description: 'Duration of the file in seconds. Only applies to audio and video.',
        examples: [0],
      })
      .exactOptional(),
    embed: z
      .string()
      .nullable()
      .meta({ description: 'Where the file was embedded from.', examples: [null] })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'Description for the file.' })
      .exactOptional(),
    location: z
      .string()
      .nullable()
      .meta({
        description:
          'Where the file was created. Is automatically populated based on Exif data for images.',
      })
      .exactOptional(),
    tags: z
      .array(z.string())
      .nullable()
      .meta({
        description: 'Tags for the file. Is automatically populated based on Exif data for images.',
      })
      .exactOptional(),
    metadata: z
      .object({})
      .nullable()
      .meta({ description: 'IPTC, Exif, and ICC metadata extracted from file' })
      .exactOptional(),
  })
  .meta({ ref: 'Files' })

export type Files = z.infer<typeof FilesSchema>

export const CollectionsSchema = z
  .object({
    collection: z
      .string()
      .meta({ description: 'The collection key.', examples: ['customers'] })
      .exactOptional(),
    meta: z
      .object({
        collection: z
          .string()
          .meta({ description: 'The collection key.', examples: ['customers'] })
          .exactOptional(),
        icon: z
          .string()
          .nullable()
          .meta({
            description:
              "Name of a Google Material Design Icon that's assigned to this collection.",
            examples: ['people'],
          })
          .exactOptional(),
        color: z
          .string()
          .nullable()
          .meta({
            description: 'Choose an accent color for this collection.',
            examples: ['#6644ff'],
          })
          .exactOptional(),
        note: z
          .string()
          .nullable()
          .meta({ description: 'A note describing the collection.', examples: [null] })
          .exactOptional(),
        display_template: z
          .string()
          .nullable()
          .meta({
            description:
              'Text representation of how items from this collection are shown across the system.',
            examples: [null],
          })
          .exactOptional(),
        hidden: z
          .boolean()
          .meta({
            description:
              'Whether or not the collection is hidden from the navigation in the admin app.',
            examples: [false],
          })
          .exactOptional(),
        singleton: z
          .boolean()
          .meta({
            description: 'Whether or not the collection is treated as a single object.',
            examples: [false],
          })
          .exactOptional(),
        translations: z
          .string()
          .nullable()
          .meta({
            description:
              "Key value pairs of how to show this collection's name in different languages in the admin app.",
            examples: [null],
          })
          .exactOptional(),
        versioning: z
          .boolean()
          .meta({
            description: 'Whether or not Content Versioning is enabled for this collection.',
            examples: [false],
          })
          .exactOptional(),
        archive_field: z
          .string()
          .nullable()
          .meta({ description: 'What field holds the archive value.', examples: [null] })
          .exactOptional(),
        archive_app_filter: z
          .string()
          .nullable()
          .meta({ description: 'What value to use for "archived" items.', examples: [null] })
          .exactOptional(),
        archive_value: z
          .string()
          .nullable()
          .meta({ description: 'What value to use to "unarchive" items.', examples: [null] })
          .exactOptional(),
        unarchive_value: z
          .string()
          .nullable()
          .meta({ description: 'Whether or not to show the "archived" filter.', examples: [null] })
          .exactOptional(),
        sort_field: z
          .string()
          .nullable()
          .meta({ description: 'The sort field in the collection.', examples: [null] })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'Metadata of the collection.', examples: [null] })
      .exactOptional(),
    schema: z
      .object({
        name: z
          .string()
          .meta({ description: 'The collection key.', examples: ['customers'] })
          .exactOptional(),
        schema: z
          .string()
          .meta({ description: 'Database schema (pg only).', examples: ['public'] })
          .exactOptional(),
        comment: z
          .string()
          .nullable()
          .meta({ description: 'Comment as saved in the database.', examples: [null] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'Collections' })

export type Collections = z.infer<typeof CollectionsSchema>

export const ActivitySchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'Unique identifier for the object.', examples: [2] })
      .exactOptional(),
    action: z
      .enum(['create', 'update', 'delete', 'login'])
      .meta({ description: 'Action that was performed.', examples: ['update'] })
      .exactOptional(),
    user: z
      .xor([z.string(), UsersSchema])
      .nullable()
      .meta({ description: 'The user who performed this action.' })
      .exactOptional(),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the action happened.', examples: ['2019-12-05T22:52:09Z'] })
      .exactOptional(),
    ip: z
      .xor([z.ipv4()])
      .meta({
        description: 'The IP address of the user at the time the action took place.',
        examples: ['127.0.0.1'],
      })
      .exactOptional(),
    user_agent: z
      .string()
      .meta({
        description: 'User agent string of the browser the user used when the action took place.',
        examples: [
          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_1) AppleWebKit/537.36 (KHTML,like Gecko) Chrome/78.0.3904.108 Safari/537.36',
        ],
      })
      .exactOptional(),
    origin: z
      .string()
      .meta({
        description: 'Origin of the request when the action took place.',
        examples: ['https://directus.com'],
      })
      .exactOptional(),
    collection: z
      .xor([z.string(), CollectionsSchema])
      .meta({ description: 'Collection identifier in which the item resides.' })
      .exactOptional(),
    item: z
      .string()
      .meta({
        description:
          'Unique identifier for the item the action applied to. This is always a string, even for integer primary keys.',
        examples: ['328'],
      })
      .exactOptional(),
    comment: z
      .string()
      .nullable()
      .meta({
        description:
          'User comment. This will store the comments that show up in the right sidebar of the item edit page in the admin app.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ ref: 'Activity' })

export type Activity = z.infer<typeof ActivitySchema>

export const CommentsSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for this single collection preset.',
        examples: ['81dfa7e0-56d2-471f-b96a-1cf8a62bdf28'],
      })
      .exactOptional(),
    collection: z
      .xor([z.string(), CollectionsSchema])
      .meta({
        description: 'The collection of the item the Comment is created for.',
        examples: ['articles'],
      })
      .exactOptional(),
    item: z
      .string()
      .meta({ description: 'The item the Comment is created for.', examples: ['123'] })
      .exactOptional(),
    comment: z
      .string()
      .meta({
        description:
          'User comment. This will store the comments that show up in the right sidebar of the item edit page in the admin app.',
        examples: ['This is a comment'],
      })
      .exactOptional(),
    date_created: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'When the Comment was created.', examples: ['2024-01-23T12:34:56Z'] })
      .exactOptional(),
    date_updated: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'When the Comment was updated.', examples: ['2024-01-23T12:34:56Z'] })
      .exactOptional(),
    user_created: z
      .xor([z.string(), UsersSchema])
      .meta({
        description: 'User that created the Comment.',
        examples: ['81dfa7e0-56d2-471f-b96a-1cf8a62bdf28'],
      })
      .exactOptional(),
    user_updated: z
      .xor([z.string(), UsersSchema])
      .meta({
        description: 'User that updated the Comment.',
        examples: ['81dfa7e0-56d2-471f-b96a-1cf8a62bdf28'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'Comments' })

export type Comments = z.infer<typeof CommentsSchema>

export const DiffSchema = z
  .object({
    hash: z.string().exactOptional(),
    diff: z
      .object({
        collections: z
          .array(
            z.object({
              collection: z.string().exactOptional(),
              diff: z.array(z.object({})).exactOptional(),
            }),
          )
          .exactOptional(),
        fields: z
          .array(
            z.object({
              collection: z.string().exactOptional(),
              field: z.string().exactOptional(),
              diff: z.array(z.object({})).exactOptional(),
            }),
          )
          .exactOptional(),
        relations: z
          .array(
            z.object({
              collection: z.string().exactOptional(),
              field: z.string().exactOptional(),
              related_collection: z.string().exactOptional(),
              diff: z.array(z.object({})).exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'Diff' })

export type Diff = z.infer<typeof DiffSchema>

export const ErrorSchema = z
  .object({ message: z.string(), extensions: z.looseObject({ code: z.string() }) })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const ExtensionsSchema = z
  .object({
    bundle: z
      .string()
      .nullable()
      .meta({
        description: 'Name of the bundle the extension is in.',
        examples: ['directus-extension-my-bundle'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Unique name of the extension.', examples: ['my-bundle-operation'] })
      .exactOptional(),
    meta: z
      .object({
        enabled: z
          .boolean()
          .meta({ description: 'Whether or not the extension is enabled.', examples: [true] })
          .exactOptional(),
      })
      .meta({
        description:
          'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
      })
      .exactOptional(),
    schema: z
      .object({
        type: z
          .string()
          .meta({ description: 'Type of the extension.', examples: ['operation'] })
          .exactOptional(),
        local: z
          .boolean()
          .meta({
            description:
              'Whether the extension exists in the local extensions folder or is loaded from `node_modules``.',
            examples: [true],
          })
          .exactOptional(),
      })
      .meta({ description: "Information about the installed extension. Can't be changed." })
      .exactOptional(),
  })
  .meta({ ref: 'Extensions' })

export type Extensions = z.infer<typeof ExtensionsSchema>

export const FieldsSchema = z
  .object({
    collection: z
      .string()
      .meta({
        description: 'Unique name of the collection this field is in.',
        examples: ['about_us'],
      })
      .exactOptional(),
    field: z
      .string()
      .meta({
        description: 'Unique name of the field. Field name is unique within the collection.',
        examples: ['id'],
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'Directus specific data type. Used to cast values in the API.',
        examples: ['integer'],
      })
      .exactOptional(),
    schema: z
      .object({
        name: z
          .string()
          .meta({ description: 'The name of the field.', examples: ['title'] })
          .exactOptional(),
        table: z
          .string()
          .meta({ description: 'The collection of the field.', examples: ['posts'] })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: 'The datatype of the field.', examples: ['string'] })
          .exactOptional(),
        default_value: z
          .string()
          .nullable()
          .meta({ description: 'The default value of the field.', examples: [null] })
          .exactOptional(),
        max_length: z
          .int()
          .nullable()
          .meta({ description: 'The max length of the field.', examples: [null] })
          .exactOptional(),
        is_nullable: z
          .boolean()
          .meta({ description: 'If the field is nullable.', examples: [false] })
          .exactOptional(),
        is_primary_key: z
          .boolean()
          .meta({ description: 'If the field is primary key.', examples: [false] })
          .exactOptional(),
        has_auto_increment: z
          .boolean()
          .meta({ description: 'If the field has auto increment.', examples: [false] })
          .exactOptional(),
        foreign_key_column: z
          .string()
          .nullable()
          .meta({
            description: 'Related column from the foreign key constraint.',
            examples: [null],
          })
          .exactOptional(),
        foreign_key_table: z
          .string()
          .nullable()
          .meta({ description: 'Related table from the foreign key constraint.', examples: [null] })
          .exactOptional(),
        comment: z
          .string()
          .nullable()
          .meta({ description: 'Comment as saved in the database.', examples: [null] })
          .exactOptional(),
        schema: z
          .string()
          .meta({ description: 'Database schema (pg only).', examples: ['public'] })
          .exactOptional(),
        foreign_key_schema: z
          .string()
          .nullable()
          .meta({
            description: 'Related schema from the foreign key constraint (pg only).',
            examples: [null],
          })
          .exactOptional(),
      })
      .meta({ description: 'The schema info.' })
      .exactOptional(),
    meta: z
      .object({
        id: z
          .int()
          .meta({
            description: 'Unique identifier for the field in the `directus_fields` collection.',
            examples: [3],
          })
          .exactOptional(),
        collection: z
          .string()
          .meta({
            description: 'Unique name of the collection this field is in.',
            examples: ['posts'],
          })
          .exactOptional(),
        field: z
          .string()
          .meta({
            description: 'Unique name of the field. Field name is unique within the collection.',
            examples: ['title'],
          })
          .exactOptional(),
        special: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Transformation flags for field', examples: [null] })
          .exactOptional(),
        'system-interface': z
          .string()
          .nullable()
          .meta({
            description:
              'What interface is used in the admin app to edit the value for this field.',
            examples: ['primary-key'],
          })
          .exactOptional(),
        options: z
          .object({})
          .nullable()
          .meta({
            description:
              "Options for the interface that's used. This format is based on the individual interface.",
            examples: [null],
          })
          .exactOptional(),
        display: z
          .string()
          .nullable()
          .meta({
            description:
              'What display is used in the admin app to display the value for this field.',
            examples: [null],
          })
          .exactOptional(),
        display_options: z
          .object({})
          .nullable()
          .meta({
            description:
              "Options for the display that's used. This format is based on the individual display.",
            examples: [null],
          })
          .exactOptional(),
        locked: z
          .boolean()
          .meta({
            description:
              'If the field can be altered by the end user. Most Directus system fields have this value set to `true`.',
            examples: [true],
          })
          .exactOptional(),
        readonly: z
          .boolean()
          .meta({
            description: 'Prevents the user from editing the value in the field.',
            examples: [false],
          })
          .exactOptional(),
        hidden: z
          .boolean()
          .meta({ description: 'If this field should be hidden.', examples: [true] })
          .exactOptional(),
        sort: z
          .int()
          .nullable()
          .meta({
            description: 'Sort order of this field on the edit page of the admin app.',
            examples: [1],
          })
          .exactOptional(),
        width: z
          .enum(['half', 'half-left', 'half-right', 'full', 'fill'])
          .nullable()
          .meta({ description: 'Width of the field on the edit form.', examples: [null] })
          .exactOptional(),
        group: z
          .int()
          .nullable()
          .meta({ description: 'What field group this field is part of.', examples: [null] })
          .exactOptional(),
        translations: z
          .object({})
          .nullable()
          .meta({
            description:
              'Key value pair of `<language>: <translation>` that allows the user to change the displayed name of the field in the admin app.',
            examples: [null],
          })
          .exactOptional(),
        note: z
          .string()
          .nullable()
          .meta({
            description:
              'A user provided note for the field. Will be rendered alongside the interface on the edit page.',
            examples: [''],
          })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'The meta info.' })
      .exactOptional(),
  })
  .meta({ ref: 'Fields' })

export type Fields = z.infer<typeof FieldsSchema>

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
  user_created?: string | z.infer<typeof UsersSchema>
  operation?: string | z.infer<typeof OperationsSchema>
  folder?: string | z.infer<typeof FoldersSchema>
}

export const FlowsSchema: z.ZodType<FlowsType> = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the flow.',
        examples: ['2f24211d-d928-469a-aea3-3c8f53d4e426'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the flow.', examples: ['Update Articles Flow'] })
      .exactOptional(),
    icon: z
      .string()
      .meta({ description: 'Icon displayed in the Admin App for the flow.', examples: ['bolt'] })
      .exactOptional(),
    color: z
      .string()
      .nullable()
      .meta({
        description: 'Color of the icon displayed in the Admin App for the flow.',
        examples: ['#112233'],
      })
      .exactOptional(),
    note: z
      .string()
      .meta({
        description: 'Short description displayed in the Admin App.',
        examples: ['This flow is used to update articles periodically.'],
      })
      .exactOptional(),
    status: z
      .enum(['active', 'inactive'])
      .default('active')
      .meta({ description: 'Current status of the flow.', examples: ['active'] })
      .exactOptional(),
    trigger: z
      .string()
      .meta({
        description:
          'Type of trigger for the flow. One of `hook`, `webhook`, `operation`, `schedule`, `manual`.',
        examples: ['manual'],
      })
      .exactOptional(),
    options: z
      .object({})
      .nullable()
      .meta({ description: 'Options of the selected trigger for the flow.', examples: [null] })
      .exactOptional(),
    accountability: z
      .string()
      .meta({
        description:
          'The permission used during the flow. One of `$public`, `$trigger`, `$full`, or UUID of a role.',
        examples: ['$trigger'],
      })
      .exactOptional(),
    date_created: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'Timestamp in ISO8601 when the flow was created.',
        examples: ['2022-05-11T13:14:52Z'],
      })
      .exactOptional(),
    user_created: z
      .xor([z.string(), UsersSchema])
      .meta({
        description: 'The user who created the flow.',
        examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
      })
      .exactOptional(),
    operation: z
      .xor([z.string(), z.lazy(() => OperationsSchema)])
      .meta({
        description: 'UUID of the operation connected to the trigger in the flow.',
        examples: ['92e82998-e421-412f-a513-13701e83e4ce'],
      })
      .exactOptional(),
    folder: z
      .xor([z.string(), FoldersSchema])
      .nullable()
      .meta({
        description: 'The UUID of the folder containing the flow.',
        examples: ['0cf0e03d-4364-45df-b77b-ca61f61869d2'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'Flows' })

export type Flows = z.infer<typeof FlowsSchema>

type OperationsType = {
  id?: string
  name?: string
  key?: string
  type?: string
  options?: { [key: string]: unknown } | null
  position_x?: number
  position_y?: number
  date_created?: string | null
  user_created?: string | z.infer<typeof UsersSchema>
  resolve?: string | OperationsType
  reject?: string | OperationsType
  operation?: string | z.infer<typeof FlowsSchema>
}

export const OperationsSchema: z.ZodType<OperationsType> = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the operation.',
        examples: ['2f24211d-d928-469a-aea3-3c8f53d4e426'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the operation.', examples: ['Log to Console'] })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description: 'Key for the operation. Must be unique within a given flow.',
        examples: ['log_console'],
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Type of operation. One of `log`, `mail`, `notification`, `create`, `read`, `request`, `sleep`, `transform`, `trigger`, `condition`, or any type of custom operation extensions.',
        examples: ['log'],
      })
      .exactOptional(),
    options: z
      .object({})
      .nullable()
      .meta({ description: 'Options depending on the type of the operation.', examples: [null] })
      .exactOptional(),
    position_x: z
      .int()
      .meta({
        description: 'Position of the operation on the X axis within the flow workspace.',
        examples: [12],
      })
      .exactOptional(),
    position_y: z
      .int()
      .meta({
        description: 'Position of the operation on the Y axis within the flow workspace.',
        examples: [12],
      })
      .exactOptional(),
    date_created: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'Timestamp in ISO8601 when the operation was created.',
        examples: ['2022-05-11T13:14:52Z'],
      })
      .exactOptional(),
    user_created: z
      .xor([z.string(), UsersSchema])
      .meta({
        description: 'The user who created the operation.',
        examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
      })
      .exactOptional(),
    resolve: z
      .xor([z.string(), z.lazy(() => OperationsSchema)])
      .meta({
        description:
          'The operation triggered when the current operation succeeds (or `then` logic of a condition operation).',
        examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
      })
      .exactOptional(),
    reject: z
      .xor([z.string(), z.lazy(() => OperationsSchema)])
      .meta({
        description:
          'The operation triggered when the current operation fails (or `otherwise` logic of a condition operation).',
        examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
      })
      .exactOptional(),
    operation: z
      .xor([z.string(), z.lazy(() => FlowsSchema)])
      .meta({
        description: 'The flow containing this operation.',
        examples: ['92e82998-e421-412f-a513-13701e83e4ce'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'Operations' })

export type Operations = z.infer<typeof OperationsSchema>

export const ItemsSchema = z.object({}).meta({ ref: 'Items' })

export type Items = z.infer<typeof ItemsSchema>

export const MetadataSchema = z
  .object({
    total_count: z
      .int()
      .meta({ description: "Returns the total item count of the collection you're querying." })
      .exactOptional(),
    filter_count: z
      .int()
      .meta({
        description:
          "Returns the item count of the collection you're querying, taking the current filter/search parameters into account.",
      })
      .exactOptional(),
  })
  .meta({ ref: 'Metadata' })

export type Metadata = z.infer<typeof MetadataSchema>

export const PermissionsSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'Unique identifier for the permission.', examples: [1] })
      .exactOptional(),
    role: z
      .string()
      .nullable()
      .meta({
        description: 'Unique identifier of the role this permission applies to.',
        examples: ['2f24211d-d928-469a-aea3-3c8f53d4e426'],
      })
      .exactOptional(),
    collection: z
      .string()
      .meta({ description: 'What collection this permission applies to.', examples: ['customers'] })
      .exactOptional(),
    action: z
      .enum(['create', 'read', 'update', 'delete'])
      .meta({ description: 'What action this permission applies to.', examples: ['create'] })
      .exactOptional(),
    permissions: z
      .object({})
      .nullable()
      .meta({
        description: 'JSON structure containing the permissions checks for this permission.',
      })
      .exactOptional(),
    validation: z
      .object({})
      .nullable()
      .meta({ description: 'JSON structure containing the validation checks for this permission.' })
      .exactOptional(),
    presets: z
      .object({})
      .nullable()
      .meta({
        description: 'JSON structure containing the preset value for created/updated items.',
      })
      .exactOptional(),
    fields: z
      .array(z.string())
      .nullable()
      .meta({ description: 'CSV of fields that the user is allowed to interact with.' })
      .exactOptional(),
  })
  .meta({ ref: 'Permissions' })

export type Permissions = z.infer<typeof PermissionsSchema>

export const PresetsSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'Unique identifier for this single collection preset.',
        examples: [155],
      })
      .exactOptional(),
    bookmark: z
      .string()
      .nullable()
      .meta({
        description:
          'Name for the bookmark. If this is set, the preset will be considered a bookmark.',
      })
      .exactOptional(),
    user: z
      .xor([z.string(), UsersSchema])
      .nullable()
      .meta({
        description: 'The unique identifier of the user to whom this collection preset applies.',
        examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
      })
      .exactOptional(),
    role: z
      .xor([z.string(), RolesSchema])
      .nullable()
      .meta({
        description:
          'The unique identifier of a role in the platform. If `user` is null, this will be used to apply the collection preset or bookmark for all users in the role.',
        examples: ['50419801-0f30-8644-2b3c-9bc2d980d0a0'],
      })
      .exactOptional(),
    collection: z
      .xor([z.string(), CollectionsSchema])
      .meta({
        description: 'What collection this collection preset is used for.',
        examples: ['articles'],
      })
      .exactOptional(),
    search: z.string().nullable().meta({ description: 'Search query.' }).exactOptional(),
    filters: z
      .array(z.object({}))
      .nullable()
      .meta({
        description: 'The filters that the user applied.',
        examples: [
          [{ key: '7RwVrquB5dPmfbrI1rcWy', field: 'title', operator: 'contains', value: 'Hello' }],
        ],
      })
      .exactOptional(),
    layout: z
      .string()
      .meta({ description: 'Key of the layout that is used.', examples: [null] })
      .exactOptional(),
    layout_query: z
      .any()
      .nullable()
      .meta({
        description:
          "Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
        examples: [{ cards: { sort: '-published_on' } }],
      })
      .exactOptional(),
    layout_options: z
      .any()
      .nullable()
      .meta({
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
      })
      .exactOptional(),
  })
  .meta({ ref: 'Presets' })

export type Presets = z.infer<typeof PresetsSchema>

export const QuerySchema = z
  .object({
    fields: z
      .array(z.string())
      .meta({
        description:
          'Control what fields are returned in the response. Supports dot notation for related fields, wildcards (`*`, `*.*`), Many-to-Any (M2A) collection-scoping (`field:collection.field`), and field functions (`year(date_published)`).\n',
        examples: [['title', 'author.name', '*.*']],
      })
      .exactOptional(),
    filter: z
      .object({})
      .meta({
        description: 'Select items in the collection that match the given filter conditions.',
        examples: [{ title: { _eq: 'Hello' } }],
      })
      .exactOptional(),
    search: z
      .string()
      .meta({
        description:
          'Filter by items that contain the given search query. Matches case-insensitively against `string`/`text` fields; relational fields are not searched. If the value parses as a number or UUID, numeric and UUID fields are also matched exactly.\n',
      })
      .exactOptional(),
    sort: z
      .array(z.string())
      .meta({
        description:
          'How to sort the returned items. Prefix a field with `-` for descending order. Supports dot notation for related fields and field functions (`year(date_created)`).\n',
        examples: [['-date_created']],
      })
      .exactOptional(),
    limit: z
      .int()
      .min(-1)
      .meta({
        description:
          'Set the maximum number of items that will be returned. Defaults to 100. `-1` returns all items.\n',
        examples: [50],
      })
      .exactOptional(),
    offset: z
      .int()
      .min(0)
      .meta({
        description:
          'How many items to skip when fetching data. Can be used for pagination. Overridden by `page` if both are provided.\n',
        examples: [100],
      })
      .exactOptional(),
    page: z
      .int()
      .min(0)
      .meta({
        description:
          'An alternative to `offset`. Pages through results in `limit`-sized increments starting at page `1`. Overrides `offset` if both are provided.\n',
        examples: [2],
      })
      .exactOptional(),
    meta: z
      .xor([z.string(), z.array(z.enum(['total_count', 'filter_count']))])
      .meta({
        description:
          'What metadata to return. `*` is shorthand for both `total_count` and `filter_count`.\n',
        examples: ['*'],
      })
      .exactOptional(),
    aggregate: z
      .object({
        count: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        countDistinct: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        sum: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        sumDistinct: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        avg: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        avgDistinct: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        min: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        max: z.xor([z.string(), z.array(z.string())]).exactOptional(),
      })
      .meta({
        description:
          'Perform calculations on a set of values. Each key is an aggregate function name, and each value is the field(s) to apply it to. `count` also accepts `*` to count all items regardless of field.\n',
        examples: [{ count: ['*'] }],
      })
      .exactOptional(),
    groupBy: z
      .array(z.string())
      .meta({
        description: 'Group the returned items by the given field(s).',
        examples: [['status']],
      })
      .exactOptional(),
    deep: z
      .object({})
      .meta({
        description:
          'Set any other query parameter, except `fields` and `deep` itself, on a nested relational dataset.',
        examples: [{ related_articles: { _limit: 3 } }],
      })
      .exactOptional(),
    alias: z
      .object({})
      .meta({
        description:
          'Rename fields on the fly, so the same field can be requested multiple times under different paths, filters, or aggregations. The alias must reference a same-collection field or field function; it cannot contain a period.\n',
        examples: [{ author_name: 'author.name' }],
      })
      .exactOptional(),
    export: z
      .enum(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])
      .meta({ description: 'Saves the API response to a file.' })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description:
          'Retrieve an item\'s state from a specific Content Version. The value corresponds to the "key" of the Content Version.\n',
        examples: ['site-redesign-2027'],
      })
      .exactOptional(),
    versionRaw: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When used with `version`, returns the raw revision data instead of the merged item data.',
      })
      .exactOptional(),
    backlink: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Toggle whether reverse-relational fields are included when expanding a `*.*` wildcard. Explicitly specified field names are not affected.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Query' })

export type Query = z.infer<typeof QuerySchema>

export const RelationsSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'Unique identifier for the relation.', examples: [1] })
      .exactOptional(),
    many_collection: z
      .string()
      .meta({
        description: 'Collection that has the field that holds the foreign key.',
        examples: ['directus_activity'],
      })
      .exactOptional(),
    many_field: z
      .string()
      .meta({
        description: 'Foreign key. Field that holds the primary key of the related collection.',
        examples: ['user'],
      })
      .exactOptional(),
    many_primary: z
      .string()
      .meta({ description: 'The primary key field of the current collection.', examples: ['id'] })
      .exactOptional(),
    one_collection: z
      .string()
      .meta({
        description: 'Collection on the _one_ side of the relationship.',
        examples: ['directus_users'],
      })
      .exactOptional(),
    one_field: z
      .string()
      .nullable()
      .meta({
        description: 'Alias column that serves as the _one_ side of the relationship.',
        examples: [null],
      })
      .exactOptional(),
    one_primary: z
      .string()
      .meta({ description: 'The primary key field of the related collection.', examples: ['id'] })
      .exactOptional(),
    junction_field: z
      .string()
      .nullable()
      .meta({
        description:
          'Field on the junction table that holds the many field of the related relation.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ ref: 'Relations' })

export type Relations = z.infer<typeof RelationsSchema>

export const VersionsSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Primary key of the Content Version.',
        examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
      })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'Key of the Content Version, used as the value for the "version" query parameter.',
        examples: ['draft'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Descriptive name of the Content Version.', examples: ['My Draft'] })
      .exactOptional(),
    collection: z
      .xor([z.string(), CollectionsSchema])
      .meta({
        description: 'Name of the collection the Content Version is created on.',
        examples: ['articles'],
      })
      .exactOptional(),
    item: z
      .string()
      .meta({ description: 'The item the Content Version is created on.', examples: ['168'] })
      .exactOptional(),
    date_created: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'When the Content Version was created.',
        examples: ['2022-05-11T13:14:52Z'],
      })
      .exactOptional(),
    date_updated: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'When the Content Version was last updated.',
        examples: ['2022-05-11T13:14:53Z'],
      })
      .exactOptional(),
    user_created: z
      .xor([z.string(), UsersSchema])
      .meta({
        description: 'User that created the Content Version.',
        examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
      })
      .exactOptional(),
    user_updated: z
      .xor([z.string(), UsersSchema])
      .meta({
        description: 'User that last updated the Content Version.',
        examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'],
      })
      .exactOptional(),
    delta: z
      .object({})
      .meta({
        description: 'The current changes compared to the main version of the item.',
        examples: [{ my_field: 'Updated Value' }],
      })
      .exactOptional(),
  })
  .meta({ ref: 'Versions' })

export type Versions = z.infer<typeof VersionsSchema>

export const RevisionsSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'Unique identifier for the revision.', examples: [1] })
      .exactOptional(),
    activity: z
      .xor([z.int(), ActivitySchema])
      .meta({ description: 'Unique identifier for the activity record.', examples: [2] })
      .exactOptional(),
    collection: z
      .xor([z.string(), CollectionsSchema])
      .meta({ description: 'Collection of the updated item.', examples: ['articles'] })
      .exactOptional(),
    item: z
      .string()
      .meta({ description: 'Primary key of updated item.', examples: ['168'] })
      .exactOptional(),
    data: z
      .object({})
      .nullable()
      .meta({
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
      })
      .exactOptional(),
    delta: z
      .object({})
      .meta({
        description: 'Changes between the previous and the current revision.',
        examples: [{ title: 'Hello, World!' }],
      })
      .exactOptional(),
    parent: z
      .int()
      .nullable()
      .meta({
        description:
          'If the current item was updated relationally, this is the id of the parent revision record',
        examples: [null],
      })
      .exactOptional(),
    version: z
      .xor([z.string(), VersionsSchema])
      .meta({ description: 'Associated version of this revision.', examples: ['draft'] })
      .exactOptional(),
  })
  .meta({ ref: 'Revisions' })

export type Revisions = z.infer<typeof RevisionsSchema>

export const SchemaSchema = z
  .object({
    version: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    directus: z.string().exactOptional(),
    vendor: z.string().exactOptional(),
    collections: z.array(CollectionsSchema).exactOptional(),
    fields: z.array(FieldsSchema).exactOptional(),
    relations: z.array(RelationsSchema).exactOptional(),
  })
  .meta({ ref: 'Schema' })

export type Schema = z.infer<typeof SchemaSchema>

export const SettingsSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'Unique identifier for the setting.', examples: [1] })
      .exactOptional(),
    project_name: z
      .string()
      .meta({ description: 'The name of the project.', examples: ['Directus'] })
      .exactOptional(),
    project_url: z
      .string()
      .nullable()
      .meta({ description: 'The url of the project.', examples: [null] })
      .exactOptional(),
    project_color: z
      .string()
      .nullable()
      .meta({ description: 'The brand color of the project.', examples: [null] })
      .exactOptional(),
    project_logo: z
      .string()
      .nullable()
      .meta({ description: 'The logo of the project.', examples: [null] })
      .exactOptional(),
    public_foreground: z
      .string()
      .nullable()
      .meta({ description: 'The foreground of the project.', examples: [null] })
      .exactOptional(),
    public_background: z
      .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
      .nullable()
      .meta({ description: 'The background of the project.', examples: [null] })
      .exactOptional(),
    public_note: z
      .string()
      .nullable()
      .meta({ description: 'Note rendered on the public pages of the app.', examples: [null] })
      .exactOptional(),
    auth_login_attempts: z
      .int()
      .meta({
        description:
          "Allowed authentication login attempts before the user's status is set to blocked.",
        examples: [25],
      })
      .exactOptional(),
    auth_password_policy: z
      .string()
      .nullable()
      .meta({ description: 'Authentication password policy.' })
      .exactOptional(),
    storage_default_folder: z
      .uuid()
      .meta({ description: 'Default folder to place files' })
      .exactOptional(),
    default_exports_folder: z
      .uuid()
      .nullable()
      .meta({ description: 'Default folder to place exported files' })
      .exactOptional(),
    storage_asset_transform: z
      .enum(['all', 'none', 'presets'])
      .nullable()
      .meta({
        description: 'What transformations are allowed in the assets endpoint.',
        examples: ['all'],
      })
      .exactOptional(),
    storage_asset_presets: z
      .array(
        z.object({
          key: z
            .string()
            .meta({ description: 'Key for the asset. Used in the assets endpoint.' })
            .exactOptional(),
          fit: z
            .enum(['cover', 'contain', 'inside', 'outside'])
            .meta({
              description:
                'Whether to crop the thumbnail to match the size, or maintain the aspect ratio.',
            })
            .exactOptional(),
          width: z.int().meta({ description: 'Width of the thumbnail.' }).exactOptional(),
          height: z.int().meta({ description: 'Height of the thumbnail.' }).exactOptional(),
          withoutEnlargement: z.boolean().meta({ description: 'No image upscale' }).exactOptional(),
          quality: z
            .int()
            .meta({ description: 'Quality of the compression used.' })
            .exactOptional(),
          format: z
            .enum(['', 'jpeg', 'png', 'webp', 'tiff', 'avif'])
            .meta({ description: 'Reformat output image' })
            .exactOptional(),
          transforms: z
            .array(
              z.object({
                method: z.string().meta({ description: 'The Sharp method name' }).exactOptional(),
                arguments: z
                  .array(
                    z.object({
                      argument: z
                        .string()
                        .meta({ description: 'A JSON representation of the argument value' })
                        .exactOptional(),
                    }),
                  )
                  .nullable()
                  .meta({ description: 'A list of arguments to pass to the Sharp method' })
                  .exactOptional(),
              }),
            )
            .nullable()
            .meta({ description: 'Additional transformations to apply' })
            .exactOptional(),
        }),
      )
      .nullable()
      .meta({ description: 'Array of allowed', examples: [null] })
      .exactOptional(),
  })
  .meta({ ref: 'Settings' })

export type Settings = z.infer<typeof SettingsSchema>

export const IdParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const UUIdParamsSchema = resolver(
  z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
)
export const CollectionParamsSchema = resolver(z.string())
export const BacklinkParamsSchema = resolver(z.stringbool().default(true))
export const ExportParamsSchema = resolver(z.enum(['csv', 'csv_utf8', 'json', 'xml', 'yaml']))
export const FieldsParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  ),
)
export const GroupByParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  ),
)
export const LimitParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(-1),
  ),
)
export const MetaParamsSchema = resolver(
  z.union([
    z.string(),
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.enum(['total_count', 'filter_count'])),
    ),
  ]),
)
export const OffsetParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(0),
  ),
)
export const PageParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(0),
  ),
)
export const SearchParamsSchema = resolver(z.string())
export const SortParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  ),
)
export const VersionParamsSchema = resolver(z.string())
export const VersionRawParamsSchema = resolver(z.stringbool().default(false))

export const KeyAuthSecurityScheme = { type: 'apiKey', in: 'query', name: 'access_token' }
export const AuthSecurityScheme = { type: 'apiKey', in: 'header', name: 'Authorization' }

export const BadRequestErrorResponse = {
  description: 'Error: Bad request.',
  content: {
    'application/json': {
      schema: resolver(z.object({ errors: z.array(ErrorSchema).exactOptional() })),
    },
  },
}
export const ForbiddenErrorResponse = {
  description: 'Error: Forbidden.',
  content: {
    'application/json': {
      schema: resolver(z.object({ errors: z.array(ErrorSchema).exactOptional() })),
    },
  },
}
export const NoContentResponseResponse = { description: 'No content' }
export const NotFoundErrorResponse = {
  description: 'Error: Not found.',
  content: {
    'application/json': {
      schema: resolver(z.object({ errors: z.array(ErrorSchema).exactOptional() })),
    },
  },
}
export const RedirectResponseResponse = {
  description: 'Redirect to another location',
  headers: {
    Location: { description: 'URL the client is redirected to.', schema: resolver(z.url()) },
  },
}
export const TooManyRequestsErrorResponse = {
  description: 'Error: Too many requests.',
  content: {
    'application/json': {
      schema: resolver(z.object({ errors: z.array(ErrorSchema).exactOptional() })),
    },
  },
}
export const UnauthorizedErrorResponse = {
  description: 'Error: Unauthorized request.',
  content: {
    'application/json': {
      schema: resolver(z.object({ errors: z.array(ErrorSchema).exactOptional() })),
    },
  },
}
