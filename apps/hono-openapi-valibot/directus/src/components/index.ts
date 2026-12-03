import { resolver } from 'hono-openapi'
import * as v from 'valibot'

type FoldersType = {
  id?: string | undefined
  name?: string | undefined
  parent?: (string | FoldersType) | undefined
  type?: 'files' | 'flows' | undefined
}

export const FoldersSchema: v.GenericSchema<FoldersType> = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('Unique identifier for the folder.'),
        v.metadata({ examples: ['0cf0e03d-4364-45df-b77b-ca61f61869d2'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('Name of the folder.'),
        v.metadata({ examples: ['New York'] }),
      ),
    ),
    parent: v.optional(
      v.pipe(
        v.nullable(v.union([v.string(), v.lazy(() => FoldersSchema)])),
        v.description('Unique identifier of the parent folder. This allows for nested folders.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    type: v.pipe(
      v.optional(v.picklist(['files', 'flows']), 'files'),
      v.description('The type of folder. One of `files` (file library) or `flows`.'),
      v.metadata({ examples: ['files'] }),
    ),
  }),
  v.metadata({ ref: 'Folders' }),
)

export type Folders = v.InferOutput<typeof FoldersSchema>

export const RolesSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Unique identifier for the role.'),
        v.metadata({ examples: ['2f24211d-d928-469a-aea3-3c8f53d4e426'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the role.'),
        v.metadata({ examples: ['Administrator'] }),
      ),
      icon: v.pipe(
        v.string(),
        v.description("The role's icon."),
        v.metadata({ examples: ['verified_user'] }),
      ),
      description: v.pipe(
        v.nullable(v.string()),
        v.description('Description of the role.'),
        v.metadata({
          examples: ['Admins have access to all managed data within the system by default'],
        }),
      ),
      ip_access: v.pipe(
        v.array(v.string()),
        v.description(
          'Array of IP addresses that are allowed to connect to the API as a user of this role.',
        ),
        v.metadata({ examples: [[]] }),
      ),
      enforce_tfa: v.pipe(
        v.boolean(),
        v.description('Whether or not this role enforces the use of 2FA.'),
        v.metadata({ examples: [false] }),
      ),
      admin_access: v.pipe(
        v.boolean(),
        v.description('Admin role. If true, skips all permission checks.'),
        v.metadata({ examples: [false] }),
      ),
      app_access: v.pipe(
        v.boolean(),
        v.description('The users in the role are allowed to use the app.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.metadata({ ref: 'Roles' }),
)

export type Roles = v.InferOutput<typeof RolesSchema>

type UsersType = {
  id?: string | undefined
  first_name?: string | undefined
  last_name?: string | undefined
  email?: string | undefined
  password?: string | undefined
  location?: (string | null) | undefined
  title?: (string | null) | undefined
  description?: (string | null) | undefined
  tags?: (string[] | null) | undefined
  avatar?: (string | v.InferOutput<typeof FilesSchema>) | undefined
  language?: string | undefined
  theme?: 'light' | 'dark' | 'auto' | undefined
  tfa_secret?: (string | null) | undefined
  status?: 'active' | 'invited' | 'draft' | 'suspended' | 'deleted' | undefined
  role?: (string | v.InferOutput<typeof RolesSchema>) | undefined
  token?: (string | null) | undefined
  last_access?: (string | null) | undefined
  last_page?: (string | null) | undefined
}

export const UsersSchema: v.GenericSchema<UsersType> = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Unique identifier for the user.'),
        v.metadata({ examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'] }),
      ),
      first_name: v.pipe(
        v.string(),
        v.description('First name of the user.'),
        v.metadata({ examples: ['Admin'] }),
      ),
      last_name: v.pipe(
        v.string(),
        v.description('Last name of the user.'),
        v.metadata({ examples: ['User'] }),
      ),
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('Unique email address for the user.'),
        v.metadata({ examples: ['admin@example.com'] }),
      ),
      password: v.pipe(v.string(), v.description('Password of the user.')),
      location: v.pipe(
        v.nullable(v.string()),
        v.description("The user's location."),
        v.metadata({ examples: [null] }),
      ),
      title: v.pipe(
        v.nullable(v.string()),
        v.description("The user's title."),
        v.metadata({ examples: [null] }),
      ),
      description: v.pipe(
        v.nullable(v.string()),
        v.description("The user's description."),
        v.metadata({ examples: [null] }),
      ),
      tags: v.pipe(
        v.nullable(v.array(v.string())),
        v.description("The user's tags."),
        v.metadata({ examples: [null] }),
      ),
      avatar: v.pipe(
        v.nullable(v.union([v.string(), v.lazy(() => FilesSchema)])),
        v.description("The user's avatar."),
        v.metadata({ examples: [null] }),
      ),
      language: v.pipe(
        v.string(),
        v.description("The user's language used in Directus."),
        v.metadata({ examples: ['en-US'] }),
      ),
      theme: v.pipe(
        v.picklist(['light', 'dark', 'auto']),
        v.description('What theme the user is using.'),
        v.metadata({ examples: ['auto'] }),
      ),
      tfa_secret: v.pipe(
        v.nullable(v.string()),
        v.description("The 2FA secret string that's used to generate one time passwords."),
        v.metadata({ examples: [null] }),
      ),
      status: v.pipe(
        v.picklist(['active', 'invited', 'draft', 'suspended', 'deleted']),
        v.description('Status of the user.'),
        v.metadata({ examples: ['active'] }),
      ),
      role: v.pipe(
        v.union([v.string(), RolesSchema]),
        v.description('Unique identifier of the role of this user.'),
        v.metadata({ examples: ['2f24211d-d928-469a-aea3-3c8f53d4e426'] }),
      ),
      token: v.pipe(v.nullable(v.string()), v.description('Static token for the user.')),
      last_access: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('When this user used the API last.'),
        v.metadata({ examples: ['2020-05-31T14:32:37Z'] }),
      ),
      last_page: v.pipe(
        v.nullable(v.string()),
        v.description('Last page that the user was on.'),
        v.metadata({ examples: ['/my-project/settings/collections/a'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'Users' }),
)

export type Users = v.InferOutput<typeof UsersSchema>

type FilesType = {
  id?: string | undefined
  storage?: string | undefined
  filename_disk?: string | undefined
  filename_download?: string | undefined
  title?: string | undefined
  type?: string | undefined
  folder?: (string | v.InferOutput<typeof FoldersSchema>) | undefined
  created_on?: string | undefined
  uploaded_by?: (string | v.InferOutput<typeof UsersSchema>) | undefined
  uploaded_on?: string | undefined
  charset?: (string | null) | undefined
  filesize?: number | undefined
  width?: (number | null) | undefined
  height?: (number | null) | undefined
  duration?: (number | null) | undefined
  embed?: (string | null) | undefined
  description?: (string | null) | undefined
  location?: (string | null) | undefined
  tags?: (string[] | null) | undefined
  metadata?: ({ [key: string]: unknown } | null) | undefined
}

export const FilesSchema: v.GenericSchema<FilesType> = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Unique identifier for the file.'),
        v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
      ),
      storage: v.pipe(
        v.string(),
        v.description(
          'Where the file is stored. Either `local` for the local filesystem or the name of the storage adapter (for example `s3`).',
        ),
        v.metadata({ examples: ['local'] }),
      ),
      filename_disk: v.pipe(
        v.string(),
        v.description(
          'Name of the file on disk. By default, Directus uses a random hash for the filename.',
        ),
        v.metadata({ examples: ['a88c3b72-ac58-5436-a4ec-b2858531333a.jpg'] }),
      ),
      filename_download: v.pipe(
        v.string(),
        v.description("How you want to the file to be named when it's being downloaded."),
        v.metadata({ examples: ['avatar.jpg'] }),
      ),
      title: v.pipe(
        v.string(),
        v.description(
          'Title for the file. Is extracted from the filename on upload, but can be edited by the user.',
        ),
        v.metadata({ examples: ['User Avatar'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('MIME type of the file.'),
        v.metadata({ examples: ['image/jpeg'] }),
      ),
      folder: v.pipe(
        v.nullable(v.union([v.string(), FoldersSchema])),
        v.description('Virtual folder where this file resides in.'),
        v.metadata({ examples: [null] }),
      ),
      created_on: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the file was created.'),
        v.metadata({ examples: ['2019-12-03T00:10:15+00:00'] }),
      ),
      uploaded_by: v.pipe(
        v.union([v.string(), v.lazy(() => UsersSchema)]),
        v.description('Who uploaded the file.'),
        v.metadata({ examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'] }),
      ),
      uploaded_on: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the file was last uploaded/replaced.'),
        v.metadata({ examples: ['2019-12-03T00:10:15+00:00'] }),
      ),
      charset: v.pipe(
        v.nullable(v.string()),
        v.description('Character set of the file.'),
        v.metadata({ examples: ['binary'] }),
      ),
      filesize: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Size of the file in bytes.'),
        v.metadata({ examples: [137862] }),
      ),
      width: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Width of the file in pixels. Only applies to images.'),
        v.metadata({ examples: [800] }),
      ),
      height: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Height of the file in pixels. Only applies to images.'),
        v.metadata({ examples: [838] }),
      ),
      duration: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Duration of the file in seconds. Only applies to audio and video.'),
        v.metadata({ examples: [0] }),
      ),
      embed: v.pipe(
        v.nullable(v.string()),
        v.description('Where the file was embedded from.'),
        v.metadata({ examples: [null] }),
      ),
      description: v.pipe(v.nullable(v.string()), v.description('Description for the file.')),
      location: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Where the file was created. Is automatically populated based on Exif data for images.',
        ),
      ),
      tags: v.pipe(
        v.nullable(v.array(v.string())),
        v.description(
          'Tags for the file. Is automatically populated based on Exif data for images.',
        ),
      ),
      metadata: v.pipe(
        v.nullable(v.object({})),
        v.description('IPTC, Exif, and ICC metadata extracted from file'),
      ),
    }),
  ),
  v.metadata({ ref: 'Files' }),
)

