import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AppItemAssociationsSchema,
  ClassificationSchema,
  ClientErrorSchema,
  CollaborationsSchema,
  CommentsSchema,
  ConflictErrorSchema,
  FileFullSchema,
  FilesSchema,
  FileVersionFullSchema,
  FileVersionsSchema,
  MetadataFullSchema,
  MetadataErrorSchema,
  MetadataInstanceValueSchema,
  MetadatasSchema,
  SharedLinkOtpWritableSchema,
  SkillCardSchema,
  SkillCardsMetadataSchema,
  TasksSchema,
  TrashFileSchema,
  TrashFileRestoredSchema,
  UploadedPartSchema,
  UploadPartSchema,
  UploadPartsSchema,
  UploadSessionSchema,
  UploadSessionPlanRequestSchema,
  UploadSessionPlanResponseSchema,
  UploadUrlSchema,
  WatermarkSchema,
} from '../components'

export const filesHandler = new Hono()
  .get(
    '/files/:file_id',
    describeRoute({
      operationId: 'get_files_id',
      summary: 'Get file information',
      description: 'Retrieves the details about a file.',
      responses: {
        '200': {
          description:
            'Returns a file object.\n\nNot all available fields are returned by default. Use the\n[fields](#parameter-fields) query parameter to explicitly request\nany specific fields.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FileFullSchema)) },
          },
        },
        '304': {
          description:
            'Returns an empty response when the `If-None-Match` header matches\nthe current `etag` value of the folder. This indicates that the folder\nhas not changed since it was last requested.',
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returned if the file is not found, or the user does not\nhave access to the file.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '405': {
          description: 'Returned if the `file_id` is not in a recognized format.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '415': {
          description:
            'Returns an error if an action is performed on a file with an\nincorrect media type.\n\n* `unsupported_media_type` when requesting an `expiring_embed_link`\n  for a file that is not supported by Box Embed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
          'x-rep-hints': Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id',
    describeRoute({
      operationId: 'put_files_id',
      summary: 'Update file',
      description:
        'Updates a file. This can be used to rename or move a file,\ncreate a shared link, or lock a file.',
      responses: {
        '200': {
          description:
            'Returns a file object.\n\nNot all available fields are returned by default. Use the\n[fields](#parameter-fields) query parameter to explicitly request\nany specific fields.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FileFullSchema)) },
          },
        },
        '400': {
          description: 'Returned when the new retention time > maximum retention length.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            'Returned if the user does not have all the permissions to complete the\nupdate.\n\n* `access_denied_insufficient_permissions` returned\nwhen the authenticated user does not have access\nto the destination folder to move the file to.\n* Returned when retention time is shorter or equal to current retention\ntimestamp.\n* Returned when a `file_id` that is not under retention is entered.\n* Returned when a file that is retained but the disposition action is set\nto `remove_retention`\n* `forbidden_by_policy` is returned if copying a folder is\nforbidden due to information barrier restrictions.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returned if the file is not found, or the user does not\nhave access to the file.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '405': {
          description: 'Returned if the `file_id` is not in a recognized format.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '412': {
          description:
            'Returns an error when the `If-Match` header does not match\nthe current `etag` value of the file. This indicates that the file\nhas changed since it was last requested.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An optional different name for the file. This can be used to\nrename the file.\n\nFile names must be unique within their parent folder. The name check is case-insensitive, so a file\nnamed `New File` cannot be created in a parent folder that already contains a folder named `new file`.',
              jsonSchemaExamples: ['NewFile.txt'],
            }),
          ),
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
          parent: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The ID of parent item.',
                  jsonSchemaExamples: ['123'],
                }),
              ),
              user_id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The input for `user_id` is optional. Moving to non-root folder is not allowed when `user_id` is present. Parent folder id should be zero when `user_id` is provided.',
                  jsonSchemaExamples: ['12346930'],
                }),
              ),
            })
              .annotate({ description: 'The parent for this item.' })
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
          shared_link: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                access: Schema.optionalKey(
                  Schema.Literals(['open', 'company', 'collaborators']).annotate({
                    description:
                      'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                    jsonSchemaExamples: ['open'],
                  }),
                ),
                password: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                    jsonSchemaExamples: ['do-n8t-use-this-Password'],
                  }),
                ),
                vanity_name: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared links.',
                    jsonSchemaExamples: ['my-shared-link'],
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
                one_time_passcode: Schema.optionalKey(
                  (() => {
                    const M0 = SharedLinkOtpWritableSchema
                    const M1 = Schema.Unknown.annotate({
                      description: 'One-time-passcode (OTP) settings for the shared link.',
                    })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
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
          ),
          lock: Schema.optionalKey(
            Schema.NullOr(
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
              ).check(Schema.makeFilter((input) => ['type'].every((key) => key in input))),
            ).annotate({
              description:
                'Defines a lock on an item. This prevents the item from being\nmoved, renamed, or otherwise changed by anyone other than the user\nwho created the lock.\n\nSet this to `null` to remove the lock.',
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
          collections: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The unique identifier for this object.',
                      jsonSchemaExamples: ['11446498'],
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The type for this object.',
                      jsonSchemaExamples: ['file'],
                    }),
                  ),
                }).annotate({ description: 'The bare basic reference for an object.' }),
              ),
            ).annotate({
              description:
                'An array of collections to make this file\na member of. Currently\nwe only support the `favorites` collection.\n\nTo get the ID for a collection, use the\n[List all collections][1] endpoint.\n\nPassing an empty array `[]` or `null` will remove\nthe file from all collections.\n\n[1]: https://developer.box.com/reference/get-collections',
            }),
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
      operationId: 'post_files_id',
      summary: 'Restore file',
      description:
        'Restores a file that has been moved to the trash.\n\nAn optional new parent ID can be provided to restore the file to in case the\noriginal folder has been deleted.',
      responses: {
        '201': {
          description: 'Returns a file object when the file has been restored.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TrashFileRestoredSchema)),
            },
          },
        },
        '403': {
          description:
            'Returns an error if the user does not have access to the folder\nthe file is being restored to, or the user does not have permission\nto restore files from the trash.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description: 'Returns an error if the file is not in the trash.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '409': {
          description:
            'Returns an error if there is an file with the same name\nin the folder the file is being restored to.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
                  description: 'The ID of parent item.',
                  jsonSchemaExamples: ['123'],
                }),
              ),
            })
              .annotate({ description: 'The parent for this item.' })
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
      operationId: 'delete_files_id',
      summary: 'Delete file',
      description:
        'Deletes a file, either permanently or by moving it to\nthe trash.\n\nThe enterprise settings determine whether the item will\nbe permanently deleted from Box or moved to the trash.',
      responses: {
        '204': {
          description: 'Returns an empty response when the file has been successfully\ndeleted.',
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returned if the file is not found or has already been deleted, or the user\ndoes not have access to the file.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '405': {
          description: 'Returned if the `file_id` is not in a recognized format.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '412': {
          description:
            'Returns an error when the `If-Match` header does not match\nthe current `etag` value of the file. This indicates that the file\nhas changed since it was last requested.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Files'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'if-match': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/app_item_associations',
    describeRoute({
      operationId: 'get_files_id_app_item_associations',
      summary: 'List file app item associations',
      description:
        '**This is a beta feature, which means that its availability might be limited.**\nReturns all app items the file is associated with. This includes app items\nassociated with ancestors of the file. Assuming the context user has access\nto the file, the type/ids are revealed even if the context user does not\nhave **View** permission on the app item.',
      responses: {
        '200': {
          description:
            'Returns a collection of app item objects. If there are no\napp items on this file, an empty collection will be returned.\nThis list includes app items on ancestors of this File.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AppItemAssociationsSchema)),
            },
          },
        },
        '404': {
          description:
            'Returned if the file is not found, or the user does not\nhave access to the file.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['App item associations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          application_type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/content',
    describeRoute({
      operationId: 'get_files_id_content',
      summary: 'Download file',
      description: 'Returns the contents of a file in binary format.',
      responses: {
        '200': {
          description:
            'Returns the requested file if the client has the **follow\nredirects** setting enabled to automatically\nfollow HTTP `3xx` responses as redirects. If not, the request\nwill return `302` instead.\nFor details, see\nthe [download file guide](https://developer.box.com/guides/downloads/file#download-url).',
          content: {
            'application/octet-stream': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.instanceOf(File).annotate({
                    description: 'The binary content of the file.',
                  }),
                ),
              ),
            },
          },
        },
        '202': {
          description:
            'If the file is not ready to be downloaded yet `Retry-After` header will\nbe returned indicating the time in seconds after which the file will\nbe available for the client to download.\n\nThis response can occur when the file was uploaded immediately before the\ndownload request.',
          headers: {
            'Retry-After': {
              description: 'The time in seconds after which to retry the download.',
              schema: { type: 'integer' },
            },
          },
        },
        '302': {
          description:
            'If the file is available for download the response will include a\n`Location` header for the file on `dl.boxcloud.com`.\n\nThe `dl.boxcloud.com` URL is not persistent and clients will need\nto follow the redirect to actually download the file.',
          headers: {
            Location: {
              description: 'A pointer to the download URL.',
              schema: { type: 'string', format: 'url' },
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
      operationId: 'post_files_id_content',
      summary: 'Upload file version',
      description:
        "Update a file's content. For file sizes over 50MB we recommend\nusing the Chunk Upload APIs.\n\nThe `attributes` part of the body must come **before** the\n`file` part. Requests that do not follow this format when\nuploading the file will receive a HTTP `400` error with a\n`metadata_after_file_contents` error code.",
      responses: {
        '200': {
          description: 'Returns the new file object in a list.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FilesSchema)) },
          },
        },
        '412': {
          description:
            'Returns an error when the `If-Match` header does not match\nthe current `etag` value of the file. This indicates that the file\nhas changed since it was last requested.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      servers: [{ url: 'https://upload.box.com/api/2.0', description: 'Server for file uploads.' }],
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
            name: Schema.String.annotate({
              description:
                'An optional new name for the file. If specified, the file\nwill be renamed when the new version is uploaded.',
              jsonSchemaExamples: ['Photo 2.0.png'],
            }),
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
    '/files/content',
    describeRoute({
      operationId: 'post_files_content',
      summary: 'Upload file',
      description:
        'Uploads a small file to Box. For file sizes over 50MB we recommend\nusing the Chunk Upload APIs.\n\nThe `attributes` part of the body must come **before** the\n`file` part. Requests that do not follow this format when\nuploading the file will receive a HTTP `400` error with a\n`metadata_after_file_contents` error code.',
      responses: {
        '201': {
          description: 'Returns the new file object in a list.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FilesSchema)) },
          },
        },
        '400': {
          description:
            'Returns an error if some of the parameters are missing or\nnot valid.\n* `bad_request` when a parameter is missing or incorrect.\n* `item_name_too_long` when the folder name is too long.\n* `item_name_invalid` when the folder name contains\n  non-valid characters.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returns an error if the parent folder\ndoes not exist or if the user\nis not authorized to access the parent folder.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '409': {
          description:
            'Returns an error if the file already exists,\nor the account has run out of disk space.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      servers: [{ url: 'https://upload.box.com/api/2.0', description: 'Server for file uploads.' }],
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
            name: Schema.String.annotate({
              description:
                'The name of the file.\n\nFile names must be unique within their parent folder. The name check is case-insensitive, so a file\nnamed `New File` cannot be created in a parent folder that already contains a folder named `new file`.',
              jsonSchemaExamples: ['Photo.png'],
            }),
            parent: Schema.Struct({
              id: Schema.String.annotate({
                description: "The id of the parent folder. Use\n`0` for the user's root folder.",
                jsonSchemaExamples: ['124132'],
              }),
            }).annotate({ description: 'The parent folder to upload the file to.' }),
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
      operationId: 'options_files_content',
      summary: 'Preflight check before upload',
      tags: ['Files'],
      description:
        'Performs a check to verify that a file will be accepted by Box\nbefore you upload the entire file.',
      responses: {
        '200': {
          description:
            'If the check passed, the response will include a session URL that\ncan be used to upload the file to.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UploadUrlSchema)) },
          },
        },
        '409': {
          description:
            'If the check did not pass, the response will include some details on\nwhy it did not pass.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConflictErrorSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name for the file.',
              jsonSchemaExamples: ['File.mp4'],
            }),
          ),
          size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The size of the file in bytes.',
              jsonSchemaExamples: [1024],
            }),
          ),
          parent: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The ID of parent item.',
                  jsonSchemaExamples: ['123'],
                }),
              ),
            })
              .annotate({ description: 'The parent for this item.' })
              .check(
                Schema.makeFilter((input) =>
                  Schema.is(
                    Schema.Unknown.annotate({
                      description: 'The parent folder to upload the file to.',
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
  .post(
    '/files/upload_sessions',
    describeRoute({
      operationId: 'post_files_upload_sessions',
      summary: 'Create upload session',
      description: 'Creates an upload session for a new file.',
      responses: {
        '201': {
          description: 'Returns a new upload session.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UploadSessionSchema)),
            },
          },
        },
        '400': {
          description:
            'Returns an error if some of the parameters are missing or\nnot valid.\n\n* `missing_destination`: No `folder_id` was provided.\n* `invalid_folder_id`: `folder_id` is not valid.\n* `item_name_invalid`: `file_name` is not valid.\n* `missing_file_size`: `file_size` was not provided.\n* `invalid_file_size`: `file_size` was not a valid number.\n* `file_size_too_small`: `file_size` is below minimum file size for\n  uploads via this API.\n* `missing_file_name`: `file_name` was not provided.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            'Returns an error if the operation is not allowed for some reason.\n\n* `storage_limit_exceeded`: Account storage limit reached.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returns an error if the parent folder could not be found, or\nthe authenticated user does not have access to it.\n\n* `invalid_parameter`: The `folder_id` value represents a\n  folder that the user does not have access to, or does not\n  exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '409': {
          description:
            'Returns an error if the file already exists,\nor the account has run out of disk space.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      servers: [{ url: 'https://upload.box.com/api/2.0', description: 'Server for file uploads.' }],
      tags: ['Uploads (Chunked)'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder_id: Schema.String.annotate({
            description: 'The ID of the folder to upload the new file to.',
            jsonSchemaExamples: ['0'],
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
              description: 'The total number of bytes of the file to be uploaded.',
              jsonSchemaExamples: [104857600],
            }),
          file_name: Schema.String.annotate({
            description: 'The name of new file.',
            jsonSchemaExamples: ['Project.mov'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/upload_sessions',
    describeRoute({
      operationId: 'post_files_id_upload_sessions',
      summary: 'Create upload session for existing file',
      description: 'Creates an upload session for an existing file.',
      responses: {
        '201': {
          description: 'Returns a new upload session.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UploadSessionSchema)),
            },
          },
        },
        '409': {
          description:
            'Returns an error if the file already exists,\nor if the account has run out of disk space.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      servers: [{ url: 'https://upload.box.com/api/2.0', description: 'Server for file uploads.' }],
      tags: ['Uploads (Chunked)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              description: 'The total number of bytes of the file to be uploaded.',
              jsonSchemaExamples: [104857600],
            }),
          file_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The optional new name of new file.',
              jsonSchemaExamples: ['Project.mov'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/upload_sessions/:upload_session_id',
    describeRoute({
      operationId: 'get_files_upload_sessions_id',
      summary: 'Get upload session',
      description:
        'Return information about an upload session.\n\nThe actual endpoint URL is returned by the [`Create upload session`](https://developer.box.com/reference/post-files-upload-sessions) endpoint.',
      responses: {
        '200': {
          description: 'Returns an upload session object.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UploadSessionSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      servers: [
        {
          url: 'https://{box-upload-server}/api/2.0',
          description: 'Server for file uploads.',
          variables: {
            'box-upload-server': {
              description: 'The server for the upload session.',
              default: 'upload.box.com',
            },
          },
        },
      ],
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
      operationId: 'put_files_upload_sessions_id',
      summary: 'Upload part of file',
      description:
        'Uploads a chunk of a file for an upload session.\n\nThe actual endpoint URL is returned by the [`Create upload session`](https://developer.box.com/reference/post-files-upload-sessions)\nand [`Get upload session`](https://developer.box.com/reference/get-files-upload-sessions-id) endpoints.',
      responses: {
        '200': {
          description:
            'Chunk has been uploaded successfully.\n\nThe response always includes `sha512`. It also includes\n`sha1` if the `Digest` header used `SHA-1`.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UploadedPartSchema)) },
          },
        },
        '409': {
          description:
            'Returns an error if the chunk conflicts with another\nchunk previously uploaded.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '412': {
          description: 'Returns an error if a precondition was not met.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '416': {
          description:
            'Returns an error if the content range does not match a specified range\nfor the session.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      servers: [
        {
          url: 'https://{box-upload-server}/api/2.0',
          description: 'Server for file uploads.',
          variables: {
            'box-upload-server': {
              description: 'The server for the upload session.',
              default: 'upload.box.com',
            },
          },
        },
      ],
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
      operationId: 'delete_files_upload_sessions_id',
      summary: 'Remove upload session',
      description:
        'Abort an upload session and discard all data uploaded.\n\nThis cannot be reversed.\n\nThe actual endpoint URL is returned by the [`Create upload session`](https://developer.box.com/reference/post-files-upload-sessions)\nand [`Get upload session`](https://developer.box.com/reference/get-files-upload-sessions-id) endpoints.',
      responses: {
        '204': {
          description: 'A blank response is returned if the session was\nsuccessfully aborted.',
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      servers: [
        {
          url: 'https://{box-upload-server}/api/2.0',
          description: 'Server for file uploads.',
          variables: {
            'box-upload-server': {
              description: 'The server for the upload session.',
              default: 'upload.box.com',
            },
          },
        },
      ],
      tags: ['Uploads (Chunked)'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ upload_session_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/upload_sessions/:upload_session_id/parts',
    describeRoute({
      operationId: 'get_files_upload_sessions_id_parts',
      summary: 'List parts',
      description:
        'Return a list of the chunks uploaded to the upload session so far.\n\nThe actual endpoint URL is returned by the [`Create upload session`](https://developer.box.com/reference/post-files-upload-sessions)\nand [`Get upload session`](https://developer.box.com/reference/get-files-upload-sessions-id) endpoints.',
      responses: {
        '200': {
          description:
            "Returns a list of parts that have been uploaded.\n\nEach part includes the hash type used to upload it. Parts\nuploaded with a `SHA-512` `Digest` header don't include `sha1`.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UploadPartsSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      servers: [
        {
          url: 'https://{box-upload-server}/api/2.0',
          description: 'Server for file uploads.',
          variables: {
            'box-upload-server': {
              description: 'The server for the upload session.',
              default: 'upload.box.com',
            },
          },
        },
      ],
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
  .post(
    '/files/upload_sessions/:upload_session_id/plan',
    describeRoute({
      operationId: 'post_files_upload_sessions_id_plan',
      summary: 'Plan upload session',
      description:
        'Plan an upload session by checking which parts already exist on the server.\nThis endpoint allows clients to optimize uploads by skipping parts that\nhave already been uploaded (cache hits) and only uploading missing parts.\n\nThe actual endpoint URL is returned by the [`Create upload session`](https://developer.box.com/reference/post-files-upload-sessions)\nand [`Get upload session`](https://developer.box.com/reference/get-files-upload-sessions-id) endpoints.',
      responses: {
        '200': {
          description:
            'Returns information about which parts already exist (hits)\nand which parts need to be uploaded (misses).',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UploadSessionPlanResponseSchema)),
            },
          },
        },
        '404': {
          description: 'Returns an error if the upload session cannot be found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      servers: [
        {
          url: 'https://{box-upload-server}/api/2.0',
          description: 'Server for file uploads.',
          variables: {
            'box-upload-server': {
              description: 'The server for the upload session.',
              default: 'upload.box.com',
            },
          },
        },
      ],
      tags: ['Uploads (Chunked)'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ upload_session_id: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(UploadSessionPlanRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/upload_sessions/:upload_session_id/commit',
    describeRoute({
      operationId: 'post_files_upload_sessions_id_commit',
      summary: 'Commit upload session',
      description:
        'Close an upload session and create a file from the uploaded chunks.\n\nThe actual endpoint URL is returned by the [`Create upload session`](https://developer.box.com/reference/post-files-upload-sessions)\nand [`Get upload session`](https://developer.box.com/reference/get-files-upload-sessions-id) endpoints.',
      responses: {
        '201': {
          description: 'Returns the file object in a list.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FilesSchema)) },
          },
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
        '400': {
          description:
            'Returns an error if the request body is not valid.\n\n* `invalid_parts_field` - Only some entries in `parts` include\n  `sha512`. Include `sha512` on every entry or on none of them.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '409': {
          description:
            'Returns an error if there is already a file with the same name\nin the target folder.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '412': {
          description: 'Returns an error if the `If-Match` or `If-None-Match` conditions fail.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      servers: [
        {
          url: 'https://{box-upload-server}/api/2.0',
          description: 'Server for file uploads.',
          variables: {
            'box-upload-server': {
              description: 'The server for the upload session.',
              default: 'upload.box.com',
            },
          },
        },
      ],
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
            description:
              'The list details for the uploaded parts.\n\nEach entry can include `sha1` or `sha512`. Include `sha512`\non every entry or on none of them. A request where only\nsome entries include `sha512` is rejected.\n\nInclude parts that the server already has, returned as\n`hits` by the [`Plan upload session`](https://developer.box.com/reference/post-files-upload-sessions-id-plan)\nendpoint. Use the `part_id`, `offset`, and `size` from the\nplan response. If the other entries include `sha512`,\ninclude the `sha512` value from the plan response.\nOtherwise, leave the hash out of these entries.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:file_id/copy',
    describeRoute({
      operationId: 'post_files_id_copy',
      summary: 'Copy file',
      description: 'Creates a copy of a file.',
      responses: {
        '201': {
          description:
            'Returns a new file object representing the copied file.\n\nNot all available fields are returned by default. Use the\n[fields](#parameter-fields) query parameter to explicitly request\nany specific fields.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FileFullSchema)) },
          },
        },
        '304': {
          description:
            'Returns an empty response when the `If-None-Match` header matches\nthe current `etag` value of the file. This indicates that the file\nhas not changed since it was last requested.',
        },
        '400': {
          description:
            'Returns an error if some of the parameters are missing or\nnot valid.\n\n* `bad_request` when a parameter is missing.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            'Returns an error when the user does not have the\nright permissions to create the copy a file.\n\n* `forbidden_by_policy`: Returned if copying a file is\nforbidden due to information barrier restrictions.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returns an error if either the source file or the destination\nfolder could not be found, or the authenticated user does not\nhave access to either.\n\n* `not_found` when the authenticated user does not have access\n  to the source file or the destination folder.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '409': {
          description:
            '`operation_blocked_temporary`: Returned if either of the destination\nor source folders is locked due to another move, copy, delete or\nrestore operation in process.\n\nThe operation can be retried at a later point.\n\n`item_name_in_use` when a folder with the same name already\nexists.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
          version: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An optional ID of the specific file version to copy.',
              jsonSchemaExamples: ['0'],
            }),
          ),
          parent: Schema.Struct({
            id: Schema.String.annotate({
              description: 'The ID of folder to copy the file to.',
              jsonSchemaExamples: ['0'],
            }),
          }).annotate({ description: 'The destination folder to copy the file to.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/thumbnail.:extension',
    describeRoute({
      operationId: 'get_files_id_thumbnail_id',
      summary: 'Get file thumbnail',
      description:
        'Retrieves a thumbnail, or smaller image representation, of a file.\n\nSizes of `32x32`,`64x64`, `128x128`, and `256x256` can be returned in\nthe `.png` format and sizes of `32x32`, `160x160`, and `320x320`\ncan be returned in the `.jpg` format.\n\nThumbnails can be generated for the image and video file formats listed\n[found on our community site][1].\n\n[1]: https://community.box.com/t5/Migrating-and-Previewing-Content/File-Types-and-Fonts-Supported-in-Box-Content-Preview/ta-p/327',
      responses: {
        '200': {
          description:
            'When a thumbnail can be created the thumbnail data will be\nreturned in the body of the response.',
          content: {
            'image/jpg': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.instanceOf(File).annotate({ description: 'The thumbnail.' }),
                ),
              ),
            },
            'image/png': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.instanceOf(File).annotate({ description: 'The thumbnail.' }),
                ),
              ),
            },
          },
        },
        '202': {
          description:
            'Sometimes generating a thumbnail can take a few seconds. In these\nsituations the API returns a `Location`-header pointing to a\nplaceholder graphic for this file type.\n\nThe placeholder graphic can be used in a user interface until the\nthumbnail generation has completed. The `Retry-After`-header indicates\nwhen to the thumbnail will be ready. At that time, retry this endpoint\nto retrieve the thumbnail.',
          headers: {
            'Retry-After': {
              description:
                'The time in seconds after which the thumbnail will be available.\n\nYour application  only attempt to get the thumbnail again after\nthis time.',
              schema: { type: 'integer', format: 'int64' },
            },
            Location: {
              description:
                'A pointer to a placeholder graphic that can be used until the\nthumbnail has been generated.',
              schema: { type: 'string', format: 'url' },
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
              schema: { type: 'string', format: 'url' },
            },
          },
        },
        '400': {
          description:
            'Returns an error if some of the parameters are missing or\nnot valid.\n\n* `requested_preview_unavailable` - an incorrect dimension was\n  requested. This will happen if the dimension requested is\n  larger or smaller than the available file sizes for the thumbnail\n  format, or when when any of the size constraints contradict\n  each other.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returned if the file is not found, or the user does not\nhave access to the file, or for additional reasons.\n\n* `preview_cannot_be_generated` - Box does not support thumbnails\n  for this type of file.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
    '/files/:file_id/collaborations',
    describeRoute({
      operationId: 'get_files_id_collaborations',
      summary: 'List file collaborations',
      description:
        'Retrieves a list of pending and active collaborations for a\nfile. This returns all the users that have access to the file\nor have been invited to the file.',
      responses: {
        '200': {
          description:
            'Returns a collection of collaboration objects. If there are no\ncollaborations on this file an empty collection will be returned.\n\nThis list includes pending collaborations, for which the `status`\nis set to `pending`, indicating invitations that have been sent but not\nyet accepted.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CollaborationsSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
      operationId: 'get_files_id_comments',
      summary: 'List file comments',
      description: 'Retrieves a list of comments for a file.',
      responses: {
        '200': {
          description:
            'Returns a collection of comment objects. If there are no\ncomments on this file an empty collection will be returned.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CommentsSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
    '/files/:file_id/tasks',
    describeRoute({
      operationId: 'get_files_id_tasks',
      summary: 'List tasks on file',
      description:
        'Retrieves a list of all the tasks for a file. This\nendpoint does not support pagination.',
      responses: {
        '200': {
          description:
            'Returns a list of tasks on a file.\n\nIf there are no tasks on this file an empty collection is returned\ninstead.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TasksSchema)) },
          },
        },
        '404': {
          description:
            'Returns an error when the file could not be found or the user does not\nhave access to the file.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '405': {
          description: 'Returns an error when the `file_id` was not provided.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '500': {
          description:
            'Returns an error when an attempt was made to retrieve tasks for the file\nwith ID `0`.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Tasks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/trash',
    describeRoute({
      operationId: 'get_files_id_trash',
      summary: 'Get trashed file',
      description:
        'Retrieves a file that has been moved to the trash.\n\nPlease note that only if the file itself has been moved to the\ntrash can it be retrieved with this API call. If instead one of\nits parent folders was moved to the trash, only that folder\ncan be inspected using the\n[`GET /folders/:id/trash`](https://developer.box.com/reference/get-folders-id-trash) API.\n\nTo list all items that have been moved to the trash, please\nuse the [`GET /folders/trash/items`](https://developer.box.com/reference/get-folders-trash-items/)\nAPI.',
      responses: {
        '200': {
          description:
            'Returns the file that was trashed,\nincluding information about when the it\nwas moved to the trash.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TrashFileSchema)) },
          },
        },
        '404': {
          description:
            "Returns an error if the file can not be found directly\nin the trash.\n\nPlease note that a `HTTP 404` is also returned if any of\nthe file's parent folders have been moved to the trash.\n\nIn that case, only that parent folder can be inspected using\nthe [`GET /folders/:id/trash`](https://developer.box.com/reference/get-folders-id-trash) API.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
      operationId: 'delete_files_id_trash',
      summary: 'Permanently remove file',
      description:
        'Permanently deletes a file that is in the trash.\nThis action cannot be undone.',
      responses: {
        '204': { description: 'Returns an empty response when the file was\npermanently deleted.' },
        '404': {
          description: 'Returns an error if the file is not in the trash.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Trashed files'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/versions',
    describeRoute({
      operationId: 'get_files_id_versions',
      summary: 'List all file versions',
      description:
        'Retrieve a list of the past versions for a file.\n\nVersions are only tracked by Box users with premium accounts. To fetch the ID\nof the current version of a file, use the `GET /file/:id` API.',
      responses: {
        '200': {
          description: 'Returns an array of past versions for this file.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FileVersionsSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
  .get(
    '/files/:file_id/versions/:file_version_id',
    describeRoute({
      operationId: 'get_files_id_versions_id',
      summary: 'Get file version',
      description:
        'Retrieve a specific version of a file.\n\nVersions are only tracked for Box users with premium accounts.',
      responses: {
        '200': {
          description:
            'Returns a specific version of a file.\n\nNot all available fields are returned by default. Use the\n[fields](#parameter-fields) query parameter to explicitly request\nany specific fields.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FileVersionFullSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
      operationId: 'put_files_id_versions_id',
      summary: 'Restore file version',
      description:
        "Restores a specific version of a file after it was deleted.\nDon't use this endpoint to restore Box Notes,\nas it works with file formats such as PDF, DOC,\nPPTX or similar.",
      responses: {
        '200': {
          description: 'Returns a restored file version object.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FileVersionFullSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
            Schema.NullOr(Schema.String).annotate({
              description: 'Set this to `null` to clear\nthe date and restore the file.',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ description: 'The file version to be\nrestored.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id/versions/:file_version_id',
    describeRoute({
      operationId: 'delete_files_id_versions_id',
      summary: 'Remove file version',
      description:
        'Move a file version to the trash.\n\nVersions are only tracked for Box users with premium accounts.',
      responses: {
        '204': {
          description: 'Returns an empty response when the file has been successfully\ndeleted.',
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
  .post(
    '/files/:file_id/versions/current',
    describeRoute({
      operationId: 'post_files_id_versions_current',
      summary: 'Promote file version',
      description:
        "Promote a specific version of a file.\n\nIf previous versions exist, this method can be used to\npromote one of the older versions to the top of the version history.\n\nThis creates a new copy of the old version and puts it at the\ntop of the versions history. The file will have the exact same contents\nas the older version, with the same hash digest, `etag`, and\nname as the original.\n\nOther properties such as comments do not get updated to their\nformer values.\n\nDon't use this endpoint to restore Box Notes,\nas it works with file formats such as PDF, DOC,\nPPTX or similar.",
      responses: {
        '201': {
          description: 'Returns a newly created file version object.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FileVersionFullSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
              description: 'The file version ID.',
              jsonSchemaExamples: ['11446498'],
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literal('file_version').annotate({
              description: 'The type to promote.',
              jsonSchemaExamples: ['file_version'],
            }),
          ),
        }).annotate({ description: 'The file version to promote.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/metadata',
    describeRoute({
      operationId: 'get_files_id_metadata',
      summary: 'List metadata instances on file',
      description: 'Retrieves all metadata for a given file.',
      responses: {
        '200': {
          description:
            'Returns all the metadata associated with a file.\n\nThis API does not support pagination and will therefore always return\nall of the metadata associated to the file.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MetadatasSchema)) },
          },
        },
        '403': {
          description: 'Returned when the request parameters are not valid.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description: 'Returned when the user does not have access to the file.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Metadata instances (Files)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ view: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    describeRoute({
      operationId: 'get_files_id_metadata_enterprise_securityClassification-6VMVochwUWo',
      summary: 'Get classification on file',
      description:
        'Retrieves the classification metadata instance that\nhas been applied to a file.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/files/:id//enterprise_12345/securityClassification-6VMVochwUWo`.',
      responses: {
        '200': {
          description:
            'Returns an instance of the `securityClassification` metadata\ntemplate, which contains a `Box__Security__Classification__Key`\nfield that lists all the classifications available to this\nenterprise.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ClassificationSchema)),
            },
          },
        },
        '403': {
          description: 'Returned when the request parameters are not valid.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returned if the metadata template specified\nwas not applied to this file or the user does not have access to the\nfile.\n\n* `instance_not_found` - The metadata template was not applied to the\nfile.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '405': {
          description: 'Returned when the method was not allowed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Classifications on files'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    describeRoute({
      operationId: 'put_files_id_metadata_enterprise_securityClassification-6VMVochwUWo',
      summary: 'Update classification on file',
      description:
        'Updates a classification on a file.\n\nThe classification can only be updated if a classification has already been\napplied to the file before. When editing classifications, only values are\ndefined for the enterprise will be accepted.',
      responses: {
        '200': {
          description: 'Returns the updated classification metadata template instance.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ClassificationSchema)),
            },
          },
        },
        '400': {
          description:
            'Returns an error when the request body is not valid.\n\n* `bad_request` - The request body format is not an array of valid JSON\nPatch operations.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '500': {
          description:
            'Returns an error in some edge cases when the request body is not a valid\narray of JSON Patch items.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Classifications on files'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            op: Schema.Literal('replace').annotate({
              description: 'The value will always be `replace`.',
              jsonSchemaExamples: ['replace'],
            }),
            path: Schema.Literal('/Box__Security__Classification__Key').annotate({
              description: 'Defines classifications\navailable in the enterprise.',
              jsonSchemaExamples: ['/Box__Security__Classification__Key'],
            }),
            value: Schema.String.annotate({
              description:
                'The name of the classification to apply to this file.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](https://developer.box.com/reference/get-metadata-templates-enterprise-securityClassification-6VMVochwUWo-schema)\nwhich lists all available classification keys.',
              jsonSchemaExamples: ['Sensitive'],
            }),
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
      operationId: 'post_files_id_metadata_enterprise_securityClassification-6VMVochwUWo',
      summary: 'Add classification to file',
      description:
        'Adds a classification to a file by specifying the label of the\nclassification to add.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/files/:id//enterprise_12345/securityClassification-6VMVochwUWo`.',
      responses: {
        '201': {
          description:
            'Returns the classification template instance\nthat was applied to the file.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ClassificationSchema)),
            },
          },
        },
        '400': {
          description:
            'Returns an error when the request body is not valid.\n\n* `schema_validation_failed` - The request body contains a value for\na field that either does not exist, or for which the value or type does\nnot match the expected field type. An example might be an unknown option\nfor an `enum` or `multiSelect` field.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returns an error when the file or metadata template was not found.\n\n* `not_found` - The file could not be found, or the user does not have\naccess to the file.\n* `instance_tuple_not_found` - The metadata template was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '409': {
          description:
            'Returns an error when an instance of this metadata template is already\npresent on the file.\n\n* `tuple_already_exists` - An instance of them metadata template already\nexists on the file.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
                'The name of the classification to apply to this file.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](https://developer.box.com/reference/get-metadata-templates-enterprise-securityClassification-6VMVochwUWo-schema)\nwhich lists all available classification keys.',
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
      operationId: 'delete_files_id_metadata_enterprise_securityClassification-6VMVochwUWo',
      summary: 'Remove classification from file',
      description:
        'Removes any classifications from a file.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/files/:id//enterprise_12345/securityClassification-6VMVochwUWo`.',
      responses: {
        '204': {
          description:
            'Returns an empty response when the classification is\nsuccessfully deleted.',
        },
        '400': {
          description: 'Returned when the request parameters are not valid.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returns an error when the file does not have any classification applied\nto it, or when the user does not have access to the\nfile.\n\n* `instance_not_found` - An instance of the classification metadata\ntemplate with the was not found on this file.\n* `not_found` - The file was not found, or the user does not have access\nto the file.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '405': {
          description: 'Returned when the method was not allowed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Classifications on files'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/metadata/:scope/:template_key',
    describeRoute({
      operationId: 'get_files_id_metadata_id_id',
      summary: 'Get metadata instance on file',
      description:
        'Retrieves the instance of a metadata template that has been applied to a\nfile.',
      responses: {
        '201': {
          description:
            'An instance of the metadata template that includes\nadditional "key:value" pairs defined by the user or\nan application.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MetadataFullSchema)) },
          },
        },
        '400': {
          description: 'Returned when the request parameters are not valid.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returned if the metadata template specified\nwas not applied to this file or the user does not have access to the\nfile.\n\n* `instance_not_found` - The metadata template was not applied to the\nfile.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '405': {
          description: 'Returned when the method was not allowed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ view: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id/metadata/:scope/:template_key',
    describeRoute({
      operationId: 'put_files_id_metadata_id_id',
      summary: 'Update metadata instance on file',
      description:
        'Updates a piece of metadata on a file.\n\nThe metadata instance can only be updated if the template has already been\napplied to the file before. When editing metadata, only values that match\nthe metadata template schema will be accepted.\n\nThe update is applied atomically. If any errors occur during the\napplication of the operations, the metadata instance will not be changed.',
      responses: {
        '200': {
          description:
            'Returns the updated metadata template instance, with the\ncustom template data included.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MetadataFullSchema)) },
          },
        },
        '400': {
          description:
            'Returns an error when the request body is not valid.\n\n* `bad_request` - The request body format is not an array of valid JSON\nPatch objects.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '500': {
          description:
            'Returns an error in some edge cases when the request body is not a valid\narray of JSON Patch items.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
            value: Schema.optionalKey(MetadataInstanceValueSchema),
            from: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The location in the metadata JSON object to move or copy a value\nfrom. Required for `move` or `copy` operations and must be in the\nformat of a [JSON-Pointer](https://tools.ietf.org/html/rfc6901).',
                jsonSchemaExamples: ['/nextState'],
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
      operationId: 'post_files_id_metadata_id_id',
      summary: 'Create metadata instance on file',
      description:
        'Applies an instance of a metadata template to a file.\n\nIn most cases only values that are present in the metadata template\nwill be accepted, except for the `global.properties` template which accepts\nany key-value pair.',
      responses: {
        '201': {
          description:
            'Returns the instance of the template that was applied to the file,\nincluding the data that was applied to the template.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MetadataFullSchema)) },
          },
        },
        '400': {
          description:
            'Returns an error when the request body is not valid.\n\n* `schema_validation_failed` - The request body contains a value for\na field that either does not exist, or for which the value or type does\nnot match the expected field type. An example might be an unknown option\nfor an `enum` or `multiSelect` field.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MetadataErrorSchema)),
            },
          },
        },
        '404': {
          description:
            'Returns an error when the file or metadata template was not found.\n\n* `not_found` - The file could not be found, or the user does not have\naccess to the file.\n* `instance_tuple_not_found` - The metadata template was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '409': {
          description:
            'Returns an error when an instance of this metadata template is already\npresent on the file.\n\n* `tuple_already_exists` - An instance of the metadata template already\nexists on the file.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MetadataErrorSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
          Schema.Unknown.check(
            Schema.makeFilter((input) =>
              Schema.is(Schema.Unknown.annotate({ jsonSchemaExamples: ['Aaron Levie'] }))(input),
            ),
            Schema.makeFilter((input) =>
              Schema.is(
                Schema.Unknown.annotate({
                  description:
                    'A value for each of the fields that are present\non the metadata template.\nFor the `global.properties` template this can be\na list of zero or more fields,\nas this template allows for any generic key-value pairs \nto be stored stored in the template.\nFor a taxonomy field, the value should be a list of the node identifiers\nof the selected taxonomy nodes, since taxonomy fields support multi-select.\nIf a single select taxonomy field is being set, the list should contain a \nsingle node identifier.',
                }),
              )(input),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [{ name: 'Aaron Levie' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id/metadata/:scope/:template_key',
    describeRoute({
      operationId: 'delete_files_id_metadata_id_id',
      summary: 'Remove metadata instance from file',
      description: 'Deletes a piece of file metadata.',
      responses: {
        '204': {
          description: 'Returns an empty response when the metadata is\nsuccessfully deleted.',
        },
        '400': {
          description:
            'Returned when the request parameters are not valid. This may happen of the\n`scope` is not valid.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returns an error when the file does not have an instance of the metadata\ntemplate applied to it, or when the user does not have access to the\nfile.\n\n* `instance_not_found` - An instance of the metadata template with the\ngiven `scope` and `templateKey` was not found on this file.\n* `not_found` - The file was not found, or the user does not have access\nto the file.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '405': {
          description: 'Returned when the method was not allowed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
    '/files/:file_id/metadata/global/boxSkillsCards',
    describeRoute({
      operationId: 'get_files_id_metadata_global_boxSkillsCards',
      summary: 'List Box Skill cards on file',
      description: 'List the Box Skills metadata cards that are attached to a file.',
      responses: {
        '200': {
          description:
            'Returns all the metadata associated with a file.\n\nThis API does not support pagination and will therefore always return\nall of the metadata associated to the file.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SkillCardsMetadataSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Skills'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id/metadata/global/boxSkillsCards',
    describeRoute({
      operationId: 'put_files_id_metadata_global_boxSkillsCards',
      summary: 'Update Box Skill cards on file',
      description: 'Updates one or more Box Skills metadata cards to a file.',
      responses: {
        '200': {
          description:
            'Returns the updated metadata template, with the\ncustom template data included.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SkillCardsMetadataSchema)),
            },
          },
        },
        '404': {
          description: 'The requested file could not be found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
                description: 'The value will always be `replace`.',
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
              (() => {
                const M0 = SkillCardSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'The card to insert into the list of cards at the\nposition defined by `path`.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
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
      operationId: 'post_files_id_metadata_global_boxSkillsCards',
      summary: 'Create Box Skill cards on file',
      description: 'Applies one or more Box Skills metadata cards to a file.',
      responses: {
        '201': {
          description:
            'Returns the instance of the template that was applied to the file,\nincluding the data that was applied to the template.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SkillCardsMetadataSchema)),
            },
          },
        },
        '400': {
          description:
            'Returns an error when the request body is not valid.\n\n* `schema_validation_failed` - The request body contains a value for\na field that either does not exist, or for which the value or type does\nnot match the expected field type. An example might be an unknown option\nfor an `enum` or `multiSelect` field.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returns an error when the file or metadata template was not found.\n\n* `not_found` - The file could not be found, or the user does not have\naccess to the file.\n* `instance_tuple_not_found` - The metadata template was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '409': {
          description:
            'Returns an error when an instance of this metadata template is already\npresent on the file.\n\n* `tuple_already_exists` - An instance of them metadata template already\nexists on the file.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Skills'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cards: Schema.Array(SkillCardSchema).annotate({
            description: 'A list of Box Skill cards to apply to this file.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id/metadata/global/boxSkillsCards',
    describeRoute({
      operationId: 'delete_files_id_metadata_global_boxSkillsCards',
      summary: 'Remove Box Skill cards from file',
      description: 'Removes any Box Skills cards metadata from a file.',
      responses: {
        '204': {
          description: 'Returns an empty response when the cards are\nsuccessfully deleted.',
        },
        '404': {
          description:
            'Returns an error when the file does not have an instance of the Box Skill\ncards applied to it, or when the user does not have access to the file.\n\n* `instance_not_found` - An instance of the metadata template for Box\nSkill cards was not found on this file.\n* `not_found` - The file was not found, or the user does not have access\nto the file.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '405': {
          description: 'Returned when the method was not allowed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Skills'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/watermark',
    describeRoute({
      operationId: 'get_files_id_watermark',
      summary: 'Get watermark on file',
      description: 'Retrieve the watermark for a file.',
      responses: {
        '200': {
          description:
            'Returns an object containing information about the\nwatermark associated for to this file.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WatermarkSchema)) },
          },
        },
        '404': {
          description: 'Returns an error if the file does not have a watermark applied.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Watermarks (Files)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id/watermark',
    describeRoute({
      operationId: 'put_files_id_watermark',
      summary: 'Apply watermark to file',
      description: 'Applies or update a watermark on a file.',
      responses: {
        '200': {
          description: 'Returns an updated watermark if a watermark already\nexisted on this file.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WatermarkSchema)) },
          },
        },
        '201': {
          description: 'Returns a new watermark if no watermark existed on\nthis file yet.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WatermarkSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
          }).annotate({ description: 'The watermark to imprint on the file.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id/watermark',
    describeRoute({
      operationId: 'delete_files_id_watermark',
      summary: 'Remove watermark from file',
      description: 'Removes the watermark from a file.',
      responses: {
        '204': { description: 'Removes the watermark and returns an empty response.' },
        '404': {
          description: 'Returns an error if the file did not have\na watermark applied to it.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Watermarks (Files)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id#get_shared_link',
    describeRoute({
      operationId: 'get_files_id#get_shared_link',
      summary: 'Get shared link for file',
      description: 'Gets the information for a shared link on a file.',
      responses: {
        '200': {
          description:
            'Returns the base representation of a file with the\nadditional shared link information.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FileFullSchema)),
              examples: {
                default: {
                  value: {
                    id: '12345',
                    type: 'file',
                    etag: '1',
                    shared_link: {
                      url: 'https://app.box.com/s/kwio6b4ovt1264rnfbyqo1',
                      download_url: 'https://app.box.com/shared/static/kwio6b4ovt1264rnfbyqo1.pdf',
                      vanity_url: null,
                      vanity_name: null,
                      effective_access: 'open',
                      effective_permission: 'can_download',
                      is_password_enabled: false,
                      unshared_at: '2020-09-21T10:34:41-07:00',
                      download_count: 0,
                      preview_count: 0,
                      access: 'open',
                      permissions: { can_preview: true, can_download: true, can_edit: true },
                      one_time_passcode: { mode: 'none' },
                    },
                  },
                },
              },
            },
          },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returned if the file is not found, or the user does not\nhave access to the file.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '405': {
          description: 'Returned if the `file_id` is not in a recognized format.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Shared links (Files)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id#add_shared_link',
    describeRoute({
      operationId: 'put_files_id#add_shared_link',
      summary: 'Add shared link to file',
      description: 'Adds a shared link to a file.',
      responses: {
        '200': {
          description:
            'Returns the base representation of a file with a new shared\nlink attached.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FileFullSchema)),
              examples: {
                default: {
                  value: {
                    id: '12345',
                    type: 'file',
                    etag: '1',
                    shared_link: {
                      url: 'https://app.box.com/s/kwio6b4ovt1264rnfbyqo1',
                      download_url: 'https://app.box.com/shared/static/kwio6b4ovt1264rnfbyqo1.pdf',
                      vanity_url: null,
                      vanity_name: null,
                      effective_access: 'open',
                      effective_permission: 'can_download',
                      is_password_enabled: false,
                      unshared_at: '2020-09-21T10:34:41-07:00',
                      download_count: 0,
                      preview_count: 0,
                      access: 'open',
                      permissions: { can_preview: true, can_download: true, can_edit: true },
                      one_time_passcode: { mode: 'none' },
                    },
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Returned when there is an incorrect permission combination.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            'Returned if the user does not have all the permissions to complete the\nupdate.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returned if the file is not found, or the user does not\nhave access to the file.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '405': {
          description: 'Returned if the `file_id` is not in a recognized format.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '412': {
          description:
            'Returns an error when the `If-Match` header does not match\nthe current `etag` value of the file. This indicates that the file\nhas changed since it was last requested.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                  jsonSchemaExamples: ['do-n8t-use-this-Password'],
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
              permissions: Schema.optionalKey(
                Schema.Struct({
                  can_download: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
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
                  can_edit: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'If the shared link allows for editing of files.\nThis can only be set when `access` is set to\n`open` or `company`.\nThis value can only be `true` is `can_download` is\nalso `true`.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                }),
              ),
              one_time_passcode: Schema.optionalKey(
                (() => {
                  const M0 = SharedLinkOtpWritableSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'One-time-passcode (OTP) settings for the shared link.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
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
  .put(
    '/files/:file_id#update_shared_link',
    describeRoute({
      operationId: 'put_files_id#update_shared_link',
      summary: 'Update shared link on file',
      description: 'Updates a shared link on a file.',
      responses: {
        '200': {
          description:
            'Returns a basic representation of the file, with the updated shared\nlink attached.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FileFullSchema)),
              examples: {
                default: {
                  value: {
                    id: '12345',
                    type: 'file',
                    etag: '1',
                    shared_link: {
                      url: 'https://app.box.com/s/kwio6b4ovt1264rnfbyqo1',
                      download_url: 'https://app.box.com/shared/static/kwio6b4ovt1264rnfbyqo1.pdf',
                      vanity_url: null,
                      vanity_name: null,
                      effective_access: 'open',
                      effective_permission: 'can_download',
                      is_password_enabled: false,
                      unshared_at: '2020-09-21T10:34:41-07:00',
                      download_count: 0,
                      preview_count: 0,
                      access: 'open',
                      permissions: { can_preview: true, can_download: true, can_edit: true },
                      one_time_passcode: { mode: 'none' },
                    },
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Returned when there is an incorrect permission combination.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            'Returned if the user does not have all the permissions to complete the\nupdate.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returned if the file is not found, or the user does not\nhave access to the file.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '405': {
          description: 'Returned if the `file_id` is not in a recognized format.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '412': {
          description:
            'Returns an error when the `If-Match` header does not match\nthe current `etag` value of the file. This indicates that the file\nhas changed since it was last requested.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                  jsonSchemaExamples: ['do-n8t-use-this-Password'],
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
              permissions: Schema.optionalKey(
                Schema.Struct({
                  can_download: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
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
                  can_edit: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'If the shared link allows for editing of files.\nThis can only be set when `access` is set to\n`open` or `company`.\nThis value can only be `true` is `can_download` is\nalso `true`.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                }),
              ),
              one_time_passcode: Schema.optionalKey(
                (() => {
                  const M0 = SharedLinkOtpWritableSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'One-time-passcode (OTP) settings for the shared link.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'The settings for the shared link to update.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:file_id#remove_shared_link',
    describeRoute({
      operationId: 'put_files_id#remove_shared_link',
      summary: 'Remove shared link from file',
      description: 'Removes a shared link from a file.',
      responses: {
        '200': {
          description: 'Returns a basic representation of a file, with the shared link removed.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FileFullSchema)),
              examples: {
                default: { value: { id: '12345', type: 'file', etag: '1', shared_link: null } },
              },
            },
          },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            'Returned if the user does not have all the permissions to complete the\nupdate.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returned if the file is not found, or the user does not\nhave access to the file.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '405': {
          description: 'Returned if the `file_id` is not in a recognized format.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '412': {
          description:
            'Returns an error when the `If-Match` header does not match\nthe current `etag` value of the file. This indicates that the file\nhas changed since it was last requested.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
