import { t } from 'elysia'

export const AttachmentSchema = t.Object(
  {
    mimeType: t.Optional(
      t.Array(t.String(), {
        description: 'The MIME types (IANA media types) in which the attachment is available.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The resource name;' })),
  },
  { description: 'An attachment to a note.' },
)

export const FamilySchema = t.Object({}, { description: 'Describes a single Google Family.' })

export const GroupSchema = t.Object(
  { email: t.Optional(t.String({ description: 'The group email.' })) },
  { description: 'Describes a single Group.' },
)

export const UserSchema = t.Object(
  { email: t.Optional(t.String({ description: "The user's email." })) },
  { description: 'Describes a single user.' },
)

export const PermissionSchema = t.Object(
  {
    deleted: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Whether this member has been deleted. If the member is recovered, this value is set to false and the recovered member retains the role on the note.',
        readOnly: true,
      }),
    ),
    email: t.Optional(
      t.String({
        description:
          'The email associated with the member. If set on create, the `email` field in the `User` or `Group` message must either be empty or match this field. On read, may be unset if the member does not have an associated email.',
      }),
    ),
    family: t.ReadonlyOptional(FamilySchema),
    group: t.ReadonlyOptional(GroupSchema),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The resource name.', readOnly: true }),
    ),
    role: t.Optional(
      t.UnionEnum(['ROLE_UNSPECIFIED', 'OWNER', 'WRITER'], {
        description:
          'The role granted by this permission. The role determines the entity’s ability to read, write, and share notes.',
        default: undefined,
      }),
    ),
    user: t.ReadonlyOptional(UserSchema),
  },
  { description: 'A single permission on the note. Associates a `member` with a `role`.' },
)

export const CreatePermissionRequestSchema = t.Object(
  {
    parent: t.Optional(
      t.String({
        description:
          'Required. The parent note where this permission will be created. Format: `notes/{note}`',
      }),
    ),
    permission: t.Optional(PermissionSchema),
  },
  { description: 'The request to add a single permission on the note.' },
)

export const BatchCreatePermissionsRequestSchema = t.Object(
  {
    requests: t.Optional(
      t.Array(CreatePermissionRequestSchema, {
        description: 'The request message specifying the resources to create.',
      }),
    ),
  },
  {
    description:
      'The request to add one or more permissions on the note. Currently, only the `WRITER` role may be specified. If adding a permission fails, then the entire request fails and no changes are made.',
  },
)

export const BatchCreatePermissionsResponseSchema = t.Object(
  { permissions: t.Optional(t.Array(PermissionSchema, { description: 'Permissions created.' })) },
  { description: 'The response for creating permissions on a note.' },
)

export const BatchDeletePermissionsRequestSchema = t.Object(
  {
    names: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. The names of the permissions to delete. Format: `notes/{note}/permissions/{permission}`',
      }),
    ),
  },
  {
    description:
      "The request to remove one or more permissions from a note. A permission with the `OWNER` role can't be removed. If removing a permission fails, then the entire request fails and no changes are made. Returns a 400 bad request error if a specified permission does not exist on the note.",
  },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const TextContentSchema = t.Object(
  {
    text: t.Optional(
      t.String({
        description:
          'The text of the note. The limits on this vary with the specific field using this type.',
      }),
    ),
  },
  { description: 'The block of text for a single text section or list item.' },
)

export const ListItemSchema = t.Recursive((Self) =>
  t.Object(
    {
      checked: t.Optional(
        t.Boolean({ description: 'Whether this item has been checked off or not.' }),
      ),
      childListItems: t.Optional(
        t.Array(Self, {
          description:
            'If set, list of list items nested under this list item. Only one level of nesting is allowed.',
        }),
      ),
      text: t.Optional(TextContentSchema),
    },
    { description: "A single list item in a note's list." },
  ),
)

export const ListContentSchema = t.Object(
  {
    listItems: t.Optional(
      t.Array(ListItemSchema, {
        description: 'The items in the list. The number of items must be less than 1,000.',
      }),
    ),
  },
  { description: 'The list of items for a single list note.' },
)

export const SectionSchema = t.Object(
  { list: t.Optional(ListContentSchema), text: t.Optional(TextContentSchema) },
  { description: 'The content of the note.' },
)

export const NoteSchema = t.Object(
  {
    attachments: t.ReadonlyOptional(
      t.Array(AttachmentSchema, {
        description: 'Output only. The attachments attached to this note.',
        readOnly: true,
      }),
    ),
    body: t.Optional(SectionSchema),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. When this note was created.', readOnly: true }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name of this note. See general note on identifiers in KeepService.',
        readOnly: true,
      }),
    ),
    permissions: t.ReadonlyOptional(
      t.Array(PermissionSchema, {
        description:
          'Output only. The list of permissions set on the note. Contains at least one entry for the note owner.',
        readOnly: true,
      }),
    ),
    title: t.Optional(
      t.String({
        description: 'The title of the note. Length must be less than 1,000 characters.',
      }),
    ),
    trashTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. When this note was trashed. If `trashed`, the note is eventually deleted. If the note is not trashed, this field is not set (and the trashed field is `false`).',
        readOnly: true,
      }),
    ),
    trashed: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. `true` if this note has been trashed. If trashed, the note is eventually deleted.',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. When this note was last modified.', readOnly: true }),
    ),
  },
  { description: 'A single note.' },
)

export const ListNotesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: "Next page's `page_token` field." })),
    notes: t.Optional(t.Array(NoteSchema, { description: 'A page of notes.' })),
  },
  { description: 'The response when listing a page of notes.' },
)