export type Files = v.InferOutput<typeof FilesSchema>

export const CollectionsSchema = v.pipe(
  v.partial(
    v.object({
      collection: v.pipe(
        v.string(),
        v.description('The collection key.'),
        v.metadata({ examples: ['customers'] }),
      ),
      meta: v.pipe(
        v.nullable(
          v.partial(
            v.object({
              collection: v.pipe(
                v.string(),
                v.description('The collection key.'),
                v.metadata({ examples: ['customers'] }),
              ),
              icon: v.pipe(
                v.nullable(v.string()),
                v.description(
                  "Name of a Google Material Design Icon that's assigned to this collection.",
                ),
                v.metadata({ examples: ['people'] }),
              ),
              color: v.pipe(
                v.nullable(v.string()),
                v.description('Choose an accent color for this collection.'),
                v.metadata({ examples: ['#6644ff'] }),
              ),
              note: v.pipe(
                v.nullable(v.string()),
                v.description('A note describing the collection.'),
                v.metadata({ examples: [null] }),
              ),
              display_template: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'Text representation of how items from this collection are shown across the system.',
                ),
                v.metadata({ examples: [null] }),
              ),
              hidden: v.pipe(
                v.boolean(),
                v.description(
                  'Whether or not the collection is hidden from the navigation in the admin app.',
                ),
                v.metadata({ examples: [false] }),
              ),
              singleton: v.pipe(
                v.boolean(),
                v.description('Whether or not the collection is treated as a single object.'),
                v.metadata({ examples: [false] }),
              ),
              translations: v.pipe(
                v.nullable(v.string()),
                v.description(
                  "Key value pairs of how to show this collection's name in different languages in the admin app.",
                ),
                v.metadata({ examples: [null] }),
              ),
              versioning: v.pipe(
                v.boolean(),
                v.description('Whether or not Content Versioning is enabled for this collection.'),
                v.metadata({ examples: [false] }),
              ),
              archive_field: v.pipe(
                v.nullable(v.string()),
                v.description('What field holds the archive value.'),
                v.metadata({ examples: [null] }),
              ),
              archive_app_filter: v.pipe(
                v.nullable(v.string()),
                v.description('What value to use for "archived" items.'),
                v.metadata({ examples: [null] }),
              ),
              archive_value: v.pipe(
                v.nullable(v.string()),
                v.description('What value to use to "unarchive" items.'),
                v.metadata({ examples: [null] }),
              ),
              unarchive_value: v.pipe(
                v.nullable(v.string()),
                v.description('Whether or not to show the "archived" filter.'),
                v.metadata({ examples: [null] }),
              ),
              sort_field: v.pipe(
                v.nullable(v.string()),
                v.description('The sort field in the collection.'),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
        ),
        v.description('Metadata of the collection.'),
        v.metadata({ examples: [null] }),
      ),
      schema: v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('The collection key.'),
            v.metadata({ examples: ['customers'] }),
          ),
          schema: v.pipe(
            v.string(),
            v.description('Database schema (pg only).'),
            v.metadata({ examples: ['public'] }),
          ),
          comment: v.pipe(
            v.nullable(v.string()),
            v.description('Comment as saved in the database.'),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'Collections' }),
)

export type Collections = v.InferOutput<typeof CollectionsSchema>

export const ActivitySchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unique identifier for the object.'),
        v.metadata({ examples: [2] }),
      ),
      action: v.pipe(
        v.picklist(['create', 'update', 'delete', 'login']),
        v.description('Action that was performed.'),
        v.metadata({ examples: ['update'] }),
      ),
      user: v.pipe(
        v.nullable(v.union([v.string(), UsersSchema])),
        v.description('The user who performed this action.'),
      ),
      timestamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the action happened.'),
        v.metadata({ examples: ['2019-12-05T22:52:09Z'] }),
      ),
      ip: v.pipe(
        v.union([v.pipe(v.string(), v.ipv4())]),
        v.description('The IP address of the user at the time the action took place.'),
        v.metadata({ examples: ['127.0.0.1'] }),
      ),
      user_agent: v.pipe(
        v.string(),
        v.description('User agent string of the browser the user used when the action took place.'),
        v.metadata({
          examples: [
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_1) AppleWebKit/537.36 (KHTML,like Gecko) Chrome/78.0.3904.108 Safari/537.36',
          ],
        }),
      ),
      origin: v.pipe(
        v.string(),
        v.description('Origin of the request when the action took place.'),
        v.metadata({ examples: ['https://directus.com'] }),
      ),
      collection: v.pipe(
        v.union([v.string(), CollectionsSchema]),
        v.description('Collection identifier in which the item resides.'),
      ),
      item: v.pipe(
        v.string(),
        v.description(
          'Unique identifier for the item the action applied to. This is always a string, even for integer primary keys.',
        ),
        v.metadata({ examples: ['328'] }),
      ),
      comment: v.pipe(
        v.nullable(v.string()),
        v.description(
          'User comment. This will store the comments that show up in the right sidebar of the item edit page in the admin app.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  v.metadata({ ref: 'Activity' }),
)

export type Activity = v.InferOutput<typeof ActivitySchema>

export const CommentsSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Unique identifier for this single collection preset.'),
        v.metadata({ examples: ['81dfa7e0-56d2-471f-b96a-1cf8a62bdf28'] }),
      ),
      collection: v.pipe(
        v.union([v.string(), CollectionsSchema]),
        v.description('The collection of the item the Comment is created for.'),
        v.metadata({ examples: ['articles'] }),
      ),
      item: v.pipe(
        v.string(),
        v.description('The item the Comment is created for.'),
        v.metadata({ examples: ['123'] }),
      ),
      comment: v.pipe(
        v.string(),
        v.description(
          'User comment. This will store the comments that show up in the right sidebar of the item edit page in the admin app.',
        ),
        v.metadata({ examples: ['This is a comment'] }),
      ),
      date_created: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('When the Comment was created.'),
        v.metadata({ examples: ['2024-01-23T12:34:56Z'] }),
      ),
      date_updated: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('When the Comment was updated.'),
        v.metadata({ examples: ['2024-01-23T12:34:56Z'] }),
      ),
      user_created: v.pipe(
        v.union([v.string(), UsersSchema]),
        v.description('User that created the Comment.'),
        v.metadata({ examples: ['81dfa7e0-56d2-471f-b96a-1cf8a62bdf28'] }),
      ),
      user_updated: v.pipe(
        v.union([v.string(), UsersSchema]),
        v.description('User that updated the Comment.'),
        v.metadata({ examples: ['81dfa7e0-56d2-471f-b96a-1cf8a62bdf28'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'Comments' }),
)

export type Comments = v.InferOutput<typeof CommentsSchema>

export const DiffSchema = v.pipe(
  v.partial(
    v.object({
      hash: v.string(),
      diff: v.partial(
        v.object({
          collections: v.array(
            v.partial(v.object({ collection: v.string(), diff: v.array(v.object({})) })),
          ),
          fields: v.array(
            v.partial(
              v.object({ collection: v.string(), field: v.string(), diff: v.array(v.object({})) }),
            ),
          ),
          relations: v.array(
            v.partial(
              v.object({
                collection: v.string(),
                field: v.string(),
                related_collection: v.string(),
                diff: v.array(v.object({})),
              }),
            ),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'Diff' }),
)

export type Diff = v.InferOutput<typeof DiffSchema>

export const ErrorSchema = v.pipe(
  v.object({ message: v.string(), extensions: v.looseObject({ code: v.string() }) }),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ExtensionsSchema = v.pipe(
  v.partial(
    v.object({
      bundle: v.pipe(
        v.nullable(v.string()),
        v.description('Name of the bundle the extension is in.'),
        v.metadata({ examples: ['directus-extension-my-bundle'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Unique name of the extension.'),
        v.metadata({ examples: ['my-bundle-operation'] }),
      ),
      meta: v.pipe(
        v.partial(
          v.object({
            enabled: v.pipe(
              v.boolean(),
              v.description('Whether or not the extension is enabled.'),
              v.metadata({ examples: [true] }),
            ),
          }),
        ),
        v.description(
          'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
        ),
      ),
      schema: v.pipe(
        v.partial(
          v.object({
            type: v.pipe(
              v.string(),
              v.description('Type of the extension.'),
              v.metadata({ examples: ['operation'] }),
            ),
            local: v.pipe(
              v.boolean(),
              v.description(
                'Whether the extension exists in the local extensions folder or is loaded from `node_modules``.',
              ),
              v.metadata({ examples: [true] }),
            ),
          }),
        ),
        v.description("Information about the installed extension. Can't be changed."),
      ),
    }),
  ),
  v.metadata({ ref: 'Extensions' }),
)

export type Extensions = v.InferOutput<typeof ExtensionsSchema>

export const FieldsSchema = v.pipe(
  v.partial(
    v.object({
      collection: v.pipe(
        v.string(),
        v.description('Unique name of the collection this field is in.'),
        v.metadata({ examples: ['about_us'] }),
      ),
      field: v.pipe(
        v.string(),
        v.description('Unique name of the field. Field name is unique within the collection.'),
        v.metadata({ examples: ['id'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Directus specific data type. Used to cast values in the API.'),
        v.metadata({ examples: ['integer'] }),
      ),
      schema: v.pipe(
        v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('The name of the field.'),
              v.metadata({ examples: ['title'] }),
            ),
            table: v.pipe(
              v.string(),
              v.description('The collection of the field.'),
              v.metadata({ examples: ['posts'] }),
            ),
            type: v.pipe(
              v.string(),
              v.description('The datatype of the field.'),
              v.metadata({ examples: ['string'] }),
            ),
            default_value: v.pipe(
              v.nullable(v.string()),
              v.description('The default value of the field.'),
              v.metadata({ examples: [null] }),
            ),
            max_length: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('The max length of the field.'),
              v.metadata({ examples: [null] }),
            ),
            is_nullable: v.pipe(
              v.boolean(),
              v.description('If the field is nullable.'),
              v.metadata({ examples: [false] }),
            ),
            is_primary_key: v.pipe(
              v.boolean(),
              v.description('If the field is primary key.'),
              v.metadata({ examples: [false] }),
            ),
            has_auto_increment: v.pipe(
              v.boolean(),
              v.description('If the field has auto increment.'),
              v.metadata({ examples: [false] }),
            ),
            foreign_key_column: v.pipe(
              v.nullable(v.string()),
              v.description('Related column from the foreign key constraint.'),
              v.metadata({ examples: [null] }),
            ),
            foreign_key_table: v.pipe(
              v.nullable(v.string()),
              v.description('Related table from the foreign key constraint.'),
              v.metadata({ examples: [null] }),
            ),
            comment: v.pipe(
              v.nullable(v.string()),
              v.description('Comment as saved in the database.'),
              v.metadata({ examples: [null] }),
            ),
            schema: v.pipe(
              v.string(),
              v.description('Database schema (pg only).'),
              v.metadata({ examples: ['public'] }),
            ),
            foreign_key_schema: v.pipe(
              v.nullable(v.string()),
              v.description('Related schema from the foreign key constraint (pg only).'),
              v.metadata({ examples: [null] }),
            ),
          }),
        ),
        v.description('The schema info.'),
      ),
      meta: v.pipe(
        v.nullable(
          v.partial(
            v.object({
              id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Unique identifier for the field in the `directus_fields` collection.',
                ),
                v.metadata({ examples: [3] }),
              ),
              collection: v.pipe(
                v.string(),
                v.description('Unique name of the collection this field is in.'),
                v.metadata({ examples: ['posts'] }),
              ),
              field: v.pipe(
                v.string(),
                v.description(
                  'Unique name of the field. Field name is unique within the collection.',
                ),
                v.metadata({ examples: ['title'] }),
              ),
              special: v.pipe(
                v.nullable(v.array(v.string())),
                v.description('Transformation flags for field'),
                v.metadata({ examples: [null] }),
              ),
              'system-interface': v.pipe(
                v.nullable(v.string()),
                v.description(
                  'What interface is used in the admin app to edit the value for this field.',
                ),
                v.metadata({ examples: ['primary-key'] }),
              ),
              options: v.pipe(
                v.nullable(v.object({})),
                v.description(
                  "Options for the interface that's used. This format is based on the individual interface.",
                ),
                v.metadata({ examples: [null] }),
              ),
              display: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'What display is used in the admin app to display the value for this field.',
                ),
                v.metadata({ examples: [null] }),
              ),
              display_options: v.pipe(
                v.nullable(v.object({})),
                v.description(
                  "Options for the display that's used. This format is based on the individual display.",
                ),
                v.metadata({ examples: [null] }),
              ),
              locked: v.pipe(
                v.boolean(),
                v.description(
                  'If the field can be altered by the end user. Most Directus system fields have this value set to `true`.',
                ),
                v.metadata({ examples: [true] }),
              ),
              readonly: v.pipe(
                v.boolean(),
                v.description('Prevents the user from editing the value in the field.'),
                v.metadata({ examples: [false] }),
              ),
              hidden: v.pipe(
                v.boolean(),
                v.description('If this field should be hidden.'),
                v.metadata({ examples: [true] }),
              ),
              sort: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description('Sort order of this field on the edit page of the admin app.'),
                v.metadata({ examples: [1] }),
              ),
              width: v.pipe(
                v.nullable(v.picklist(['half', 'half-left', 'half-right', 'full', 'fill'])),
                v.description('Width of the field on the edit form.'),
                v.metadata({ examples: [null] }),
              ),
              group: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description('What field group this field is part of.'),
                v.metadata({ examples: [null] }),
              ),
              translations: v.pipe(
                v.nullable(v.object({})),
                v.description(
                  'Key value pair of `<language>: <translation>` that allows the user to change the displayed name of the field in the admin app.',
                ),
                v.metadata({ examples: [null] }),
              ),
              note: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'A user provided note for the field. Will be rendered alongside the interface on the edit page.',
                ),
                v.metadata({ examples: [''] }),
              ),
            }),
          ),
        ),
        v.description('The meta info.'),
      ),
    }),
  ),
  v.metadata({ ref: 'Fields' }),
)

