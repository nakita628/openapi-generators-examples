import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ file_id: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'if-none-match': z.string().exactOptional(),
        boxapi: z.string().exactOptional(),
        'x-rep-hints': z.string().nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id',
    sValidator('param', z.object({ file_id: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'if-match': z.string().exactOptional() })),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({
            description:
              'An optional different name for the file. This can be used to\nrename the file.\n\nFile names must be unique within their parent folder. The name check is case-insensitive, so a file\nnamed `New File` cannot be created in a parent folder that already contains a folder named `new file`.',
            examples: ['NewFile.txt'],
          })
          .exactOptional(),
        description: z
          .string()
          .max(256)
          .meta({
            description:
              'The description for a file. This can be seen in the right-hand sidebar panel\nwhen viewing a file in the Box web app. Additionally, this index is used in\nthe search index of the file, allowing users to find the file by the content\nin the description.',
            examples: ['The latest reports. Automatically updated'],
          })
          .exactOptional(),
        parent: z
          .intersection(
            z
              .object({
                id: z
                  .string()
                  .meta({ description: 'The ID of parent item.', examples: ['123'] })
                  .exactOptional(),
                user_id: z
                  .string()
                  .meta({
                    description:
                      'The input for `user_id` is optional. Moving to non-root folder is not allowed when `user_id` is present. Parent folder id should be zero when `user_id` is provided.',
                    examples: ['12346930'],
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The parent for this item.' }),
            z
              .any()
              .meta({
                description:
                  'An optional new parent folder for the file. This can be used\nto move the file to a new folder.',
              }),
          )
          .exactOptional(),
        shared_link: z
          .intersection(
            z
              .object({
                access: z
                  .enum(['open', 'company', 'collaborators'])
                  .meta({
                    description:
                      'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                    examples: ['open'],
                  })
                  .exactOptional(),
                password: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                    examples: ['do-n8t-use-this-Password'],
                  })
                  .exactOptional(),
                vanity_name: z
                  .string()
                  .meta({
                    description:
                      'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared links.',
                    examples: ['my-shared-link'],
                  })
                  .exactOptional(),
                unshared_at: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts.',
                    examples: ['2012-12-12T10:53:43-08:00'],
                  })
                  .exactOptional(),
                permissions: z
                  .object({
                    can_download: z
                      .boolean()
                      .meta({
                        description:
                          'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                        examples: [true],
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
                one_time_passcode: z
                  .intersection(
                    SharedLinkOtpWritableSchema,
                    z
                      .any()
                      .meta({
                        description: 'One-time-passcode (OTP) settings for the shared link.',
                      }),
                  )
                  .exactOptional(),
              })
              .meta({
                description:
                  'Defines a shared link for an item. Set this to `null` to remove\nthe shared link.',
              }),
            z
              .any()
              .meta({
                description:
                  'Defines a shared link for a file. Set this to `null` to remove\nthe shared link.',
              }),
          )
          .nullable()
          .exactOptional(),
        lock: z
          .looseObject({
            access: z
              .literal('lock')
              .meta({ description: 'The type of this object.', examples: ['lock'] })
              .exactOptional(),
            expires_at: z.iso
              .datetime({ offset: true })
              .meta({
                description: 'Defines the time at which the lock expires.',
                examples: ['2012-12-12T10:53:43-08:00'],
              })
              .exactOptional(),
            is_download_prevented: z
              .boolean()
              .meta({
                description: 'Defines if the file can be downloaded while it is locked.',
                examples: [true],
              })
              .exactOptional(),
          })
          .refine((val) => ['type'].every((key) => key in val))
          .nullable()
          .meta({
            description:
              'Defines a lock on an item. This prevents the item from being\nmoved, renamed, or otherwise changed by anyone other than the user\nwho created the lock.\n\nSet this to `null` to remove the lock.',
          })
          .exactOptional(),
        disposition_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The retention expiration timestamp for the given file. This\ndate cannot be shortened once set on a file.',
            examples: ['2012-12-12T10:53:43-08:00'],
          })
          .exactOptional(),
        permissions: z
          .object({
            can_download: z
              .enum(['open', 'company'])
              .meta({
                description:
                  "Defines who is allowed to download this file. The possible\nvalues are either `open` for everyone or `company` for\nthe other members of the user's enterprise.\n\nThis setting overrides the download permissions that are\nnormally part of the `role` of a collaboration. When set to\n`company`, this essentially removes the download option for\nexternal users with `viewer` or `editor` a roles.",
                examples: ['open'],
              })
              .exactOptional(),
          })
          .meta({ description: 'Defines who can download a file.' })
          .exactOptional(),
        collections: z
          .array(
            z
              .object({
                id: z
                  .string()
                  .meta({
                    description: 'The unique identifier for this object.',
                    examples: ['11446498'],
                  })
                  .exactOptional(),
                type: z
                  .string()
                  .meta({ description: 'The type for this object.', examples: ['file'] })
                  .exactOptional(),
              })
              .meta({ description: 'The bare basic reference for an object.' }),
          )
          .nullable()
          .meta({
            description:
              'An array of collections to make this file\na member of. Currently\nwe only support the `favorites` collection.\n\nTo get the ID for a collection, use the\n[List all collections][1] endpoint.\n\nPassing an empty array `[]` or `null` will remove\nthe file from all collections.\n\n[1]: https://developer.box.com/reference/get-collections',
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .min(1)
          .max(100)
          .meta({
            description:
              "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
            examples: [['approved']],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id',
    sValidator('param', z.object({ file_id: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({ description: 'An optional new name for the file.', examples: ['Restored.docx'] })
          .exactOptional(),
        parent: z
          .intersection(
            z
              .object({
                id: z
                  .string()
                  .meta({ description: 'The ID of parent item.', examples: ['123'] })
                  .exactOptional(),
              })
              .meta({ description: 'The parent for this item.' }),
            z
              .any()
              .meta({
                description:
                  'Specifies an optional ID of a folder to restore the file to\nwhen the original folder no longer exists.\n\nPlease be aware that this ID will only be used if the original\nfolder no longer exists. Use this ID to provide a fallback\nlocation to restore the file to if the original location\nhas been deleted.',
              }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id',
    sValidator('param', z.object({ file_id: z.string() })),
    sValidator('header', z.object({ 'if-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/app_item_associations',
    sValidator('param', z.object({ file_id: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
        marker: z.string().exactOptional(),
        application_type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/content',
    sValidator('param', z.object({ file_id: z.string() })),
    sValidator(
      'query',
      z.object({ version: z.string().exactOptional(), access_token: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({ range: z.string().exactOptional(), boxapi: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/content',
    sValidator('param', z.object({ file_id: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'if-match': z.string().exactOptional(),
        'content-md5': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        attributes: z
          .object({
            name: z
              .string()
              .meta({
                description:
                  'An optional new name for the file. If specified, the file\nwill be renamed when the new version is uploaded.',
                examples: ['Photo 2.0.png'],
              }),
            content_modified_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'Defines the time the file was last modified at.\n\nIf not set, the upload time will be used.',
                examples: ['2012-12-12T10:53:43-08:00'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'The additional attributes of the file being uploaded. Mainly the\nname and the parent folder. These attributes are part of the multi\npart request body and are in JSON format.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
          }),
        file: z
          .file()
          .meta({
            description:
              'The content of the file to upload to Box.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/content',
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'content-md5': z.string().exactOptional() })),
    sValidator(
      'form',
      z.object({
        attributes: z
          .object({
            name: z
              .string()
              .meta({
                description:
                  'The name of the file.\n\nFile names must be unique within their parent folder. The name check is case-insensitive, so a file\nnamed `New File` cannot be created in a parent folder that already contains a folder named `new file`.',
                examples: ['Photo.png'],
              }),
            parent: z
              .object({
                id: z
                  .string()
                  .meta({
                    description:
                      "The id of the parent folder. Use\n`0` for the user's root folder.",
                    examples: ['124132'],
                  }),
              })
              .meta({ description: 'The parent folder to upload the file to.' }),
            content_created_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'Defines the time the file was originally created at.\n\nIf not set, the upload time will be used.',
                examples: ['2012-12-12T10:53:43-08:00'],
              })
              .exactOptional(),
            content_modified_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'Defines the time the file was last modified at.\n\nIf not set, the upload time will be used.',
                examples: ['2012-12-12T10:53:43-08:00'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'The additional attributes of the file being uploaded. Mainly the\nname and the parent folder. These attributes are part of the multi\npart request body and are in JSON format.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
          }),
        file: z
          .file()
          .meta({
            description:
              'The content of the file to upload to Box.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/files/content',
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({ description: 'The name for the file.', examples: ['File.mp4'] })
          .exactOptional(),
        size: z
          .int32()
          .meta({ description: 'The size of the file in bytes.', examples: [1024] })
          .exactOptional(),
        parent: z
          .intersection(
            z
              .object({
                id: z
                  .string()
                  .meta({ description: 'The ID of parent item.', examples: ['123'] })
                  .exactOptional(),
              })
              .meta({ description: 'The parent for this item.' }),
            z.any().meta({ description: 'The parent folder to upload the file to.' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/upload_sessions',
    sValidator(
      'json',
      z.object({
        folder_id: z
          .string()
          .meta({
            description: 'The ID of the folder to upload the new file to.',
            examples: ['0'],
          }),
        file_size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The total number of bytes of the file to be uploaded.',
            examples: [104857600],
          }),
        file_name: z
          .string()
          .meta({ description: 'The name of new file.', examples: ['Project.mov'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/upload_sessions',
    sValidator('param', z.object({ file_id: z.string() })),
    sValidator(
      'json',
      z.object({
        file_size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The total number of bytes of the file to be uploaded.',
            examples: [104857600],
          }),
        file_name: z
          .string()
          .meta({ description: 'The optional new name of new file.', examples: ['Project.mov'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/upload_sessions/:upload_session_id',
    sValidator('param', z.object({ upload_session_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/upload_sessions/:upload_session_id',
    sValidator('param', z.object({ upload_session_id: z.string() })),
    sValidator('header', z.object({ digest: z.string(), 'content-range': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/upload_sessions/:upload_session_id',
    sValidator('param', z.object({ upload_session_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/upload_sessions/:upload_session_id/parts',
    sValidator('param', z.object({ upload_session_id: z.string() })),
    sValidator(
      'query',
      z.object({
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/upload_sessions/:upload_session_id/plan',
    sValidator('param', z.object({ upload_session_id: z.string() })),
    sValidator('json', UploadSessionPlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/upload_sessions/:upload_session_id/commit',
    sValidator('param', z.object({ upload_session_id: z.string() })),
    sValidator(
      'header',
      z.object({
        digest: z.string(),
        'if-match': z.string().exactOptional(),
        'if-none-match': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        parts: z
          .array(UploadPartSchema)
          .meta({
            description:
              'The list details for the uploaded parts.\n\nEach entry can include `sha1` or `sha512`. Include `sha512`\non every entry or on none of them. A request where only\nsome entries include `sha512` is rejected.\n\nInclude parts that the server already has, returned as\n`hits` by the [`Plan upload session`](https://developer.box.com/reference/post-files-upload-sessions-id-plan)\nendpoint. Use the `part_id`, `offset`, and `size` from the\nplan response. If the other entries include `sha512`,\ninclude the `sha512` value from the plan response.\nOtherwise, leave the hash out of these entries.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/copy',
    sValidator('param', z.object({ file_id: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .max(255)
          .meta({
            description:
              'An optional new name for the copied file.\n\nThere are some restrictions to the file name. Names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), and protected names like `.` and `..` are\nautomatically sanitized by removing the non-allowed\ncharacters.',
            examples: ['FileCopy.txt'],
          })
          .exactOptional(),
        version: z
          .string()
          .meta({
            description: 'An optional ID of the specific file version to copy.',
            examples: ['0'],
          })
          .exactOptional(),
        parent: z
          .object({
            id: z
              .string()
              .meta({ description: 'The ID of folder to copy the file to.', examples: ['0'] }),
          })
          .meta({ description: 'The destination folder to copy the file to.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/thumbnail.:extension',
    sValidator('param', z.object({ file_id: z.string(), extension: z.enum(['png', 'jpg']) })),
    sValidator(
      'query',
      z.object({
        min_height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(32).max(320),
          )
          .exactOptional(),
        min_width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(32).max(320),
          )
          .exactOptional(),
        max_height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(32).max(320),
          )
          .exactOptional(),
        max_width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(32).max(320),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/collaborations',
    sValidator('param', z.object({ file_id: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
        marker: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/comments',
    sValidator('param', z.object({ file_id: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/files/:file_id/tasks', sValidator('param', z.object({ file_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/files/:file_id/trash',
    sValidator('param', z.object({ file_id: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id/trash',
    sValidator('param', z.object({ file_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/versions',
    sValidator('param', z.object({ file_id: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/versions/:file_version_id',
    sValidator('param', z.object({ file_id: z.string(), file_version_id: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id/versions/:file_version_id',
    sValidator('param', z.object({ file_id: z.string(), file_version_id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          trashed_at: z
            .string()
            .nullable()
            .meta({
              description: 'Set this to `null` to clear\nthe date and restore the file.',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ description: 'The file version to be\nrestored.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id/versions/:file_version_id',
    sValidator('param', z.object({ file_id: z.string(), file_version_id: z.string() })),
    sValidator('header', z.object({ 'if-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/versions/current',
    sValidator('param', z.object({ file_id: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          id: z
            .string()
            .meta({ description: 'The file version ID.', examples: ['11446498'] })
            .exactOptional(),
          type: z
            .literal('file_version')
            .meta({ description: 'The type to promote.', examples: ['file_version'] })
            .exactOptional(),
        })
        .meta({ description: 'The file version to promote.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/metadata',
    sValidator('param', z.object({ file_id: z.string() })),
    sValidator('query', z.object({ view: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    sValidator('param', z.object({ file_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    sValidator('param', z.object({ file_id: z.string() })),
    sValidator(
      'json',
      z
        .array(
          z
            .object({
              op: z
                .literal('replace')
                .meta({
                  description: 'The value will always be `replace`.',
                  examples: ['replace'],
                }),
              path: z
                .literal('/Box__Security__Classification__Key')
                .meta({
                  description: 'Defines classifications\navailable in the enterprise.',
                  examples: ['/Box__Security__Classification__Key'],
                }),
              value: z
                .string()
                .meta({
                  description:
                    'The name of the classification to apply to this file.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](https://developer.box.com/reference/get-metadata-templates-enterprise-securityClassification-6VMVochwUWo-schema)\nwhich lists all available classification keys.',
                  examples: ['Sensitive'],
                }),
            })
            .meta({
              description:
                'The operation to perform on the classification\nmetadata template instance. In this case, it use\nused to replace the value stored for the\n`Box__Security__Classification__Key` field with a new\nvalue.',
            }),
        )
        .meta({
          description:
            'A list containing the one change to make, to\nupdate the classification label.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    sValidator('param', z.object({ file_id: z.string() })),
    sValidator(
      'json',
      z.object({
        Box__Security__Classification__Key: z
          .string()
          .meta({
            description:
              'The name of the classification to apply to this file.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](https://developer.box.com/reference/get-metadata-templates-enterprise-securityClassification-6VMVochwUWo-schema)\nwhich lists all available classification keys.',
            examples: ['Sensitive'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    sValidator('param', z.object({ file_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/metadata/:scope/:template_key',
    sValidator(
      'param',
      z.object({
        file_id: z.string(),
        scope: z.enum(['global', 'enterprise']),
        template_key: z.string(),
      }),
    ),
    sValidator('query', z.object({ view: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id/metadata/:scope/:template_key',
    sValidator(
      'param',
      z.object({
        file_id: z.string(),
        scope: z.enum(['global', 'enterprise']),
        template_key: z.string(),
      }),
    ),
    sValidator(
      'json',
      z
        .array(
          z
            .object({
              op: z
                .enum(['add', 'replace', 'remove', 'test', 'move', 'copy'])
                .meta({
                  description:
                    'The type of change to perform on the template. Some\nof these are hazardous as they will change existing templates.',
                  examples: ['add'],
                })
                .exactOptional(),
              path: z
                .string()
                .meta({
                  description:
                    'The location in the metadata JSON object\nto apply the changes to, in the format of a\n[JSON-Pointer](https://tools.ietf.org/html/rfc6901).\n\nThe path must always be prefixed with a `/` to represent the root\nof the template. The characters `~` and `/` are reserved\ncharacters and must be escaped in the key.',
                  examples: ['/currentState'],
                })
                .exactOptional(),
              value: MetadataInstanceValueSchema.exactOptional(),
              from: z
                .string()
                .meta({
                  description:
                    'The location in the metadata JSON object to move or copy a value\nfrom. Required for `move` or `copy` operations and must be in the\nformat of a [JSON-Pointer](https://tools.ietf.org/html/rfc6901).',
                  examples: ['/nextState'],
                })
                .exactOptional(),
            })
            .meta({
              description:
                'A [JSON-Patch](https://tools.ietf.org/html/rfc6902) operation for a\nchange to make to the metadata instance.',
            }),
        )
        .meta({
          description:
            'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ninstance.\n\nThe changes are represented as a JSON array of\noperation objects.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/metadata/:scope/:template_key',
    sValidator(
      'param',
      z.object({
        file_id: z.string(),
        scope: z.enum(['global', 'enterprise']),
        template_key: z.string(),
      }),
    ),
    sValidator(
      'json',
      z
        .record(
          z.string(),
          z.intersection(
            z.intersection(z.any(), z.any().meta({ examples: ['Aaron Levie'] })),
            z
              .any()
              .meta({
                description:
                  'A value for each of the fields that are present\non the metadata template.\nFor the `global.properties` template this can be\na list of zero or more fields,\nas this template allows for any generic key-value pairs \nto be stored stored in the template.\nFor a taxonomy field, the value should be a list of the node identifiers\nof the selected taxonomy nodes, since taxonomy fields support multi-select.\nIf a single select taxonomy field is being set, the list should contain a \nsingle node identifier.',
              }),
          ),
        )
        .meta({ examples: [{ name: 'Aaron Levie' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id/metadata/:scope/:template_key',
    sValidator(
      'param',
      z.object({
        file_id: z.string(),
        scope: z.enum(['global', 'enterprise']),
        template_key: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/metadata/global/boxSkillsCards',
    sValidator('param', z.object({ file_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id/metadata/global/boxSkillsCards',
    sValidator('param', z.object({ file_id: z.string() })),
    sValidator(
      'json',
      z
        .array(
          z
            .object({
              op: z
                .literal('replace')
                .meta({ description: 'The value will always be `replace`.', examples: ['replace'] })
                .exactOptional(),
              path: z
                .string()
                .meta({
                  description:
                    'The JSON Path that represents the card to replace. In most cases\nthis will be in the format `/cards/{index}` where `index` is the\nzero-indexed position of the card in the list of cards.',
                  examples: ['/cards/0'],
                })
                .exactOptional(),
              value: z
                .intersection(
                  SkillCardSchema,
                  z
                    .any()
                    .meta({
                      description:
                        'The card to insert into the list of cards at the\nposition defined by `path`.',
                    }),
                )
                .exactOptional(),
            })
            .meta({ description: 'An operation that replaces an existing card.' }),
        )
        .meta({
          description:
            'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ntemplate.\n\nThe changes are represented as a JSON array of\noperation objects.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/metadata/global/boxSkillsCards',
    sValidator('param', z.object({ file_id: z.string() })),
    sValidator(
      'json',
      z.object({
        cards: z
          .array(SkillCardSchema)
          .meta({ description: 'A list of Box Skill cards to apply to this file.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id/metadata/global/boxSkillsCards',
    sValidator('param', z.object({ file_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/watermark',
    sValidator('param', z.object({ file_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id/watermark',
    sValidator('param', z.object({ file_id: z.string() })),
    sValidator(
      'json',
      z.object({
        watermark: z
          .object({
            imprint: z
              .literal('default')
              .meta({
                description:
                  'The type of watermark to apply.\n\nCurrently only supports one option.',
                examples: ['default'],
              }),
          })
          .meta({ description: 'The watermark to imprint on the file.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id/watermark',
    sValidator('param', z.object({ file_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id#get_shared_link',
    sValidator('param', z.object({ file_id: z.string() })),
    sValidator('query', z.object({ fields: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id#add_shared_link',
    sValidator('param', z.object({ file_id: z.string() })),
    sValidator('query', z.object({ fields: z.string() })),
    sValidator(
      'json',
      z.object({
        shared_link: z
          .object({
            access: z
              .enum(['open', 'company', 'collaborators'])
              .meta({
                description:
                  'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the file (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                examples: ['open'],
              })
              .exactOptional(),
            password: z
              .string()
              .nullable()
              .meta({
                description:
                  'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                examples: ['do-n8t-use-this-Password'],
              })
              .exactOptional(),
            vanity_name: z
              .string()
              .min(12)
              .meta({
                description:
                  'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                examples: ['my-shared-link'],
              })
              .exactOptional(),
            unshared_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                examples: ['2012-12-12T10:53:43-08:00'],
              })
              .exactOptional(),
            permissions: z
              .object({
                can_download: z
                  .boolean()
                  .meta({
                    description:
                      'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                    examples: [true],
                  })
                  .exactOptional(),
                can_preview: z
                  .boolean()
                  .meta({
                    description:
                      'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                    examples: [true],
                  })
                  .exactOptional(),
                can_edit: z
                  .boolean()
                  .meta({
                    description:
                      'If the shared link allows for editing of files.\nThis can only be set when `access` is set to\n`open` or `company`.\nThis value can only be `true` is `can_download` is\nalso `true`.',
                    examples: [true],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            one_time_passcode: z
              .intersection(
                SharedLinkOtpWritableSchema,
                z
                  .any()
                  .meta({ description: 'One-time-passcode (OTP) settings for the shared link.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The settings for the shared link to create on the file.\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id#update_shared_link',
    sValidator('param', z.object({ file_id: z.string() })),
    sValidator('query', z.object({ fields: z.string() })),
    sValidator(
      'json',
      z.object({
        shared_link: z
          .object({
            access: z
              .enum(['open', 'company', 'collaborators'])
              .meta({
                description:
                  'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                examples: ['open'],
              })
              .exactOptional(),
            password: z
              .string()
              .nullable()
              .meta({
                description:
                  'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                examples: ['do-n8t-use-this-Password'],
              })
              .exactOptional(),
            vanity_name: z
              .string()
              .min(12)
              .meta({
                description:
                  'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                examples: ['my-shared-link'],
              })
              .exactOptional(),
            unshared_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                examples: ['2012-12-12T10:53:43-08:00'],
              })
              .exactOptional(),
            permissions: z
              .object({
                can_download: z
                  .boolean()
                  .meta({
                    description:
                      'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                    examples: [true],
                  })
                  .exactOptional(),
                can_preview: z
                  .boolean()
                  .meta({
                    description:
                      'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                    examples: [true],
                  })
                  .exactOptional(),
                can_edit: z
                  .boolean()
                  .meta({
                    description:
                      'If the shared link allows for editing of files.\nThis can only be set when `access` is set to\n`open` or `company`.\nThis value can only be `true` is `can_download` is\nalso `true`.',
                    examples: [true],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            one_time_passcode: z
              .intersection(
                SharedLinkOtpWritableSchema,
                z
                  .any()
                  .meta({ description: 'One-time-passcode (OTP) settings for the shared link.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The settings for the shared link to update.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id#remove_shared_link',
    sValidator('param', z.object({ file_id: z.string() })),
    sValidator('query', z.object({ fields: z.string() })),
    sValidator(
      'json',
      z.object({
        shared_link: z
          .object({})
          .nullable()
          .meta({
            description:
              'By setting this value to `null`, the shared link\nis removed from the file.',
            examples: [null],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
