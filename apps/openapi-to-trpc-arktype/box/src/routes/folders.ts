import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AppItemAssociationsSchema,
  ClassificationSchema,
  CollaborationsSchema,
  FolderFullSchema,
  ItemsSchema,
  MetadataFullSchema,
  MetadataInstanceValueSchema,
  MetadatasSchema,
  SharedLinkOtpWritableSchema,
  TrashFolderRestoredSchema,
  TrashFolderSchema,
  WatermarkSchema,
} from '../components'

const t = initTRPC.create()

export const foldersRouter = t.router({
  getFoldersFolderId: t.procedure
    .input(
      type({
        folder_id: 'string',
        'fields?': 'string[]',
        'sort?': "'id' | 'name' | 'date' | 'size'",
        'direction?': "'ASC' | 'DESC'",
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    )
    .output(FolderFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFoldersFolderId: t.procedure
    .input(
      type({
        folder_id: 'string',
        'fields?': 'string[]',
        'name?': type('string').describe(
          'The optional new name for this folder.\n\nThe following restrictions to folder names apply: names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), names with trailing spaces, and names `.` and `..` are\nnot allowed.\n\nFolder names must be unique within their parent folder. The name check is case-insensitive,\nso a folder named `New Folder` cannot be created in a parent folder that already contains\na folder named `new folder`.',
        ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The optional description of this folder.'),
        'sync_state?': type("'synced' | 'not_synced' | 'partially_synced'").describe(
          "Specifies whether a folder should be synced to a\nuser's device or not. This is used by Box Sync\n(discontinued) and is not used by Box Drive.",
        ),
        'can_non_owners_invite?': type('boolean').describe(
          'Specifies if users who are not the owner\nof the folder can invite new collaborators to the folder.',
        ),
        'parent?': type(
          type({
            'id?': type('string').describe('The ID of parent item.'),
            'user_id?': type('string').describe(
              'The input for `user_id` is optional. Moving to non-root folder is not allowed when `user_id` is present. Parent folder id should be zero when `user_id` is provided.',
            ),
          }).describe('The parent for this item.'),
        ).and(
          type('unknown').describe(
            'The parent folder for this folder. Use this to move\nthe folder or to restore it out of the trash.',
          ),
        ),
        'shared_link?': type(
          type({
            'access?': type("'open' | 'company' | 'collaborators'").describe(
              'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
            ),
            'password?': type('string | null').describe(
              'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
            ),
            'vanity_name?': type('string').describe(
              'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared links.',
            ),
            'unshared_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts.',
            ),
            'permissions?': type({
              'can_download?': type('boolean').describe(
                'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
              ),
            }),
            'one_time_passcode?': type(SharedLinkOtpWritableSchema).and(
              type('unknown').describe('One-time-passcode (OTP) settings for the shared link.'),
            ),
          }).describe(
            'Defines a shared link for an item. Set this to `null` to remove\nthe shared link.',
          ),
        ).and(type('unknown').describe('Enables the creation of a shared link for a folder.')),
        'folder_upload_email?': type(
          type(
            type({
              'access?': type("'open' | 'collaborators'").describe(
                'When this parameter has been set, users can email files\nto the email address that has been automatically\ncreated for this folder.\n\nTo create an email address, set this property either when\ncreating or updating the folder.\n\nWhen set to `collaborators`, only emails from registered email\naddresses for collaborators will be accepted. This includes\nany email aliases a user might have registered.\n\nWhen set to `open` it will accept emails from any email\naddress.',
              ),
            }).describe('The Write Folder Upload Email object.'),
          ).and(
            type('unknown').describe(
              'Setting this object enables the upload email address.\n\nThis email address can be used by users to directly\nupload files directly to the folder via email.\n\nSetting the value to `null` will disable the email address.',
            ),
          ),
        ).or('null'),
        'tags?': type('string[]')
          .and(type('1 <= unknown[] <= 100'))
          .describe(
            "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
          ),
        'is_collaboration_restricted_to_enterprise?': type('boolean').describe(
          'Specifies if new invites to this folder are restricted to users\nwithin the enterprise. This does not affect existing\ncollaborations.',
        ),
        'collections?': type(
          type(
            type({
              'id?': type('string').describe('The unique identifier for this object.'),
              'type?': type('string').describe('The type for this object.'),
            }).describe('The bare basic reference for an object.'),
          ).array(),
        )
          .or('null')
          .describe(
            'An array of collections to make this folder\na member of. Currently\nwe only support the `favorites` collection.\n\nTo get the ID for a collection, use the\n[List all collections][1] endpoint.\n\nPassing an empty array `[]` or `null` will remove\nthe folder from all collections.\n\n[1]: https://developer.box.com/reference/get-collections',
          ),
        'can_non_owners_view_collaborators?': type('boolean').describe(
          'Restricts collaborators who are not the owner of\nthis folder from viewing other collaborations on\nthis folder.\n\nIt also restricts non-owners from inviting new\ncollaborators.\n\nWhen setting this field to `false`, it is required\nto also set `can_non_owners_invite_collaborators` to\n`false` if it has not already been set.',
        ),
      }),
    )
    .output(FolderFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoldersFolderId: t.procedure
    .input(
      type({
        folder_id: 'string',
        'fields?': 'string[]',
        'name?': type('string').describe('An optional new name for the folder.'),
        'parent?': type(
          type({ 'id?': type('string').describe('The ID of parent item.') }).describe(
            'The parent for this item.',
          ),
        ).and(
          type('unknown').describe(
            'Specifies an optional ID of a folder to restore the folder\nto when the original folder no longer exists.\n\nPlease be aware that this ID will only be used if the original\nfolder no longer exists. Use this ID to provide a fallback\nlocation to restore the folder to if the original location\nhas been deleted.',
          ),
        ),
      }),
    )
    .output(TrashFolderRestoredSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFoldersFolderId: t.procedure
    .input(type({ folder_id: 'string', 'recursive?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoldersFolderIdAppItemAssociations: t.procedure
    .input(
      type({
        folder_id: 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'marker?': 'string',
        'application_type?': 'string',
      }),
    )
    .output(AppItemAssociationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoldersFolderIdItems: t.procedure
    .input(
      type({
        folder_id: 'string',
        'fields?': 'string[]',
        'usemarker?': 'boolean',
        'marker?': 'string',
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'sort?': "'id' | 'name' | 'date' | 'size'",
        'direction?': "'ASC' | 'DESC'",
      }),
    )
    .output(ItemsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFolders: t.procedure
    .input(
      type({
        'fields?': 'string[]',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The name for the new folder.\n\nThe following restrictions to folder names apply: names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), names with trailing spaces, and names `.` and `..` are\nnot allowed.\n\nFolder names must be unique within their parent folder. The name check is case-insensitive,\nso a folder named `New Folder` cannot be created in a parent folder that already contains\na folder named `new folder`.',
          ),
        parent: type({ id: type('string').describe('The ID of parent folder.') }).describe(
          'The parent folder to create the new folder within.',
        ),
        'folder_upload_email?': type(
          type({
            'access?': type("'open' | 'collaborators'").describe(
              'When this parameter has been set, users can email files\nto the email address that has been automatically\ncreated for this folder.\n\nTo create an email address, set this property either when\ncreating or updating the folder.\n\nWhen set to `collaborators`, only emails from registered email\naddresses for collaborators will be accepted. This includes\nany email aliases a user might have registered.\n\nWhen set to `open` it will accept emails from any email\naddress.',
            ),
          }).describe('The Write Folder Upload Email object.'),
        ).and(
          type('unknown').describe(
            'Setting this object enables the upload email address.\n\nThis email address can be used by users to directly\nupload files directly to the folder via email.',
          ),
        ),
        'sync_state?': type("'synced' | 'not_synced' | 'partially_synced'").describe(
          "Specifies whether a folder should be synced to a\nuser's device or not. This is used by Box Sync\n(discontinued) and is not used by Box Drive.",
        ),
      }),
    )
    .output(FolderFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoldersFolderIdCopy: t.procedure
    .input(
      type({
        folder_id: 'string',
        'fields?': 'string[]',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'An optional new name for the copied folder.\n\nThere are some restrictions to the file name. Names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), as well as names with trailing spaces are\nprohibited.\n\nAdditionally, the names `.` and `..` are\nnot allowed either.',
          ),
        parent: type({ id: type('string').describe('The ID of parent folder.') }).describe(
          'The destination folder to copy the folder to.',
        ),
      }),
    )
    .output(FolderFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoldersFolderIdCollaborations: t.procedure
    .input(
      type({
        folder_id: 'string',
        'fields?': 'string[]',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'marker?': 'string',
      }),
    )
    .output(CollaborationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoldersFolderIdTrash: t.procedure
    .input(type({ folder_id: 'string', 'fields?': 'string[]' }))
    .output(TrashFolderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFoldersFolderIdTrash: t.procedure.input(type({ folder_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFoldersFolderIdMetadata: t.procedure
    .input(type({ folder_id: 'string', 'view?': 'string' }))
    .output(MetadatasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWo: t.procedure
    .input(type({ folder_id: 'string' }))
    .output(ClassificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWo: t.procedure
    .input(
      type({
        folder_id: 'string',
        body: type(
          type({
            op: type("'replace'").describe('The value will always be `replace`.'),
            path: type("'/Box__Security__Classification__Key'").describe(
              'Defines classifications\navailable in the enterprise.',
            ),
            value: type('string').describe(
              'The name of the classification to apply to this folder.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](https://developer.box.com/reference/get-metadata-templates-enterprise-securityClassification-6VMVochwUWo-schema)\nwhich lists all available classification keys.',
            ),
          }).describe(
            'The operation to perform on the classification\nmetadata template instance. In this case, it use\nused to replace the value stored for the\n`Box__Security__Classification__Key` field with a new\nvalue.',
          ),
        )
          .array()
          .describe(
            'A list containing the one change to make, to\nupdate the classification label.',
          ),
      }),
    )
    .output(ClassificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWo: t.procedure
    .input(
      type({
        folder_id: 'string',
        'Box__Security__Classification__Key?': type('string').describe(
          'The name of the classification to apply to this folder.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](https://developer.box.com/reference/get-metadata-templates-enterprise-securityClassification-6VMVochwUWo-schema)\nwhich lists all available classification keys.',
        ),
      }),
    )
    .output(ClassificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWo: t.procedure
    .input(type({ folder_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoldersFolderIdMetadataScopeTemplateKey: t.procedure
    .input(type({ folder_id: 'string', scope: "'global' | 'enterprise'", template_key: 'string' }))
    .output(MetadataFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFoldersFolderIdMetadataScopeTemplateKey: t.procedure
    .input(
      type({
        folder_id: 'string',
        scope: "'global' | 'enterprise'",
        template_key: 'string',
        body: type(
          type({
            'op?': type("'add' | 'replace' | 'remove' | 'test' | 'move' | 'copy'").describe(
              'The type of change to perform on the template. Some\nof these are hazardous as they will change existing templates.',
            ),
            'path?': type('string').describe(
              'The location in the metadata JSON object\nto apply the changes to, in the format of a\n[JSON-Pointer](https://tools.ietf.org/html/rfc6901).\n\nThe path must always be prefixed with a `/` to represent the root\nof the template. The characters `~` and `/` are reserved\ncharacters and must be escaped in the key.',
            ),
            'value?': MetadataInstanceValueSchema,
            'from?': type('string').describe(
              'The location in the metadata JSON object to move or copy a value\nfrom. Required for `move` or `copy` operations and must be in the\nformat of a [JSON-Pointer](https://tools.ietf.org/html/rfc6901).',
            ),
          }).describe(
            'A [JSON-Patch](https://tools.ietf.org/html/rfc6902) operation for a\nchange to make to the metadata instance.',
          ),
        )
          .array()
          .describe(
            'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ninstance.\n\nThe changes are represented as a JSON array of\noperation objects.',
          ),
      }),
    )
    .output(MetadataFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoldersFolderIdMetadataScopeTemplateKey: t.procedure
    .input(
      type({
        folder_id: 'string',
        scope: "'global' | 'enterprise'",
        template_key: 'string',
        body: type({
          '[string]': type(type('unknown').and('unknown')).and(
            type('unknown').describe(
              'A value for each of the fields that are present on the metadata\ntemplate.\nFor the `global.properties` template this can be a list of zero\nor more fields, as this template allows for any generic key-value\npairs to be stored in the template.\nFor a taxonomy field, the value should be a list of the node identifiers\nof the selected taxonomy nodes, since taxonomy fields support multi-select.\nIf a single select taxonomy field is being set, the list should contain a\nsingle node identifier.',
            ),
          ),
        }),
      }),
    )
    .output(MetadataFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFoldersFolderIdMetadataScopeTemplateKey: t.procedure
    .input(type({ folder_id: 'string', scope: "'global' | 'enterprise'", template_key: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoldersTrashItems: t.procedure
    .input(
      type({
        'fields?': 'string[]',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'usemarker?': 'boolean',
        'marker?': 'string',
        'direction?': "'ASC' | 'DESC'",
        'sort?': "'name' | 'date' | 'size'",
      }),
    )
    .output(ItemsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoldersFolderIdWatermark: t.procedure
    .input(type({ folder_id: 'string' }))
    .output(WatermarkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFoldersFolderIdWatermark: t.procedure
    .input(
      type({
        folder_id: 'string',
        watermark: type({
          imprint: type("'default'").describe(
            'The type of watermark to apply.\n\nCurrently only supports one option.',
          ),
        }).describe('The watermark to imprint on the folder.'),
      }),
    )
    .output(WatermarkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFoldersFolderIdWatermark: t.procedure.input(type({ folder_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFoldersFolderIdGetSharedLink: t.procedure
    .input(type({ folder_id: 'string', fields: 'string' }))
    .output(FolderFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFoldersFolderIdAddSharedLink: t.procedure
    .input(
      type({
        folder_id: 'string',
        fields: 'string',
        'shared_link?': type({
          'access?': type("'open' | 'company' | 'collaborators'").describe(
            'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
          ),
          'password?': type('string | null').describe(
            'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
          ),
          'vanity_name?': type('string')
            .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
            .describe(
              'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
            ),
          'unshared_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
          ),
          'permissions?': type({
            'can_download?': type('boolean').describe(
              'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
            ),
            'can_preview?': type('boolean').describe(
              'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
            ),
            'can_edit?': type('boolean').describe(
              'This value can only be `false` for items\nwith a `type` of `folder`.',
            ),
          }),
          'one_time_passcode?': type(SharedLinkOtpWritableSchema).and(
            type('unknown').describe('One-time-passcode (OTP) settings for the shared link.'),
          ),
        }).describe(
          'The settings for the shared link to create on the folder.\n\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
        ),
      }),
    )
    .output(FolderFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFoldersFolderIdUpdateSharedLink: t.procedure
    .input(
      type({
        folder_id: 'string',
        fields: 'string',
        'shared_link?': type({
          'access?': type("'open' | 'company' | 'collaborators'").describe(
            'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
          ),
          'password?': type('string').describe(
            'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
          ),
          'vanity_name?': type('string')
            .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
            .describe(
              'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
            ),
          'unshared_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
          ),
          'permissions?': type({
            'can_download?': type('boolean').describe(
              'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
            ),
            'can_preview?': type('boolean').describe(
              'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
            ),
            'can_edit?': type('boolean').describe(
              'This value can only be `false` for items\nwith a `type` of `folder`.',
            ),
          }),
          'one_time_passcode?': type(SharedLinkOtpWritableSchema).and(
            type('unknown').describe('One-time-passcode (OTP) settings for the shared link.'),
          ),
        }).describe('The settings for the shared link to update.'),
      }),
    )
    .output(FolderFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFoldersFolderIdRemoveSharedLink: t.procedure
    .input(
      type({
        folder_id: 'string',
        fields: 'string',
        'shared_link?': type(type({}))
          .or('null')
          .describe(
            'By setting this value to `null`, the shared link\nis removed from the folder.',
          ),
      }),
    )
    .output(FolderFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