export type Fields = v.InferOutput<typeof FieldsSchema>

type FlowsType = {
  id?: string | undefined
  name?: string | undefined
  icon?: string | undefined
  color?: (string | null) | undefined
  note?: string | undefined
  status?: 'active' | 'inactive' | undefined
  trigger?: string | undefined
  options?: ({ [key: string]: unknown } | null) | undefined
  accountability?: string | undefined
  date_created?: (string | null) | undefined
  user_created?: (string | v.InferOutput<typeof UsersSchema>) | undefined
  operation?: (string | v.InferOutput<typeof OperationsSchema>) | undefined
  folder?: (string | v.InferOutput<typeof FoldersSchema>) | undefined
}

export const FlowsSchema: v.GenericSchema<FlowsType> = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('Unique identifier for the flow.'),
        v.metadata({ examples: ['2f24211d-d928-469a-aea3-3c8f53d4e426'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the flow.'),
        v.metadata({ examples: ['Update Articles Flow'] }),
      ),
    ),
    icon: v.optional(
      v.pipe(
        v.string(),
        v.description('Icon displayed in the Admin App for the flow.'),
        v.metadata({ examples: ['bolt'] }),
      ),
    ),
    color: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Color of the icon displayed in the Admin App for the flow.'),
        v.metadata({ examples: ['#112233'] }),
      ),
    ),
    note: v.optional(
      v.pipe(
        v.string(),
        v.description('Short description displayed in the Admin App.'),
        v.metadata({ examples: ['This flow is used to update articles periodically.'] }),
      ),
    ),
    status: v.pipe(
      v.optional(v.picklist(['active', 'inactive']), 'active'),
      v.description('Current status of the flow.'),
      v.metadata({ examples: ['active'] }),
    ),
    trigger: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Type of trigger for the flow. One of `hook`, `webhook`, `operation`, `schedule`, `manual`.',
        ),
        v.metadata({ examples: ['manual'] }),
      ),
    ),
    options: v.optional(
      v.pipe(
        v.nullable(v.object({})),
        v.description('Options of the selected trigger for the flow.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    accountability: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The permission used during the flow. One of `$public`, `$trigger`, `$full`, or UUID of a role.',
        ),
        v.metadata({ examples: ['$trigger'] }),
      ),
    ),
    date_created: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Timestamp in ISO8601 when the flow was created.'),
        v.metadata({ examples: ['2022-05-11T13:14:52Z'] }),
      ),
    ),
    user_created: v.optional(
      v.pipe(
        v.union([v.string(), UsersSchema]),
        v.description('The user who created the flow.'),
        v.metadata({ examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'] }),
      ),
    ),
    operation: v.optional(
      v.pipe(
        v.union([v.string(), v.lazy(() => OperationsSchema)]),
        v.description('UUID of the operation connected to the trigger in the flow.'),
        v.metadata({ examples: ['92e82998-e421-412f-a513-13701e83e4ce'] }),
      ),
    ),
    folder: v.optional(
      v.pipe(
        v.nullable(v.union([v.string(), FoldersSchema])),
        v.description('The UUID of the folder containing the flow.'),
        v.metadata({ examples: ['0cf0e03d-4364-45df-b77b-ca61f61869d2'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'Flows' }),
)

export type Flows = v.InferOutput<typeof FlowsSchema>

type OperationsType = {
  id?: string | undefined
  name?: string | undefined
  key?: string | undefined
  type?: string | undefined
  options?: ({ [key: string]: unknown } | null) | undefined
  position_x?: number | undefined
  position_y?: number | undefined
  date_created?: (string | null) | undefined
  user_created?: (string | v.InferOutput<typeof UsersSchema>) | undefined
  resolve?: (string | OperationsType) | undefined
  reject?: (string | OperationsType) | undefined
  operation?: (string | v.InferOutput<typeof FlowsSchema>) | undefined
}

export const OperationsSchema: v.GenericSchema<OperationsType> = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Unique identifier for the operation.'),
        v.metadata({ examples: ['2f24211d-d928-469a-aea3-3c8f53d4e426'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the operation.'),
        v.metadata({ examples: ['Log to Console'] }),
      ),
      key: v.pipe(
        v.string(),
        v.description('Key for the operation. Must be unique within a given flow.'),
        v.metadata({ examples: ['log_console'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'Type of operation. One of `log`, `mail`, `notification`, `create`, `read`, `request`, `sleep`, `transform`, `trigger`, `condition`, or any type of custom operation extensions.',
        ),
        v.metadata({ examples: ['log'] }),
      ),
      options: v.pipe(
        v.nullable(v.object({})),
        v.description('Options depending on the type of the operation.'),
        v.metadata({ examples: [null] }),
      ),
      position_x: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Position of the operation on the X axis within the flow workspace.'),
        v.metadata({ examples: [12] }),
      ),
      position_y: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Position of the operation on the Y axis within the flow workspace.'),
        v.metadata({ examples: [12] }),
      ),
      date_created: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Timestamp in ISO8601 when the operation was created.'),
        v.metadata({ examples: ['2022-05-11T13:14:52Z'] }),
      ),
      user_created: v.pipe(
        v.union([v.string(), UsersSchema]),
        v.description('The user who created the operation.'),
        v.metadata({ examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'] }),
      ),
      resolve: v.pipe(
        v.union([v.string(), v.lazy(() => OperationsSchema)]),
        v.description(
          'The operation triggered when the current operation succeeds (or `then` logic of a condition operation).',
        ),
        v.metadata({ examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'] }),
      ),
      reject: v.pipe(
        v.union([v.string(), v.lazy(() => OperationsSchema)]),
        v.description(
          'The operation triggered when the current operation fails (or `otherwise` logic of a condition operation).',
        ),
        v.metadata({ examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'] }),
      ),
      operation: v.pipe(
        v.union([v.string(), v.lazy(() => FlowsSchema)]),
        v.description('The flow containing this operation.'),
        v.metadata({ examples: ['92e82998-e421-412f-a513-13701e83e4ce'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'Operations' }),
)

export type Operations = v.InferOutput<typeof OperationsSchema>

export const ItemsSchema = v.pipe(v.partial(v.object({})), v.metadata({ ref: 'Items' }))

export type Items = v.InferOutput<typeof ItemsSchema>

export const MetadataSchema = v.pipe(
  v.partial(
    v.object({
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description("Returns the total item count of the collection you're querying."),
      ),
      filter_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "Returns the item count of the collection you're querying, taking the current filter/search parameters into account.",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Metadata' }),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const PermissionsSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unique identifier for the permission.'),
        v.metadata({ examples: [1] }),
      ),
      role: v.pipe(
        v.nullable(v.string()),
        v.description('Unique identifier of the role this permission applies to.'),
        v.metadata({ examples: ['2f24211d-d928-469a-aea3-3c8f53d4e426'] }),
      ),
      collection: v.pipe(
        v.string(),
        v.description('What collection this permission applies to.'),
        v.metadata({ examples: ['customers'] }),
      ),
      action: v.pipe(
        v.picklist(['create', 'read', 'update', 'delete']),
        v.description('What action this permission applies to.'),
        v.metadata({ examples: ['create'] }),
      ),
      permissions: v.pipe(
        v.nullable(v.object({})),
        v.description('JSON structure containing the permissions checks for this permission.'),
      ),
      validation: v.pipe(
        v.nullable(v.object({})),
        v.description('JSON structure containing the validation checks for this permission.'),
      ),
      presets: v.pipe(
        v.nullable(v.object({})),
        v.description('JSON structure containing the preset value for created/updated items.'),
      ),
      fields: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('CSV of fields that the user is allowed to interact with.'),
      ),
    }),
  ),
  v.metadata({ ref: 'Permissions' }),
)

export type Permissions = v.InferOutput<typeof PermissionsSchema>

export const PresetsSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unique identifier for this single collection preset.'),
        v.metadata({ examples: [155] }),
      ),
      bookmark: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Name for the bookmark. If this is set, the preset will be considered a bookmark.',
        ),
      ),
      user: v.pipe(
        v.nullable(v.union([v.string(), UsersSchema])),
        v.description('The unique identifier of the user to whom this collection preset applies.'),
        v.metadata({ examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'] }),
      ),
      role: v.pipe(
        v.nullable(v.union([v.string(), RolesSchema])),
        v.description(
          'The unique identifier of a role in the platform. If `user` is null, this will be used to apply the collection preset or bookmark for all users in the role.',
        ),
        v.metadata({ examples: ['50419801-0f30-8644-2b3c-9bc2d980d0a0'] }),
      ),
      collection: v.pipe(
        v.union([v.string(), CollectionsSchema]),
        v.description('What collection this collection preset is used for.'),
        v.metadata({ examples: ['articles'] }),
      ),
      search: v.pipe(v.nullable(v.string()), v.description('Search query.')),
      filters: v.pipe(
        v.nullable(v.array(v.object({}))),
        v.description('The filters that the user applied.'),
        v.metadata({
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
      ),
      layout: v.pipe(
        v.string(),
        v.description('Key of the layout that is used.'),
        v.metadata({ examples: [null] }),
      ),
      layout_query: v.pipe(
        v.nullable(v.any()),
        v.description(
          "Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
        ),
        v.metadata({ examples: [{ cards: { sort: '-published_on' } }] }),
      ),
      layout_options: v.pipe(
        v.nullable(v.any()),
        v.description('Options of the views. The properties in here are controlled by the layout.'),
        v.metadata({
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
      ),
    }),
  ),
  v.metadata({ ref: 'Presets' }),
)

export type Presets = v.InferOutput<typeof PresetsSchema>

export const QuerySchema = v.pipe(
  v.object({
    fields: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Control what fields are returned in the response. Supports dot notation for related fields, wildcards (`*`, `*.*`), Many-to-Any (M2A) collection-scoping (`field:collection.field`), and field functions (`year(date_published)`).\n',
        ),
        v.metadata({ examples: [['title', 'author.name', '*.*']] }),
      ),
    ),
    filter: v.optional(
      v.pipe(
        v.object({}),
        v.description('Select items in the collection that match the given filter conditions.'),
        v.metadata({ examples: [{ title: { _eq: 'Hello' } }] }),
      ),
    ),
    search: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Filter by items that contain the given search query. Matches case-insensitively against `string`/`text` fields; relational fields are not searched. If the value parses as a number or UUID, numeric and UUID fields are also matched exactly.\n',
        ),
      ),
    ),
    sort: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'How to sort the returned items. Prefix a field with `-` for descending order. Supports dot notation for related fields and field functions (`year(date_created)`).\n',
        ),
        v.metadata({ examples: [['-date_created']] }),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-1)),
        v.description(
          'Set the maximum number of items that will be returned. Defaults to 100. `-1` returns all items.\n',
        ),
        v.metadata({ examples: [50] }),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description(
          'How many items to skip when fetching data. Can be used for pagination. Overridden by `page` if both are provided.\n',
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description(
          'An alternative to `offset`. Pages through results in `limit`-sized increments starting at page `1`. Overrides `offset` if both are provided.\n',
        ),
        v.metadata({ examples: [2] }),
      ),
    ),
    meta: v.optional(
      v.pipe(
        v.union([v.string(), v.array(v.picklist(['total_count', 'filter_count']))]),
        v.description(
          'What metadata to return. `*` is shorthand for both `total_count` and `filter_count`.\n',
        ),
        v.metadata({ examples: ['*'] }),
      ),
    ),
    aggregate: v.optional(
      v.pipe(
        v.partial(
          v.object({
            count: v.union([v.string(), v.array(v.string())]),
            countDistinct: v.union([v.string(), v.array(v.string())]),
            sum: v.union([v.string(), v.array(v.string())]),
            sumDistinct: v.union([v.string(), v.array(v.string())]),
            avg: v.union([v.string(), v.array(v.string())]),
            avgDistinct: v.union([v.string(), v.array(v.string())]),
            min: v.union([v.string(), v.array(v.string())]),
            max: v.union([v.string(), v.array(v.string())]),
          }),
        ),
        v.description(
          'Perform calculations on a set of values. Each key is an aggregate function name, and each value is the field(s) to apply it to. `count` also accepts `*` to count all items regardless of field.\n',
        ),
        v.metadata({ examples: [{ count: ['*'] }] }),
      ),
    ),
    groupBy: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Group the returned items by the given field(s).'),
        v.metadata({ examples: [['status']] }),
      ),
    ),
    deep: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          'Set any other query parameter, except `fields` and `deep` itself, on a nested relational dataset.',
        ),
        v.metadata({ examples: [{ related_articles: { _limit: 3 } }] }),
      ),
    ),
    alias: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          'Rename fields on the fly, so the same field can be requested multiple times under different paths, filters, or aggregations. The alias must reference a same-collection field or field function; it cannot contain a period.\n',
        ),
        v.metadata({ examples: [{ author_name: 'author.name' }] }),
      ),
    ),
    export: v.optional(
      v.pipe(
        v.picklist(['csv', 'csv_utf8', 'json', 'xml', 'yaml']),
        v.description('Saves the API response to a file.'),
      ),
    ),
    version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Retrieve an item\'s state from a specific Content Version. The value corresponds to the "key" of the Content Version.\n',
        ),
        v.metadata({ examples: ['site-redesign-2027'] }),
      ),
    ),
    versionRaw: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'When used with `version`, returns the raw revision data instead of the merged item data.',
      ),
    ),
    backlink: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Toggle whether reverse-relational fields are included when expanding a `*.*` wildcard. Explicitly specified field names are not affected.\n',
      ),
    ),
  }),
  v.metadata({ ref: 'Query' }),
)

