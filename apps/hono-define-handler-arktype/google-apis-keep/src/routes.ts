import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AttachmentSchema = type({
  'mimeType?': type('string[]').describe(
    'The MIME types (IANA media types) in which the attachment is available.',
  ),
  'name?': type('string').describe('The resource name;'),
}).describe('An attachment to a note.')

export type Attachment = typeof AttachmentSchema.infer

export const FamilySchema = type({}).describe('Describes a single Google Family.')

export type Family = typeof FamilySchema.infer

export const GroupSchema = type({ 'email?': type('string').describe('The group email.') }).describe(
  'Describes a single Group.',
)

export type Group = typeof GroupSchema.infer

export const UserSchema = type({ 'email?': type('string').describe("The user's email.") }).describe(
  'Describes a single user.',
)

export type User = typeof UserSchema.infer

export const PermissionSchema = type({
  'deleted?': type('boolean').describe(
    'Output only. Whether this member has been deleted. If the member is recovered, this value is set to false and the recovered member retains the role on the note.',
  ),
  'email?': type('string').describe(
    'The email associated with the member. If set on create, the `email` field in the `User` or `Group` message must either be empty or match this field. On read, may be unset if the member does not have an associated email.',
  ),
  'family?': FamilySchema.describe('Output only. The Google Family to which this role applies.'),
  'group?': GroupSchema.describe('Output only. The group to which this role applies.'),
  'name?': type('string').describe('Output only. The resource name.'),
  'role?': type("'ROLE_UNSPECIFIED' | 'OWNER' | 'WRITER'").describe(
    'The role granted by this permission. The role determines the entity’s ability to read, write, and share notes.',
  ),
  'user?': UserSchema.describe('Output only. The user to whom this role applies.'),
}).describe('A single permission on the note. Associates a `member` with a `role`.')

export type Permission = typeof PermissionSchema.infer

export const CreatePermissionRequestSchema = type({
  'parent?': type('string').describe(
    'Required. The parent note where this permission will be created. Format: `notes/{note}`',
  ),
  'permission?': PermissionSchema.describe(
    'Required. The permission to create. One of Permission.email, User.email or Group.email must be supplied.',
  ),
}).describe('The request to add a single permission on the note.')

export type CreatePermissionRequest = typeof CreatePermissionRequestSchema.infer

export const BatchCreatePermissionsRequestSchema = type({
  'requests?': type(CreatePermissionRequestSchema)
    .array()
    .describe('The request message specifying the resources to create.'),
}).describe(
  'The request to add one or more permissions on the note. Currently, only the `WRITER` role may be specified. If adding a permission fails, then the entire request fails and no changes are made.',
)

export type BatchCreatePermissionsRequest = typeof BatchCreatePermissionsRequestSchema.infer

export const BatchCreatePermissionsResponseSchema = type({
  'permissions?': type(PermissionSchema).array().describe('Permissions created.'),
}).describe('The response for creating permissions on a note.')

export type BatchCreatePermissionsResponse = typeof BatchCreatePermissionsResponseSchema.infer

export const BatchDeletePermissionsRequestSchema = type({
  'names?': type('string[]').describe(
    'Required. The names of the permissions to delete. Format: `notes/{note}/permissions/{permission}`',
  ),
}).describe(
  "The request to remove one or more permissions from a note. A permission with the `OWNER` role can't be removed. If removing a permission fails, then the entire request fails and no changes are made. Returns a 400 bad request error if a specified permission does not exist on the note.",
)

export type BatchDeletePermissionsRequest = typeof BatchDeletePermissionsRequestSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const TextContentSchema = type({
  'text?': type('string').describe(
    'The text of the note. The limits on this vary with the specific field using this type.',
  ),
}).describe('The block of text for a single text section or list item.')

export type TextContent = typeof TextContentSchema.infer

export const ListItemSchema = scope({
  TextContentSchema: TextContentSchema,
  ListItemSchema: [
    {
      'checked?': ['boolean', '@', 'Whether this item has been checked off or not.'],
      'childListItems?': [
        'ListItemSchema[]',
        '@',
        'If set, list of list items nested under this list item. Only one level of nesting is allowed.',
      ],
      'text?': [
        'TextContentSchema',
        '@',
        'The text of this item. Length must be less than 1,000 characters.',
      ],
    },
    '@',
    "A single list item in a note's list.",
  ],
}).export().ListItemSchema

export type ListItem = typeof ListItemSchema.infer

export const ListContentSchema = type({
  'listItems?': type(ListItemSchema)
    .array()
    .describe('The items in the list. The number of items must be less than 1,000.'),
}).describe('The list of items for a single list note.')

export type ListContent = typeof ListContentSchema.infer

export const SectionSchema = type({
  'list?': ListContentSchema.describe("Used if this section's content is a list."),
  'text?': TextContentSchema.describe(
    "Used if this section's content is a block of text. The length of the text content must be less than 20,000 characters.",
  ),
}).describe('The content of the note.')

export type Section = typeof SectionSchema.infer

export const NoteSchema = type({
  'attachments?': type(AttachmentSchema)
    .array()
    .describe('Output only. The attachments attached to this note.'),
  'body?': SectionSchema.describe('The body of the note.'),
  'createTime?': type('string').describe('Output only. When this note was created.'),
  'name?': type('string').describe(
    'Output only. The resource name of this note. See general note on identifiers in KeepService.',
  ),
  'permissions?': type(PermissionSchema)
    .array()
    .describe(
      'Output only. The list of permissions set on the note. Contains at least one entry for the note owner.',
    ),
  'title?': type('string').describe(
    'The title of the note. Length must be less than 1,000 characters.',
  ),
  'trashTime?': type('string').describe(
    'Output only. When this note was trashed. If `trashed`, the note is eventually deleted. If the note is not trashed, this field is not set (and the trashed field is `false`).',
  ),
  'trashed?': type('boolean').describe(
    'Output only. `true` if this note has been trashed. If trashed, the note is eventually deleted.',
  ),
  'updateTime?': type('string').describe('Output only. When this note was last modified.'),
}).describe('A single note.')

export type Note = typeof NoteSchema.infer

export const ListNotesResponseSchema = type({
  'nextPageToken?': type('string').describe("Next page's `page_token` field."),
  'notes?': type(NoteSchema).array().describe('A page of notes.'),
}).describe('The response when listing a page of notes.')

export type ListNotesResponse = typeof ListNotesResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListNotesResponseSchema['~standard'] },
})

export const postV1NotesHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': NoteSchema['~standard'] },
  response: { '~standard': NoteSchema['~standard'] },
})

export const getV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'mimeType?': 'string',
    })['~standard'],
  },
  response: { '~standard': NoteSchema['~standard'] },
})

export const deleteV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV1ParentPermissionsBatchCreateHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': BatchCreatePermissionsRequestSchema['~standard'] },
  response: { '~standard': BatchCreatePermissionsResponseSchema['~standard'] },
})

export const postV1ParentPermissionsBatchDeleteHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': BatchDeletePermissionsRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})
