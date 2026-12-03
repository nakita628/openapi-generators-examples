import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AttachmentSchema = v.pipe(
  v.partial(
    v.object({
      mimeType: v.pipe(
        v.array(v.string()),
        v.description('The MIME types (IANA media types) in which the attachment is available.'),
      ),
      name: v.pipe(v.string(), v.description('The resource name;')),
    }),
  ),
  v.description('An attachment to a note.'),
)

export type Attachment = v.InferOutput<typeof AttachmentSchema>

export const FamilySchema = v.pipe(
  v.partial(v.object({})),
  v.description('Describes a single Google Family.'),
)

export type Family = v.InferOutput<typeof FamilySchema>

export const GroupSchema = v.pipe(
  v.partial(v.object({ email: v.pipe(v.string(), v.description('The group email.')) })),
  v.description('Describes a single Group.'),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const UserSchema = v.pipe(
  v.partial(v.object({ email: v.pipe(v.string(), v.description("The user's email.")) })),
  v.description('Describes a single user.'),
)

export type User = v.InferOutput<typeof UserSchema>

export const PermissionSchema = v.pipe(
  v.partial(
    v.object({
      deleted: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Whether this member has been deleted. If the member is recovered, this value is set to false and the recovered member retains the role on the note.',
        ),
        v.metadata({ readOnly: true }),
      ),
      email: v.pipe(
        v.string(),
        v.description(
          'The email associated with the member. If set on create, the `email` field in the `User` or `Group` message must either be empty or match this field. On read, may be unset if the member does not have an associated email.',
        ),
      ),
      family: v.pipe(
        FamilySchema,
        v.description('Output only. The Google Family to which this role applies.'),
        v.metadata({ readOnly: true }),
      ),
      group: v.pipe(
        GroupSchema,
        v.description('Output only. The group to which this role applies.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The resource name.'),
        v.metadata({ readOnly: true }),
      ),
      role: v.pipe(
        v.picklist(['ROLE_UNSPECIFIED', 'OWNER', 'WRITER']),
        v.description(
          'The role granted by this permission. The role determines the entity’s ability to read, write, and share notes.',
        ),
      ),
      user: v.pipe(
        UserSchema,
        v.description('Output only. The user to whom this role applies.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A single permission on the note. Associates a `member` with a `role`.'),
)

export type Permission = v.InferOutput<typeof PermissionSchema>

export const CreatePermissionRequestSchema = v.pipe(
  v.partial(
    v.object({
      parent: v.pipe(
        v.string(),
        v.description(
          'Required. The parent note where this permission will be created. Format: `notes/{note}`',
        ),
      ),
      permission: v.pipe(
        PermissionSchema,
        v.description(
          'Required. The permission to create. One of Permission.email, User.email or Group.email must be supplied.',
        ),
      ),
    }),
  ),
  v.description('The request to add a single permission on the note.'),
)

export type CreatePermissionRequest = v.InferOutput<typeof CreatePermissionRequestSchema>

export const BatchCreatePermissionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      requests: v.pipe(
        v.array(CreatePermissionRequestSchema),
        v.description('The request message specifying the resources to create.'),
      ),
    }),
  ),
  v.description(
    'The request to add one or more permissions on the note. Currently, only the `WRITER` role may be specified. If adding a permission fails, then the entire request fails and no changes are made.',
  ),
)

export type BatchCreatePermissionsRequest = v.InferOutput<
  typeof BatchCreatePermissionsRequestSchema
>

export const BatchCreatePermissionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      permissions: v.pipe(v.array(PermissionSchema), v.description('Permissions created.')),
    }),
  ),
  v.description('The response for creating permissions on a note.'),
)

export type BatchCreatePermissionsResponse = v.InferOutput<
  typeof BatchCreatePermissionsResponseSchema
>

export const BatchDeletePermissionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      names: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. The names of the permissions to delete. Format: `notes/{note}/permissions/{permission}`',
        ),
      ),
    }),
  ),
  v.description(
    "The request to remove one or more permissions from a note. A permission with the `OWNER` role can't be removed. If removing a permission fails, then the entire request fails and no changes are made. Returns a 400 bad request error if a specified permission does not exist on the note.",
  ),
)

export type BatchDeletePermissionsRequest = v.InferOutput<
  typeof BatchDeletePermissionsRequestSchema