export type Query = v.InferOutput<typeof QuerySchema>

export const RelationsSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unique identifier for the relation.'),
        v.metadata({ examples: [1] }),
      ),
      many_collection: v.pipe(
        v.string(),
        v.description('Collection that has the field that holds the foreign key.'),
        v.metadata({ examples: ['directus_activity'] }),
      ),
      many_field: v.pipe(
        v.string(),
        v.description('Foreign key. Field that holds the primary key of the related collection.'),
        v.metadata({ examples: ['user'] }),
      ),
      many_primary: v.pipe(
        v.string(),
        v.description('The primary key field of the current collection.'),
        v.metadata({ examples: ['id'] }),
      ),
      one_collection: v.pipe(
        v.string(),
        v.description('Collection on the _one_ side of the relationship.'),
        v.metadata({ examples: ['directus_users'] }),
      ),
      one_field: v.pipe(
        v.nullable(v.string()),
        v.description('Alias column that serves as the _one_ side of the relationship.'),
        v.metadata({ examples: [null] }),
      ),
      one_primary: v.pipe(
        v.string(),
        v.description('The primary key field of the related collection.'),
        v.metadata({ examples: ['id'] }),
      ),
      junction_field: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Field on the junction table that holds the many field of the related relation.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  v.metadata({ ref: 'Relations' }),
)

