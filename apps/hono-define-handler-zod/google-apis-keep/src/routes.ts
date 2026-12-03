import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AttachmentSchema = z
  .object({
    mimeType: z
      .array(z.string())
      .meta({
        description: 'The MIME types (IANA media types) in which the attachment is available.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The resource name;' }).exactOptional(),
  })
  .meta({ description: 'An attachment to a note.' })

export type Attachment = z.infer<typeof AttachmentSchema>

export const FamilySchema = z.object({}).meta({ description: 'Describes a single Google Family.' })

export type Family = z.infer<typeof FamilySchema>

export const GroupSchema = z
  .object({ email: z.string().meta({ description: 'The group email.' }).exactOptional() })
  .meta({ description: 'Describes a single Group.' })

export type Group = z.infer<typeof GroupSchema>

export const UserSchema = z
  .object({ email: z.string().meta({ description: "The user's email." }).exactOptional() })
  .meta({ description: 'Describes a single user.' })

export type User = z.infer<typeof UserSchema>

export const PermissionSchema = z
  .object({
    deleted: z
      .boolean()
      .meta({
        description:
          'Output only. Whether this member has been deleted. If the member is recovered, this value is set to false and the recovered member retains the role on the note.',
        readOnly: true,
      })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description:
          'The email associated with the member. If set on create, the `email` field in the `User` or `Group` message must either be empty or match this field. On read, may be unset if the member does not have an associated email.',
      })
      .exactOptional(),
    family: FamilySchema.meta({
      description: 'Output only. The Google Family to which this role applies.',
      readOnly: true,
    }).exactOptional(),
    group: GroupSchema.meta({
      description: 'Output only. The group to which this role applies.',
      readOnly: true,
    }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The resource name.', readOnly: true })
      .exactOptional(),
    role: z
      .enum(['ROLE_UNSPECIFIED', 'OWNER', 'WRITER'])
      .meta({
        description:
          'The role granted by this permission. The role determines the entity’s ability to read, write, and share notes.',
      })
      .exactOptional(),
    user: UserSchema.meta({
      description: 'Output only. The user to whom this role applies.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'A single permission on the note. Associates a `member` with a `role`.' })

export type Permission = z.infer<typeof PermissionSchema>

export const CreatePermissionRequestSchema = z
  .object({
    parent: z
      .string()
      .meta({
        description:
          'Required. The parent note where this permission will be created. Format: `notes/{note}`',
      })
      .exactOptional(),
    permission: PermissionSchema.meta({
      description:
        'Required. The permission to create. One of Permission.email, User.email or Group.email must be supplied.',
    }).exactOptional(),
  })
  .meta({ description: 'The request to add a single permission on the note.' })

export type CreatePermissionRequest = z.infer<typeof CreatePermissionRequestSchema>

export const BatchCreatePermissionsRequestSchema = z
  .object({
    requests: z
      .array(CreatePermissionRequestSchema)
      .meta({ description: 'The request message specifying the resources to create.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The request to add one or more permissions on the note. Currently, only the `WRITER` role may be specified. If adding a permission fails, then the entire request fails and no changes are made.',
  })

export type BatchCreatePermissionsRequest = z.infer<typeof BatchCreatePermissionsRequestSchema>

export const BatchCreatePermissionsResponseSchema = z
  .object({
    permissions: z
      .array(PermissionSchema)
      .meta({ description: 'Permissions created.' })
      .exactOptional(),
  })
  .meta({ description: 'The response for creating permissions on a note.' })

export type BatchCreatePermissionsResponse = z.infer<typeof BatchCreatePermissionsResponseSchema>

export const BatchDeletePermissionsRequestSchema = z
  .object({
    names: z
      .array(z.string())
      .meta({
        description:
          'Required. The names of the permissions to delete. Format: `notes/{note}/permissions/{permission}`',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "The request to remove one or more permissions from a note. A permission with the `OWNER` role can't be removed. If removing a permission fails, then the entire request fails and no changes are made. Returns a 400 bad request error if a specified permission does not exist on the note.",
  })

export type BatchDeletePermissionsRequest = z.infer<typeof BatchDeletePermissionsRequestSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const TextContentSchema = z
  .object({
    text: z
      .string()
      .meta({
        description:
          'The text of the note. The limits on this vary with the specific field using this type.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The block of text for a single text section or list item.' })

export type TextContent = z.infer<typeof TextContentSchema>

type ListItemType = {
  checked?: boolean
  childListItems?: ListItemType[]
  text?: z.infer<typeof TextContentSchema>
}

export const ListItemSchema: z.ZodType<ListItemType> = z
  .object({
    checked: z
      .boolean()
      .meta({ description: 'Whether this item has been checked off or not.' })
      .exactOptional(),
    childListItems: z
      .array(z.lazy(() => ListItemSchema))
      .meta({
        description:
          'If set, list of list items nested under this list item. Only one level of nesting is allowed.',
      })
      .exactOptional(),
    text: TextContentSchema.meta({
      description: 'The text of this item. Length must be less than 1,000 characters.',
    }).exactOptional(),
  })
  .meta({ description: "A single list item in a note's list." })

export type ListItem = z.infer<typeof ListItemSchema>

export const ListContentSchema = z
  .object({
    listItems: z
      .array(ListItemSchema)
      .meta({ description: 'The items in the list. The number of items must be less than 1,000.' })
      .exactOptional(),
  })
  .meta({ description: 'The list of items for a single list note.' })

export type ListContent = z.infer<typeof ListContentSchema>

export const SectionSchema = z
  .object({
    list: ListContentSchema.meta({
      description: "Used if this section's content is a list.",
    }).exactOptional(),
    text: TextContentSchema.meta({
      description:
        "Used if this section's content is a block of text. The length of the text content must be less than 20,000 characters.",
    }).exactOptional(),
  })
  .meta({ description: 'The content of the note.' })

export type Section = z.infer<typeof SectionSchema>

export const NoteSchema = z
  .object({
    attachments: z
      .array(AttachmentSchema)
      .meta({ description: 'Output only. The attachments attached to this note.', readOnly: true })
      .exactOptional(),
    body: SectionSchema.meta({ description: 'The body of the note.' }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. When this note was created.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The resource name of this note. See general note on identifiers in KeepService.',
        readOnly: true,
      })
      .exactOptional(),
    permissions: z
      .array(PermissionSchema)
      .meta({
        description:
          'Output only. The list of permissions set on the note. Contains at least one entry for the note owner.',
        readOnly: true,
      })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'The title of the note. Length must be less than 1,000 characters.' })
      .exactOptional(),
    trashTime: z
      .string()
      .meta({
        description:
          'Output only. When this note was trashed. If `trashed`, the note is eventually deleted. If the note is not trashed, this field is not set (and the trashed field is `false`).',
        readOnly: true,
      })
      .exactOptional(),
    trashed: z
      .boolean()
      .meta({
        description:
          'Output only. `true` if this note has been trashed. If trashed, the note is eventually deleted.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. When this note was last modified.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A single note.' })

export type Note = z.infer<typeof NoteSchema>

export const ListNotesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: "Next page's `page_token` field." })
      .exactOptional(),
    notes: z.array(NoteSchema).meta({ description: 'A page of notes.' }).exactOptional(),
  })
  .meta({ description: 'The response when listing a page of notes.' })

export type ListNotesResponse = z.infer<typeof ListNotesResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListNotesResponseSchema,
})

export const postV1NotesHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: NoteSchema,
  response: NoteSchema,
})

export const getV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    mimeType: z.string().exactOptional(),
  }),
  response: NoteSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const postV1ParentPermissionsBatchCreateHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: BatchCreatePermissionsRequestSchema,
  response: BatchCreatePermissionsResponseSchema,
})

export const postV1ParentPermissionsBatchDeleteHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: BatchDeletePermissionsRequestSchema,
  response: EmptySchema,
})
