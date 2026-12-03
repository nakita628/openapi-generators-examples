import { t, type UnwrapSchema } from 'elysia'
import { SharedLinkOtpWritableSchema } from '../../components/schemas'

export const FoldersModel = {
  get_folders_idParams: t.Object({ folder_id: t.String() }),
  get_folders_idQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    sort: t.Optional(t.UnionEnum(['id', 'name', 'date', 'size'], { default: undefined })),
    direction: t.Optional(t.UnionEnum(['ASC', 'DESC'], { default: undefined })),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  get_folders_idHeaders: t.Object({
    'if-none-match': t.Optional(t.String()),
    boxapi: t.Optional(t.String()),
  }),
  put_folders_idParams: t.Object({ folder_id: t.String() }),
  put_folders_idQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  put_folders_idHeaders: t.Object({ 'if-match': t.Optional(t.String()) }),
  put_folders_idBody: t.Object({
    name: t.Optional(
      t.String({
        example: 'New Folder',
        description:
          'The optional new name for this folder.\n\nThe following restrictions to folder names apply: names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), names with trailing spaces, and names `.` and `..` are\nnot allowed.\n\nFolder names must be unique within their parent folder. The name check is case-insensitive,\nso a folder named `New Folder` cannot be created in a parent folder that already contains\na folder named `new folder`.',
      }),
    ),
    description: t.Optional(
      t.String({
        maxLength: 256,
        example: 'Legal contracts for the new ACME deal',
        description: 'The optional description of this folder.',
      }),
    ),
    sync_state: t.Optional(
      t.UnionEnum(['synced', 'not_synced', 'partially_synced'], {
        example: 'synced',
        description:
          "Specifies whether a folder should be synced to a\nuser's device or not. This is used by Box Sync\n(discontinued) and is not used by Box Drive.",
        default: undefined,
      }),
    ),
    can_non_owners_invite: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Specifies if users who are not the owner\nof the folder can invite new collaborators to the folder.',
      }),
    ),
    parent: t.Optional(
      t.Intersect([
        t.Object(
          {
            id: t.Optional(t.String({ example: '123', description: 'The ID of parent item.' })),
            user_id: t.Optional(
              t.String({
                example: '12346930',
                description:
                  'The input for `user_id` is optional. Moving to non-root folder is not allowed when `user_id` is present. Parent folder id should be zero when `user_id` is provided.',
              }),
            ),
          },
          { description: 'The parent for this item.' },
        ),
        t.Unknown(),
      ]),
    ),
    shared_link: t.Optional(
      t.Intersect([
        t.Object(
          {
            access: t.Optional(
              t.UnionEnum(['open', 'company', 'collaborators'], {
                example: 'open',
                description:
                  'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                default: undefined,
              }),
            ),
            password: t.Optional(
              t.Union([
                t.String({
                  example: 'do-n8t-use-this-Password',
                  description:
                    'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                }),
                t.Null(),
              ]),
            ),
            vanity_name: t.Optional(
              t.String({
                example: 'my-shared-link',
                description:
                  'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared links.',
              }),
            ),
            unshared_at: t.Optional(
              t.Date({
                example: '2012-12-12T10:53:43-08:00',
                description:
                  'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts.',
              }),
            ),
            permissions: t.Optional(
              t.Object({
                can_download: t.Optional(
                  t.Boolean({
                    example: true,
                    description:
                      'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                  }),
                ),
              }),
            ),
            one_time_passcode: t.Optional(t.Intersect([SharedLinkOtpWritableSchema, t.Unknown()])),
          },
          {
            description:
              'Defines a shared link for an item. Set this to `null` to remove\nthe shared link.',
          },
        ),
        t.Unknown(),
      ]),
    ),
    folder_upload_email: t.Optional(
      t.Union([
        t.Intersect([
          t.Object(
            {
              access: t.Optional(
                t.UnionEnum(['open', 'collaborators'], {
                  example: 'open',
                  description:
                    'When this parameter has been set, users can email files\nto the email address that has been automatically\ncreated for this folder.\n\nTo create an email address, set this property either when\ncreating or updating the folder.\n\nWhen set to `collaborators`, only emails from registered email\naddresses for collaborators will be accepted. This includes\nany email aliases a user might have registered.\n\nWhen set to `open` it will accept emails from any email\naddress.',
                  default: undefined,
                }),
              ),
            },
            { title: 'Folder upload email', description: 'The Write Folder Upload Email object.' },
          ),
          t.Unknown(),
        ]),
        t.Null(),
      ]),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        minItems: 1,
        maxItems: 100,
        example: ['approved'],
        description:
          "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
      }),
    ),
    is_collaboration_restricted_to_enterprise: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Specifies if new invites to this folder are restricted to users\nwithin the enterprise. This does not affect existing\ncollaborations.',
      }),
    ),
    collections: t.Optional(
      t.Union([
        t.Array(
          t.Object(
            {
              id: t.Optional(
                t.String({
                  example: '11446498',
                  description: 'The unique identifier for this object.',
                }),
              ),
              type: t.Optional(
                t.String({ example: 'file', description: 'The type for this object.' }),
              ),
            },
            { title: 'Reference', description: 'The bare basic reference for an object.' },
          ),
          {
            description:
              'An array of collections to make this folder\na member of. Currently\nwe only support the `favorites` collection.\n\nTo get the ID for a collection, use the\n[List all collections][1] endpoint.\n\nPassing an empty array `[]` or `null` will remove\nthe folder from all collections.\n\n[1]: https://developer.box.com/reference/get-collections',
          },
        ),
        t.Null(),
      ]),
    ),
    can_non_owners_view_collaborators: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Restricts collaborators who are not the owner of\nthis folder from viewing other collaborations on\nthis folder.\n\nIt also restricts non-owners from inviting new\ncollaborators.\n\nWhen setting this field to `false`, it is required\nto also set `can_non_owners_invite_collaborators` to\n`false` if it has not already been set.',
      }),
    ),
  }),
  post_folders_idParams: t.Object({ folder_id: t.String() }),
  post_folders_idQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  post_folders_idBody: t.Object({
    name: t.Optional(
      t.String({ example: 'Restored Photos', description: 'An optional new name for the folder.' }),
    ),
    parent: t.Optional(
      t.Intersect([
        t.Object(
          { id: t.Optional(t.String({ example: '123', description: 'The ID of parent item.' })) },
          { description: 'The parent for this item.' },
        ),
        t.Unknown(),
      ]),
    ),
  }),
  delete_folders_idParams: t.Object({ folder_id: t.String() }),
  delete_folders_idQuery: t.Object({ recursive: t.Optional(t.Boolean()) }),
  delete_folders_idHeaders: t.Object({ 'if-match': t.Optional(t.String()) }),
  get_folders_id_app_item_associationsParams: t.Object({ folder_id: t.String() }),
  get_folders_id_app_item_associationsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
    marker: t.Optional(t.String()),
    application_type: t.Optional(t.String()),
  }),
  get_folders_id_itemsParams: t.Object({ folder_id: t.String() }),
  get_folders_id_itemsQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    usemarker: t.Optional(t.Boolean()),
    marker: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
    sort: t.Optional(t.UnionEnum(['id', 'name', 'date', 'size'], { default: undefined })),
    direction: t.Optional(t.UnionEnum(['ASC', 'DESC'], { default: undefined })),
  }),
  get_folders_id_itemsHeaders: t.Object({ boxapi: t.Optional(t.String()) }),
  post_foldersQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  post_foldersBody: t.Object({
    name: t.String({
      minLength: 1,
      maxLength: 255,
      example: 'New Folder',
      description:
        'The name for the new folder.\n\nThe following restrictions to folder names apply: names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), names with trailing spaces, and names `.` and `..` are\nnot allowed.\n\nFolder names must be unique within their parent folder. The name check is case-insensitive,\nso a folder named `New Folder` cannot be created in a parent folder that already contains\na folder named `new folder`.',
    }),
    parent: t.Object(
      { id: t.String({ example: '0', description: 'The ID of parent folder.' }) },
      { description: 'The parent folder to create the new folder within.' },
    ),
    folder_upload_email: t.Optional(
      t.Intersect([
        t.Object(
          {
            access: t.Optional(
              t.UnionEnum(['open', 'collaborators'], {
                example: 'open',
                description:
                  'When this parameter has been set, users can email files\nto the email address that has been automatically\ncreated for this folder.\n\nTo create an email address, set this property either when\ncreating or updating the folder.\n\nWhen set to `collaborators`, only emails from registered email\naddresses for collaborators will be accepted. This includes\nany email aliases a user might have registered.\n\nWhen set to `open` it will accept emails from any email\naddress.',
                default: undefined,
              }),
            ),
          },
          { title: 'Folder upload email', description: 'The Write Folder Upload Email object.' },
        ),
        t.Unknown(),
      ]),
    ),
    sync_state: t.Optional(
      t.UnionEnum(['synced', 'not_synced', 'partially_synced'], {
        example: 'synced',
        description:
          "Specifies whether a folder should be synced to a\nuser's device or not. This is used by Box Sync\n(discontinued) and is not used by Box Drive.",
        default: undefined,
      }),
    ),
  }),
  post_folders_id_copyParams: t.Object({ folder_id: t.String() }),
  post_folders_id_copyQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  post_folders_id_copyBody: t.Object({
    name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        example: 'New Folder',
        description:
          'An optional new name for the copied folder.\n\nThere are some restrictions to the file name. Names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), as well as names with trailing spaces are\nprohibited.\n\nAdditionally, the names `.` and `..` are\nnot allowed either.',
      }),
    ),
    parent: t.Object(
      { id: t.String({ example: '0', description: 'The ID of parent folder.' }) },
      { description: 'The destination folder to copy the folder to.' },
    ),
  }),
  get_folders_id_collaborationsParams: t.Object({ folder_id: t.String() }),
  get_folders_id_collaborationsQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
    marker: t.Optional(t.String()),
  }),
  get_folders_id_trashParams: t.Object({ folder_id: t.String() }),
  get_folders_id_trashQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  delete_folders_id_trashParams: t.Object({ folder_id: t.String() }),
  get_folders_id_metadataParams: t.Object({ folder_id: t.String() }),
  get_folders_id_metadataQuery: t.Object({ view: t.Optional(t.String()) }),
  getFoldersIdMetadataEnterpriseSecurityClassification6VMVochwUWoParams: t.Object({
    folder_id: t.String(),
  }),
  putFoldersIdMetadataEnterpriseSecurityClassification6VMVochwUWoParams: t.Object({
    folder_id: t.String(),
  }),
  postFoldersIdMetadataEnterpriseSecurityClassification6VMVochwUWoParams: t.Object({
    folder_id: t.String(),
  }),
  postFoldersIdMetadataEnterpriseSecurityClassification6VMVochwUWoBody: t.Object({
    Box__Security__Classification__Key: t.Optional(
      t.String({
        example: 'Sensitive',
        description:
          'The name of the classification to apply to this folder.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](https://developer.box.com/reference/get-metadata-templates-enterprise-securityClassification-6VMVochwUWo-schema)\nwhich lists all available classification keys.',
      }),
    ),
  }),
  deleteFoldersIdMetadataEnterpriseSecurityClassification6VMVochwUWoParams: t.Object({
    folder_id: t.String(),
  }),
  get_folders_id_metadata_id_idParams: t.Object({
    folder_id: t.String(),
    scope: t.UnionEnum(['global', 'enterprise'], { default: undefined }),
    template_key: t.String(),
  }),
  put_folders_id_metadata_id_idParams: t.Object({
    folder_id: t.String(),
    scope: t.UnionEnum(['global', 'enterprise'], { default: undefined }),
    template_key: t.String(),
  }),
  post_folders_id_metadata_id_idParams: t.Object({
    folder_id: t.String(),
    scope: t.UnionEnum(['global', 'enterprise'], { default: undefined }),
    template_key: t.String(),
  }),
  post_folders_id_metadata_id_idBody: t.Record(
    t.String(),
    t.Intersect([t.Unknown(), t.Unknown(), t.Unknown()]),
    { example: { name: 'Aaron Levie' } },
  ),
  delete_folders_id_metadata_id_idParams: t.Object({
    folder_id: t.String(),
    scope: t.UnionEnum(['global', 'enterprise'], { default: undefined }),
    template_key: t.String(),
  }),
  get_folders_trash_itemsQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    usemarker: t.Optional(t.Boolean()),
    marker: t.Optional(t.String()),
    direction: t.Optional(t.UnionEnum(['ASC', 'DESC'], { default: undefined })),
    sort: t.Optional(t.UnionEnum(['name', 'date', 'size'], { default: undefined })),
  }),
  get_folders_id_watermarkParams: t.Object({ folder_id: t.String() }),
  put_folders_id_watermarkParams: t.Object({ folder_id: t.String() }),
  put_folders_id_watermarkBody: t.Object({
    watermark: t.Object(
      {
        imprint: t.Literal('default', {
          example: 'default',
          description: 'The type of watermark to apply.\n\nCurrently only supports one option.',
        }),
      },
      { description: 'The watermark to imprint on the folder.' },
    ),
  }),
  delete_folders_id_watermarkParams: t.Object({ folder_id: t.String() }),
} as const

export type FoldersModel = {
  [k in keyof typeof FoldersModel]: UnwrapSchema<(typeof FoldersModel)[k]>
}