export type Relations = v.InferOutput<typeof RelationsSchema>

export const VersionsSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Primary key of the Content Version.'),
        v.metadata({ examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'] }),
      ),
      key: v.pipe(
        v.string(),
        v.description(
          'Key of the Content Version, used as the value for the "version" query parameter.',
        ),
        v.metadata({ examples: ['draft'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Descriptive name of the Content Version.'),
        v.metadata({ examples: ['My Draft'] }),
      ),
      collection: v.pipe(
        v.union([v.string(), CollectionsSchema]),
        v.description('Name of the collection the Content Version is created on.'),
        v.metadata({ examples: ['articles'] }),
      ),
      item: v.pipe(
        v.string(),
        v.description('The item the Content Version is created on.'),
        v.metadata({ examples: ['168'] }),
      ),
      date_created: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('When the Content Version was created.'),
        v.metadata({ examples: ['2022-05-11T13:14:52Z'] }),
      ),
      date_updated: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('When the Content Version was last updated.'),
        v.metadata({ examples: ['2022-05-11T13:14:53Z'] }),
      ),
      user_created: v.pipe(
        v.union([v.string(), UsersSchema]),
        v.description('User that created the Content Version.'),
        v.metadata({ examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'] }),
      ),
      user_updated: v.pipe(
        v.union([v.string(), UsersSchema]),
        v.description('User that last updated the Content Version.'),
        v.metadata({ examples: ['63716273-0f29-4648-8a2a-2af2948f6f78'] }),
      ),
      delta: v.pipe(
        v.object({}),
        v.description('The current changes compared to the main version of the item.'),
        v.metadata({ examples: [{ my_field: 'Updated Value' }] }),
      ),
    }),
  ),
  v.metadata({ ref: 'Versions' }),
)

