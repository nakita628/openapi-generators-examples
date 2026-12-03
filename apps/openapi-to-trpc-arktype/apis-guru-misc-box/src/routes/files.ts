import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ClassificationSchema,
  CollaborationsSchema,
  CommentsSchema,
  FileSchema,
  FileVersionSchema,
  FileVersionsSchema,
  FilesSchema,
  KeywordSkillCardSchema,
  MetadataSchema,
  MetadatasSchema,
  SkillCardSchema,
  SkillCardsMetadataSchema,
  StatusSkillCardSchema,
  TasksSchema,
  TimelineSkillCardSchema,
  TranscriptSkillCardSchema,
  TrashFileRestoredSchema,
  TrashFileSchema,
  UploadPartSchema,
  UploadPartsSchema,
  UploadSessionSchema,
  UploadUrlSchema,
  UploadedPartSchema,
  WatermarkSchema,
} from '../components'

const t = initTRPC.create()

export const filesRouter = t.router({
  postFilesContent: t.procedure
    .input(type({ 'fields?': 'string[]' }))
    .output(FilesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsFilesContent: t.procedure
    .input(
      type({
        'name?': type('string').describe('The name for the file'),
        'parent?': type(
          type({ 'id?': type('string').describe('The ID of parent item') }).describe(
            'The parent for this item',
          ),
        ).and(type('unknown').describe('The parent folder to upload the file to')),
        'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The size of the file in bytes',
        ),
      }),
    )
    .output(UploadUrlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesUploadSessions: t.procedure
    .input(
      type({
        file_name: type('string').describe('The name of new file'),
        file_size: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The total number of bytes of the file to be uploaded'),
        folder_id: type('string').describe('The ID of the folder to upload the new file to.'),
      }),
    )
    .output(UploadSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesUploadSessionsUploadSessionId: t.procedure
    .input(type({ upload_session_id: 'string' }))
    .output(UploadSessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesUploadSessionsUploadSessionId: t.procedure
    .input(type({ upload_session_id: 'string' }))
    .output(UploadedPartSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesUploadSessionsUploadSessionId: t.procedure
    .input(type({ upload_session_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesUploadSessionsUploadSessionIdCommit: t.procedure
    .input(
      type({
        upload_session_id: 'string',
        parts: type(UploadPartSchema).array().describe('The list details for the uploaded parts'),
      }),
    )
    .output(FilesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesUploadSessionsUploadSessionIdParts: t.procedure
    .input(
      type({
        upload_session_id: 'string',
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
    .output(UploadPartsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileId: t.procedure
    .input(type({ file_id: 'string', 'fields?': 'string[]' }))
    .output(FileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesFileId: t.procedure
    .input(
      type({
        file_id: 'string',
        'fields?': 'string[]',
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'The description for a file. This can be seen in the right-hand sidebar panel\nwhen viewing a file in the Box web app. Additionally, this index is used in\nthe search index of the file, allowing users to find the file by the content\nin the description.',
          ),
        'disposition_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The retention expiration timestamp for the given file. This\ndate cannot be shortened once set on a file.',
        ),
        'lock?': type({
          'access?': type("'lock'").describe('The type of this object.'),
          'expires_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Defines the time at which the lock expires.'),
          'is_download_prevented?': type('boolean').describe(
            'Defines if the file can be downloaded while it is locked.',
          ),
          type: 'unknown',
        }).describe(
          'Defines a lock on an item. This prevents the item from being\nmoved, renamed, or otherwise changed by anyone other than the user\nwho created the lock.\n\nSet this to `null` to remove the lock.',
        ),
        'name?': type('string').describe(
          'An optional different name for the file. This can be used to\nrename the file.',
        ),
        'parent?': type(
          type({ 'id?': type('string').describe('The ID of parent item') }).describe(
            'The parent for this item',
          ),
        ).and(
          type('unknown').describe(
            'An optional new parent folder for the file. This can be used\nto move the file to a new folder.',
          ),
        ),
        'permissions?': type({
          'can_download?': type("'open' | 'company'").describe(
            "Defines who is allowed to download this file. The possible\nvalues are either `open` for everyone or `company` for\nthe other members of the user's enterprise.\n\nThis setting overrides the download permissions that are\nnormally part of the `role` of a collaboration. When set to\n`company`, this essentially removes the download option for\nexternal users with `viewer` or `editor` a roles.",
          ),
        }).describe('Defines who can download a file.'),
        'shared_link?': type(
          type({
            'access?': type("'open' | 'company' | 'collaborators'").describe(
              'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
            ),
            'password?': type('string').describe(
              'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
            ),
            'permissions?': type({
              'can_download?': type('boolean').describe(
                'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
              ),
            }),
            'unshared_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts.',
            ),
            'vanity_name?': type('string').describe(
              'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared links.',
            ),
          }).describe(
            'Defines a shared link for an item. Set this to `null` to remove\nthe shared link.',
          ),
        ).and(
          type('unknown').describe(
            'Defines a shared link for a file. Set this to `null` to remove\nthe shared link.',
          ),
        ),
        'tags?': type('string[]')
          .and(type('1 <= unknown[] <= 100'))
          .describe(
            "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
          ),
      }),
    )
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileId: t.procedure
    .input(
      type({
        file_id: 'string',
        'fields?': 'string[]',
        'name?': type('string').describe('An optional new name for the file.'),
        'parent?': type(
          type({ 'id?': type('string').describe('The ID of parent item') }).describe(
            'The parent for this item',
          ),
        ).and(
          type('unknown').describe(
            'Specifies an optional ID of a folder to restore the file to\nwhen the original folder no longer exists.\n\nPlease be aware that this ID will only be used if the original\nfolder no longer exists. Use this ID to provide a fallback\nlocation to restore the file to if the original location\nhas been deleted.',
          ),
        ),
      }),
    )
    .output(TrashFileRestoredSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileId: t.procedure.input(type({ file_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putFilesFileIdAddSharedLink: t.procedure
    .input(
      type({
        file_id: 'string',
        fields: 'string',
        'shared_link?': type({
          'access?': type("'open' | 'company' | 'collaborators'").describe(
            'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the file (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
          ),
          'password?': type('string').describe(
            'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
          ),
          'permissions?': type({
            'can_download?': type('boolean').describe(
              'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
            ),
            'can_edit?': type('boolean').describe(
              'If the shared link allows for editing of files.\nThis can only be set when `access` is set to\n`open` or `company`.\nThis value can only be `true` is `can_download` is\nalso `true`.',
            ),
            'can_preview?': type('boolean').describe(
              'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
            ),
          }),
          'unshared_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
          ),
          'vanity_name?': type('string')
            .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
            .describe(
              'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
            ),
        }).describe(
          'The settings for the shared link to create on the file.\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
        ),
      }),
    )
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdGetSharedLink: t.procedure
    .input(type({ file_id: 'string', fields: 'string' }))
    .output(FileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesFileIdRemoveSharedLink: t.procedure
    .input(
      type({
        file_id: 'string',
        fields: 'string',
        'shared_link?': type(type({}))
          .or('null')
          .describe('By setting this value to `null`, the shared link\nis removed from the file.'),
      }),
    )
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesFileIdUpdateSharedLink: t.procedure
    .input(
      type({
        file_id: 'string',
        fields: 'string',
        'shared_link?': type({
          'access?': type("'open' | 'company' | 'collaborators'").describe(
            'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
          ),
          'password?': type('string').describe(
            'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
          ),
          'permissions?': type({
            'can_download?': type('boolean').describe(
              'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
            ),
            'can_edit?': type('boolean').describe(
              'If the shared link allows for editing of files.\nThis can only be set when `access` is set to\n`open` or `company`.\nThis value can only be `true` is `can_download` is\nalso `true`.',
            ),
            'can_preview?': type('boolean').describe(
              'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
            ),
          }),
          'unshared_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
          ),
          'vanity_name?': type('string')
            .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
            .describe(
              'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
            ),
        }).describe('The settings for the shared link to update.'),
      }),
    )
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdCollaborations: t.procedure
    .input(
      type({
        file_id: 'string',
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
  getFilesFileIdComments: t.procedure
    .input(
      type({
        file_id: 'string',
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
      }),
    )
    .output(CommentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdContent: t.procedure
    .input(type({ file_id: 'string', 'version?': 'string', 'access_token?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdContent: t.procedure
    .input(type({ file_id: 'string', 'fields?': 'string[]' }))
    .output(FilesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdCopy: t.procedure
    .input(
      type({
        file_id: 'string',
        'fields?': 'string[]',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'An optional new name for the copied file.\n\nThere are some restrictions to the file name. Names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), and protected names like `.` and `..` are\nautomatically sanitized by removing the non-allowed\ncharacters.',
          ),
        parent: type({
          id: type('string').describe('The ID of folder to copy the file to.'),
        }).describe('The destination folder to copy the file to.'),
        'version?': type('string').describe('An optional ID of the specific file version to copy.'),
      }),
    )
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdMetadata: t.procedure
    .input(type({ file_id: 'string' }))
    .output(MetadatasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWo: t.procedure
    .input(type({ file_id: 'string' }))
    .output(ClassificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWo: t.procedure
    .input(
      type({
        file_id: 'string',
        body: type(
          type({
            'op?': type("'replace'").describe('`replace`'),
            'path?': type("'/Box__Security__Classification__Key'").describe(
              '`/Box__Security__Classification__Key`',
            ),
            'value?': type('string').describe(
              'The name of the classification to apply to this file.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](e://get_metadata_templates_enterprise_securityClassification-6VMVochwUWo_schema)\nwhich lists all available classification keys.',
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
  postFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWo: t.procedure
    .input(
      type({
        file_id: 'string',
        'Box__Security__Classification__Key?': type('string').describe(
          'The name of the classification to apply to this file.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](e://get_metadata_templates_enterprise_securityClassification-6VMVochwUWo_schema)\nwhich lists all available classification keys.',
        ),
      }),
    )
    .output(ClassificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWo: t.procedure
    .input(type({ file_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdMetadataGlobalBoxSkillsCards: t.procedure
    .input(type({ file_id: 'string' }))
    .output(SkillCardsMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesFileIdMetadataGlobalBoxSkillsCards: t.procedure
    .input(
      type({
        file_id: 'string',
        body: type(
          type({
            'op?': type("'replace'").describe('`replace`'),
            'path?': type('string').describe(
              'The JSON Path that represents the card to replace. In most cases\nthis will be in the format `/cards/{index}` where `index` is the\nzero-indexed position of the card in the list of cards.',
            ),
            'value?': type(
              type(
                type(
                  type(type(SkillCardSchema).or(KeywordSkillCardSchema)).or(
                    TimelineSkillCardSchema,
                  ),
                ).or(TranscriptSkillCardSchema),
              ).or(StatusSkillCardSchema),
            ).and(
              type('unknown').describe(
                'The card to insert into the list of cards at the\nposition defined by `path`.',
              ),
            ),
          }).describe('An operation that replaces an existing card.'),
        )
          .array()
          .describe(
            'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ntemplate.\n\nThe changes are represented as a JSON array of\noperation objects.',
          ),
      }),
    )
    .output(SkillCardsMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdMetadataGlobalBoxSkillsCards: t.procedure
    .input(
      type({
        file_id: 'string',
        cards: type(
          type(
            type(
              type(type(SkillCardSchema).or(KeywordSkillCardSchema)).or(TimelineSkillCardSchema),
            ).or(TranscriptSkillCardSchema),
          ).or(StatusSkillCardSchema),
        )
          .array()
          .describe('A list of Box Skill cards to apply to this file.'),
      }),
    )
    .output(SkillCardsMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdMetadataGlobalBoxSkillsCards: t.procedure
    .input(type({ file_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdMetadataScopeTemplateKey: t.procedure
    .input(type({ file_id: 'string', scope: "'global' | 'enterprise'", template_key: 'string' }))
    .output(MetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesFileIdMetadataScopeTemplateKey: t.procedure
    .input(
      type({
        file_id: 'string',
        scope: "'global' | 'enterprise'",
        template_key: 'string',
        body: type(
          type({
            'from?': type('string').describe(
              'The location in the metadata JSON object to move or copy a value\nfrom. Required for `move` or `copy` operations and must be in the\nformat of a [JSON-Pointer](https://tools.ietf.org/html/rfc6901).',
            ),
            'op?': type("'add' | 'replace' | 'remove' | 'test' | 'move' | 'copy'").describe(
              'The type of change to perform on the template. Some\nof these are hazardous as they will change existing templates.',
            ),
            'path?': type('string').describe(
              'The location in the metadata JSON object\nto apply the changes to, in the format of a\n[JSON-Pointer](https://tools.ietf.org/html/rfc6901).\n\nThe path must always be prefixed with a `/` to represent the root\nof the template. The characters `~` and `/` are reserved\ncharacters and must be escaped in the key.',
            ),
            'value?': type('string').describe(
              'The value to be set or tested.\n\nRequired for `add`, `replace`, and `test` operations. For `add`,\nif the value exists already the previous value will be overwritten\nby the new value. For `replace`, the value must exist before\nreplacing.\n\nFor `test`, the existing value at the `path` location must match\nthe specified value.',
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
    .output(MetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdMetadataScopeTemplateKey: t.procedure
    .input(
      type({
        file_id: 'string',
        scope: "'global' | 'enterprise'",
        template_key: 'string',
        body: type({
          '[string]': type('string').describe(
            'A value for each of the fields that are present on the metadata\ntemplate.\n\nFor the `global.properties` template this can be an a list of zero\nor more fields, as this template allows for any generic key-value\npairs to be stored on the template.',
          ),
        }),
      }),
    )
    .output(MetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdMetadataScopeTemplateKey: t.procedure
    .input(type({ file_id: 'string', scope: "'global' | 'enterprise'", template_key: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdTasks: t.procedure
    .input(type({ file_id: 'string' }))
    .output(TasksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdThumbnailExtension: t.procedure
    .input(
      type({
        file_id: 'string',
        extension: "'png' | 'jpg'",
        'min_height?': 'number.integer >= 32 & number.integer <= 320',
        'min_width?': 'number.integer >= 32 & number.integer <= 320',
        'max_height?': 'number.integer >= 32 & number.integer <= 320',
        'max_width?': 'number.integer >= 32 & number.integer <= 320',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdTrash: t.procedure
    .input(type({ file_id: 'string', 'fields?': 'string[]' }))
    .output(TrashFileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdTrash: t.procedure.input(type({ file_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postFilesFileIdUploadSessions: t.procedure
    .input(
      type({
        file_id: 'string',
        'file_name?': type('string').describe('The optional new name of new file'),
        file_size: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The total number of bytes of the file to be uploaded'),
      }),
    )
    .output(UploadSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdVersions: t.procedure
    .input(
      type({
        file_id: 'string',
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
      }),
    )
    .output(FileVersionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdVersionsCurrent: t.procedure
    .input(
      type({
        file_id: 'string',
        'fields?': 'string[]',
        'id?': type('string').describe('The file version ID'),
        'type?': type("'file_version'").describe('The type to promote'),
      }),
    )
    .output(FileVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdVersionsFileVersionId: t.procedure
    .input(type({ file_id: 'string', 'fields?': 'string[]', file_version_id: 'string' }))
    .output(FileVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesFileIdVersionsFileVersionId: t.procedure
    .input(
      type({
        file_id: 'string',
        file_version_id: 'string',
        'trashed_at?': type('string').describe(
          'Set this to `null` to clear\nthe date and restore the file.',
        ),
      }),
    )
    .output(FileVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdVersionsFileVersionId: t.procedure
    .input(type({ file_id: 'string', file_version_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdWatermark: t.procedure
    .input(type({ file_id: 'string' }))
    .output(WatermarkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesFileIdWatermark: t.procedure
    .input(
      type({
        file_id: 'string',
        watermark: type({
          imprint: type("'default'").describe(
            'The type of watermark to apply.\n\nCurrently only supports one option.',
          ),
        }).describe('The watermark to imprint on the file'),
      }),
    )
    .output(WatermarkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdWatermark: t.procedure.input(type({ file_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
