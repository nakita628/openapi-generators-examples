import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ file_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'if-none-match': v.string(),
          boxapi: v.string(),
          'x-rep-hints': v.nullable(v.string()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id',
    sValidator('param', v.object({ file_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'if-match': v.string() }))),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description(
              'An optional different name for the file. This can be used to\nrename the file.\n\nFile names must be unique within their parent folder. The name check is case-insensitive, so a file\nnamed `New File` cannot be created in a parent folder that already contains a folder named `new file`.',
            ),
            v.metadata({ examples: ['NewFile.txt'] }),
          ),
          description: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description(
              'The description for a file. This can be seen in the right-hand sidebar panel\nwhen viewing a file in the Box web app. Additionally, this index is used in\nthe search index of the file, allowing users to find the file by the content\nin the description.',
            ),
            v.metadata({ examples: ['The latest reports. Automatically updated'] }),
          ),
          parent: v.intersect([
            v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The ID of parent item.'),
                    v.metadata({ examples: ['123'] }),
                  ),
                  user_id: v.pipe(
                    v.string(),
                    v.description(
                      'The input for `user_id` is optional. Moving to non-root folder is not allowed when `user_id` is present. Parent folder id should be zero when `user_id` is provided.',
                    ),
                    v.metadata({ examples: ['12346930'] }),
                  ),
                }),
              ),
              v.description('The parent for this item.'),
            ),
            v.pipe(
              v.any(),
              v.description(
                'An optional new parent folder for the file. This can be used\nto move the file to a new folder.',
              ),
            ),
          ]),
          shared_link: v.nullable(
            v.intersect([
              v.pipe(
                v.partial(
                  v.object({
                    access: v.pipe(
                      v.picklist(['open', 'company', 'collaborators']),
                      v.description(
                        'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                      ),
                      v.metadata({ examples: ['open'] }),
                    ),
                    password: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                      ),
                      v.metadata({ examples: ['do-n8t-use-this-Password'] }),
                    ),
                    vanity_name: v.pipe(
                      v.string(),
                      v.description(
                        'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared links.',
                      ),
                      v.metadata({ examples: ['my-shared-link'] }),
                    ),
                    unshared_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts.',
                      ),
                      v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
                    ),
                    permissions: v.partial(
                      v.object({
                        can_download: v.pipe(
                          v.boolean(),
                          v.description(
                            'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                          ),
                          v.metadata({ examples: [true] }),
                        ),
                      }),
                    ),
                    one_time_passcode: v.intersect([
                      SharedLinkOtpWritableSchema,
                      v.pipe(
                        v.any(),
                        v.description('One-time-passcode (OTP) settings for the shared link.'),
                      ),
                    ]),
                  }),
                ),
                v.description(
                  'Defines a shared link for an item. Set this to `null` to remove\nthe shared link.',
                ),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'Defines a shared link for a file. Set this to `null` to remove\nthe shared link.',
                ),
              ),
            ]),
          ),
          lock: v.pipe(
            v.nullable(
              v.pipe(
                v.looseObject({
                  access: v.optional(
                    v.pipe(
                      v.literal('lock'),
                      v.description('The type of this object.'),
                      v.metadata({ examples: ['lock'] }),
                    ),
                  ),
                  expires_at: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Defines the time at which the lock expires.'),
                      v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
                    ),
                  ),
                  is_download_prevented: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('Defines if the file can be downloaded while it is locked.'),
                      v.metadata({ examples: [true] }),
                    ),
                  ),
                }),
                v.check((input) => ['type'].every((key) => key in input)),
              ),
            ),
            v.description(
              'Defines a lock on an item. This prevents the item from being\nmoved, renamed, or otherwise changed by anyone other than the user\nwho created the lock.\n\nSet this to `null` to remove the lock.',
            ),
          ),
          disposition_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The retention expiration timestamp for the given file. This\ndate cannot be shortened once set on a file.',
            ),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          permissions: v.pipe(
            v.partial(
              v.object({
                can_download: v.pipe(
                  v.picklist(['open', 'company']),
                  v.description(
                    "Defines who is allowed to download this file. The possible\nvalues are either `open` for everyone or `company` for\nthe other members of the user's enterprise.\n\nThis setting overrides the download permissions that are\nnormally part of the `role` of a collaboration. When set to\n`company`, this essentially removes the download option for\nexternal users with `viewer` or `editor` a roles.",
                  ),
                  v.metadata({ examples: ['open'] }),
                ),
              }),
            ),
            v.description('Defines who can download a file.'),
          ),
          collections: v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.description('The unique identifier for this object.'),
                        v.metadata({ examples: ['11446498'] }),
                      ),
                      type: v.pipe(
                        v.string(),
                        v.description('The type for this object.'),
                        v.metadata({ examples: ['file'] }),
                      ),
                    }),
                  ),
                  v.description('The bare basic reference for an object.'),
                ),
              ),
            ),
            v.description(
              'An array of collections to make this file\na member of. Currently\nwe only support the `favorites` collection.\n\nTo get the ID for a collection, use the\n[List all collections][1] endpoint.\n\nPassing an empty array `[]` or `null` will remove\nthe file from all collections.\n\n[1]: https://developer.box.com/reference/get-collections',
            ),
          ),
          tags: v.pipe(
            v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100)),
            v.description(
              "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
            ),
            v.metadata({ examples: [['approved']] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id',
    sValidator('param', v.object({ file_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('An optional new name for the file.'),
            v.metadata({ examples: ['Restored.docx'] }),
          ),
          parent: v.intersect([
            v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The ID of parent item.'),
                    v.metadata({ examples: ['123'] }),
                  ),
                }),
              ),
              v.description('The parent for this item.'),
            ),
            v.pipe(
              v.any(),
              v.description(
                'Specifies an optional ID of a folder to restore the file to\nwhen the original folder no longer exists.\n\nPlease be aware that this ID will only be used if the original\nfolder no longer exists. Use this ID to provide a fallback\nlocation to restore the file to if the original location\nhas been deleted.',
              ),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id',
    sValidator('param', v.object({ file_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/app_item_associations',
    sValidator('param', v.object({ file_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
          marker: v.string(),
          application_type: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/content',
    sValidator('param', v.object({ file_id: v.string() })),
    sValidator('query', v.partial(v.object({ version: v.string(), access_token: v.string() }))),
    sValidator('header', v.partial(v.object({ range: v.string(), boxapi: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/content',
    sValidator('param', v.object({ file_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'if-match': v.string(), 'content-md5': v.string() })),
    ),
    sValidator(
      'form',
      v.object({
        attributes: v.pipe(
          v.object({
            name: v.pipe(
              v.string(),
              v.description(
                'An optional new name for the file. If specified, the file\nwill be renamed when the new version is uploaded.',
              ),
              v.metadata({ examples: ['Photo 2.0.png'] }),
            ),
            content_modified_at: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'Defines the time the file was last modified at.\n\nIf not set, the upload time will be used.',
                ),
                v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
              ),
            ),
          }),
          v.description(
            'The additional attributes of the file being uploaded. Mainly the\nname and the parent folder. These attributes are part of the multi\npart request body and are in JSON format.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
          ),
        ),
        file: v.pipe(
          v.file(),
          v.description(
            'The content of the file to upload to Box.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/content',
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'content-md5': v.string() }))),
    sValidator(
      'form',
      v.object({
        attributes: v.pipe(
          v.object({
            name: v.pipe(
              v.string(),
              v.description(
                'The name of the file.\n\nFile names must be unique within their parent folder. The name check is case-insensitive, so a file\nnamed `New File` cannot be created in a parent folder that already contains a folder named `new file`.',
              ),
              v.metadata({ examples: ['Photo.png'] }),
            ),
            parent: v.pipe(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description(
                    "The id of the parent folder. Use\n`0` for the user's root folder.",
                  ),
                  v.metadata({ examples: ['124132'] }),
                ),
              }),
              v.description('The parent folder to upload the file to.'),
            ),
            content_created_at: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'Defines the time the file was originally created at.\n\nIf not set, the upload time will be used.',
                ),
                v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
              ),
            ),
            content_modified_at: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'Defines the time the file was last modified at.\n\nIf not set, the upload time will be used.',
                ),
                v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
              ),
            ),
          }),
          v.description(
            'The additional attributes of the file being uploaded. Mainly the\nname and the parent folder. These attributes are part of the multi\npart request body and are in JSON format.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
          ),
        ),
        file: v.pipe(
          v.file(),
          v.description(
            'The content of the file to upload to Box.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/files/content',
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('The name for the file.'),
            v.metadata({ examples: ['File.mp4'] }),
          ),
          size: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The size of the file in bytes.'),
            v.metadata({ examples: [1024] }),
          ),
          parent: v.intersect([
            v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The ID of parent item.'),
                    v.metadata({ examples: ['123'] }),
                  ),
                }),
              ),
              v.description('The parent for this item.'),
            ),
            v.pipe(v.any(), v.description('The parent folder to upload the file to.')),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/upload_sessions',
    sValidator(
      'json',
      v.object({
        folder_id: v.pipe(
          v.string(),
          v.description('The ID of the folder to upload the new file to.'),
          v.metadata({ examples: ['0'] }),
        ),
        file_size: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The total number of bytes of the file to be uploaded.'),
          v.metadata({ examples: [104857600] }),
        ),
        file_name: v.pipe(
          v.string(),
          v.description('The name of new file.'),
          v.metadata({ examples: ['Project.mov'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/upload_sessions',
    sValidator('param', v.object({ file_id: v.string() })),
    sValidator(
      'json',
      v.object({
        file_size: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The total number of bytes of the file to be uploaded.'),
          v.metadata({ examples: [104857600] }),
        ),
        file_name: v.optional(
          v.pipe(
            v.string(),
            v.description('The optional new name of new file.'),
            v.metadata({ examples: ['Project.mov'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/upload_sessions/:upload_session_id',
    sValidator('param', v.object({ upload_session_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/upload_sessions/:upload_session_id',
    sValidator('param', v.object({ upload_session_id: v.string() })),
    sValidator('header', v.object({ digest: v.string(), 'content-range': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/upload_sessions/:upload_session_id',
    sValidator('param', v.object({ upload_session_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/upload_sessions/:upload_session_id/parts',
    sValidator('param', v.object({ upload_session_id: v.string() })),
    sValidator(
      'query',
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/upload_sessions/:upload_session_id/plan',
    sValidator('param', v.object({ upload_session_id: v.string() })),
    sValidator('json', UploadSessionPlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/upload_sessions/:upload_session_id/commit',
    sValidator('param', v.object({ upload_session_id: v.string() })),
    sValidator(
      'header',
      v.object({
        digest: v.string(),
        'if-match': v.optional(v.string()),
        'if-none-match': v.optional(v.string()),
      }),
    ),
    sValidator(
      'json',
      v.object({
        parts: v.pipe(
          v.array(UploadPartSchema),
          v.description(
            'The list details for the uploaded parts.\n\nEach entry can include `sha1` or `sha512`. Include `sha512`\non every entry or on none of them. A request where only\nsome entries include `sha512` is rejected.\n\nInclude parts that the server already has, returned as\n`hits` by the [`Plan upload session`](https://developer.box.com/reference/post-files-upload-sessions-id-plan)\nendpoint. Use the `part_id`, `offset`, and `size` from the\nplan response. If the other entries include `sha512`,\ninclude the `sha512` value from the plan response.\nOtherwise, leave the hash out of these entries.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/copy',
    sValidator('param', v.object({ file_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description(
              'An optional new name for the copied file.\n\nThere are some restrictions to the file name. Names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), and protected names like `.` and `..` are\nautomatically sanitized by removing the non-allowed\ncharacters.',
            ),
            v.metadata({ examples: ['FileCopy.txt'] }),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.description('An optional ID of the specific file version to copy.'),
            v.metadata({ examples: ['0'] }),
          ),
        ),
        parent: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of folder to copy the file to.'),
              v.metadata({ examples: ['0'] }),
            ),
          }),
          v.description('The destination folder to copy the file to.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/thumbnail.:extension',
    sValidator('param', v.object({ file_id: v.string(), extension: v.picklist(['png', 'jpg']) })),
    sValidator(
      'query',
      v.partial(
        v.object({
          min_height: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 32, maximum: 320 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(32),
            v.maxValue(320),
          ),
          min_width: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 32, maximum: 320 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(32),
            v.maxValue(320),
          ),
          max_height: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 32, maximum: 320 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(32),
            v.maxValue(320),
          ),
          max_width: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 32, maximum: 320 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(32),
            v.maxValue(320),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/collaborations',
    sValidator('param', v.object({ file_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
          marker: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/comments',
    sValidator('param', v.object({ file_id: v.string() })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/files/:file_id/tasks', sValidator('param', v.object({ file_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/files/:file_id/trash',
    sValidator('param', v.object({ file_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id/trash',
    sValidator('param', v.object({ file_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/versions',
    sValidator('param', v.object({ file_id: v.string() })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/versions/:file_version_id',
    sValidator('param', v.object({ file_id: v.string(), file_version_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id/versions/:file_version_id',
    sValidator('param', v.object({ file_id: v.string(), file_version_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            trashed_at: v.pipe(
              v.nullable(v.string()),
              v.description('Set this to `null` to clear\nthe date and restore the file.'),
              v.metadata({ examples: [null] }),
            ),
          }),
        ),
        v.description('The file version to be\nrestored.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id/versions/:file_version_id',
    sValidator('param', v.object({ file_id: v.string(), file_version_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/versions/current',
    sValidator('param', v.object({ file_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The file version ID.'),
              v.metadata({ examples: ['11446498'] }),
            ),
            type: v.pipe(
              v.literal('file_version'),
              v.description('The type to promote.'),
              v.metadata({ examples: ['file_version'] }),
            ),
          }),
        ),
        v.description('The file version to promote.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/metadata',
    sValidator('param', v.object({ file_id: v.string() })),
    sValidator('query', v.partial(v.object({ view: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    sValidator('param', v.object({ file_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    sValidator('param', v.object({ file_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              op: v.pipe(
                v.literal('replace'),
                v.description('The value will always be `replace`.'),
                v.metadata({ examples: ['replace'] }),
              ),
              path: v.pipe(
                v.literal('/Box__Security__Classification__Key'),
                v.description('Defines classifications\navailable in the enterprise.'),
                v.metadata({ examples: ['/Box__Security__Classification__Key'] }),
              ),
              value: v.pipe(
                v.string(),
                v.description(
                  'The name of the classification to apply to this file.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](https://developer.box.com/reference/get-metadata-templates-enterprise-securityClassification-6VMVochwUWo-schema)\nwhich lists all available classification keys.',
                ),
                v.metadata({ examples: ['Sensitive'] }),
              ),
            }),
            v.description(
              'The operation to perform on the classification\nmetadata template instance. In this case, it use\nused to replace the value stored for the\n`Box__Security__Classification__Key` field with a new\nvalue.',
            ),
          ),
        ),
        v.description(
          'A list containing the one change to make, to\nupdate the classification label.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    sValidator('param', v.object({ file_id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          Box__Security__Classification__Key: v.pipe(
            v.string(),
            v.description(
              'The name of the classification to apply to this file.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](https://developer.box.com/reference/get-metadata-templates-enterprise-securityClassification-6VMVochwUWo-schema)\nwhich lists all available classification keys.',
            ),
            v.metadata({ examples: ['Sensitive'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    sValidator('param', v.object({ file_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/metadata/:scope/:template_key',
    sValidator(
      'param',
      v.object({
        file_id: v.string(),
        scope: v.picklist(['global', 'enterprise']),
        template_key: v.string(),
      }),
    ),
    sValidator('query', v.partial(v.object({ view: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id/metadata/:scope/:template_key',
    sValidator(
      'param',
      v.object({
        file_id: v.string(),
        scope: v.picklist(['global', 'enterprise']),
        template_key: v.string(),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                op: v.pipe(
                  v.picklist(['add', 'replace', 'remove', 'test', 'move', 'copy']),
                  v.description(
                    'The type of change to perform on the template. Some\nof these are hazardous as they will change existing templates.',
                  ),
                  v.metadata({ examples: ['add'] }),
                ),
                path: v.pipe(
                  v.string(),
                  v.description(
                    'The location in the metadata JSON object\nto apply the changes to, in the format of a\n[JSON-Pointer](https://tools.ietf.org/html/rfc6901).\n\nThe path must always be prefixed with a `/` to represent the root\nof the template. The characters `~` and `/` are reserved\ncharacters and must be escaped in the key.',
                  ),
                  v.metadata({ examples: ['/currentState'] }),
                ),
                value: MetadataInstanceValueSchema,
                from: v.pipe(
                  v.string(),
                  v.description(
                    'The location in the metadata JSON object to move or copy a value\nfrom. Required for `move` or `copy` operations and must be in the\nformat of a [JSON-Pointer](https://tools.ietf.org/html/rfc6901).',
                  ),
                  v.metadata({ examples: ['/nextState'] }),
                ),
              }),
            ),
            v.description(
              'A [JSON-Patch](https://tools.ietf.org/html/rfc6902) operation for a\nchange to make to the metadata instance.',
            ),
          ),
        ),
        v.description(
          'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ninstance.\n\nThe changes are represented as a JSON array of\noperation objects.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/metadata/:scope/:template_key',
    sValidator(
      'param',
      v.object({
        file_id: v.string(),
        scope: v.picklist(['global', 'enterprise']),
        template_key: v.string(),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.record(
          v.string(),
          v.intersect([
            v.any(),
            v.pipe(v.any(), v.metadata({ examples: ['Aaron Levie'] })),
            v.pipe(
              v.any(),
              v.description(
                'A value for each of the fields that are present\non the metadata template.\nFor the `global.properties` template this can be\na list of zero or more fields,\nas this template allows for any generic key-value pairs \nto be stored stored in the template.\nFor a taxonomy field, the value should be a list of the node identifiers\nof the selected taxonomy nodes, since taxonomy fields support multi-select.\nIf a single select taxonomy field is being set, the list should contain a \nsingle node identifier.',
              ),
            ),
          ]),
        ),
        v.metadata({ examples: [{ name: 'Aaron Levie' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id/metadata/:scope/:template_key',
    sValidator(
      'param',
      v.object({
        file_id: v.string(),
        scope: v.picklist(['global', 'enterprise']),
        template_key: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/metadata/global/boxSkillsCards',
    sValidator('param', v.object({ file_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id/metadata/global/boxSkillsCards',
    sValidator('param', v.object({ file_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                op: v.pipe(
                  v.literal('replace'),
                  v.description('The value will always be `replace`.'),
                  v.metadata({ examples: ['replace'] }),
                ),
                path: v.pipe(
                  v.string(),
                  v.description(
                    'The JSON Path that represents the card to replace. In most cases\nthis will be in the format `/cards/{index}` where `index` is the\nzero-indexed position of the card in the list of cards.',
                  ),
                  v.metadata({ examples: ['/cards/0'] }),
                ),
                value: v.intersect([
                  SkillCardSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The card to insert into the list of cards at the\nposition defined by `path`.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('An operation that replaces an existing card.'),
          ),
        ),
        v.description(
          'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ntemplate.\n\nThe changes are represented as a JSON array of\noperation objects.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/metadata/global/boxSkillsCards',
    sValidator('param', v.object({ file_id: v.string() })),
    sValidator(
      'json',
      v.object({
        cards: v.pipe(
          v.array(SkillCardSchema),
          v.description('A list of Box Skill cards to apply to this file.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id/metadata/global/boxSkillsCards',
    sValidator('param', v.object({ file_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/watermark',
    sValidator('param', v.object({ file_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id/watermark',
    sValidator('param', v.object({ file_id: v.string() })),
    sValidator(
      'json',
      v.object({
        watermark: v.pipe(
          v.object({
            imprint: v.pipe(
              v.literal('default'),
              v.description(
                'The type of watermark to apply.\n\nCurrently only supports one option.',
              ),
              v.metadata({ examples: ['default'] }),
            ),
          }),
          v.description('The watermark to imprint on the file.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id/watermark',
    sValidator('param', v.object({ file_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id#get_shared_link',
    sValidator('param', v.object({ file_id: v.string() })),
    sValidator('query', v.object({ fields: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id#add_shared_link',
    sValidator('param', v.object({ file_id: v.string() })),
    sValidator('query', v.object({ fields: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          shared_link: v.pipe(
            v.partial(
              v.object({
                access: v.pipe(
                  v.picklist(['open', 'company', 'collaborators']),
                  v.description(
                    'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the file (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                  ),
                  v.metadata({ examples: ['open'] }),
                ),
                password: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                  ),
                  v.metadata({ examples: ['do-n8t-use-this-Password'] }),
                ),
                vanity_name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(12)),
                  v.description(
                    'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                  ),
                  v.metadata({ examples: ['my-shared-link'] }),
                ),
                unshared_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                  ),
                  v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
                ),
                permissions: v.partial(
                  v.object({
                    can_download: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    can_preview: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    can_edit: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the shared link allows for editing of files.\nThis can only be set when `access` is set to\n`open` or `company`.\nThis value can only be `true` is `can_download` is\nalso `true`.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                  }),
                ),
                one_time_passcode: v.intersect([
                  SharedLinkOtpWritableSchema,
                  v.pipe(
                    v.any(),
                    v.description('One-time-passcode (OTP) settings for the shared link.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'The settings for the shared link to create on the file.\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id#update_shared_link',
    sValidator('param', v.object({ file_id: v.string() })),
    sValidator('query', v.object({ fields: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          shared_link: v.pipe(
            v.partial(
              v.object({
                access: v.pipe(
                  v.picklist(['open', 'company', 'collaborators']),
                  v.description(
                    'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                  ),
                  v.metadata({ examples: ['open'] }),
                ),
                password: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                  ),
                  v.metadata({ examples: ['do-n8t-use-this-Password'] }),
                ),
                vanity_name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(12)),
                  v.description(
                    'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                  ),
                  v.metadata({ examples: ['my-shared-link'] }),
                ),
                unshared_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                  ),
                  v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
                ),
                permissions: v.partial(
                  v.object({
                    can_download: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    can_preview: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    can_edit: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the shared link allows for editing of files.\nThis can only be set when `access` is set to\n`open` or `company`.\nThis value can only be `true` is `can_download` is\nalso `true`.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                  }),
                ),
                one_time_passcode: v.intersect([
                  SharedLinkOtpWritableSchema,
                  v.pipe(
                    v.any(),
                    v.description('One-time-passcode (OTP) settings for the shared link.'),
                  ),
                ]),
              }),
            ),
            v.description('The settings for the shared link to update.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id#remove_shared_link',
    sValidator('param', v.object({ file_id: v.string() })),
    sValidator('query', v.object({ fields: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          shared_link: v.pipe(
            v.nullable(v.object({})),
            v.description(
              'By setting this value to `null`, the shared link\nis removed from the file.',
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