export type Versions = v.InferOutput<typeof VersionsSchema>

export const RevisionsSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unique identifier for the revision.'),
        v.metadata({ examples: [1] }),
      ),
      activity: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), ActivitySchema]),
        v.description('Unique identifier for the activity record.'),
        v.metadata({ examples: [2] }),
      ),
      collection: v.pipe(
        v.union([v.string(), CollectionsSchema]),
        v.description('Collection of the updated item.'),
        v.metadata({ examples: ['articles'] }),
      ),
      item: v.pipe(
        v.string(),
        v.description('Primary key of updated item.'),
        v.metadata({ examples: ['168'] }),
      ),
      data: v.pipe(
        v.nullable(v.object({})),
        v.description('Copy of item state at time of update.'),
        v.metadata({
          examples: [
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
      delta: v.pipe(
        v.object({}),
        v.description('Changes between the previous and the current revision.'),
        v.metadata({ examples: [{ title: 'Hello, World!' }] }),
      ),
      parent: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'If the current item was updated relationally, this is the id of the parent revision record',
        ),
        v.metadata({ examples: [null] }),
      ),
      version: v.pipe(
        v.union([v.string(), VersionsSchema]),
        v.description('Associated version of this revision.'),
        v.metadata({ examples: ['draft'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'Revisions' }),
)

export type Revisions = v.InferOutput<typeof RevisionsSchema>

export const SchemaSchema = v.pipe(
  v.partial(
    v.object({
      version: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      directus: v.string(),
      vendor: v.string(),
      collections: v.array(CollectionsSchema),
      fields: v.array(FieldsSchema),
      relations: v.array(RelationsSchema),
    }),
  ),
  v.metadata({ ref: 'Schema' }),
)

export type Schema = v.InferOutput<typeof SchemaSchema>

export const SettingsSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unique identifier for the setting.'),
        v.metadata({ examples: [1] }),
      ),
      project_name: v.pipe(
        v.string(),
        v.description('The name of the project.'),
        v.metadata({ examples: ['Directus'] }),
      ),
      project_url: v.pipe(
        v.nullable(v.string()),
        v.description('The url of the project.'),
        v.metadata({ examples: [null] }),
      ),
      project_color: v.pipe(
        v.nullable(v.string()),
        v.description('The brand color of the project.'),
        v.metadata({ examples: [null] }),
      ),
      project_logo: v.pipe(
        v.nullable(v.string()),
        v.description('The logo of the project.'),
        v.metadata({ examples: [null] }),
      ),
      public_foreground: v.pipe(
        v.nullable(v.string()),
        v.description('The foreground of the project.'),
        v.metadata({ examples: [null] }),
      ),
      public_background: v.pipe(
        v.nullable(v.partial(v.object({ id: v.string(), type: v.string() }))),
        v.description('The background of the project.'),
        v.metadata({ examples: [null] }),
      ),
      public_note: v.pipe(
        v.nullable(v.string()),
        v.description('Note rendered on the public pages of the app.'),
        v.metadata({ examples: [null] }),
      ),
      auth_login_attempts: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "Allowed authentication login attempts before the user's status is set to blocked.",
        ),
        v.metadata({ examples: [25] }),
      ),
      auth_password_policy: v.pipe(
        v.nullable(v.string()),
        v.description('Authentication password policy.'),
      ),
      storage_default_folder: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Default folder to place files'),
      ),
      default_exports_folder: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('Default folder to place exported files'),
      ),
      storage_asset_transform: v.pipe(
        v.nullable(v.picklist(['all', 'none', 'presets'])),
        v.description('What transformations are allowed in the assets endpoint.'),
        v.metadata({ examples: ['all'] }),
      ),
      storage_asset_presets: v.pipe(
        v.nullable(
          v.array(
            v.partial(
              v.object({
                key: v.pipe(
                  v.string(),
                  v.description('Key for the asset. Used in the assets endpoint.'),
                ),
                fit: v.pipe(
                  v.picklist(['cover', 'contain', 'inside', 'outside']),
                  v.description(
                    'Whether to crop the thumbnail to match the size, or maintain the aspect ratio.',
                  ),
                ),
                width: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Width of the thumbnail.'),
                ),
                height: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Height of the thumbnail.'),
                ),
                withoutEnlargement: v.pipe(v.boolean(), v.description('No image upscale')),
                quality: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Quality of the compression used.'),
                ),
                format: v.pipe(
                  v.picklist(['', 'jpeg', 'png', 'webp', 'tiff', 'avif']),
                  v.description('Reformat output image'),
                ),
                transforms: v.pipe(
                  v.nullable(
                    v.array(
                      v.partial(
                        v.object({
                          method: v.pipe(v.string(), v.description('The Sharp method name')),
                          arguments: v.pipe(
                            v.nullable(
                              v.array(
                                v.partial(
                                  v.object({
                                    argument: v.pipe(
                                      v.string(),
                                      v.description('A JSON representation of the argument value'),
                                    ),
                                  }),
                                ),
                              ),
                            ),
                            v.description('A list of arguments to pass to the Sharp method'),
                          ),
                        }),
                      ),
                    ),
                  ),
                  v.description('Additional transformations to apply'),
                ),
              }),
            ),
          ),
        ),
        v.description('Array of allowed'),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  v.metadata({ ref: 'Settings' }),
)