>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const TextContentSchema = v.pipe(
  v.partial(
    v.object({
      text: v.pipe(
        v.string(),
        v.description(
          'The text of the note. The limits on this vary with the specific field using this type.',
        ),
      ),
    }),
  ),
  v.description('The block of text for a single text section or list item.'),
)

export type TextContent = v.InferOutput<typeof TextContentSchema>

type ListItemType = {
  checked?: boolean | undefined
  childListItems?: ListItemType[] | undefined
  text?: v.InferOutput<typeof TextContentSchema> | undefined
}

export const ListItemSchema: v.GenericSchema<ListItemType> = v.pipe(
  v.partial(
    v.object({
      checked: v.pipe(v.boolean(), v.description('Whether this item has been checked off or not.')),
      childListItems: v.pipe(
        v.array(v.lazy(() => ListItemSchema)),
        v.description(
          'If set, list of list items nested under this list item. Only one level of nesting is allowed.',
        ),
      ),
      text: v.pipe(
        TextContentSchema,
        v.description('The text of this item. Length must be less than 1,000 characters.'),
      ),
    }),
  ),
  v.description("A single list item in a note's list."),
)

export type ListItem = v.InferOutput<typeof ListItemSchema>

export const ListContentSchema = v.pipe(
  v.partial(
    v.object({
      listItems: v.pipe(
        v.array(ListItemSchema),
        v.description('The items in the list. The number of items must be less than 1,000.'),
      ),
    }),
  ),
  v.description('The list of items for a single list note.'),
)

export type ListContent = v.InferOutput<typeof ListContentSchema>

export const SectionSchema = v.pipe(
  v.partial(
    v.object({
      list: v.pipe(ListContentSchema, v.description("Used if this section's content is a list.")),
      text: v.pipe(
        TextContentSchema,
        v.description(
          "Used if this section's content is a block of text. The length of the text content must be less than 20,000 characters.",
        ),
      ),
    }),
  ),
  v.description('The content of the note.'),
)

export type Section = v.InferOutput<typeof SectionSchema>

export const NoteSchema = v.pipe(
  v.partial(
    v.object({
      attachments: v.pipe(
        v.array(AttachmentSchema),
        v.description('Output only. The attachments attached to this note.'),
        v.metadata({ readOnly: true }),
      ),
      body: v.pipe(SectionSchema, v.description('The body of the note.')),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. When this note was created.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The resource name of this note. See general note on identifiers in KeepService.',
        ),
        v.metadata({ readOnly: true }),
      ),
      permissions: v.pipe(
        v.array(PermissionSchema),
        v.description(
          'Output only. The list of permissions set on the note. Contains at least one entry for the note owner.',
        ),
        v.metadata({ readOnly: true }),
      ),
      title: v.pipe(
        v.string(),
        v.description('The title of the note. Length must be less than 1,000 characters.'),
      ),
      trashTime: v.pipe(
        v.string(),
        v.description(
          'Output only. When this note was trashed. If `trashed`, the note is eventually deleted. If the note is not trashed, this field is not set (and the trashed field is `false`).',
        ),
        v.metadata({ readOnly: true }),
      ),
      trashed: v.pipe(
        v.boolean(),
        v.description(
          'Output only. `true` if this note has been trashed. If trashed, the note is eventually deleted.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. When this note was last modified.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A single note.'),
)

export type Note = v.InferOutput<typeof NoteSchema>

export const ListNotesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description("Next page's `page_token` field.")),
      notes: v.pipe(v.array(NoteSchema), v.description('A page of notes.')),
    }),
  ),
  v.description('The response when listing a page of notes.'),
)

export type ListNotesResponse = v.InferOutput<typeof ListNotesResponseSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/keep':
          'See, edit, create and permanently delete all your Google Keep data',
        'https://www.googleapis.com/auth/keep.readonly': 'View all your Google Keep data',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/keep':
          'See, edit, create and permanently delete all your Google Keep data',
        'https://www.googleapis.com/auth/keep.readonly': 'View all your Google Keep data',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1NotesHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListNotesResponseSchema,
})

export const postV1NotesHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: NoteSchema,
  response: NoteSchema,
})

export const getV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      mimeType: v.string(),
    }),
  ),
  response: NoteSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const postV1ParentPermissionsBatchCreateHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: BatchCreatePermissionsRequestSchema,
  response: BatchCreatePermissionsResponseSchema,
})

export const postV1ParentPermissionsBatchDeleteHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: BatchDeletePermissionsRequestSchema,
  response: EmptySchema,
})
