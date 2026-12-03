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

export const AttachmentSchema = Type.Object(
  {
    mimeType: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The MIME types (IANA media types) in which the attachment is available.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The resource name;' })),
  },
  { ref: 'Attachment', description: 'An attachment to a note.' },
)

export type Attachment = Static<typeof AttachmentSchema>

export const FamilySchema = Type.Object(
  {},
  { ref: 'Family', description: 'Describes a single Google Family.' },
)

export type Family = Static<typeof FamilySchema>

export const GroupSchema = Type.Object(
  { email: Type.Optional(Type.String({ description: 'The group email.' })) },
  { ref: 'Group', description: 'Describes a single Group.' },
)

export type Group = Static<typeof GroupSchema>

export const UserSchema = Type.Object(
  { email: Type.Optional(Type.String({ description: "The user's email." })) },
  { ref: 'User', description: 'Describes a single user.' },
)

export type User = Static<typeof UserSchema>

export const PermissionSchema = Type.Object(
  {
    deleted: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Whether this member has been deleted. If the member is recovered, this value is set to false and the recovered member retains the role on the note.',
        readOnly: true,
      }),
    ),
    email: Type.Optional(
      Type.String({
        description:
          'The email associated with the member. If set on create, the `email` field in the `User` or `Group` message must either be empty or match this field. On read, may be unset if the member does not have an associated email.',
      }),
    ),
    family: Type.Optional(FamilySchema),
    group: Type.Optional(GroupSchema),
    name: Type.Optional(
      Type.String({ description: 'Output only. The resource name.', readOnly: true }),
    ),
    role: Type.Optional(
      Type.Union(
        [Type.Literal('ROLE_UNSPECIFIED'), Type.Literal('OWNER'), Type.Literal('WRITER')],
        {
          description:
            'The role granted by this permission. The role determines the entity’s ability to read, write, and share notes.',
        },
      ),
    ),
    user: Type.Optional(UserSchema),
  },
  {
    ref: 'Permission',
    description: 'A single permission on the note. Associates a `member` with a `role`.',
  },
)

export type Permission = Static<typeof PermissionSchema>

export const CreatePermissionRequestSchema = Type.Object(
  {
    parent: Type.Optional(
      Type.String({
        description:
          'Required. The parent note where this permission will be created. Format: `notes/{note}`',
      }),
    ),
    permission: Type.Optional(PermissionSchema),
  },
  {
    ref: 'CreatePermissionRequest',
    description: 'The request to add a single permission on the note.',
  },
)

export type CreatePermissionRequest = Static<typeof CreatePermissionRequestSchema>

export const BatchCreatePermissionsRequestSchema = Type.Object(
  {
    requests: Type.Optional(
      Type.Array(CreatePermissionRequestSchema, {
        description: 'The request message specifying the resources to create.',
      }),
    ),
  },
  {
    ref: 'BatchCreatePermissionsRequest',
    description:
      'The request to add one or more permissions on the note. Currently, only the `WRITER` role may be specified. If adding a permission fails, then the entire request fails and no changes are made.',
  },
)

export type BatchCreatePermissionsRequest = Static<typeof BatchCreatePermissionsRequestSchema>

export const BatchCreatePermissionsResponseSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(PermissionSchema, { description: 'Permissions created.' }),
    ),
  },
  {
    ref: 'BatchCreatePermissionsResponse',
    description: 'The response for creating permissions on a note.',
  },
)

export type BatchCreatePermissionsResponse = Static<typeof BatchCreatePermissionsResponseSchema>

export const BatchDeletePermissionsRequestSchema = Type.Object(
  {
    names: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. The names of the permissions to delete. Format: `notes/{note}/permissions/{permission}`',
      }),
    ),
  },
  {
    ref: 'BatchDeletePermissionsRequest',
    description:
      "The request to remove one or more permissions from a note. A permission with the `OWNER` role can't be removed. If removing a permission fails, then the entire request fails and no changes are made. Returns a 400 bad request error if a specified permission does not exist on the note.",
  },
)

export type BatchDeletePermissionsRequest = Static<typeof BatchDeletePermissionsRequestSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const TextContentSchema = Type.Object(
  {
    text: Type.Optional(
      Type.String({
        description:
          'The text of the note. The limits on this vary with the specific field using this type.',
      }),
    ),
  },
  { ref: 'TextContent', description: 'The block of text for a single text section or list item.' },
)

export type TextContent = Static<typeof TextContentSchema>

export const ListItemSchema = Type.Cyclic(
  {
    ListItemSchema: Type.Object(
      {
        checked: Type.Optional(
          Type.Boolean({ description: 'Whether this item has been checked off or not.' }),
        ),
        childListItems: Type.Optional(
          Type.Array(Type.Ref('ListItemSchema'), {
            description:
              'If set, list of list items nested under this list item. Only one level of nesting is allowed.',
          }),
        ),
        text: Type.Optional(TextContentSchema),
      },
      { description: "A single list item in a note's list." },
    ),
  },
  'ListItemSchema',
  { ref: 'ListItem' },
)

export type ListItem = Static<typeof ListItemSchema>

export const ListContentSchema = Type.Object(
  {
    listItems: Type.Optional(
      Type.Array(ListItemSchema, {
        description: 'The items in the list. The number of items must be less than 1,000.',
      }),
    ),
  },
  { ref: 'ListContent', description: 'The list of items for a single list note.' },
)

export type ListContent = Static<typeof ListContentSchema>

export const SectionSchema = Type.Object(
  { list: Type.Optional(ListContentSchema), text: Type.Optional(TextContentSchema) },
  { ref: 'Section', description: 'The content of the note.' },
)

export type Section = Static<typeof SectionSchema>

export const NoteSchema = Type.Object(
  {
    attachments: Type.Optional(
      Type.Array(AttachmentSchema, {
        description: 'Output only. The attachments attached to this note.',
        readOnly: true,
      }),
    ),
    body: Type.Optional(SectionSchema),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. When this note was created.', readOnly: true }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of this note. See general note on identifiers in KeepService.',
        readOnly: true,
      }),
    ),
    permissions: Type.Optional(
      Type.Array(PermissionSchema, {
        description:
          'Output only. The list of permissions set on the note. Contains at least one entry for the note owner.',
        readOnly: true,
      }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'The title of the note. Length must be less than 1,000 characters.',
      }),
    ),
    trashTime: Type.Optional(
      Type.String({
        description:
          'Output only. When this note was trashed. If `trashed`, the note is eventually deleted. If the note is not trashed, this field is not set (and the trashed field is `false`).',
        readOnly: true,
      }),
    ),
    trashed: Type.Optional(
      Type.Boolean({
        description:
          'Output only. `true` if this note has been trashed. If trashed, the note is eventually deleted.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. When this note was last modified.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Note', description: 'A single note.' },
)

export type Note = Static<typeof NoteSchema>

export const ListNotesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(Type.String({ description: "Next page's `page_token` field." })),
    notes: Type.Optional(Type.Array(NoteSchema, { description: 'A page of notes.' })),
  },
  { ref: 'ListNotesResponse', description: 'The response when listing a page of notes.' },
)

export type ListNotesResponse = Static<typeof ListNotesResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
