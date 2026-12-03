import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ClassificationSchema,
  ClientErrorSchema,
  CollaborationsSchema,
  CommentsSchema,
  ConflictErrorSchema,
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
  TrashFileSchema,
  TrashFileRestoredSchema,
  UploadPartSchema,
  UploadPartsSchema,
  UploadSessionSchema,
  UploadUrlSchema,
  UploadedPartSchema,
  WatermarkSchema,
} from '../components'

export const filesHandler = new Hono()
  .post(
    '/files/content',
    describeRoute({
      description:
        'Uploads a small file to Box. For file sizes over 50MB we recommend\nusing the Chunk Upload APIs.\n\n# Request body order\n\nThe `attributes` part of the body must come **before** the\n`file` part. Requests that do not follow this format when\nuploading the file will receive a HTTP `400` error with a\n`metadata_after_file_contents` error code.',
      operationId: 'post_files_content',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FilesSchema)) },
          },
          description: 'Returns the new file object in a list.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error if some of the parameters are missing or\nnot valid.\n* `bad_request` when a parameter is missing or incorrect.\n* `item_name_too_long` when the folder name is too long.\n* `item_name_invalid` when the folder name contains\n  non-valid characters.',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error if the file already exists,\nor the account has run out of disk space.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      servers: [{ description: 'Server for file uploads', url: 'https://upload.box.com/api/2.0' }],
      summary: 'Upload file',
      tags: ['Uploads'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'content-md5': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributes: Schema.Struct({
            content_created_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'Defines the time the file was originally created at.\n\nIf not set, the upload time will be used.',
                jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
              }),
            ),
            content_modified_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'Defines the time the file was last modified at.\n\nIf not set, the upload time will be used.',
                jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
              }),
            ),
            name: Schema.String.annotate({
              description: 'The name of the file',
              jsonSchemaExamples: ['Photo.png'],
            }),
            parent: Schema.Struct({
              id: Schema.String.annotate({
                description: "The id of the parent folder. Use\n`0` for the user's root folder.",
                jsonSchemaExamples: ['124132'],
              }),
            }).annotate({ description: 'The parent folder to upload the file to' }),
          }).annotate({
            description:
              'The additional attributes of the file being uploaded. Mainly the\nname and the parent folder. These attributes are part of the multi\npart request body and are in JSON format.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
          }),
          file: Schema.instanceOf(File).annotate({
            description:
              'The content of the file to upload to Box.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/files/content',
    describeRoute({
      description:
        'Performs a check to verify that a file will be accepted by Box\nbefore you upload the entire file.',
      operationId: 'options_files_content',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UploadUrlSchema)) },
          },
          description:
            'If the check passed, the response will include a session URL that\ncan be used to upload the file to.',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConflictErrorSchema)),
            },
          },
          description:
            'If the check did not pass, the response will include some details on\nwhy it did not pass.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Preflight check before upload',
      tags: ['Files'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name for the file',
              jsonSchemaExamples: ['File.mp4'],
            }),
          ),
          parent: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The ID of parent item',
                  jsonSchemaExamples: ['123'],
                }),
              ),
            })
              .annotate({ description: 'The parent for this item' })
              .check(
                Schema.makeFilter((input) =>
                  Schema.is(
                    Schema.Unknown.annotate({
                      description: 'The parent folder to upload the file to',
                    }),
                  )(input),
                ),
              ),
          ),
          size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The size of the file in bytes',
              jsonSchemaExamples: [1024],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/upload_sessions',
    describeRoute({
      description: 'Creates an upload session for a new file.',
      operationId: 'post_files_upload_sessions',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UploadSessionSchema)),
            },
          },
          description: 'Returns a new upload session.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error if some of the parameters are missing or\nnot valid.\n\n* `missing_destination`: No `folder_id` was provided\n* `invalid_folder_id`: `folder_id` is not valid\n* `item_name_invalid`: `file_name` is not valid\n* `missing_file_size`: `file_size` was not provided\n* `invalid_file_size`: `file_size` was not a valid number\n* `file_size_too_small`: `file_size` is below minimum file size for\n  uploads via this API\n* `missing_file_name`: `file_name` was not provided',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error if the operation is not allowed for some reason.\n\n* `storage_limit_exceeded`: Account storage limit reached',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error if the parent folder could not be found, or\nthe authenticated user does not have access to it.\n\n* `invalid_parameter`: The `folder_id` value represents a\n  folder that the user does not have access to, or does not\n  exist.',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error if the file already exists,\nor the account has run out of disk space.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      servers: [{ description: 'Server for file uploads', url: 'https://upload.box.com/api/2.0' }],
      summary: 'Create upload session',
      tags: ['Uploads (Chunked)'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_name: Schema.String.annotate({
            description: 'The name of new file',
            jsonSchemaExamples: ['Project.mov'],
          }),
          file_size: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'The total number of bytes of the file to be uploaded',
              jsonSchemaExamples: [104857600],
            }),
          folder_id: Schema.String.annotate({
            description: 'The ID of the folder to upload the new file to.',
            jsonSchemaExamples: ['0'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/upload_sessions/:upload_session_id',
    describeRoute({
      description: 'Return information about an upload session.',
      operationId: 'get_files_upload_sessions_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UploadSessionSchema)),
            },
          },
          description: 'Returns an upload session object.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      servers: [{ description: 'Server for file uploads', url: 'https://upload.box.com/api/2.0' }],
      summary: 'Get upload session',
      tags: ['Uploads (Chunked)'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ upload_session_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/upload_sessions/:upload_session_id',
    describeRoute({
      description: 'Updates a chunk of an upload session for a file.',
      operationId: 'put_files_upload_sessions_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UploadedPartSchema)) },
          },
          description: 'Chunk has been uploaded successfully.',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error if the chunk conflicts with another\nchunk previously uploaded.',
        },
        '412': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returns an error if a precondition was not met.',
        },
        '416': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error if the content range does not match a specified range\nfor the session.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      servers: [{ description: 'Server for file uploads', url: 'https://upload.box.com/api/2.0' }],
      summary: 'Upload part of file',
      tags: ['Uploads (Chunked)'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ upload_session_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ digest: Schema.String, 'content-range': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/upload_sessions/:upload_session_id',
    describeRoute({
      description:
        'Abort an upload session and discard all data uploaded.\n\nThis cannot be reversed.',
      operationId: 'delete_files_upload_sessions_id',
      responses: {
        '204': {
          description: 'A blank response is returned if the session was\nsuccessfully aborted.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      servers: [{ description: 'Server for file uploads', url: 'https://upload.box.com/api/2.0' }],
      summary: 'Remove upload session',
      tags: ['Uploads (Chunked)'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ upload_session_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/upload_sessions/:upload_session_id/commit',
    describeRoute({
      description: 'Close an upload session and create a file from the\nuploaded chunks.',
      operationId: 'post_files_upload_sessions_id_commit',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FilesSchema)) },
          },
          description: 'Returns the file object in a list.',
        },
        '202': {
          description:
            'Returns when all chunks have been uploaded but not yet processed.\n\nInspect the upload session to get more information about the\nprogress of processing the chunks, then retry committing the file\nwhen all chunks have processed.',
          headers: {
            'Retry-After': {
              description:
                'Indicates the number of seconds the client should wait before\nattempting their commit request again.',
              schema: { type: 'integer' },
            },
          },
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error if there is already a file with the same name\nin the target folder.',
        },
        '412': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returns an error if the `If-Match` or `If-None-Match` conditions fail.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      servers: [{ description: 'Server for file uploads', url: 'https://upload.box.com/api/2.0' }],
      summary: 'Commit upload session',
      tags: ['Uploads (Chunked)'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ upload_session_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          digest: Schema.String,
          'if-match': Schema.optionalKey(Schema.String),
          'if-none-match': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parts: Schema.Array(UploadPartSchema).annotate({
            description: 'The list details for the uploaded parts',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/upload_sessions/:upload_session_id/parts',
    describeRoute({
      description: 'Return a list of the chunks uploaded to the upload\nsession so far.',
      operationId: 'get_files_upload_sessions_id_parts',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UploadPartsSchema)) },
          },
          description: 'Returns a list of parts that have been uploaded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      servers: [{ description: 'Server for file uploads', url: 'https://upload.box.com/api/2.0' }],
      summary: 'List parts',
      tags: ['Uploads (Chunked)'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ upload_session_id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id',
    describeRoute({
      description: 'Retrieves the details about a file.',
      operationId: 'get_files_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FileSchema)) },
          },
          description:
            'Returns a file object.\n\nNot all available fields are returned by default. Use the\n[fields](#param-fields) query parameter to explicitly request\nany specific fields.',
        },
        '304': {
          description:
            'Returns an empty response when the `If-None-Match` header matches\nthe current `etag` value of the folder. This indicates that the folder\nhas not changed since it was last requested.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returned if the file is not found, or the user does not\nhave access to the file.',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returned if the `file_id` is not in a recognized format.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error if an action is performed on a file with an\nincorrect media type.\n\n* `unsupported_media_type` when requesting an `expiring_embed_link`\n  for a file that is not supported by Box Embed.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get file information',
      tags: ['Files'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'if-none-match': Schema.optionalKey(Schema.String),
          boxapi: Schema.optionalKey(Schema.String),
          'x-rep-hints': Schema.NullOr(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id',
    describeRoute({
      description:
        'Updates a file. This can be used to rename or move a file,\ncreate a shared link, or lock a file.',
      operationId: 'put_files_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FileSchema)) },
          },
          description:
            'Returns a file object.\n\nNot all available fields are returned by default. Use the\n[fields](#param-fields) query parameter to explicitly request\nany specific fields.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returned when the new retention time > maximum retention length.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returned if the user does not have all the permissions to complete the\nupdate.\n\n* `access_denied_insufficient_permissions` returned\nwhen the authenticated user does not have access\nto the destination folder to move the file to.\n* Returned when retention time is shorter or equal to current retention\ntimestamp.\n* Returned when a `file_id` that is not under retention is entered.\n* Returned when a file that is retained but the disposition action is set\nto `remove_retention`\n* `forbidden_by_policy` is returned if copying a folder is\nforbidden due to information barrier restrictions.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returned if the file is not found, or the user does not\nhave access to the file.',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returned if the `file_id` is not in a recognized format.',
        },
        '412': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when the `If-Match` header does not match\nthe current `etag` value of the file. This indicates that the file\nhas changed since it was last requested.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Update file',
      tags: ['Files'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'if-match': Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description:
                'The description for a file. This can be seen in the right-hand sidebar panel\nwhen viewing a file in the Box web app. Additionally, this index is used in\nthe search index of the file, allowing users to find the file by the content\nin the description.',
              jsonSchemaExamples: ['The latest reports. Automatically updated'],
            }),
          ),
          disposition_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The retention expiration timestamp for the given file. This\ndate cannot be shortened once set on a file.',
              jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
            }),
          ),
          lock: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                access: Schema.optionalKey(
                  Schema.Literal('lock').annotate({
                    description: 'The type of this object.',
                    jsonSchemaExamples: ['lock'],
                  }),
                ),
                expires_at: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description: 'Defines the time at which the lock expires.',
                    jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
                  }),
                ),
                is_download_prevented: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Defines if the file can be downloaded while it is locked.',
                    jsonSchemaExamples: [true],
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(Schema.makeFilter((input) => ['type'].every((key) => key in input)))
              .annotate({
                description:
                  'Defines a lock on an item. This prevents the item from being\nmoved, renamed, or otherwise changed by anyone other than the user\nwho created the lock.\n\nSet this to `null` to remove the lock.',
              }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An optional different name for the file. This can be used to\nrename the file.',
              jsonSchemaExamples: ['NewFile.txt'],
            }),
          ),
          parent: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The ID of parent item',
                  jsonSchemaExamples: ['123'],
                }),
              ),
            })
              .annotate({ description: 'The parent for this item' })
              .check(
                Schema.makeFilter((input) =>
                  Schema.is(
                    Schema.Unknown.annotate({
                      description:
                        'An optional new parent folder for the file. This can be used\nto move the file to a new folder.',
                    }),
                  )(input),
                ),
              ),
          ),
          permissions: Schema.optionalKey(
            Schema.Struct({
              can_download: Schema.optionalKey(
                Schema.Literals(['open', 'company']).annotate({
                  description:
                    "Defines who is allowed to download this file. The possible\nvalues are either `open` for everyone or `company` for\nthe other members of the user's enterprise.\n\nThis setting overrides the download permissions that are\nnormally part of the `role` of a collaboration. When set to\n`company`, this essentially removes the download option for\nexternal users with `viewer` or `editor` a roles.",
                  jsonSchemaExamples: ['open'],
                }),
              ),
            }).annotate({ description: 'Defines who can download a file.' }),
          ),
          shared_link: Schema.optionalKey(
            Schema.Struct({
              access: Schema.optionalKey(
                Schema.Literals(['open', 'company', 'collaborators']).annotate({
                  description:
                    'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                  jsonSchemaExamples: ['open'],
                }),
              ),
              password: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
                  jsonSchemaExamples: ['do-not-use-this-password'],
                }),
              ),
              permissions: Schema.optionalKey(
                Schema.Struct({
                  can_download: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                }),
              ),
              unshared_at: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts.',
                  jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
                }),
              ),
              vanity_name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared links.',
                  jsonSchemaExamples: ['my-shared-link'],
                }),
              ),
            })
              .annotate({
                description:
                  'Defines a shared link for an item. Set this to `null` to remove\nthe shared link.',
              })
              .check(
                Schema.makeFilter((input) =>
                  Schema.is(
                    Schema.Unknown.annotate({
                      description:
                        'Defines a shared link for a file. Set this to `null` to remove\nthe shared link.',
                    }),
                  )(input),
                ),
              ),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMinLength(1), Schema.isMaxLength(100))
              .annotate({
                description:
                  "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
                jsonSchemaExamples: [['approved']],
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id',
    describeRoute({
      description:
        'Restores a file that has been moved to the trash.\n\nAn optional new parent ID can be provided to restore the file to in case the\noriginal folder has been deleted.',
      operationId: 'post_files_id',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TrashFileRestoredSchema)),
            },
          },
          description: 'Returns a file object when the file has been restored.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error if the user does not have access to the folder\nthe file is being restored to, or the user does not have permission\nto restore files from the trash.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returns an error if the file is not in the trash.',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error if there is an file with the same name\nin the folder the file is being restored to.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Restore file',
      tags: ['Trashed files'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An optional new name for the file.',
              jsonSchemaExamples: ['Restored.docx'],
            }),
          ),
          parent: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The ID of parent item',
                  jsonSchemaExamples: ['123'],
                }),
              ),
            })
              .annotate({ description: 'The parent for this item' })
              .check(
                Schema.makeFilter((input) =>
                  Schema.is(
                    Schema.Unknown.annotate({
                      description:
                        'Specifies an optional ID of a folder to restore the file to\nwhen the original folder no longer exists.\n\nPlease be aware that this ID will only be used if the original\nfolder no longer exists. Use this ID to provide a fallback\nlocation to restore the file to if the original location\nhas been deleted.',
                    }),
                  )(input),
                ),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id',
    describeRoute({
      description:
        'Deletes a file, either permanently or by moving it to\nthe trash.\n\nThe the enterprise settings determine whether the item will\nbe permanently deleted from Box or moved to the trash.',
      operationId: 'delete_files_id',
      responses: {
        '204': {
          description: 'Returns an empty response when the file has been successfully\ndeleted.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returned if the file is not found or has already been deleted, or the user\ndoes not have access to the file.',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returned if the `file_id` is not in a recognized format.',
        },
        '412': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when the `If-Match` header does not match\nthe current `etag` value of the file. This indicates that the file\nhas changed since it was last requested.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Delete file',
      tags: ['Files'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'if-match': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id#add_shared_link',
    describeRoute({
      description: 'Adds a shared link to a file.',
      operationId: 'put_files_id#add_shared_link',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                default: {
                  value: {
                    etag: '1',
                    id: '12345',
                    shared_link: {
                      access: 'open',
                      download_count: 0,
                      download_url: 'https://app.box.com/shared/static/kwio6b4ovt1264rnfbyqo1.pdf',
                      effective_access: 'open',
                      effective_permission: 'can_download',
                      is_password_enabled: false,
                      permissions: { can_download: true, can_edit: true, can_preview: true },
                      preview_count: 0,
                      unshared_at: '2020-09-21T10:34:41-07:00',
                      url: 'https://app.box.com/s/kwio6b4ovt1264rnfbyqo1',
                      vanity_name: null,
                      vanity_url: null,
                    },
                    type: 'file',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(FileSchema)),
            },
          },
          description:
            'Returns the base representation of a file with a new shared\nlink attached.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returned when there is an incorrect permission combination',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returned if the user does not have all the permissions to complete the\nupdate.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returned if the file is not found, or the user does not\nhave access to the file.',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returned if the `file_id` is not in a recognized format.',
        },
        '412': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when the `If-Match` header does not match\nthe current `etag` value of the file. This indicates that the file\nhas changed since it was last requested.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Add shared link to file',
      tags: ['Shared links (Files)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shared_link: Schema.optionalKey(
            Schema.Struct({
              access: Schema.optionalKey(
                Schema.Literals(['open', 'company', 'collaborators']).annotate({
                  description:
                    'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the file (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                  jsonSchemaExamples: ['open'],
                }),
              ),
              password: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
                  jsonSchemaExamples: ['do-not-use-this-password'],
                }),
              ),
              permissions: Schema.optionalKey(
                Schema.Struct({
                  can_download: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  can_edit: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'If the shared link allows for editing of files.\nThis can only be set when `access` is set to\n`open` or `company`.\nThis value can only be `true` is `can_download` is\nalso `true`.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  can_preview: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                }),
              ),
              unshared_at: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                  jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
                }),
              ),
              vanity_name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 12, {
                    expected: 'a string of at least 12 characters',
                  }),
                ).annotate({
                  description:
                    'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                  jsonSchemaExamples: ['my-shared-link'],
                }),
              ),
            }).annotate({
              description:
                'The settings for the shared link to create on the file.\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id#get_shared_link',
    describeRoute({
      description: 'Gets the information for a shared link on a file.',
      operationId: 'get_files_id#get_shared_link',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                default: {
                  value: {
                    etag: '1',
                    id: '12345',
                    shared_link: {
                      access: 'open',
                      download_count: 0,
                      download_url: 'https://app.box.com/shared/static/kwio6b4ovt1264rnfbyqo1.pdf',
                      effective_access: 'open',
                      effective_permission: 'can_download',
                      is_password_enabled: false,
                      permissions: { can_download: true, can_edit: true, can_preview: true },
                      preview_count: 0,
                      unshared_at: '2020-09-21T10:34:41-07:00',
                      url: 'https://app.box.com/s/kwio6b4ovt1264rnfbyqo1',
                      vanity_name: null,
                      vanity_url: null,
                    },
                    type: 'file',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(FileSchema)),
            },
          },
          description:
            'Returns the base representation of a file with the\nadditional shared link information.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returned if the file is not found, or the user does not\nhave access to the file.',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returned if the `file_id` is not in a recognized format.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get shared link for file',
      tags: ['Shared links (Files)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id#remove_shared_link',
    describeRoute({
      description: 'Removes a shared link from a file.',
      operationId: 'put_files_id#remove_shared_link',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                default: { value: { etag: '1', id: '12345', shared_link: null, type: 'file' } },
              },
              schema: resolver(Schema.toStandardSchemaV1(FileSchema)),
            },
          },
          description: 'Returns a basic representation of a file, with the shared link removed.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returned if the user does not have all the permissions to complete the\nupdate.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returned if the file is not found, or the user does not\nhave access to the file.',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returned if the `file_id` is not in a recognized format.',
        },
        '412': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when the `If-Match` header does not match\nthe current `etag` value of the file. This indicates that the file\nhas changed since it was last requested.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Remove shared link from file',
      tags: ['Shared links (Files)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shared_link: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({
              description:
                'By setting this value to `null`, the shared link\nis removed from the file.',
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id#update_shared_link',
    describeRoute({
      description: 'Updates a shared link on a file.',
      operationId: 'put_files_id#update_shared_link',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                default: {
                  value: {
                    etag: '1',
                    id: '12345',
                    shared_link: {
                      access: 'open',
                      download_count: 0,
                      download_url: 'https://app.box.com/shared/static/kwio6b4ovt1264rnfbyqo1.pdf',
                      effective_access: 'open',
                      effective_permission: 'can_download',
                      is_password_enabled: false,
                      permissions: { can_download: true, can_edit: true, can_preview: true },
                      preview_count: 0,
                      unshared_at: '2020-09-21T10:34:41-07:00',
                      url: 'https://app.box.com/s/kwio6b4ovt1264rnfbyqo1',
                      vanity_name: null,
                      vanity_url: null,
                    },
                    type: 'file',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(FileSchema)),
            },
          },
          description:
            'Returns a basic representation of the file, with the updated shared\nlink attached.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returned when there is an incorrect permission combination',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returned if the user does not have all the permissions to complete the\nupdate.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returned if the file is not found, or the user does not\nhave access to the file.',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returned if the `file_id` is not in a recognized format.',
        },
        '412': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when the `If-Match` header does not match\nthe current `etag` value of the file. This indicates that the file\nhas changed since it was last requested.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Update shared link on file',
      tags: ['Shared links (Files)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shared_link: Schema.optionalKey(
            Schema.Struct({
              access: Schema.optionalKey(
                Schema.Literals(['open', 'company', 'collaborators']).annotate({
                  description:
                    'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                  jsonSchemaExamples: ['open'],
                }),
              ),
              password: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
                  jsonSchemaExamples: ['do-not-use-this-password'],
                }),
              ),
              permissions: Schema.optionalKey(
                Schema.Struct({
                  can_download: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  can_edit: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'If the shared link allows for editing of files.\nThis can only be set when `access` is set to\n`open` or `company`.\nThis value can only be `true` is `can_download` is\nalso `true`.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  can_preview: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                }),
              ),
              unshared_at: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                  jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
                }),
              ),
              vanity_name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 12, {
                    expected: 'a string of at least 12 characters',
                  }),
                ).annotate({
                  description:
                    'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                  jsonSchemaExamples: ['my-shared-link'],
                }),
              ),
            }).annotate({ description: 'The settings for the shared link to update.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/collaborations',
    describeRoute({
      description:
        'Retrieves a list of pending and active collaborations for a\nfile. This returns all the users that have access to the file\nor have been invited to the file.',
      operationId: 'get_files_id_collaborations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CollaborationsSchema)),
            },
          },
          description:
            'Returns a collection of collaboration objects. If there are no\ncollaborations on this file an empty collection will be returned.\n\nThis list includes pending collaborations, for which the `status`\nis set to `pending`, indicating invitations that have been sent but not\nyet accepted.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List file collaborations',
      tags: ['Collaborations (List)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
          marker: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/comments',
    describeRoute({
      description: 'Retrieves a list of comments for a file.',
      operationId: 'get_files_id_comments',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CommentsSchema)) },
          },
          description:
            'Returns a collection of comment objects. If there are no\ncomments on this file an empty collection will be returned.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List file comments',
      tags: ['Comments'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/content',
    describeRoute({
      description: 'Returns the contents of a file in binary format.',
      operationId: 'get_files_id_content',
      responses: {
        '202': {
          description:
            'If the file is not ready to be downloaded yet `Retry-After` header will\nbe returned indicating the time in seconds after which the file will\nbe available for the client to download.\n\nThis response can occur when the file was uploaded immediately before the\ndownload request.',
          headers: {
            'Retry-After': {
              description: 'The time in seconds after which to retry the download',
              schema: { type: 'integer' },
            },
          },
        },
        '302': {
          description:
            'If the file is available to be downloaded the response will include a\n`Location` header for the file on `dl.boxcloud.com`.\n\nThe `dl.boxcloud.com` URL is not persistent and clients will need\nto follow the redirect in order to actually download the file.',
          headers: {
            Location: {
              description: 'A pointer to the download URL',
              schema: { format: 'url', type: 'string' },
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Download file',
      tags: ['Downloads'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.optionalKey(Schema.String),
          access_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          range: Schema.optionalKey(Schema.String),
          boxapi: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/content',
    describeRoute({
      description:
        "Update a file's content. For file sizes over 50MB we recommend\nusing the Chunk Upload APIs.\n\n# Request body order\n\nThe `attributes` part of the body must come **before** the\n`file` part. Requests that do not follow this format when\nuploading the file will receive a HTTP `400` error with a\n`metadata_after_file_contents` error code.",
      operationId: 'post_files_id_content',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FilesSchema)) },
          },
          description: 'Returns the new file object in a list.',
        },
        '412': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when the `If-Match` header does not match\nthe current `etag` value of the file. This indicates that the file\nhas changed since it was last requested.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      servers: [{ description: 'Server for file uploads', url: 'https://upload.box.com/api/2.0' }],
      summary: 'Upload file version',
      tags: ['Uploads'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'if-match': Schema.optionalKey(Schema.String),
          'content-md5': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributes: Schema.Struct({
            content_modified_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'Defines the time the file was last modified at.\n\nIf not set, the upload time will be used.',
                jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
              }),
            ),
            name: Schema.String.annotate({
              description:
                'An optional new name for the file. If specified, the file\nwill be renamed when the new version is uploaded.',
              jsonSchemaExamples: ['Photo 2.0.png'],
            }),
          }).annotate({
            description:
              'The additional attributes of the file being uploaded. Mainly the\nname and the parent folder. These attributes are part of the multi\npart request body and are in JSON format.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
          }),
          file: Schema.instanceOf(File).annotate({
            description:
              'The content of the file to upload to Box.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/copy',
    describeRoute({
      description: 'Creates a copy of a file.',
      operationId: 'post_files_id_copy',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FileSchema)) },
          },
          description:
            'Returns a new file object representing the copied file.\n\nNot all available fields are returned by default. Use the\n[fields](#param-fields) query parameter to explicitly request\nany specific fields.',
        },
        '304': {
          description:
            'Returns an empty response when the `If-None-Match` header matches\nthe current `etag` value of the file. This indicates that the file\nhas not changed since it was last requested.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error if some of the parameters are missing or\nnot valid.\n\n* `bad_request` when a parameter is missing.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when the user does not have the\nright permissions to create the copy a file.\n\n* `forbidden_by_policy`: Returned if copying a file is\nforbidden due to information barrier restrictions.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error if either the source file or the destination\nfolder could not be found, or the authenticated user does not\nhave access to either.\n\n* `not_found` when the authenticated user does not have access\n  to the source file or the destination folder',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            '* `operation_blocked_temporary`: Returned if either of the destination\n  or source folders is locked due to another move, copy, delete or\n  restore operation in process.\n\n  The operation can be retried at a later point.\n\n* `item_name_in_use` when a folder with the same name already\n  exists.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Copy file',
      tags: ['Files'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                'An optional new name for the copied file.\n\nThere are some restrictions to the file name. Names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), and protected names like `.` and `..` are\nautomatically sanitized by removing the non-allowed\ncharacters.',
              jsonSchemaExamples: ['FileCopy.txt'],
            }),
          ),
          parent: Schema.Struct({
            id: Schema.String.annotate({
              description: 'The ID of folder to copy the file to.',
              jsonSchemaExamples: ['0'],
            }),
          }).annotate({ description: 'The destination folder to copy the file to.' }),
          version: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An optional ID of the specific file version to copy.',
              jsonSchemaExamples: ['0'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/metadata',
    describeRoute({
      description: 'Retrieves all metadata for a given file.',
      operationId: 'get_files_id_metadata',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MetadatasSchema)) },
          },
          description:
            'Returns all the metadata associated with a file.\n\nThis API does not support pagination and will therefore always return\nall of the metadata associated to the file.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returned when the request parameters are not valid.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returned when the user does not have access to the file.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List metadata instances on file',
      tags: ['Metadata instances (Files)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    describeRoute({
      description:
        'Retrieves the classification metadata instance that\nhas been applied to a file.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/files/:id//enterprise_12345/securityClassification-6VMVochwUWo`.',
      operationId: 'get_files_id_metadata_enterprise_securityClassification-6VMVochwUWo',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ClassificationSchema)),
            },
          },
          description:
            'Returns an instance of the `securityClassification` metadata\ntemplate, which contains a `Box__Security__Classification__Key`\nfield that lists all the classifications available to this\nenterprise.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returned when the request parameters are not valid.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returned if the metadata template specified\nwas not applied to this file or the user does not have access to the\nfile.\n\n* `instance_not_found` - The metadata template was not applied to the\nfile.',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returned when the method was not allowed.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get classification on file',
      tags: ['Classifications on files'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    describeRoute({
      description:
        'Updates a classification on a file.\n\nThe classification can only be updated if a classification has already been\napplied to the file before. When editing classifications, only values are\ndefined for the enterprise will be accepted.',
      operationId: 'put_files_id_metadata_enterprise_securityClassification-6VMVochwUWo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ClassificationSchema)),
            },
          },
          description: 'Returns the updated classification metadata template instance.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when the request body is not valid.\n\n* `bad_request` - The request body format is not an array of valid JSON\nPatch operations.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error in some edge cases when the request body is not a valid\narray of JSON Patch items.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Update classification on file',
      tags: ['Classifications on files'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            op: Schema.optionalKey(
              Schema.Literal('replace').annotate({
                description: '`replace`',
                jsonSchemaExamples: ['replace'],
              }),
            ),
            path: Schema.optionalKey(
              Schema.Literal('/Box__Security__Classification__Key').annotate({
                description: '`/Box__Security__Classification__Key`',
                jsonSchemaExamples: ['/Box__Security__Classification__Key'],
              }),
            ),
            value: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The name of the classification to apply to this file.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](e://get_metadata_templates_enterprise_securityClassification-6VMVochwUWo_schema)\nwhich lists all available classification keys.',
                jsonSchemaExamples: ['Sensitive'],
              }),
            ),
          }).annotate({
            description:
              'The operation to perform on the classification\nmetadata template instance. In this case, it use\nused to replace the value stored for the\n`Box__Security__Classification__Key` field with a new\nvalue.',
          }),
        ).annotate({
          description:
            'A list containing the one change to make, to\nupdate the classification label.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    describeRoute({
      description:
        'Adds a classification to a file by specifying the label of the\nclassification to add.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/files/:id//enterprise_12345/securityClassification-6VMVochwUWo`.',
      operationId: 'post_files_id_metadata_enterprise_securityClassification-6VMVochwUWo',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ClassificationSchema)),
            },
          },
          description:
            'Returns the classification template instance\nthat was applied to the file.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when the request body is not valid.\n\n* `schema_validation_failed` - The request body contains a value for a for\na field that either does not exist, or for which the value or type does\nnot match the expected field type. An example might be an unknown option\nfor an `enum` or `multiSelect` field.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when the file or metadata template was not found.\n\n* `not_found` - The file could not be found, or the user does not have\naccess to the file.\n* `instance_tuple_not_found` - The metadata template was not found.',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when an instance of this metadata template is already\npresent on the file.\n\n* `tuple_already_exists` - An instance of them metadata template already\nexists on the file.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Add classification to file',
      tags: ['Classifications on files'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Box__Security__Classification__Key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the classification to apply to this file.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](e://get_metadata_templates_enterprise_securityClassification-6VMVochwUWo_schema)\nwhich lists all available classification keys.',
              jsonSchemaExamples: ['Sensitive'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    describeRoute({
      description:
        'Removes any classifications from a file.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/files/:id//enterprise_12345/securityClassification-6VMVochwUWo`.',
      operationId: 'delete_files_id_metadata_enterprise_securityClassification-6VMVochwUWo',
      responses: {
        '204': {
          description:
            'Returns an empty response when the classification is\nsuccessfully deleted.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returned when the request parameters are not valid.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when the file does not have any classification applied\nto it, or when the user does not have access to the\nfile.\n\n* `instance_not_found` - An instance of the classification metadata\ntemplate with the was not found on this file.\n* `not_found` - The file was not found, or the user does not have access\nto the file.',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returned when the method was not allowed.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Remove classification from file',
      tags: ['Classifications on files'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/metadata/global/boxSkillsCards',
    describeRoute({
      description: 'List the Box Skills metadata cards that are attached to a file.',
      operationId: 'get_files_id_metadata_global_boxSkillsCards',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SkillCardsMetadataSchema)),
            },
          },
          description:
            'Returns all the metadata associated with a file.\n\nThis API does not support pagination and will therefore always return\nall of the metadata associated to the file.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List Box Skill cards on file',
      tags: ['Skills'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id/metadata/global/boxSkillsCards',
    describeRoute({
      description: 'Updates one or more Box Skills metadata cards to a file.',
      operationId: 'put_files_id_metadata_global_boxSkillsCards',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SkillCardsMetadataSchema)),
            },
          },
          description:
            'Returns the updated metadata template, with the\ncustom template data included.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'The requested file could not be found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Update Box Skill cards on file',
      tags: ['Skills'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            op: Schema.optionalKey(
              Schema.Literal('replace').annotate({
                description: '`replace`',
                jsonSchemaExamples: ['replace'],
              }),
            ),
            path: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The JSON Path that represents the card to replace. In most cases\nthis will be in the format `/cards/{index}` where `index` is the\nzero-indexed position of the card in the list of cards.',
                jsonSchemaExamples: ['/cards/0'],
              }),
            ),
            value: Schema.optionalKey(
              Schema.Union([
                SkillCardSchema,
                KeywordSkillCardSchema,
                TimelineSkillCardSchema,
                TranscriptSkillCardSchema,
                StatusSkillCardSchema,
              ]).check(
                Schema.makeFilter((input) =>
                  Schema.is(
                    Schema.Unknown.annotate({
                      description:
                        'The card to insert into the list of cards at the\nposition defined by `path`.',
                    }),
                  )(input),
                ),
              ),
            ),
          }).annotate({ description: 'An operation that replaces an existing card.' }),
        ).annotate({
          description:
            'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ntemplate.\n\nThe changes are represented as a JSON array of\noperation objects.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/metadata/global/boxSkillsCards',
    describeRoute({
      description: 'Applies one or more Box Skills metadata cards to a file.',
      operationId: 'post_files_id_metadata_global_boxSkillsCards',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SkillCardsMetadataSchema)),
            },
          },
          description:
            'Returns the instance of the template that was applied to the file,\nincluding the data that was applied to the template.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when the request body is not valid.\n\n* `schema_validation_failed` - The request body contains a value for a for\na field that either does not exist, or for which the value or type does\nnot match the expected field type. An example might be an unknown option\nfor an `enum` or `multiSelect` field.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when the file or metadata template was not found.\n\n* `not_found` - The file could not be found, or the user does not have\naccess to the file.\n* `instance_tuple_not_found` - The metadata template was not found.',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when an instance of this metadata template is already\npresent on the file.\n\n* `tuple_already_exists` - An instance of them metadata template already\nexists on the file.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create Box Skill cards on file',
      tags: ['Skills'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cards: Schema.Array(
            Schema.Union([
              SkillCardSchema,
              KeywordSkillCardSchema,
              TimelineSkillCardSchema,
              TranscriptSkillCardSchema,
              StatusSkillCardSchema,
            ]),
          ).annotate({ description: 'A list of Box Skill cards to apply to this file.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id/metadata/global/boxSkillsCards',
    describeRoute({
      description: 'Removes any Box Skills cards metadata from a file.',
      operationId: 'delete_files_id_metadata_global_boxSkillsCards',
      responses: {
        '204': {
          description: 'Returns an empty response when the cards are\nsuccessfully deleted.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when the file does not have an instance of the Box Skill\ncards applied to it, or when the user does not have access to the file.\n\n* `instance_not_found` - An instance of the metadata template for Box\nSkill cards was not found on this file.\n* `not_found` - The file was not found, or the user does not have access\nto the file.',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returned when the method was not allowed.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Remove Box Skill cards from file',
      tags: ['Skills'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/metadata/:scope/:template_key',
    describeRoute({
      description:
        'Retrieves the instance of a metadata template that has been applied to a\nfile.',
      operationId: 'get_files_id_metadata_id_id',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MetadataSchema)) },
          },
          description:
            'An instance of the metadata template that includes\nadditional "key:value" pairs defined by the user or\nan application.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returned when the request parameters are not valid.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returned if the metadata template specified\nwas not applied to this file or the user does not have access to the\nfile.\n\n* `instance_not_found` - The metadata template was not applied to the\nfile.',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returned when the method was not allowed.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get metadata instance on file',
      tags: ['Metadata instances (Files)'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.String,
          scope: Schema.Literals(['global', 'enterprise']),
          template_key: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id/metadata/:scope/:template_key',
    describeRoute({
      description:
        'Updates a piece of metadata on a file.\n\nThe metadata instance can only be updated if the template has already been\napplied to the file before. When editing metadata, only values that match\nthe metadata template schema will be accepted.\n\nThe update is applied atomically. If any errors occur during the\napplication of the operations, the metadata instance will not be changed.',
      operationId: 'put_files_id_metadata_id_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MetadataSchema)) },
          },
          description:
            'Returns the updated metadata template instance, with the\ncustom template data included.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when the request body is not valid.\n\n* `bad_request` - The request body format is not an array of valid JSON\nPatch objects.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error in some edge cases when the request body is not a valid\narray of JSON Patch items.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Update metadata instance on file',
      tags: ['Metadata instances (Files)'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.String,
          scope: Schema.Literals(['global', 'enterprise']),
          template_key: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            from: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The location in the metadata JSON object to move or copy a value\nfrom. Required for `move` or `copy` operations and must be in the\nformat of a [JSON-Pointer](https://tools.ietf.org/html/rfc6901).',
                jsonSchemaExamples: ['/nextState'],
              }),
            ),
            op: Schema.optionalKey(
              Schema.Literals(['add', 'replace', 'remove', 'test', 'move', 'copy']).annotate({
                description:
                  'The type of change to perform on the template. Some\nof these are hazardous as they will change existing templates.',
                jsonSchemaExamples: ['add'],
              }),
            ),
            path: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The location in the metadata JSON object\nto apply the changes to, in the format of a\n[JSON-Pointer](https://tools.ietf.org/html/rfc6901).\n\nThe path must always be prefixed with a `/` to represent the root\nof the template. The characters `~` and `/` are reserved\ncharacters and must be escaped in the key.',
                jsonSchemaExamples: ['/currentState'],
              }),
            ),
            value: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The value to be set or tested.\n\nRequired for `add`, `replace`, and `test` operations. For `add`,\nif the value exists already the previous value will be overwritten\nby the new value. For `replace`, the value must exist before\nreplacing.\n\nFor `test`, the existing value at the `path` location must match\nthe specified value.',
                jsonSchemaExamples: ['reviewed'],
              }),
            ),
          }).annotate({
            description:
              'A [JSON-Patch](https://tools.ietf.org/html/rfc6902) operation for a\nchange to make to the metadata instance.',
          }),
        ).annotate({
          description:
            'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ninstance.\n\nThe changes are represented as a JSON array of\noperation objects.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/metadata/:scope/:template_key',
    describeRoute({
      description:
        'Applies an instance of a metadata template to a file.\n\nIn most cases only values that are present in the metadata template\nwill be accepted, except for the `global.properties` template which accepts\nany key-value pair.',
      operationId: 'post_files_id_metadata_id_id',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MetadataSchema)) },
          },
          description:
            'Returns the instance of the template that was applied to the file,\nincluding the data that was applied to the template.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when the request body is not valid.\n\n* `schema_validation_failed` - The request body contains a value for a for\na field that either does not exist, or for which the value or type does\nnot match the expected field type. An example might be an unknown option\nfor an `enum` or `multiSelect` field.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when the file or metadata template was not found.\n\n* `not_found` - The file could not be found, or the user does not have\naccess to the file.\n* `instance_tuple_not_found` - The metadata template was not found.',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when an instance of this metadata template is already\npresent on the file.\n\n* `tuple_already_exists` - An instance of them metadata template already\nexists on the file.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create metadata instance on file',
      tags: ['Metadata instances (Files)'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.String,
          scope: Schema.Literals(['global', 'enterprise']),
          template_key: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Record(
          Schema.String,
          Schema.String.annotate({
            description:
              'A value for each of the fields that are present on the metadata\ntemplate.\n\nFor the `global.properties` template this can be an a list of zero\nor more fields, as this template allows for any generic key-value\npairs to be stored on the template.',
            jsonSchemaExamples: ['Aaron Levie'],
          }),
        ).annotate({ jsonSchemaExamples: [{ name: 'Aaron Levie' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id/metadata/:scope/:template_key',
    describeRoute({
      description: 'Deletes a piece of file metadata.',
      operationId: 'delete_files_id_metadata_id_id',
      responses: {
        '204': {
          description: 'Returns an empty response when the metadata is\nsuccessfully deleted.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returned when the request parameters are not valid. This may happen of the\n`scope` is not valid.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when the file does not have an instance of the metadata\ntemplate applied to it, or when the user does not have access to the\nfile.\n\n* `instance_not_found` - An instance of the metadata template with the\ngiven `scope` and `templateKey` was not found on this file.\n* `not_found` - The file was not found, or the user does not have access\nto the file.',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returned when the method was not allowed.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Remove metadata instance from file',
      tags: ['Metadata instances (Files)'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.String,
          scope: Schema.Literals(['global', 'enterprise']),
          template_key: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/tasks',
    describeRoute({
      description:
        'Retrieves a list of all the tasks for a file. This\nendpoint does not support pagination.',
      operationId: 'get_files_id_tasks',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TasksSchema)) },
          },
          description:
            'Returns a list of tasks on a file.\n\nIf there are no tasks on this file an empty collection is returned\ninstead.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when the file could not be found or the user does not\nhave access to the file.',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returns an error when the `file_id` was not provided.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when an attempt was made to retrieve tasks for the file\nwith ID `0`.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List tasks on file',
      tags: ['Tasks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/thumbnail.:extension',
    describeRoute({
      description:
        'Retrieves a thumbnail, or smaller image representation, of a file.\n\nSizes of `32x32`,`64x64`, `128x128`, and `256x256` can be returned in\nthe `.png` format and sizes of `32x32`, `160x160`, and `320x320`\ncan be returned in the `.jpg` format.\n\nThumbnails can be generated for the image and video file formats listed\n[found on our community site][1].\n\n[1]: https://community.box.com/t5/Migrating-and-Previewing-Content/File-Types-and-Fonts-Supported-in-Box-Content-Preview/ta-p/327',
      operationId: 'get_files_id_thumbnail_id',
      responses: {
        '200': {
          content: {
            'image/jpg': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.instanceOf(File).annotate({ description: 'The thumbnail' }),
                ),
              ),
            },
            'image/png': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.instanceOf(File).annotate({ description: 'The thumbnail' }),
                ),
              ),
            },
          },
          description:
            'When a thumbnail can be created the thumbnail data will be\nreturned in the body of the response.',
        },
        '202': {
          description:
            'Sometimes generating a thumbnail can take a few seconds. In these\nsituations the API returns a `Location`-header pointing to a\nplaceholder graphic for this file type.\n\nThe placeholder graphic can be used in a user interface until the\nthumbnail generation has completed. The `Retry-After`-header indicates\nwhen to the thumbnail will be ready. At that time, retry this endpoint\nto retrieve the thumbnail.',
          headers: {
            Location: {
              description:
                'A pointer to a placeholder graphic that can be used until the\nthumbnail has been generated.',
              schema: { format: 'url', type: 'string' },
            },
            'Retry-After': {
              description:
                'The time in seconds after which the thumbnail will be available.\n\nYour application  only attempt to get the thumbnail again after\nthis time.',
              schema: { format: 'int64', type: 'integer' },
            },
          },
        },
        '302': {
          description:
            'Returns an error when Box is not able to create a thumbnail for this\nfile type.\n\nInstead, a `Location`-header pointing to a placeholder graphic for\nthis file type will be returned.',
          headers: {
            Location: {
              description:
                'A pointer to a placeholder graphic that can be used for this\nfile type.',
              schema: { format: 'url', type: 'string' },
            },
          },
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error if some of the parameters are missing or\nnot valid.\n\n* `requested_preview_unavailable` - an incorrect dimension was\n  requested. This will happen if the dimension requested is\n  larger or smaller than the available file sizes for the thumbnail\n  format, or when when any of the size constraints contradict\n  each other.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returned if the file is not found, or the user does not\nhave access to the file, or for additional reasons.\n\n* `preview_cannot_be_generated` - Box does not support thumbnails\n  for this type of file',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get file thumbnail',
      tags: ['Files'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ file_id: Schema.String, extension: Schema.Literals(['png', 'jpg']) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          min_height: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(32),
                Schema.isLessThanOrEqualTo(320),
              ),
          ),
          min_width: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(32),
                Schema.isLessThanOrEqualTo(320),
              ),
          ),
          max_height: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(32),
                Schema.isLessThanOrEqualTo(320),
              ),
          ),
          max_width: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(32),
                Schema.isLessThanOrEqualTo(320),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/trash',
    describeRoute({
      description:
        'Retrieves a file that has been moved to the trash.\n\nPlease note that only if the file itself has been moved to the\ntrash can it be retrieved with this API call. If instead one of\nits parent folders was moved to the trash, only that folder\ncan be inspected using the\n[`GET /folders/:id/trash`](e://get_folders_id_trash) API.\n\nTo list all items that have been moved to the trash, please\nuse the [`GET /folders/trash/items`](e://get-folders-trash-items/)\nAPI.',
      operationId: 'get_files_id_trash',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TrashFileSchema)) },
          },
          description:
            'Returns the file that was trashed,\nincluding information about when the it\nwas moved to the trash.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            "Returns an error if the file can not be found directly\nin the trash.\n\nPlease note that a `HTTP 404` is also returned if any of\nthe file's parent folders have been moved to the trash.\n\nIn that case, only that parent folder can be inspected using\nthe [`GET /folders/:id/trash`](e://get_folders_id_trash) API.",
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get trashed file',
      tags: ['Trashed files'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id/trash',
    describeRoute({
      description:
        'Permanently deletes a file that is in the trash.\nThis action cannot be undone.',
      operationId: 'delete_files_id_trash',
      responses: {
        '204': { description: 'Returns an empty response when the file was\npermanently deleted.' },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returns an error if the file is not in the trash.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Permanently remove file',
      tags: ['Trashed files'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/upload_sessions',
    describeRoute({
      description: 'Creates an upload session for an existing file.',
      operationId: 'post_files_id_upload_sessions',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UploadSessionSchema)),
            },
          },
          description: 'Returns a new upload session.',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error if the file already exists,\nor if the account has run out of disk space.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      servers: [{ description: 'Server for file uploads', url: 'https://upload.box.com/api/2.0' }],
      summary: 'Create upload session for existing file',
      tags: ['Uploads (Chunked)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The optional new name of new file',
              jsonSchemaExamples: ['Project.mov'],
            }),
          ),
          file_size: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'The total number of bytes of the file to be uploaded',
              jsonSchemaExamples: [104857600],
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/versions',
    describeRoute({
      description:
        'Retrieve a list of the past versions for a file.\n\nVersions are only tracked by Box users with premium accounts. To fetch the ID\nof the current version of a file, use the `GET /file/:id` API.',
      operationId: 'get_files_id_versions',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FileVersionsSchema)) },
          },
          description: 'Returns an array of past versions for this file.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List all file versions',
      tags: ['File versions'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/versions/current',
    describeRoute({
      description:
        "Promote a specific version of a file.\n\nIf previous versions exist, this method can be used to\npromote one of the older versions to the top of the version history.\n\nThis creates a new copy of the old version and puts it at the\ntop of the versions history. The file will have the exact same contents\nas the older version, with the the same hash digest, `etag`, and\nname as the original.\n\nOther properties such as comments do not get updated to their\nformer values.\n\nDon't use this endpoint to restore Box Notes,\nas it works with file formats such as PDF, DOC,\nPPTX or similar.",
      operationId: 'post_files_id_versions_current',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FileVersionSchema)) },
          },
          description: 'Returns a newly created file version object.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Promote file version',
      tags: ['File versions'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The file version ID',
              jsonSchemaExamples: ['11446498'],
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literal('file_version').annotate({
              description: 'The type to promote',
              jsonSchemaExamples: ['file_version'],
            }),
          ),
        }).annotate({ description: 'The file version to promote' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/versions/:file_version_id',
    describeRoute({
      description:
        'Retrieve a specific version of a file.\n\nVersions are only tracked for Box users with premium accounts.',
      operationId: 'get_files_id_versions_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FileVersionSchema)) },
          },
          description:
            'Returns a specific version of a file.\n\nNot all available fields are returned by default. Use the\n[fields](#param-fields) query parameter to explicitly request\nany specific fields.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get file version',
      tags: ['File versions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ file_id: Schema.String, file_version_id: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id/versions/:file_version_id',
    describeRoute({
      description:
        "Restores a specific version of a file after it was deleted.\nDon't use this endpoint to restore Box Notes,\nas it works with file formats such as PDF, DOC,\nPPTX or similar.",
      operationId: 'put_files_id_versions_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FileVersionSchema)) },
          },
          description: 'Returns a restored file version object.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Restore file version',
      tags: ['File versions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ file_id: Schema.String, file_version_id: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trashed_at: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Set this to `null` to clear\nthe date and restore the file.',
              jsonSchemaExamples: ['null'],
            }),
          ),
        }).annotate({ description: 'The file version to be\nrestored' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id/versions/:file_version_id',
    describeRoute({
      description:
        'Move a file version to the trash.\n\nVersions are only tracked for Box users with premium accounts.',
      operationId: 'delete_files_id_versions_id',
      responses: {
        '204': {
          description: 'Returns an empty response when the file has been successfully\ndeleted.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Remove file version',
      tags: ['File versions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ file_id: Schema.String, file_version_id: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'if-match': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/watermark',
    describeRoute({
      description: 'Retrieve the watermark for a file.',
      operationId: 'get_files_id_watermark',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WatermarkSchema)) },
          },
          description:
            'Returns an object containing information about the\nwatermark associated for to this file.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returns an error if the file does not have a watermark applied.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get watermark on file',
      tags: ['Watermarks (Files)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id/watermark',
    describeRoute({
      description: 'Applies or update a watermark on a file.',
      operationId: 'put_files_id_watermark',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WatermarkSchema)) },
          },
          description: 'Returns an updated watermark if a watermark already\nexisted on this file.',
        },
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WatermarkSchema)) },
          },
          description: 'Returns a new watermark if no watermark existed on\nthis file yet.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Apply watermark to file',
      tags: ['Watermarks (Files)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          watermark: Schema.Struct({
            imprint: Schema.Literal('default').annotate({
              description: 'The type of watermark to apply.\n\nCurrently only supports one option.',
              jsonSchemaExamples: ['default'],
            }),
          }).annotate({ description: 'The watermark to imprint on the file' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id/watermark',
    describeRoute({
      description: 'Removes the watermark from a file.',
      operationId: 'delete_files_id_watermark',
      responses: {
        '204': { description: 'Removes the watermark and returns an empty response.' },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returns an error if the file did not have\na watermark applied to it.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Remove watermark from file',
      tags: ['Watermarks (Files)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
