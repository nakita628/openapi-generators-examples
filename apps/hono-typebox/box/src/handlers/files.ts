import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    tbValidator(
      'header',
      Type.Object({
        'if-none-match': Type.Optional(Type.String()),
        boxapi: Type.Optional(Type.String()),
        'x-rep-hints': Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    tbValidator('header', Type.Object({ 'if-match': Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({
            description:
              'An optional different name for the file. This can be used to\nrename the file.\n\nFile names must be unique within their parent folder. The name check is case-insensitive, so a file\nnamed `New File` cannot be created in a parent folder that already contains a folder named `new file`.',
            examples: ['NewFile.txt'],
          }),
        ),
        description: Type.Optional(
          Type.String({
            maxLength: 256,
            description:
              'The description for a file. This can be seen in the right-hand sidebar panel\nwhen viewing a file in the Box web app. Additionally, this index is used in\nthe search index of the file, allowing users to find the file by the content\nin the description.',
            examples: ['The latest reports. Automatically updated'],
          }),
        ),
        parent: Type.Optional(
          Type.Intersect([
            Type.Object(
              {
                id: Type.Optional(
                  Type.String({ description: 'The ID of parent item.', examples: ['123'] }),
                ),
                user_id: Type.Optional(
                  Type.String({
                    description:
                      'The input for `user_id` is optional. Moving to non-root folder is not allowed when `user_id` is present. Parent folder id should be zero when `user_id` is provided.',
                    examples: ['12346930'],
                  }),
                ),
              },
              { description: 'The parent for this item.' },
            ),
            Type.Any({
              description:
                'An optional new parent folder for the file. This can be used\nto move the file to a new folder.',
            }),
          ]),
        ),
        shared_link: Type.Optional(
          Type.Union([
            Type.Intersect([
              Type.Object(
                {
                  access: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('open'),
                        Type.Literal('company'),
                        Type.Literal('collaborators'),
                      ],
                      {
                        description:
                          'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                        examples: ['open'],
                      },
                    ),
                  ),
                  password: Type.Optional(
                    Type.Union([
                      Type.String({
                        description:
                          'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                        examples: ['do-n8t-use-this-Password'],
                      }),
                      Type.Null(),
                    ]),
                  ),
                  vanity_name: Type.Optional(
                    Type.String({
                      description:
                        'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared links.',
                      examples: ['my-shared-link'],
                    }),
                  ),
                  unshared_at: Type.Optional(
                    Type.String({
                      format: 'date-time',
                      description:
                        'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts.',
                      examples: ['2012-12-12T10:53:43-08:00'],
                    }),
                  ),
                  permissions: Type.Optional(
                    Type.Object({
                      can_download: Type.Optional(
                        Type.Boolean({
                          description:
                            'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                          examples: [true],
                        }),
                      ),
                    }),
                  ),
                  one_time_passcode: Type.Optional(
                    Type.Intersect([
                      SharedLinkOtpWritableSchema,
                      Type.Any({
                        description: 'One-time-passcode (OTP) settings for the shared link.',
                      }),
                    ]),
                  ),
                },
                {
                  description:
                    'Defines a shared link for an item. Set this to `null` to remove\nthe shared link.',
                },
              ),
              Type.Any({
                description:
                  'Defines a shared link for a file. Set this to `null` to remove\nthe shared link.',
              }),
            ]),
            Type.Null(),
          ]),
        ),
        lock: Type.Optional(
          Type.Union([
            Type.Object(
              {
                access: Type.Optional(
                  Type.Literal('lock', {
                    description: 'The type of this object.',
                    examples: ['lock'],
                  }),
                ),
                expires_at: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description: 'Defines the time at which the lock expires.',
                    examples: ['2012-12-12T10:53:43-08:00'],
                  }),
                ),
                is_download_prevented: Type.Optional(
                  Type.Boolean({
                    description: 'Defines if the file can be downloaded while it is locked.',
                    examples: [true],
                  }),
                ),
                type: Type.Unknown(),
              },
              {
                description:
                  'Defines a lock on an item. This prevents the item from being\nmoved, renamed, or otherwise changed by anyone other than the user\nwho created the lock.\n\nSet this to `null` to remove the lock.',
              },
            ),
            Type.Null(),
          ]),
        ),
        disposition_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'The retention expiration timestamp for the given file. This\ndate cannot be shortened once set on a file.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
        ),
        permissions: Type.Optional(
          Type.Object(
            {
              can_download: Type.Optional(
                Type.Union([Type.Literal('open'), Type.Literal('company')], {
                  description:
                    "Defines who is allowed to download this file. The possible\nvalues are either `open` for everyone or `company` for\nthe other members of the user's enterprise.\n\nThis setting overrides the download permissions that are\nnormally part of the `role` of a collaboration. When set to\n`company`, this essentially removes the download option for\nexternal users with `viewer` or `editor` a roles.",
                  examples: ['open'],
                }),
              ),
            },
            { description: 'Defines who can download a file.' },
          ),
        ),
        collections: Type.Optional(
          Type.Union([
            Type.Array(
              Type.Object(
                {
                  id: Type.Optional(
                    Type.String({
                      description: 'The unique identifier for this object.',
                      examples: ['11446498'],
                    }),
                  ),
                  type: Type.Optional(
                    Type.String({ description: 'The type for this object.', examples: ['file'] }),
                  ),
                },
                { description: 'The bare basic reference for an object.' },
              ),
              {
                description:
                  'An array of collections to make this file\na member of. Currently\nwe only support the `favorites` collection.\n\nTo get the ID for a collection, use the\n[List all collections][1] endpoint.\n\nPassing an empty array `[]` or `null` will remove\nthe file from all collections.\n\n[1]: https://developer.box.com/reference/get-collections',
              },
            ),
            Type.Null(),
          ]),
        ),
        tags: Type.Optional(
          Type.Array(Type.String(), {
            minItems: 1,
            maxItems: 100,
            description:
              "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
            examples: [['approved']],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({
            description: 'An optional new name for the file.',
            examples: ['Restored.docx'],
          }),
        ),
        parent: Type.Optional(
          Type.Intersect([
            Type.Object(
              {
                id: Type.Optional(
                  Type.String({ description: 'The ID of parent item.', examples: ['123'] }),
                ),
              },
              { description: 'The parent for this item.' },
            ),
            Type.Any({
              description:
                'Specifies an optional ID of a folder to restore the file to\nwhen the original folder no longer exists.\n\nPlease be aware that this ID will only be used if the original\nfolder no longer exists. Use this ID to provide a fallback\nlocation to restore the file to if the original location\nhas been deleted.',
            }),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    tbValidator('header', Type.Object({ 'if-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/app_item_associations',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        marker: Type.Optional(Type.String()),
        application_type: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/content',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        version: Type.Optional(Type.String()),
        access_token: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ range: Type.Optional(Type.String()), boxapi: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/content',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    tbValidator(
      'header',
      Type.Object({
        'if-match': Type.Optional(Type.String()),
        'content-md5': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        attributes: Type.Object(
          {
            name: Type.String({
              description:
                'An optional new name for the file. If specified, the file\nwill be renamed when the new version is uploaded.',
              examples: ['Photo 2.0.png'],
            }),
            content_modified_at: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'Defines the time the file was last modified at.\n\nIf not set, the upload time will be used.',
                examples: ['2012-12-12T10:53:43-08:00'],
              }),
            ),
          },
          {
            description:
              'The additional attributes of the file being uploaded. Mainly the\nname and the parent folder. These attributes are part of the multi\npart request body and are in JSON format.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
          },
        ),
        file: Type.String({
          description:
            'The content of the file to upload to Box.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/content',
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    tbValidator('header', Type.Object({ 'content-md5': Type.Optional(Type.String()) })),
    tbValidator(
      'form',
      Type.Object({
        attributes: Type.Object(
          {
            name: Type.String({
              description:
                'The name of the file.\n\nFile names must be unique within their parent folder. The name check is case-insensitive, so a file\nnamed `New File` cannot be created in a parent folder that already contains a folder named `new file`.',
              examples: ['Photo.png'],
            }),
            parent: Type.Object(
              {
                id: Type.String({
                  description: "The id of the parent folder. Use\n`0` for the user's root folder.",
                  examples: ['124132'],
                }),
              },
              { description: 'The parent folder to upload the file to.' },
            ),
            content_created_at: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'Defines the time the file was originally created at.\n\nIf not set, the upload time will be used.',
                examples: ['2012-12-12T10:53:43-08:00'],
              }),
            ),
            content_modified_at: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'Defines the time the file was last modified at.\n\nIf not set, the upload time will be used.',
                examples: ['2012-12-12T10:53:43-08:00'],
              }),
            ),
          },
          {
            description:
              'The additional attributes of the file being uploaded. Mainly the\nname and the parent folder. These attributes are part of the multi\npart request body and are in JSON format.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
          },
        ),
        file: Type.String({
          description:
            'The content of the file to upload to Box.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/files/content',
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({ description: 'The name for the file.', examples: ['File.mp4'] }),
        ),
        size: Type.Optional(
          Type.Integer({ description: 'The size of the file in bytes.', examples: [1024] }),
        ),
        parent: Type.Optional(
          Type.Intersect([
            Type.Object(
              {
                id: Type.Optional(
                  Type.String({ description: 'The ID of parent item.', examples: ['123'] }),
                ),
              },
              { description: 'The parent for this item.' },
            ),
            Type.Any({ description: 'The parent folder to upload the file to.' }),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/upload_sessions',
    tbValidator(
      'json',
      Type.Object({
        folder_id: Type.String({
          description: 'The ID of the folder to upload the new file to.',
          examples: ['0'],
        }),
        file_size: Type.Integer({
          description: 'The total number of bytes of the file to be uploaded.',
          examples: [104857600],
        }),
        file_name: Type.String({ description: 'The name of new file.', examples: ['Project.mov'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/upload_sessions',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        file_size: Type.Integer({
          description: 'The total number of bytes of the file to be uploaded.',
          examples: [104857600],
        }),
        file_name: Type.Optional(
          Type.String({
            description: 'The optional new name of new file.',
            examples: ['Project.mov'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/upload_sessions/:upload_session_id',
    tbValidator('param', Type.Object({ upload_session_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/upload_sessions/:upload_session_id',
    tbValidator('param', Type.Object({ upload_session_id: Type.String() })),
    tbValidator('header', Type.Object({ digest: Type.String(), 'content-range': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/upload_sessions/:upload_session_id',
    tbValidator('param', Type.Object({ upload_session_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/upload_sessions/:upload_session_id/parts',
    tbValidator('param', Type.Object({ upload_session_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/upload_sessions/:upload_session_id/plan',
    tbValidator('param', Type.Object({ upload_session_id: Type.String() })),
    tbValidator('json', UploadSessionPlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/upload_sessions/:upload_session_id/commit',
    tbValidator('param', Type.Object({ upload_session_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        digest: Type.String(),
        'if-match': Type.Optional(Type.String()),
        'if-none-match': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        parts: Type.Array(UploadPartSchema, {
          description:
            'The list details for the uploaded parts.\n\nEach entry can include `sha1` or `sha512`. Include `sha512`\non every entry or on none of them. A request where only\nsome entries include `sha512` is rejected.\n\nInclude parts that the server already has, returned as\n`hits` by the [`Plan upload session`](https://developer.box.com/reference/post-files-upload-sessions-id-plan)\nendpoint. Use the `part_id`, `offset`, and `size` from the\nplan response. If the other entries include `sha512`,\ninclude the `sha512` value from the plan response.\nOtherwise, leave the hash out of these entries.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/copy',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({
            maxLength: 255,
            description:
              'An optional new name for the copied file.\n\nThere are some restrictions to the file name. Names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), and protected names like `.` and `..` are\nautomatically sanitized by removing the non-allowed\ncharacters.',
            examples: ['FileCopy.txt'],
          }),
        ),
        version: Type.Optional(
          Type.String({
            description: 'An optional ID of the specific file version to copy.',
            examples: ['0'],
          }),
        ),
        parent: Type.Object(
          {
            id: Type.String({
              description: 'The ID of folder to copy the file to.',
              examples: ['0'],
            }),
          },
          { description: 'The destination folder to copy the file to.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/thumbnail.:extension',
    tbValidator(
      'param',
      Type.Object({
        file_id: Type.String(),
        extension: Type.Union([Type.Literal('png'), Type.Literal('jpg')]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        min_height: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 32,
                () => 'must be >= 32',
              ),
              (value) => Number(value) <= 320,
              () => 'must be <= 320',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        min_width: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 32,
                () => 'must be >= 32',
              ),
              (value) => Number(value) <= 320,
              () => 'must be <= 320',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        max_height: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 32,
                () => 'must be >= 32',
              ),
              (value) => Number(value) <= 320,
              () => 'must be <= 320',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        max_width: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 32,
                () => 'must be >= 32',
              ),
              (value) => Number(value) <= 320,
              () => 'must be <= 320',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/collaborations',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.Array(Type.String())),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        marker: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/comments',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.Array(Type.String())),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/tasks',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/trash',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id/trash',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/versions',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.Array(Type.String())),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/versions/:file_version_id',
    tbValidator('param', Type.Object({ file_id: Type.String(), file_version_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id/versions/:file_version_id',
    tbValidator('param', Type.Object({ file_id: Type.String(), file_version_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          trashed_at: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Set this to `null` to clear\nthe date and restore the file.',
                examples: [null],
              }),
              Type.Null(),
            ]),
          ),
        },
        { description: 'The file version to be\nrestored.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id/versions/:file_version_id',
    tbValidator('param', Type.Object({ file_id: Type.String(), file_version_id: Type.String() })),
    tbValidator('header', Type.Object({ 'if-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/versions/current',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    tbValidator(
      'json',
      Type.Object(
        {
          id: Type.Optional(
            Type.String({ description: 'The file version ID.', examples: ['11446498'] }),
          ),
          type: Type.Optional(
            Type.Literal('file_version', {
              description: 'The type to promote.',
              examples: ['file_version'],
            }),
          ),
        },
        { description: 'The file version to promote.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/metadata',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    tbValidator('query', Type.Object({ view: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    tbValidator(
      'json',
      Type.Array(
        Type.Object(
          {
            op: Type.Literal('replace', {
              description: 'The value will always be `replace`.',
              examples: ['replace'],
            }),
            path: Type.Literal('/Box__Security__Classification__Key', {
              description: 'Defines classifications\navailable in the enterprise.',
              examples: ['/Box__Security__Classification__Key'],
            }),
            value: Type.String({
              description:
                'The name of the classification to apply to this file.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](https://developer.box.com/reference/get-metadata-templates-enterprise-securityClassification-6VMVochwUWo-schema)\nwhich lists all available classification keys.',
              examples: ['Sensitive'],
            }),
          },
          {
            description:
              'The operation to perform on the classification\nmetadata template instance. In this case, it use\nused to replace the value stored for the\n`Box__Security__Classification__Key` field with a new\nvalue.',
          },
        ),
        {
          description:
            'A list containing the one change to make, to\nupdate the classification label.',
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        Box__Security__Classification__Key: Type.Optional(
          Type.String({
            description:
              'The name of the classification to apply to this file.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](https://developer.box.com/reference/get-metadata-templates-enterprise-securityClassification-6VMVochwUWo-schema)\nwhich lists all available classification keys.',
            examples: ['Sensitive'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/metadata/:scope/:template_key',
    tbValidator(
      'param',
      Type.Object({
        file_id: Type.String(),
        scope: Type.Union([Type.Literal('global'), Type.Literal('enterprise')]),
        template_key: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ view: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id/metadata/:scope/:template_key',
    tbValidator(
      'param',
      Type.Object({
        file_id: Type.String(),
        scope: Type.Union([Type.Literal('global'), Type.Literal('enterprise')]),
        template_key: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Array(
        Type.Object(
          {
            op: Type.Optional(
              Type.Union(
                [
                  Type.Literal('add'),
                  Type.Literal('replace'),
                  Type.Literal('remove'),
                  Type.Literal('test'),
                  Type.Literal('move'),
                  Type.Literal('copy'),
                ],
                {
                  description:
                    'The type of change to perform on the template. Some\nof these are hazardous as they will change existing templates.',
                  examples: ['add'],
                },
              ),
            ),
            path: Type.Optional(
              Type.String({
                description:
                  'The location in the metadata JSON object\nto apply the changes to, in the format of a\n[JSON-Pointer](https://tools.ietf.org/html/rfc6901).\n\nThe path must always be prefixed with a `/` to represent the root\nof the template. The characters `~` and `/` are reserved\ncharacters and must be escaped in the key.',
                examples: ['/currentState'],
              }),
            ),
            value: Type.Optional(MetadataInstanceValueSchema),
            from: Type.Optional(
              Type.String({
                description:
                  'The location in the metadata JSON object to move or copy a value\nfrom. Required for `move` or `copy` operations and must be in the\nformat of a [JSON-Pointer](https://tools.ietf.org/html/rfc6901).',
                examples: ['/nextState'],
              }),
            ),
          },
          {
            description:
              'A [JSON-Patch](https://tools.ietf.org/html/rfc6902) operation for a\nchange to make to the metadata instance.',
          },
        ),
        {
          description:
            'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ninstance.\n\nThe changes are represented as a JSON array of\noperation objects.',
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/metadata/:scope/:template_key',
    tbValidator(
      'param',
      Type.Object({
        file_id: Type.String(),
        scope: Type.Union([Type.Literal('global'), Type.Literal('enterprise')]),
        template_key: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Record(
        Type.String(),
        Type.Intersect([
          Type.Any(),
          Type.Any({ examples: ['Aaron Levie'] }),
          Type.Any({
            description:
              'A value for each of the fields that are present\non the metadata template.\nFor the `global.properties` template this can be\na list of zero or more fields,\nas this template allows for any generic key-value pairs \nto be stored stored in the template.\nFor a taxonomy field, the value should be a list of the node identifiers\nof the selected taxonomy nodes, since taxonomy fields support multi-select.\nIf a single select taxonomy field is being set, the list should contain a \nsingle node identifier.',
          }),
        ]),
        { examples: [{ name: 'Aaron Levie' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id/metadata/:scope/:template_key',
    tbValidator(
      'param',
      Type.Object({
        file_id: Type.String(),
        scope: Type.Union([Type.Literal('global'), Type.Literal('enterprise')]),
        template_key: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/metadata/global/boxSkillsCards',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id/metadata/global/boxSkillsCards',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    tbValidator(
      'json',
      Type.Array(
        Type.Object(
          {
            op: Type.Optional(
              Type.Literal('replace', {
                description: 'The value will always be `replace`.',
                examples: ['replace'],
              }),
            ),
            path: Type.Optional(
              Type.String({
                description:
                  'The JSON Path that represents the card to replace. In most cases\nthis will be in the format `/cards/{index}` where `index` is the\nzero-indexed position of the card in the list of cards.',
                examples: ['/cards/0'],
              }),
            ),
            value: Type.Optional(
              Type.Intersect([
                SkillCardSchema,
                Type.Any({
                  description:
                    'The card to insert into the list of cards at the\nposition defined by `path`.',
                }),
              ]),
            ),
          },
          { description: 'An operation that replaces an existing card.' },
        ),
        {
          description:
            'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ntemplate.\n\nThe changes are represented as a JSON array of\noperation objects.',
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/metadata/global/boxSkillsCards',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        cards: Type.Array(SkillCardSchema, {
          description: 'A list of Box Skill cards to apply to this file.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id/metadata/global/boxSkillsCards',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/watermark',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id/watermark',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        watermark: Type.Object(
          {
            imprint: Type.Literal('default', {
              description: 'The type of watermark to apply.\n\nCurrently only supports one option.',
              examples: ['default'],
            }),
          },
          { description: 'The watermark to imprint on the file.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id/watermark',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id#get_shared_link',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id#add_shared_link',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        shared_link: Type.Optional(
          Type.Object(
            {
              access: Type.Optional(
                Type.Union(
                  [Type.Literal('open'), Type.Literal('company'), Type.Literal('collaborators')],
                  {
                    description:
                      'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the file (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                    examples: ['open'],
                  },
                ),
              ),
              password: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                    examples: ['do-n8t-use-this-Password'],
                  }),
                  Type.Null(),
                ]),
              ),
              vanity_name: Type.Optional(
                Type.String({
                  minLength: 12,
                  description:
                    'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                  examples: ['my-shared-link'],
                }),
              ),
              unshared_at: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                  examples: ['2012-12-12T10:53:43-08:00'],
                }),
              ),
              permissions: Type.Optional(
                Type.Object({
                  can_download: Type.Optional(
                    Type.Boolean({
                      description:
                        'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                      examples: [true],
                    }),
                  ),
                  can_preview: Type.Optional(
                    Type.Boolean({
                      description:
                        'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                      examples: [true],
                    }),
                  ),
                  can_edit: Type.Optional(
                    Type.Boolean({
                      description:
                        'If the shared link allows for editing of files.\nThis can only be set when `access` is set to\n`open` or `company`.\nThis value can only be `true` is `can_download` is\nalso `true`.',
                      examples: [true],
                    }),
                  ),
                }),
              ),
              one_time_passcode: Type.Optional(
                Type.Intersect([
                  SharedLinkOtpWritableSchema,
                  Type.Any({
                    description: 'One-time-passcode (OTP) settings for the shared link.',
                  }),
                ]),
              ),
            },
            {
              description:
                'The settings for the shared link to create on the file.\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id#update_shared_link',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        shared_link: Type.Optional(
          Type.Object(
            {
              access: Type.Optional(
                Type.Union(
                  [Type.Literal('open'), Type.Literal('company'), Type.Literal('collaborators')],
                  {
                    description:
                      'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                    examples: ['open'],
                  },
                ),
              ),
              password: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                    examples: ['do-n8t-use-this-Password'],
                  }),
                  Type.Null(),
                ]),
              ),
              vanity_name: Type.Optional(
                Type.String({
                  minLength: 12,
                  description:
                    'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                  examples: ['my-shared-link'],
                }),
              ),
              unshared_at: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                  examples: ['2012-12-12T10:53:43-08:00'],
                }),
              ),
              permissions: Type.Optional(
                Type.Object({
                  can_download: Type.Optional(
                    Type.Boolean({
                      description:
                        'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                      examples: [true],
                    }),
                  ),
                  can_preview: Type.Optional(
                    Type.Boolean({
                      description:
                        'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                      examples: [true],
                    }),
                  ),
                  can_edit: Type.Optional(
                    Type.Boolean({
                      description:
                        'If the shared link allows for editing of files.\nThis can only be set when `access` is set to\n`open` or `company`.\nThis value can only be `true` is `can_download` is\nalso `true`.',
                      examples: [true],
                    }),
                  ),
                }),
              ),
              one_time_passcode: Type.Optional(
                Type.Intersect([
                  SharedLinkOtpWritableSchema,
                  Type.Any({
                    description: 'One-time-passcode (OTP) settings for the shared link.',
                  }),
                ]),
              ),
            },
            { description: 'The settings for the shared link to update.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id#remove_shared_link',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        shared_link: Type.Optional(
          Type.Union([
            Type.Object(
              {},
              {
                description:
                  'By setting this value to `null`, the shared link\nis removed from the file.',
                examples: [null],
              },
            ),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
