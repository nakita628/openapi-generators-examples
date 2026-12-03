import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AppItemAssociationsSchema,
  ClassificationSchema,
  CollaborationsSchema,
  CommentsSchema,
  FileFullSchema,
  FileVersionFullSchema,
  FileVersionsSchema,
  FilesSchema,
  MetadataFullSchema,
  MetadataInstanceValueSchema,
  MetadatasSchema,
  SharedLinkOtpWritableSchema,
  SkillCardSchema,
  SkillCardsMetadataSchema,
  TasksSchema,
  TrashFileRestoredSchema,
  TrashFileSchema,
  UploadPartPlanSchema,
  UploadPartSchema,
  UploadPartsSchema,
  UploadSessionPlanResponseSchema,
  UploadSessionSchema,
  UploadUrlSchema,
  UploadedPartSchema,
  WatermarkSchema,
} from '../components'

const t = initTRPC.create()

export const filesRouter = t.router({
  getFilesFileId: t.procedure
    .input(type({ file_id: 'string', 'fields?': 'string[]' }))
    .output(FileFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesFileId: t.procedure
    .input(
      type({
        file_id: 'string',
        'fields?': 'string[]',
        'name?': type('string').describe(
          'An optional different name for the file. This can be used to\nrename the file.\n\nFile names must be unique within their parent folder. The name check is case-insensitive, so a file\nnamed `New File` cannot be created in a parent folder that already contains a folder named `new file`.',
        ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'The description for a file. This can be seen in the right-hand sidebar panel\nwhen viewing a file in the Box web app. Additionally, this index is used in\nthe search index of the file, allowing users to find the file by the content\nin the description.',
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
            'An optional new parent folder for the file. This can be used\nto move the file to a new folder.',
          ),
        ),
        'shared_link?': type(
          type(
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
          ).and(
            type('unknown').describe(
              'Defines a shared link for a file. Set this to `null` to remove\nthe shared link.',
            ),
          ),
        ).or('null'),
        'lock?': type(
          type({
            'access?': type("'lock'").describe('The type of this object.'),
            'expires_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Defines the time at which the lock expires.'),
            'is_download_prevented?': type('boolean').describe(
              'Defines if the file can be downloaded while it is locked.',
            ),
            type: 'unknown',
          }),
        )
          .or('null')
          .describe(
            'Defines a lock on an item. This prevents the item from being\nmoved, renamed, or otherwise changed by anyone other than the user\nwho created the lock.\n\nSet this to `null` to remove the lock.',
          ),
        'disposition_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The retention expiration timestamp for the given file. This\ndate cannot be shortened once set on a file.',
        ),
        'permissions?': type({
          'can_download?': type("'open' | 'company'").describe(
            "Defines who is allowed to download this file. The possible\nvalues are either `open` for everyone or `company` for\nthe other members of the user's enterprise.\n\nThis setting overrides the download permissions that are\nnormally part of the `role` of a collaboration. When set to\n`company`, this essentially removes the download option for\nexternal users with `viewer` or `editor` a roles.",
          ),
        }).describe('Defines who can download a file.'),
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
            'An array of collections to make this file\na member of. Currently\nwe only support the `favorites` collection.\n\nTo get the ID for a collection, use the\n[List all collections][1] endpoint.\n\nPassing an empty array `[]` or `null` will remove\nthe file from all collections.\n\n[1]: https://developer.box.com/reference/get-collections',
          ),
        'tags?': type('string[]')
          .and(type('1 <= unknown[] <= 100'))
          .describe(
            "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
          ),
      }),
    )
    .output(FileFullSchema)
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
          type({ 'id?': type('string').describe('The ID of parent item.') }).describe(
            'The parent for this item.',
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
  getFilesFileIdAppItemAssociations: t.procedure
    .input(
      type({
        file_id: 'string',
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
  postFilesContent: t.procedure
    .input(type({ 'fields?': 'string[]' }))
    .output(FilesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsFilesContent: t.procedure
    .input(
      type({
        'name?': type('string').describe('The name for the file.'),
        'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The size of the file in bytes.',
        ),
        'parent?': type(
          type({ 'id?': type('string').describe('The ID of parent item.') }).describe(
            'The parent for this item.',
          ),
        ).and(type('unknown').describe('The parent folder to upload the file to.')),
      }),
    )
    .output(UploadUrlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesUploadSessions: t.procedure
    .input(
      type({
        folder_id: type('string').describe('The ID of the folder to upload the new file to.'),
        file_size: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The total number of bytes of the file to be uploaded.'),
        file_name: type('string').describe('The name of new file.'),
      }),
    )
    .output(UploadSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdUploadSessions: t.procedure
    .input(
      type({
        file_id: 'string',
        file_size: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The total number of bytes of the file to be uploaded.'),
        'file_name?': type('string').describe('The optional new name of new file.'),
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
  postFilesUploadSessionsUploadSessionIdPlan: t.procedure
    .input(
      type({
        upload_session_id: 'string',
        parts: type(type(UploadPartPlanSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('The list of parts to check for existence.'),
      }),
    )
    .output(UploadSessionPlanResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesUploadSessionsUploadSessionIdCommit: t.procedure
    .input(
      type({
        upload_session_id: 'string',
        parts: type(UploadPartSchema)
          .array()
          .describe(
            'The list details for the uploaded parts.\n\nEach entry can include `sha1` or `sha512`. Include `sha512`\non every entry or on none of them. A request where only\nsome entries include `sha512` is rejected.\n\nInclude parts that the server already has, returned as\n`hits` by the [`Plan upload session`](https://developer.box.com/reference/post-files-upload-sessions-id-plan)\nendpoint. Use the `part_id`, `offset`, and `size` from the\nplan response. If the other entries include `sha512`,\ninclude the `sha512` value from the plan response.\nOtherwise, leave the hash out of these entries.',
          ),
      }),
    )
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
        'version?': type('string').describe('An optional ID of the specific file version to copy.'),
        parent: type({
          id: type('string').describe('The ID of folder to copy the file to.'),
        }).describe('The destination folder to copy the file to.'),
      }),
    )
    .output(FileFullSchema)
    .mutation(() => {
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
  getFilesFileIdTasks: t.procedure
    .input(type({ file_id: 'string' }))
    .output(TasksSchema)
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
  getFilesFileIdVersionsFileVersionId: t.procedure
    .input(type({ file_id: 'string', 'fields?': 'string[]', file_version_id: 'string' }))
    .output(FileVersionFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesFileIdVersionsFileVersionId: t.procedure
    .input(
      type({
        file_id: 'string',
        file_version_id: 'string',
        'trashed_at?': type('string | null').describe(
          'Set this to `null` to clear\nthe date and restore the file.',
        ),
      }),
    )
    .output(FileVersionFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdVersionsFileVersionId: t.procedure
    .input(type({ file_id: 'string', file_version_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdVersionsCurrent: t.procedure
    .input(
      type({
        file_id: 'string',
        'fields?': 'string[]',
        'id?': type('string').describe('The file version ID.'),
        'type?': type("'file_version'").describe('The type to promote.'),
      }),
    )
    .output(FileVersionFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdMetadata: t.procedure
    .input(type({ file_id: 'string', 'view?': 'string' }))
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
            op: type("'replace'").describe('The value will always be `replace`.'),
            path: type("'/Box__Security__Classification__Key'").describe(
              'Defines classifications\navailable in the enterprise.',
            ),
            value: type('string').describe(
              'The name of the classification to apply to this file.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](https://developer.box.com/reference/get-metadata-templates-enterprise-securityClassification-6VMVochwUWo-schema)\nwhich lists all available classification keys.',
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
          'The name of the classification to apply to this file.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](https://developer.box.com/reference/get-metadata-templates-enterprise-securityClassification-6VMVochwUWo-schema)\nwhich lists all available classification keys.',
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
  getFilesFileIdMetadataScopeTemplateKey: t.procedure
    .input(
      type({
        file_id: 'string',
        scope: "'global' | 'enterprise'",
        template_key: 'string',
        'view?': 'string',
      }),
    )
    .output(MetadataFullSchema)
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
  postFilesFileIdMetadataScopeTemplateKey: t.procedure
    .input(
      type({
        file_id: 'string',
        scope: "'global' | 'enterprise'",
        template_key: 'string',
        body: type({
          '[string]': type(type('unknown').and('unknown')).and(
            type('unknown').describe(
              'A value for each of the fields that are present\non the metadata template.\nFor the `global.properties` template this can be\na list of zero or more fields,\nas this template allows for any generic key-value pairs \nto be stored stored in the template.\nFor a taxonomy field, the value should be a list of the node identifiers\nof the selected taxonomy nodes, since taxonomy fields support multi-select.\nIf a single select taxonomy field is being set, the list should contain a \nsingle node identifier.',
            ),
          ),
        }),
      }),
    )
    .output(MetadataFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdMetadataScopeTemplateKey: t.procedure
    .input(type({ file_id: 'string', scope: "'global' | 'enterprise'", template_key: 'string' }))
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
            'op?': type("'replace'").describe('The value will always be `replace`.'),
            'path?': type('string').describe(
              'The JSON Path that represents the card to replace. In most cases\nthis will be in the format `/cards/{index}` where `index` is the\nzero-indexed position of the card in the list of cards.',
            ),
            'value?': type(SkillCardSchema).and(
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
        cards: type(SkillCardSchema)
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
        }).describe('The watermark to imprint on the file.'),
      }),
    )
    .output(WatermarkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdWatermark: t.procedure.input(type({ file_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFilesFileIdGetSharedLink: t.procedure
    .input(type({ file_id: 'string', fields: 'string' }))
    .output(FileFullSchema)
    .query(() => {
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
              'If the shared link allows for editing of files.\nThis can only be set when `access` is set to\n`open` or `company`.\nThis value can only be `true` is `can_download` is\nalso `true`.',
            ),
          }),
          'one_time_passcode?': type(SharedLinkOtpWritableSchema).and(
            type('unknown').describe('One-time-passcode (OTP) settings for the shared link.'),
          ),
        }).describe(
          'The settings for the shared link to create on the file.\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
        ),
      }),
    )
    .output(FileFullSchema)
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
              'If the shared link allows for editing of files.\nThis can only be set when `access` is set to\n`open` or `company`.\nThis value can only be `true` is `can_download` is\nalso `true`.',
            ),
          }),
          'one_time_passcode?': type(SharedLinkOtpWritableSchema).and(
            type('unknown').describe('One-time-passcode (OTP) settings for the shared link.'),
          ),
        }).describe('The settings for the shared link to update.'),
      }),
    )
    .output(FileFullSchema)
    .mutation(() => {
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
    .output(FileFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
