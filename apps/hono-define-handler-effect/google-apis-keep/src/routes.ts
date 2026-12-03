import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AttachmentSchema = Schema.Struct({
  mimeType: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The MIME types (IANA media types) in which the attachment is available.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The resource name;' })),
}).annotate({ description: 'An attachment to a note.' })

export type Attachment = Schema.Schema.Type<typeof AttachmentSchema>

export const FamilySchema = Schema.Struct({}).annotate({
  description: 'Describes a single Google Family.',
})

export type Family = Schema.Schema.Type<typeof FamilySchema>

export const GroupSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String.annotate({ description: 'The group email.' })),
}).annotate({ description: 'Describes a single Group.' })

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const UserSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String.annotate({ description: "The user's email." })),
}).annotate({ description: 'Describes a single user.' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const PermissionSchema = Schema.Struct({
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Whether this member has been deleted. If the member is recovered, this value is set to false and the recovered member retains the role on the note.',
      readOnly: true,
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The email associated with the member. If set on create, the `email` field in the `User` or `Group` message must either be empty or match this field. On read, may be unset if the member does not have an associated email.',
    }),
  ),
  family: Schema.optionalKey(
    FamilySchema.annotate({
      description: 'Output only. The Google Family to which this role applies.',
      readOnly: true,
    }),
  ),
  group: Schema.optionalKey(
    GroupSchema.annotate({
      description: 'Output only. The group to which this role applies.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The resource name.', readOnly: true }),
  ),
  role: Schema.optionalKey(
    Schema.Literals(['ROLE_UNSPECIFIED', 'OWNER', 'WRITER']).annotate({
      description:
        'The role granted by this permission. The role determines the entity’s ability to read, write, and share notes.',
    }),
  ),
  user: Schema.optionalKey(
    UserSchema.annotate({
      description: 'Output only. The user to whom this role applies.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'A single permission on the note. Associates a `member` with a `role`.',
})

export type Permission = Schema.Schema.Type<typeof PermissionSchema>

export const CreatePermissionRequestSchema = Schema.Struct({
  parent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The parent note where this permission will be created. Format: `notes/{note}`',
    }),
  ),
  permission: Schema.optionalKey(
    PermissionSchema.annotate({
      description:
        'Required. The permission to create. One of Permission.email, User.email or Group.email must be supplied.',
    }),
  ),
}).annotate({ description: 'The request to add a single permission on the note.' })

export type CreatePermissionRequest = Schema.Schema.Type<typeof CreatePermissionRequestSchema>

export const BatchCreatePermissionsRequestSchema = Schema.Struct({
  requests: Schema.optionalKey(
    Schema.Array(CreatePermissionRequestSchema).annotate({
      description: 'The request message specifying the resources to create.',
    }),
  ),
}).annotate({
  description:
    'The request to add one or more permissions on the note. Currently, only the `WRITER` role may be specified. If adding a permission fails, then the entire request fails and no changes are made.',
})

export type BatchCreatePermissionsRequest = Schema.Schema.Type<
  typeof BatchCreatePermissionsRequestSchema
>

export const BatchCreatePermissionsResponseSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(PermissionSchema).annotate({ description: 'Permissions created.' }),
  ),
}).annotate({ description: 'The response for creating permissions on a note.' })

export type BatchCreatePermissionsResponse = Schema.Schema.Type<
  typeof BatchCreatePermissionsResponseSchema
>

export const BatchDeletePermissionsRequestSchema = Schema.Struct({
  names: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. The names of the permissions to delete. Format: `notes/{note}/permissions/{permission}`',
    }),
  ),
}).annotate({
  description:
    "The request to remove one or more permissions from a note. A permission with the `OWNER` role can't be removed. If removing a permission fails, then the entire request fails and no changes are made. Returns a 400 bad request error if a specified permission does not exist on the note.",
})

export type BatchDeletePermissionsRequest = Schema.Schema.Type<
  typeof BatchDeletePermissionsRequestSchema