export type Settings = v.InferOutput<typeof SettingsSchema>

export const IdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const UUIdParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
)
export const CollectionParamsSchema = resolver(v.string())
export const BacklinkParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'true',
  ),
)
export const ExportParamsSchema = resolver(v.picklist(['csv', 'csv_utf8', 'json', 'xml', 'yaml']))
export const FieldsParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const GroupByParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const LimitParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: -1 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(-1),
  ),
)
export const MetaParamsSchema = resolver(
  v.union([
    v.string(),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.picklist(['total_count', 'filter_count'])),
    ),
  ]),
)
export const OffsetParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: 0 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(0),
  ),
)
export const PageParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: 0 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(0),
  ),
)
export const SearchParamsSchema = resolver(v.string())
export const SortParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const VersionParamsSchema = resolver(v.string())
export const VersionRawParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
)

export const KeyAuthSecurityScheme = { type: 'apiKey', in: 'query', name: 'access_token' }
export const AuthSecurityScheme = { type: 'apiKey', in: 'header', name: 'Authorization' }

export const BadRequestErrorResponse = {
  description: 'Error: Bad request.',
  content: {
    'application/json': { schema: resolver(v.partial(v.object({ errors: v.array(ErrorSchema) }))) },
  },
}
export const ForbiddenErrorResponse = {
  description: 'Error: Forbidden.',
  content: {
    'application/json': { schema: resolver(v.partial(v.object({ errors: v.array(ErrorSchema) }))) },
  },
}
export const NoContentResponseResponse = { description: 'No content' }
export const NotFoundErrorResponse = {
  description: 'Error: Not found.',
  content: {
    'application/json': { schema: resolver(v.partial(v.object({ errors: v.array(ErrorSchema) }))) },
  },
}
export const RedirectResponseResponse = {
  description: 'Redirect to another location',
  headers: {
    Location: {
      description: 'URL the client is redirected to.',
      schema: resolver(v.pipe(v.string(), v.url())),
    },
  },
}
export const TooManyRequestsErrorResponse = {
  description: 'Error: Too many requests.',
  content: {
    'application/json': { schema: resolver(v.partial(v.object({ errors: v.array(ErrorSchema) }))) },
  },
}
export const UnauthorizedErrorResponse = {
  description: 'Error: Unauthorized request.',
  content: {
    'application/json': { schema: resolver(v.partial(v.object({ errors: v.array(ErrorSchema) }))) },
  },
}
