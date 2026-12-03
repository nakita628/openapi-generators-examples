import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  MetadataInstanceValueSchema,
  SharedLinkOtpWritableSchema,
  SkillCardSchema,
  UploadPartSchema,
  UploadSessionPlanRequestSchema,
} from '../components'

export const filesHandler = new Hono()
  .get(
    '/files/:file_id',
    sValidator('param', type({ file_id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator(
      'header',
      type({ 'if-none-match?': 'string', 'boxapi?': 'string', 'x-rep-hints?': 'string | null' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id',
    sValidator('param', type({ file_id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'if-match?': 'string' })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id',
    sValidator('param', type({ file_id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id',
    sValidator('param', type({ file_id: 'string' })),
    sValidator('header', type({ 'if-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/app_item_associations',
    sValidator('param', type({ file_id: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'marker?': 'string',
        'application_type?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/content',
    sValidator('param', type({ file_id: 'string' })),
    sValidator('query', type({ 'version?': 'string', 'access_token?': 'string' })),
    sValidator('header', type({ 'range?': 'string', 'boxapi?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/content',
    sValidator('param', type({ file_id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'if-match?': 'string', 'content-md5?': 'string' })),
    sValidator(
      'form',
      type({
        attributes: type({
          name: type('string').describe(
            'An optional new name for the file. If specified, the file\nwill be renamed when the new version is uploaded.',
          ),
          'content_modified_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'Defines the time the file was last modified at.\n\nIf not set, the upload time will be used.',
          ),
        }).describe(
          'The additional attributes of the file being uploaded. Mainly the\nname and the parent folder. These attributes are part of the multi\npart request body and are in JSON format.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
        ),
        file: type('File').describe(
          'The content of the file to upload to Box.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/content',
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'content-md5?': 'string' })),
    sValidator(
      'form',
      type({
        attributes: type({
          name: type('string').describe(
            'The name of the file.\n\nFile names must be unique within their parent folder. The name check is case-insensitive, so a file\nnamed `New File` cannot be created in a parent folder that already contains a folder named `new file`.',
          ),
          parent: type({
            id: type('string').describe(
              "The id of the parent folder. Use\n`0` for the user's root folder.",
            ),
          }).describe('The parent folder to upload the file to.'),
          'content_created_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'Defines the time the file was originally created at.\n\nIf not set, the upload time will be used.',
          ),
          'content_modified_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'Defines the time the file was last modified at.\n\nIf not set, the upload time will be used.',
          ),
        }).describe(
          'The additional attributes of the file being uploaded. Mainly the\nname and the parent folder. These attributes are part of the multi\npart request body and are in JSON format.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
        ),
        file: type('File').describe(
          'The content of the file to upload to Box.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/files/content',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/upload_sessions',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/upload_sessions',
    sValidator('param', type({ file_id: 'string' })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/upload_sessions/:upload_session_id',
    sValidator('param', type({ upload_session_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/upload_sessions/:upload_session_id',
    sValidator('param', type({ upload_session_id: 'string' })),
    sValidator('header', type({ digest: 'string', 'content-range': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/upload_sessions/:upload_session_id',
    sValidator('param', type({ upload_session_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/upload_sessions/:upload_session_id/parts',
    sValidator('param', type({ upload_session_id: 'string' })),
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/upload_sessions/:upload_session_id/plan',
    sValidator('param', type({ upload_session_id: 'string' })),
    sValidator('json', UploadSessionPlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/upload_sessions/:upload_session_id/commit',
    sValidator('param', type({ upload_session_id: 'string' })),
    sValidator(
      'header',
      type({ digest: 'string', 'if-match?': 'string', 'if-none-match?': 'string' }),
    ),
    sValidator(
      'json',
      type({
        parts: type(UploadPartSchema)
          .array()
          .describe(
            'The list details for the uploaded parts.\n\nEach entry can include `sha1` or `sha512`. Include `sha512`\non every entry or on none of them. A request where only\nsome entries include `sha512` is rejected.\n\nInclude parts that the server already has, returned as\n`hits` by the [`Plan upload session`](https://developer.box.com/reference/post-files-upload-sessions-id-plan)\nendpoint. Use the `part_id`, `offset`, and `size` from the\nplan response. If the other entries include `sha512`,\ninclude the `sha512` value from the plan response.\nOtherwise, leave the hash out of these entries.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/copy',
    sValidator('param', type({ file_id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/thumbnail.:extension',
    sValidator('param', type({ file_id: 'string', extension: "'png' | 'jpg'" })),
    sValidator(
      'query',
      type({
        'min_height?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 32 & number.integer <= 320'),
        'min_width?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 32 & number.integer <= 320'),
        'max_height?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 32 & number.integer <= 320'),
        'max_width?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 32 & number.integer <= 320'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/collaborations',
    sValidator('param', type({ file_id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'marker?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/comments',
    sValidator('param', type({ file_id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/files/:file_id/tasks', sValidator('param', type({ file_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/files/:file_id/trash',
    sValidator('param', type({ file_id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/files/:file_id/trash', sValidator('param', type({ file_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/files/:file_id/versions',
    sValidator('param', type({ file_id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/versions/:file_version_id',
    sValidator('param', type({ file_id: 'string', file_version_id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id/versions/:file_version_id',
    sValidator('param', type({ file_id: 'string', file_version_id: 'string' })),
    sValidator(
      'json',
      type({
        'trashed_at?': type('string | null').describe(
          'Set this to `null` to clear\nthe date and restore the file.',
        ),
      }).describe('The file version to be\nrestored.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id/versions/:file_version_id',
    sValidator('param', type({ file_id: 'string', file_version_id: 'string' })),
    sValidator('header', type({ 'if-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/versions/current',
    sValidator('param', type({ file_id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator(
      'json',
      type({
        'id?': type('string').describe('The file version ID.'),
        'type?': type("'file_version'").describe('The type to promote.'),
      }).describe('The file version to promote.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/metadata',
    sValidator('param', type({ file_id: 'string' })),
    sValidator('query', type({ 'view?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    sValidator('param', type({ file_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    sValidator('param', type({ file_id: 'string' })),
    sValidator(
      'json',
      type(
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
        .describe('A list containing the one change to make, to\nupdate the classification label.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    sValidator('param', type({ file_id: 'string' })),
    sValidator(
      'json',
      type({
        'Box__Security__Classification__Key?': type('string').describe(
          'The name of the classification to apply to this file.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](https://developer.box.com/reference/get-metadata-templates-enterprise-securityClassification-6VMVochwUWo-schema)\nwhich lists all available classification keys.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    sValidator('param', type({ file_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/metadata/:scope/:template_key',
    sValidator(
      'param',
      type({ file_id: 'string', scope: "'global' | 'enterprise'", template_key: 'string' }),
    ),
    sValidator('query', type({ 'view?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id/metadata/:scope/:template_key',
    sValidator(
      'param',
      type({ file_id: 'string', scope: "'global' | 'enterprise'", template_key: 'string' }),
    ),
    sValidator(
      'json',
      type(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/metadata/:scope/:template_key',
    sValidator(
      'param',
      type({ file_id: 'string', scope: "'global' | 'enterprise'", template_key: 'string' }),
    ),
    sValidator(
      'json',
      type({
        '[string]': type(type('unknown').and('unknown')).and(
          type('unknown').describe(
            'A value for each of the fields that are present\non the metadata template.\nFor the `global.properties` template this can be\na list of zero or more fields,\nas this template allows for any generic key-value pairs \nto be stored stored in the template.\nFor a taxonomy field, the value should be a list of the node identifiers\nof the selected taxonomy nodes, since taxonomy fields support multi-select.\nIf a single select taxonomy field is being set, the list should contain a \nsingle node identifier.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id/metadata/:scope/:template_key',
    sValidator(
      'param',
      type({ file_id: 'string', scope: "'global' | 'enterprise'", template_key: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/metadata/global/boxSkillsCards',
    sValidator('param', type({ file_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id/metadata/global/boxSkillsCards',
    sValidator('param', type({ file_id: 'string' })),
    sValidator(
      'json',
      type(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/metadata/global/boxSkillsCards',
    sValidator('param', type({ file_id: 'string' })),
    sValidator(
      'json',
      type({
        cards: type(SkillCardSchema)
          .array()
          .describe('A list of Box Skill cards to apply to this file.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id/metadata/global/boxSkillsCards',
    sValidator('param', type({ file_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/files/:file_id/watermark', sValidator('param', type({ file_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/files/:file_id/watermark',
    sValidator('param', type({ file_id: 'string' })),
    sValidator(
      'json',
      type({
        watermark: type({
          imprint: type("'default'").describe(
            'The type of watermark to apply.\n\nCurrently only supports one option.',
          ),
        }).describe('The watermark to imprint on the file.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/files/:file_id/watermark', sValidator('param', type({ file_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/files/:file_id#get_shared_link',
    sValidator('param', type({ file_id: 'string' })),
    sValidator('query', type({ fields: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id#add_shared_link',
    sValidator('param', type({ file_id: 'string' })),
    sValidator('query', type({ fields: 'string' })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id#update_shared_link',
    sValidator('param', type({ file_id: 'string' })),
    sValidator('query', type({ fields: 'string' })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id#remove_shared_link',
    sValidator('param', type({ file_id: 'string' })),
    sValidator('query', type({ fields: 'string' })),
    sValidator(
      'json',
      type({
        'shared_link?': type(type({}))
          .or('null')
          .describe('By setting this value to `null`, the shared link\nis removed from the file.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