>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const TextContentSchema = Schema.Struct({
  text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The text of the note. The limits on this vary with the specific field using this type.',
    }),
  ),
}).annotate({ description: 'The block of text for a single text section or list item.' })

export type TextContent = Schema.Schema.Type<typeof TextContentSchema>

type ListItemType = {
  checked?: boolean
  childListItems?: readonly ListItemType[]
  text?: Schema.Schema.Type<typeof TextContentSchema>
}

export const ListItemSchema: Schema.Codec<ListItemType, unknown> = Schema.Struct({
  checked: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this item has been checked off or not.' }),
  ),
  childListItems: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => ListItemSchema)).annotate({
      description:
        'If set, list of list items nested under this list item. Only one level of nesting is allowed.',
    }),
  ),
  text: Schema.optionalKey(
    TextContentSchema.annotate({
      description: 'The text of this item. Length must be less than 1,000 characters.',
    }),
  ),
}).annotate({ description: "A single list item in a note's list." })

export type ListItem = Schema.Schema.Type<typeof ListItemSchema>

export const ListContentSchema = Schema.Struct({
  listItems: Schema.optionalKey(
    Schema.Array(ListItemSchema).annotate({
      description: 'The items in the list. The number of items must be less than 1,000.',
    }),
  ),
}).annotate({ description: 'The list of items for a single list note.' })

export type ListContent = Schema.Schema.Type<typeof ListContentSchema>

export const SectionSchema = Schema.Struct({
  list: Schema.optionalKey(
    ListContentSchema.annotate({ description: "Used if this section's content is a list." }),
  ),
  text: Schema.optionalKey(
    TextContentSchema.annotate({
      description:
        "Used if this section's content is a block of text. The length of the text content must be less than 20,000 characters.",
    }),
  ),
}).annotate({ description: 'The content of the note.' })

export type Section = Schema.Schema.Type<typeof SectionSchema>

export const NoteSchema = Schema.Struct({
  attachments: Schema.optionalKey(
    Schema.Array(AttachmentSchema).annotate({
      description: 'Output only. The attachments attached to this note.',
      readOnly: true,
    }),
  ),
  body: Schema.optionalKey(SectionSchema.annotate({ description: 'The body of the note.' })),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. When this note was created.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of this note. See general note on identifiers in KeepService.',
      readOnly: true,
    }),
  ),
  permissions: Schema.optionalKey(
    Schema.Array(PermissionSchema).annotate({
      description:
        'Output only. The list of permissions set on the note. Contains at least one entry for the note owner.',
      readOnly: true,
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the note. Length must be less than 1,000 characters.',
    }),
  ),
  trashTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. When this note was trashed. If `trashed`, the note is eventually deleted. If the note is not trashed, this field is not set (and the trashed field is `false`).',
      readOnly: true,
    }),
  ),
  trashed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. `true` if this note has been trashed. If trashed, the note is eventually deleted.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. When this note was last modified.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A single note.' })

export type Note = Schema.Schema.Type<typeof NoteSchema>

export const ListNotesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: "Next page's `page_token` field." }),
  ),
  notes: Schema.optionalKey(Schema.Array(NoteSchema).annotate({ description: 'A page of notes.' })),
}).annotate({ description: 'The response when listing a page of notes.' })

export type ListNotesResponse = Schema.Schema.Type<typeof ListNotesResponseSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListNotesResponseSchema),
})

export const postV1NotesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(NoteSchema),
  response: Schema.toStandardSchemaV1(NoteSchema),
})

export const getV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      mimeType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(NoteSchema),
})

export const deleteV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV1ParentPermissionsBatchCreateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchCreatePermissionsRequestSchema),
  response: Schema.toStandardSchemaV1(BatchCreatePermissionsResponseSchema),
})

export const postV1ParentPermissionsBatchDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchDeletePermissionsRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})
