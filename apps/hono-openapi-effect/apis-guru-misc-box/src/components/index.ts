import { Effect, Schema, SchemaTransformation } from 'effect'

export const FileBaseSchema = Schema.Struct({
  etag: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
      jsonSchemaExamples: ['1'],
    }),
  ),
  id: Schema.String.annotate({
    description:
      'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
    jsonSchemaExamples: ['12345'],
  }),
  type: Schema.Literal('file').annotate({ description: '`file`', jsonSchemaExamples: ['file'] }),
})
  .annotate({
    description:
      'The bare basic representation of a file, the minimal\namount of fields returned when using the `fields` query\nparameter.',
  })
  .annotate({ identifier: 'File--Base' })

export type FileBase = Schema.Schema.Type<typeof FileBaseSchema>

export const FileVersionBaseSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier that represent a file version.',
    jsonSchemaExamples: ['12345'],
  }),
  type: Schema.Literal('file_version').annotate({
    description: '`file_version`',
    jsonSchemaExamples: ['file_version'],
  }),
})
  .annotate({
    description:
      'The bare basic representation of a file version, the minimal\namount of fields returned when using the `fields` query\nparameter.',
  })
  .annotate({ identifier: 'FileVersion--Base' })

export type FileVersionBase = Schema.Schema.Type<typeof FileVersionBaseSchema>

export const FileVersionMiniSchema = (() => {
  const M0 = FileVersionBaseSchema
  const M1 = Schema.Struct({
    sha1: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The SHA1 hash of this version of the file.',
        jsonSchemaExamples: ['134b65991ed521fcfe4724b7d814ab8ded5185dc'],
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    description:
      'A mini representation of a file version, used when\nnested within another resource.',
  })
  .annotate({ identifier: 'FileVersion--Mini' })

export type FileVersionMini = Schema.Schema.Type<typeof FileVersionMiniSchema>

export const FileMiniSchema = (() => {
  const M0 = FileBaseSchema
  const M1 = Schema.Struct({
    file_version: Schema.optionalKey(
      (() => {
        const M0 = FileVersionMiniSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The information about the current version of the file.',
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the file',
        jsonSchemaExamples: ['Contract.pdf'],
      }),
    ),
    sequence_id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
        jsonSchemaExamples: ['3'],
      }).check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
    ),
    sha1: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
        jsonSchemaExamples: ['85136C79CBF9FE36BB9D05D0639C70C265C18D37'],
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    description: 'A mini representation of a file, used when\nnested under another resource.',
  })
  .annotate({ identifier: 'File--Mini' })

export type FileMini = Schema.Schema.Type<typeof FileMiniSchema>

export const FileScopeSchema = Schema.Struct({
  object: Schema.optionalKey(
    (() => {
      const M0 = FileMiniSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The file for which the file can be accessed',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  scope: Schema.optionalKey(
    Schema.Literals([
      'annotation_edit',
      'annotation_view_all',
      'annotation_view_self',
      'base_explorer',
      'base_picker',
      'base_preview',
      'base_upload',
      'item_delete',
      'item_download',
      'item_preview',
      'item_rename',
      'item_share',
    ]).annotate({
      description: 'The file scopes for the file access',
      jsonSchemaExamples: ['item_download'],
    }),
  ),
})
  .annotate({
    description: 'A relation between a file and the scopes for which the file can be accessed',
  })
  .annotate({ identifier: 'FileScope' })

export type FileScope = Schema.Schema.Type<typeof FileScopeSchema>

export const AccessTokenSchema = Schema.Struct({
  access_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The requested access token.',
      jsonSchemaExamples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
    }),
  ),
  expires_in: Schema.optionalKey(
    Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The time in seconds in seconds by which this token will expire.',
        jsonSchemaExamples: [3600],
      }),
  ),
  issued_token_type: Schema.optionalKey(
    Schema.Literal('urn:ietf:params:oauth:token-type:access_token').annotate({
      description:
        'The type of downscoped access token returned. This is only\nreturned if an access token has been downscoped.',
      jsonSchemaExamples: ['urn:ietf:params:oauth:token-type:access_token'],
    }),
  ),
  refresh_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The refresh token for this access token, which can be used\nto request a new access token when the current one expires.',
      jsonSchemaExamples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
    }),
  ),
  restricted_to: Schema.optionalKey(
    Schema.Array(FileScopeSchema).annotate({
      description:
        'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
    }),
  ),
  token_type: Schema.optionalKey(
    Schema.Literal('bearer').annotate({
      description: 'The type of access token returned.',
      jsonSchemaExamples: ['bearer'],
    }),
  ),
})
  .annotate({ description: 'A token that can be used to make authenticated API calls.' })
  .annotate({ identifier: 'AccessToken' })

export type AccessToken = Schema.Schema.Type<typeof AccessTokenSchema>

export const ClassificationSchema = Schema.Struct({
  $canEdit: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether an end user can change the classification.',
      jsonSchemaExamples: [true],
    }),
  ),
  $parent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier of the item that this metadata instance\nhas been attached to. This combines the `type` and the `id`\nof the parent in the form `{type}_{id}`.',
      jsonSchemaExamples: ['folder_59449484661,'],
    }),
  ),
  $scope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The scope of the enterprise that this classification has been\napplied for.\n\nThis will be in the format `enterprise_{enterprise_id}`.',
      jsonSchemaExamples: ['enterprise_27335'],
    }),
  ),
  $template: Schema.optionalKey(
    Schema.Literal('securityClassification-6VMVochwUWo').annotate({
      description: '`securityClassification-6VMVochwUWo`',
      jsonSchemaExamples: ['securityClassification-6VMVochwUWo'],
    }),
  ),
  $type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique ID of this classification instance. This will be include\nthe name of the classification template and a unique ID.',
      jsonSchemaExamples: [
        'securityClassification-6VMVochwUWo-fd31537a-0f95-4d86-9f2b-5974a29978f8',
      ],
    }),
  ),
  $typeVersion: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The version of the metadata template. This version starts at 0 and\nincreases every time the template is updated. This is mostly for internal\nuse.',
      jsonSchemaExamples: [5],
    }),
  ),
  $version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The version of the metadata instance. This version starts at 0 and\nincreases every time a classification is updated.',
      jsonSchemaExamples: [1],
    }),
  ),
  Box__Security__Classification__Key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the classification applied to the item.',
      jsonSchemaExamples: ['Sensitive'],
    }),
  ),
})
  .annotate({
    description:
      'An instance of the classification metadata template, containing\nthe classification applied to the file or folder.\n\nTo get more details about the classification applied to an item,\nrequest the classification metadata template.',
  })
  .annotate({ identifier: 'Classification' })

export type Classification = Schema.Schema.Type<typeof ClassificationSchema>

export const ClassificationTemplateSchema = Schema.Struct({
  copyInstanceOnItemCopy: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Classifications are always copied along when the file or folder is\ncopied.',
      jsonSchemaExamples: [true],
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.Literal('Classification').annotate({
      description: 'The name of this template as shown in web and mobile interfaces.',
      jsonSchemaExamples: ['Classification'],
    }),
  ),
  fields: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        displayName: Schema.optionalKey(
          Schema.Literal('Classification').annotate({
            description: '`Classification`',
            jsonSchemaExamples: ['Classification'],
          }),
        ),
        hidden: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Classifications are always visible to web and mobile users.',
            jsonSchemaExamples: [false],
          }),
        ),
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The unique ID of the field.',
            jsonSchemaExamples: ['822227e0-47a5-921b-88a8-494760b2e6d2'],
          }),
        ),
        key: Schema.optionalKey(
          Schema.Literal('Box__Security__Classification__Key').annotate({
            description: '`Box__Security__Classification__Key`',
            jsonSchemaExamples: ['Box__Security__Classification__Key'],
          }),
        ),
        options: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The unique ID of this classification.',
                  jsonSchemaExamples: ['46aea176-3483-4431-856c-6b5b13d1cc50'],
                }),
              ),
              key: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The display name and key for this classification.',
                  jsonSchemaExamples: ['Sensitive'],
                }),
              ),
              staticConfig: Schema.optionalKey(
                Schema.Struct({
                  classification: Schema.optionalKey(
                    Schema.Struct({
                      classificationDefinition: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'A longer description of the classification.',
                          jsonSchemaExamples: ['Sensitive information'],
                        }),
                      ),
                      colorID: Schema.optionalKey(
                        Schema.Number.annotate({
                          description:
                            'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow\n* `1`: Orange\n* `2`: Watermelon red\n* `3`: Purple rain\n* `4`: Light blue\n* `5`: Dark blue\n* `6`: Light green\n* `7`: Gray',
                          jsonSchemaExamples: [4],
                        }),
                      ),
                    }).annotate({
                      description:
                        'Additional information about the classification.\n\nThis is not an exclusive list of properties, and\nmore object fields might be returned. These fields\nare used for internal Box Shield and Box Governance\npurposes and no additional value must be derived from\nthese fields.',
                    }),
                  ),
                }).annotate({ description: 'Additional information about the classification.' }),
              ),
            }).annotate({ description: 'A single classification available in this enterprise.' }),
          )
            .check(Schema.isMinLength(1))
            .annotate({ description: 'A list of classifications available in this enterprise.' }),
        ),
        type: Schema.optionalKey(
          Schema.Literal('enum').annotate({ description: '`enum`', jsonSchemaExamples: ['enum'] }),
        ),
      }).annotate({
        description: 'The metadata template field that represents the available\nclassifications.',
      }),
    )
      .check(Schema.isBetweenLength(1, 1))
      .annotate({
        description:
          'A list of fields for this classification template. This includes\nonly one field, the `Box__Security__Classification__Key`, which defines\nthe different classifications available in this enterprise.',
      }),
  ),
  hidden: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'This template is always available in web and mobile interfaces.',
      jsonSchemaExamples: [false],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the classification template.',
      jsonSchemaExamples: ['58063d82-4128-7b43-bba9-92f706befcdf'],
    }),
  ),
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The scope of the classification template. This is in the format\n`enterprise_{id}` where the `id` is the enterprise ID.',
      jsonSchemaExamples: ['enterprise_123456'],
    }),
  ),
  templateKey: Schema.optionalKey(
    Schema.Literal('securityClassification-6VMVochwUWo').annotate({
      description: '`securityClassification-6VMVochwUWo`',
      jsonSchemaExamples: ['securityClassification-6VMVochwUWo'],
    }),
  ),
  type: Schema.Literal('metadata_template').annotate({
    description: '`metadata_template`',
    jsonSchemaExamples: ['metadata_template'],
  }),
})
  .annotate({
    description:
      'A metadata template that holds the security classifications\ndefined by an enterprise.',
  })
  .annotate({ identifier: 'ClassificationTemplate' })

export type ClassificationTemplate = Schema.Schema.Type<typeof ClassificationTemplateSchema>

export const ClientErrorSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Literals([
      'created',
      'accepted',
      'no_content',
      'redirect',
      'not_modified',
      'bad_request',
      'unauthorized',
      'forbidden',
      'not_found',
      'method_not_allowed',
      'conflict',
      'precondition_failed',
      'too_many_requests',
      'internal_server_error',
      'unavailable',
      'item_name_invalid',
      'insufficient_scope',
    ]).annotate({
      description: 'A Box-specific error code',
      jsonSchemaExamples: ['item_name_invalid'],
    }),
  ),
  context_info: Schema.optionalKey(
    Schema.Struct({
      message: Schema.optionalKey(
        Schema.String.annotate({
          description: 'More details on the error.',
          jsonSchemaExamples: ['Something went wrong.'],
        }),
      ),
    }).annotate({
      description:
        'A free-form object that contains additional context\nabout the error. The possible fields are defined on\na per-endpoint basis. `message` is only one example.',
    }),
  ),
  help_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL that links to more information about why this error occurred.',
      jsonSchemaExamples: [
        'https://developer.box.com/guides/api-calls/permissions-and-errors/common-errors/',
      ],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A short message describing the error.',
      jsonSchemaExamples: ['Method Not Allowed'],
    }),
  ),
  request_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique identifier for this response, which can be used\nwhen contacting Box support.',
      jsonSchemaExamples: ['abcdef123456'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The HTTP status of the response.',
      jsonSchemaExamples: [400],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('error').annotate({ description: '`error`', jsonSchemaExamples: ['error'] }),
  ),
})
  .annotate({ description: 'A generic error' })
  .annotate({ identifier: 'ClientError' })

export type ClientError = Schema.Schema.Type<typeof ClientErrorSchema>

export const TermsOfServiceBaseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this terms of service.',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('terms_of_service').annotate({
      description: '`terms_of_service`',
      jsonSchemaExamples: ['terms_of_service'],
    }),
  ),
})
  .annotate({
    description: 'The root-level record that is supposed to represent a\nsingle Terms of Service.',
  })
  .annotate({ identifier: 'TermsOfService--Base' })

export type TermsOfServiceBase = Schema.Schema.Type<typeof TermsOfServiceBaseSchema>

export const UserBaseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this user',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  type: Schema.Literal('user').annotate({ description: '`user`', jsonSchemaExamples: ['user'] }),
})
  .annotate({
    description: 'A mini representation of a user, used when\nnested within another resource.',
  })
  .annotate({ identifier: 'User--Base' })

export type UserBase = Schema.Schema.Type<typeof UserBaseSchema>

export const UserMiniSchema = (() => {
  const M0 = UserBaseSchema
  const M1 = Schema.Struct({
    login: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({
        description: 'The primary email address of this user',
        jsonSchemaExamples: ['ceo@example.com'],
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({
        description: 'The display name of this user',
        jsonSchemaExamples: ['Aaron Levie'],
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    description:
      'A mini representation of a user, as can be returned when nested within other\nresources.',
  })
  .annotate({ identifier: 'User--Mini' })

export type UserMini = Schema.Schema.Type<typeof UserMiniSchema>

export const FolderBaseSchema = Schema.Struct({
  etag: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
      jsonSchemaExamples: ['1'],
    }),
  ),
  id: Schema.String.annotate({
    description:
      'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
    jsonSchemaExamples: ['12345'],
  }),
  type: Schema.Literal('folder').annotate({
    description: '`folder`',
    jsonSchemaExamples: ['folder'],
  }),
})
  .annotate({
    description:
      'The bare basic representation of a folder, the minimal\namount of fields returned when using the `fields` query\nparameter.',
  })
  .annotate({ identifier: 'Folder--Base' })

export type FolderBase = Schema.Schema.Type<typeof FolderBaseSchema>

export const FolderMiniSchema = (() => {
  const M0 = FolderBaseSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the folder.',
        jsonSchemaExamples: ['Contracts'],
      }),
    ),
    sequence_id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
        jsonSchemaExamples: ['3'],
      }).check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    description:
      'A mini representation of a file version, used when\nnested under another resource.',
  })
  .annotate({ identifier: 'Folder--Mini' })

export type FolderMini = Schema.Schema.Type<typeof FolderMiniSchema>

export const FileSchema = (() => {
  const M0 = FileMiniSchema
  const M1 = Schema.Struct({
    content_created_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    content_modified_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The date and time when the file was created on Box.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    created_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({ description: 'The user who created this file' })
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({
        description: 'The optional description of this file',
        jsonSchemaExamples: ['Contract for Q1 renewal'],
      }),
    ),
    item_status: Schema.optionalKey(
      Schema.Literals(['active', 'trashed', 'deleted']).annotate({
        description:
          'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
        jsonSchemaExamples: ['active'],
      }),
    ),
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The date and time when the file was last updated on Box.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    modified_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({ description: 'The user who last modified this file' })
        const M2 = Schema.Unknown
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
                Schema.decodeUnknownEffect(M2)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    owned_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({ description: 'The user who owns this file' })
        const M2 = Schema.Unknown
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
                Schema.decodeUnknownEffect(M2)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    parent: Schema.optionalKey(
      Schema.NullOr(
        (() => {
          const M0 = FolderMiniSchema
          const M1 = Schema.Unknown.annotate({
            description: 'The folder that this file is located within.',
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
    ),
    path_collection: Schema.optionalKey(
      Schema.Struct({
        entries: Schema.Array(FolderMiniSchema).annotate({
          description: 'The parent folders for this item',
        }),
        total_count: Schema.Union([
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
            description: 'The number of folders in this list.',
            jsonSchemaExamples: [1],
          }),
      })
        .annotate({ description: 'A list of parent folders for an item.' })
        .check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Unknown.annotate({
                description:
                  'The tree of folders that this file is contained in,\nstarting at the root.',
              }),
            )(input),
          ),
          Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input)),
        ),
    ),
    purged_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The time at which this file is expected to be purged\nfrom the trash.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    shared_link: Schema.optionalKey(
      Schema.NullOr(
        Schema.StructWithRest(
          Schema.Struct({
            access: Schema.optionalKey(
              Schema.Literals(['open', 'company', 'collaborators']).annotate({
                description:
                  'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
                jsonSchemaExamples: ['open'],
              }),
            ),
            download_count: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of times this item has been downloaded.',
              jsonSchemaExamples: [3],
            }),
            download_url: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ).annotate({
                description:
                  'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
                jsonSchemaExamples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
              }),
            ),
            effective_access: Schema.Literals(['open', 'company', 'collaborators']).annotate({
              description:
                'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
              jsonSchemaExamples: ['company'],
            }),
            effective_permission: Schema.Literals([
              'can_edit',
              'can_download',
              'can_preview',
              'no_access',
            ]).annotate({
              description:
                'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
              jsonSchemaExamples: ['can_download'],
            }),
            is_password_enabled: Schema.Boolean.annotate({
              description: 'Defines if the shared link requires a password to access the item.',
              jsonSchemaExamples: [true],
            }),
            permissions: Schema.optionalKey(
              Schema.Struct({
                can_download: Schema.Boolean.annotate({
                  description:
                    'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
                  jsonSchemaExamples: [true],
                }),
                can_edit: Schema.Boolean.annotate({
                  description:
                    'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
                  jsonSchemaExamples: [false],
                }),
                can_preview: Schema.Boolean.annotate({
                  description:
                    'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
                  jsonSchemaExamples: [true],
                }),
              }).annotate({
                description:
                  'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
              }),
            ),
            preview_count: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of times this item has been previewed.',
              jsonSchemaExamples: [3],
            }),
            unshared_at: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({
                description:
                  'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
                jsonSchemaExamples: ['2018-04-13T13:53:23-07:00'],
              }),
            ),
            url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
              jsonSchemaExamples: ['https://www.box.com/s/vspke7y05sb214wjokpk'],
            }),
            vanity_name: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The custom name of a shared link, as used in the `vanity_url` field.',
                jsonSchemaExamples: ['my_url'],
              }),
            ),
            vanity_url: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ).annotate({
                description:
                  'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
                jsonSchemaExamples: ['https://acme.app.box.com/v/my_url/'],
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(Schema.makeFilter((input) => ['accessed'].every((key) => key in input)))
          .annotate({
            description:
              'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
          })
          .check(
            Schema.makeFilter((input) =>
              Schema.is(
                Schema.Unknown.annotate({
                  description:
                    'The shared link for this file. This will be\n`null` if no shared link has been created for this\nfile.',
                }),
              )(input),
            ),
          ),
      ),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
        jsonSchemaExamples: [629644],
      }),
    ),
    trashed_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The time at which this file was put in the trash.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    description:
      'A standard representation of a file, as returned from any\nfile API endpoints by default',
  })
  .annotate({ identifier: 'File' })

export type File = Schema.Schema.Type<typeof FileSchema>

export const WebLinkBaseSchema = Schema.Struct({
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The entity tag of this web link. Used with `If-Match`\nheaders.',
      jsonSchemaExamples: ['1'],
    }),
  ),
  id: Schema.String.annotate({
    description: 'The unique identifier for this web link',
    jsonSchemaExamples: ['11446498'],
  }),
  type: Schema.Literal('web_link').annotate({
    description: '`web_link`',
    jsonSchemaExamples: ['web_link'],
  }),
})
  .annotate({
    description:
      'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
  })
  .annotate({ identifier: 'WebLink--Base' })

export type WebLinkBase = Schema.Schema.Type<typeof WebLinkBaseSchema>

export const WebLinkMiniSchema = (() => {
  const M0 = WebLinkBaseSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the web link',
        jsonSchemaExamples: ['My Bookmark'],
      }),
    ),
    sequence_id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
        jsonSchemaExamples: ['3'],
      }).check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
    ),
    url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The URL this web link points to',
        jsonSchemaExamples: ['https://www.example.com/example/1234'],
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    description:
      'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
  })
  .annotate({ identifier: 'WebLink--Mini' })

export type WebLinkMini = Schema.Schema.Type<typeof WebLinkMiniSchema>

export const ItemsSchema = Schema.Struct({
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    offset: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [2000],
        }),
    ),
    order: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          by: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The field to order by',
              jsonSchemaExamples: ['type'],
            }),
          ),
          direction: Schema.optionalKey(
            Schema.Literals(['ASC', 'DESC']).annotate({
              description: 'The direction to order by, either ascending or descending',
              jsonSchemaExamples: ['ASC'],
            }),
          ),
        }).annotate({ description: 'The order in which a pagination is ordered' }),
      ).annotate({
        description:
          'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      }),
    ),
    total_count: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [5000],
        }),
    ),
  }).annotate({ description: 'The part of an API response that describes pagination' }).fields,
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(Schema.Union([FileMiniSchema, FolderMiniSchema, WebLinkMiniSchema])).annotate({
        description: 'The items in this collection.',
      }),
    ),
  }).fields,
})
  .annotate({
    description: 'A list of files, folders, and web links in\ntheir mini representation.',
  })
  .annotate({ identifier: 'Items' })

export type Items = Schema.Schema.Type<typeof ItemsSchema>

export const FolderSchema = (() => {
  const M0 = FolderMiniSchema
  const M1 = Schema.Struct({
    content_created_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The date and time at which this folder was originally\ncreated.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    content_modified_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The date and time at which this folder was last updated.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    created_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({ description: 'The user who created this folder' })
        const M2 = Schema.Unknown
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
                Schema.decodeUnknownEffect(M2)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      )
        .annotate({
          description: 'The optional description of this folder',
          jsonSchemaExamples: ['Legal contracts for the new ACME deal'],
        })
        .check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
    ),
    folder_upload_email: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          access: Schema.optionalKey(
            Schema.Literals(['open', 'collaborators']).annotate({
              description:
                'When this parameter has been set, users can email files\nto the email address that has been automatically\ncreated for this folder.\n\nTo create an email address, set this property either when\ncreating or updating the folder.\n\nWhen set to `collaborators`, only emails from registered email\naddresses for collaborators will be accepted. This includes\nany email aliases a user might have registered.\n\nWhen set to `open` it will accept emails from any email\naddress.',
              jsonSchemaExamples: ['open'],
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description: 'The optional upload email address for this folder.',
              jsonSchemaExamples: ['upload.Contracts.asd7asd@u.box.com'],
            }),
          ),
        }),
      ),
    ),
    item_collection: Schema.optionalKey(
      (() => {
        const M0 = ItemsSchema
        const M1 = Schema.Unknown.annotate({
          description:
            "A page of the items that are in the folder.\n\nThis field can only be requested when querying a folder's\ninformation, not when querying a folder's items.",
        })
        const M2 = Schema.Unknown
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
                Schema.decodeUnknownEffect(M2)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    item_status: Schema.optionalKey(
      Schema.Literals(['active', 'trashed', 'deleted']).annotate({
        description:
          'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
        jsonSchemaExamples: ['active'],
      }),
    ),
    modified_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    modified_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The user who last modified this folder.',
        })
        const M2 = Schema.Unknown
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
                Schema.decodeUnknownEffect(M2)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    owned_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({ description: 'The user who owns this folder.' })
        const M2 = Schema.Unknown
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
                Schema.decodeUnknownEffect(M2)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    parent: Schema.optionalKey(
      Schema.NullOr(
        (() => {
          const M0 = FolderMiniSchema
          const M1 = Schema.Unknown.annotate({
            description:
              'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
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
    ),
    path_collection: Schema.optionalKey(
      Schema.Struct({
        entries: Schema.Array(FolderMiniSchema).annotate({
          description: 'The parent folders for this item',
        }),
        total_count: Schema.Union([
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
            description: 'The number of folders in this list.',
            jsonSchemaExamples: [1],
          }),
      })
        .annotate({ description: 'A list of parent folders for an item.' })
        .check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Unknown.annotate({
                description:
                  'The tree of folders that this folder is contained in,\nstarting at the root.',
              }),
            )(input),
          ),
          Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input)),
        ),
    ),
    purged_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The time at which this folder is expected to be purged\nfrom the trash.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    shared_link: Schema.optionalKey(
      Schema.NullOr(
        Schema.StructWithRest(
          Schema.Struct({
            access: Schema.optionalKey(
              Schema.Literals(['open', 'company', 'collaborators']).annotate({
                description:
                  'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
                jsonSchemaExamples: ['open'],
              }),
            ),
            download_count: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of times this item has been downloaded.',
              jsonSchemaExamples: [3],
            }),
            download_url: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ).annotate({
                description:
                  'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
                jsonSchemaExamples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
              }),
            ),
            effective_access: Schema.Literals(['open', 'company', 'collaborators']).annotate({
              description:
                'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
              jsonSchemaExamples: ['company'],
            }),
            effective_permission: Schema.Literals([
              'can_edit',
              'can_download',
              'can_preview',
              'no_access',
            ]).annotate({
              description:
                'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
              jsonSchemaExamples: ['can_download'],
            }),
            is_password_enabled: Schema.Boolean.annotate({
              description: 'Defines if the shared link requires a password to access the item.',
              jsonSchemaExamples: [true],
            }),
            permissions: Schema.optionalKey(
              Schema.Struct({
                can_download: Schema.Boolean.annotate({
                  description:
                    'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
                  jsonSchemaExamples: [true],
                }),
                can_edit: Schema.Boolean.annotate({
                  description:
                    'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
                  jsonSchemaExamples: [false],
                }),
                can_preview: Schema.Boolean.annotate({
                  description:
                    'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
                  jsonSchemaExamples: [true],
                }),
              }).annotate({
                description:
                  'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
              }),
            ),
            preview_count: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of times this item has been previewed.',
              jsonSchemaExamples: [3],
            }),
            unshared_at: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({
                description:
                  'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
                jsonSchemaExamples: ['2018-04-13T13:53:23-07:00'],
              }),
            ),
            url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
              jsonSchemaExamples: ['https://www.box.com/s/vspke7y05sb214wjokpk'],
            }),
            vanity_name: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The custom name of a shared link, as used in the `vanity_url` field.',
                jsonSchemaExamples: ['my_url'],
              }),
            ),
            vanity_url: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ).annotate({
                description:
                  'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
                jsonSchemaExamples: ['https://acme.app.box.com/v/my_url/'],
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(Schema.makeFilter((input) => ['accessed'].every((key) => key in input)))
          .annotate({
            description:
              'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
          })
          .check(
            Schema.makeFilter((input) =>
              Schema.is(
                Schema.Unknown.annotate({
                  description:
                    'The shared link for this folder. This will be\n`null` if no shared link has been created for this\nfolder.',
                }),
              )(input),
            ),
          ),
      ),
    ),
    size: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The folder size in bytes.\n\nBe careful parsing this integer as its\nvalue can get very large.',
          jsonSchemaExamples: [629644],
        }),
    ),
    trashed_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The time at which this folder was put in the trash.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    description:
      'A standard representation of a folder, as returned from any\nfolder API endpoints by default',
  })
  .annotate({ identifier: 'Folder' })

export type Folder = Schema.Schema.Type<typeof FolderSchema>

export const WebLinkSchema = (() => {
  const M0 = WebLinkMiniSchema
  const M1 = Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When this file was created on Box’s servers.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    created_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({ description: 'The user who created this web link' })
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The description accompanying the web link. This is\nvisible within the Box web application.',
        jsonSchemaExamples: ['Example page'],
      }),
    ),
    item_status: Schema.optionalKey(
      Schema.Literals(['active', 'trashed', 'deleted']).annotate({
        description:
          'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted',
        jsonSchemaExamples: ['active'],
      }),
    ),
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When this file was last updated on the Box\nservers.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    modified_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The user who last modified this web link',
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    owned_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({ description: 'The user who owns this web link' })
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    parent: Schema.optionalKey(
      (() => {
        const M0 = FolderMiniSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The parent object the web link belongs to',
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    path_collection: Schema.optionalKey(
      Schema.Struct({
        entries: Schema.Array(FolderMiniSchema).annotate({
          description: 'The parent folders for this item',
        }),
        total_count: Schema.Union([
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
            description: 'The number of folders in this list.',
            jsonSchemaExamples: [1],
          }),
      })
        .annotate({ description: 'A list of parent folders for an item.' })
        .check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Unknown.annotate({
                description:
                  'The tree of folders that this web link is contained in,\nstarting at the root.',
              }),
            )(input),
          ),
          Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input)),
        ),
    ),
    purged_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'When this file will be permanently deleted.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    shared_link: Schema.optionalKey(
      Schema.NullOr(
        Schema.StructWithRest(
          Schema.Struct({
            access: Schema.optionalKey(
              Schema.Literals(['open', 'company', 'collaborators']).annotate({
                description:
                  'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
                jsonSchemaExamples: ['open'],
              }),
            ),
            download_count: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of times this item has been downloaded.',
              jsonSchemaExamples: [3],
            }),
            download_url: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ).annotate({
                description:
                  'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
                jsonSchemaExamples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
              }),
            ),
            effective_access: Schema.Literals(['open', 'company', 'collaborators']).annotate({
              description:
                'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
              jsonSchemaExamples: ['company'],
            }),
            effective_permission: Schema.Literals([
              'can_edit',
              'can_download',
              'can_preview',
              'no_access',
            ]).annotate({
              description:
                'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
              jsonSchemaExamples: ['can_download'],
            }),
            is_password_enabled: Schema.Boolean.annotate({
              description: 'Defines if the shared link requires a password to access the item.',
              jsonSchemaExamples: [true],
            }),
            permissions: Schema.optionalKey(
              Schema.Struct({
                can_download: Schema.Boolean.annotate({
                  description:
                    'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
                  jsonSchemaExamples: [true],
                }),
                can_edit: Schema.Boolean.annotate({
                  description:
                    'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
                  jsonSchemaExamples: [false],
                }),
                can_preview: Schema.Boolean.annotate({
                  description:
                    'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
                  jsonSchemaExamples: [true],
                }),
              }).annotate({
                description:
                  'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
              }),
            ),
            preview_count: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of times this item has been previewed.',
              jsonSchemaExamples: [3],
            }),
            unshared_at: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({
                description:
                  'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
                jsonSchemaExamples: ['2018-04-13T13:53:23-07:00'],
              }),
            ),
            url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
              jsonSchemaExamples: ['https://www.box.com/s/vspke7y05sb214wjokpk'],
            }),
            vanity_name: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The custom name of a shared link, as used in the `vanity_url` field.',
                jsonSchemaExamples: ['my_url'],
              }),
            ),
            vanity_url: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ).annotate({
                description:
                  'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
                jsonSchemaExamples: ['https://acme.app.box.com/v/my_url/'],
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(Schema.makeFilter((input) => ['accessed'].every((key) => key in input)))
          .annotate({
            description:
              'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
          })
          .check(
            Schema.makeFilter((input) =>
              Schema.is(
                Schema.Unknown.annotate({
                  description:
                    'The shared link object for this item. Will be\n`null` if no shared link has been created.',
                }),
              )(input),
            ),
          ),
      ),
    ),
    trashed_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'When this file was moved to the trash.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    description:
      'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
  })
  .annotate({ identifier: 'WebLink' })

export type WebLink = Schema.Schema.Type<typeof WebLinkSchema>

export const CollaborationSchema = Schema.Struct({
  acceptance_requirements_status: Schema.optionalKey(
    Schema.Struct({
      strong_password_requirement: Schema.optionalKey(
        Schema.Struct({
          enterprise_has_strong_password_required_for_external_users: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not the enterprise that owns the content requires\na strong password to collaborate on the content.',
              jsonSchemaExamples: [true],
            }),
          ),
          user_has_strong_password: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether or not the user has a strong password set for their\naccount. The field is `null` when a strong password is not\nrequired.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
      terms_of_service_requirement: Schema.optionalKey(
        Schema.Struct({
          is_accepted: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether or not the terms of service have been accepted.  The\nfield is `null` when there is no terms of service required.',
              jsonSchemaExamples: [true],
            }),
          ),
          terms_of_service: Schema.optionalKey(
            (() => {
              const M0 = TermsOfServiceBaseSchema
              const M1 = Schema.Unknown.annotate({
                description:
                  'The terms of service that must be accepted before the\ncollaboration can be accepted. The field is `null` when\nthere is no terms of service required.',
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
        }),
      ),
      two_factor_authentication_requirement: Schema.optionalKey(
        Schema.Struct({
          enterprise_has_two_factor_auth_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not the enterprise that owns the content requires\ntwo-factor authentication to be enabled in order to\ncollaborate on the content.',
              jsonSchemaExamples: [true],
            }),
          ),
          user_has_two_factor_authentication_enabled: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether or not the user has two-factor authentication\nenabled. The field is `null` when two-factor\nauthentication is not required.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    }),
  ),
  accessible_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The user or group that is granted access',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  acknowledged_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'When the `status` of the collaboration object changed to\n`accepted` or `rejected`',
      jsonSchemaExamples: ['2012-12-12T10:55:20-08:00'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the collaboration object was created',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  created_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The user who created the collaboration object',
      })
      const M2 = Schema.Unknown.annotate({
        jsonSchemaExamples: [
          [
            { id: 33224412 },
            { type: 'user' },
            { login: 'dylan@example.com' },
            { name: 'Dylan Smith' },
          ],
        ],
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  expires_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'When the collaboration will expire, or `null` if no expiration\ndate is set.',
      jsonSchemaExamples: ['2012-12-26T10:53:43-08:00'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this collaboration.',
      jsonSchemaExamples: ['12345678'],
    }),
  ),
  invite_email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The email address used to invite an unregistered collaborator, if\nthey are not a registered user.',
      jsonSchemaExamples: ['john@example.com'],
    }),
  ),
  item: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([FileSchema, FolderSchema, WebLinkSchema]).check(
        Schema.makeFilter((input) =>
          Schema.is(
            Schema.Unknown.annotate({
              description:
                'The file or folder to which access is granted. The field is\n`null` when the collaboration `status` is `pending`.',
            }),
          )(input),
        ),
      ),
    ),
  ),
  modified_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the collaboration object was last modified',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  role: Schema.optionalKey(
    Schema.Literals([
      'editor',
      'viewer',
      'previewer',
      'uploader',
      'previewer uploader',
      'viewer uploader',
      'co-owner',
      'owner',
    ]).annotate({ description: 'The level of access granted.', jsonSchemaExamples: ['editor'] }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['accepted', 'pending', 'rejected']).annotate({
      description: 'The status of the collaboration invitation.',
      jsonSchemaExamples: ['accepted'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('collaboration').annotate({
      description: '`collaboration`',
      jsonSchemaExamples: ['collaboration'],
    }),
  ),
})
  .annotate({
    description:
      'Collaborations define access permissions for users and groups to files and\nfolders, similar to access control lists. A collaboration object grants a\nuser or group access to a file or folder with permissions defined by a\nspecific role.',
  })
  .annotate({ identifier: 'Collaboration' })

export type Collaboration = Schema.Schema.Type<typeof CollaborationSchema>

export const CollaborationAllowlistEntrySchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the entry was created at',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  direction: Schema.optionalKey(
    Schema.Literals(['inbound', 'outbound', 'both']).annotate({
      description: 'The direction of the collaborations to allow.',
      jsonSchemaExamples: ['both'],
    }),
  ),
  domain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The whitelisted domain',
      jsonSchemaExamples: ['example.com'],
    }),
  ),
  enterprise: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The unique identifier for this enterprise.',
          jsonSchemaExamples: ['11446498'],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the enterprise',
          jsonSchemaExamples: ['Acme Inc.'],
        }),
      ),
      type: Schema.optionalKey(
        Schema.Literal('enterprise').annotate({
          description: '`enterprise`',
          jsonSchemaExamples: ['enterprise'],
        }),
      ),
    })
      .annotate({ description: 'A representation of a Box enterprise' })
      .check(
        Schema.makeFilter((input) =>
          Schema.is(
            Schema.Unknown.annotate({ description: 'The enterprise this list is applied to' }),
          )(input),
        ),
      ),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this entry',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('collaboration_whitelist_entry').annotate({
      description: '`collaboration_whitelist_entry`',
      jsonSchemaExamples: ['collaboration_whitelist_entry'],
    }),
  ),
})
  .annotate({
    description:
      'An entry that describes an approved domain for which users can collaborate\nwith files and folders in your enterprise or vice versa.',
  })
  .annotate({ identifier: 'CollaborationAllowlistEntry' })

export type CollaborationAllowlistEntry = Schema.Schema.Type<
  typeof CollaborationAllowlistEntrySchema
>

export const CollaborationAllowlistEntriesSchema = Schema.Struct({
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    next_marker: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The marker for the start of the next page of results.',
          jsonSchemaExamples: [3000],
        }),
    ),
    prev_marker: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The marker for the start of the previous page of results.',
          jsonSchemaExamples: [1000],
        }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination',
  }).fields,
  ...Schema.Struct({ entries: Schema.optionalKey(Schema.Array(CollaborationAllowlistEntrySchema)) })
    .fields,
})
  .annotate({ description: 'A list of allowed domains for collaboration.' })
  .annotate({ identifier: 'CollaborationAllowlistEntries' })

export type CollaborationAllowlistEntries = Schema.Schema.Type<
  typeof CollaborationAllowlistEntriesSchema
>

export const CollaborationAllowlistExemptTargetSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the entry was created',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  enterprise: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The unique identifier for this enterprise.',
          jsonSchemaExamples: ['11446498'],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the enterprise',
          jsonSchemaExamples: ['Acme Inc.'],
        }),
      ),
      type: Schema.optionalKey(
        Schema.Literal('enterprise').annotate({
          description: '`enterprise`',
          jsonSchemaExamples: ['enterprise'],
        }),
      ),
    })
      .annotate({ description: 'A representation of a Box enterprise' })
      .check(
        Schema.makeFilter((input) =>
          Schema.is(
            Schema.Unknown.annotate({ description: 'The enterprise this entry belongs to' }),
          )(input),
        ),
      ),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this exemption',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  modified_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the entry was modified',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('collaboration_whitelist').annotate({
      description: '`collaboration_whitelist`',
      jsonSchemaExamples: ['collaboration_whitelist'],
    }),
  ),
  user: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The unique identifier for this enterprise.',
          jsonSchemaExamples: ['11446498'],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the enterprise',
          jsonSchemaExamples: ['Acme Inc.'],
        }),
      ),
      type: Schema.optionalKey(
        Schema.Literal('enterprise').annotate({
          description: '`enterprise`',
          jsonSchemaExamples: ['enterprise'],
        }),
      ),
    })
      .annotate({ description: 'A representation of a Box enterprise' })
      .check(
        Schema.makeFilter((input) =>
          Schema.is(Schema.Unknown.annotate({ description: 'The user that has been exempt' }))(
            input,
          ),
        ),
      ),
  ),
})
  .annotate({
    description:
      'The user that is exempt from any of the restrictions\nimposed by the list of allowed collaboration domains for this enterprise.',
  })
  .annotate({ identifier: 'CollaborationAllowlistExemptTarget' })

export type CollaborationAllowlistExemptTarget = Schema.Schema.Type<
  typeof CollaborationAllowlistExemptTargetSchema
>

export const CollaborationAllowlistExemptTargetsSchema = Schema.Struct({
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    next_marker: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The marker for the start of the next page of results.',
          jsonSchemaExamples: [3000],
        }),
    ),
    prev_marker: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The marker for the start of the previous page of results.',
          jsonSchemaExamples: [1000],
        }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination',
  }).fields,
  ...Schema.Struct({
    entries: Schema.optionalKey(Schema.Array(CollaborationAllowlistExemptTargetSchema)),
  }).fields,
})
  .annotate({
    description:
      'A list of users that is exempt from any of the restrictions\nimposed by the list of allowed collaboration domains for this enterprise.',
  })
  .annotate({ identifier: 'CollaborationAllowlistExemptTargets' })

export type CollaborationAllowlistExemptTargets = Schema.Schema.Type<
  typeof CollaborationAllowlistExemptTargetsSchema
>

export const CollaborationsSchema = Schema.Struct({
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    offset: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [2000],
        }),
    ),
    order: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          by: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The field to order by',
              jsonSchemaExamples: ['type'],
            }),
          ),
          direction: Schema.optionalKey(
            Schema.Literals(['ASC', 'DESC']).annotate({
              description: 'The direction to order by, either ascending or descending',
              jsonSchemaExamples: ['ASC'],
            }),
          ),
        }).annotate({ description: 'The order in which a pagination is ordered' }),
      ).annotate({
        description:
          'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      }),
    ),
    total_count: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [5000],
        }),
    ),
  }).annotate({ description: 'The part of an API response that describes pagination' }).fields,
  ...Schema.Struct({ entries: Schema.optionalKey(Schema.Array(CollaborationSchema)) }).fields,
})
  .annotate({ description: 'A list of collaborations' })
  .annotate({ identifier: 'Collaborations' })

export type Collaborations = Schema.Schema.Type<typeof CollaborationsSchema>

export const CollectionSchema = Schema.Struct({
  collection_type: Schema.optionalKey(
    Schema.Literal('favorites').annotate({
      description:
        'The type of the collection. This is used to\ndetermine the proper visual treatment for\ncollections.',
      jsonSchemaExamples: ['favorites'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this collection.',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.Literal('Favorites').annotate({
      description: 'The name of the collection.',
      jsonSchemaExamples: ['Favorites'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('collection').annotate({
      description: '`collection`',
      jsonSchemaExamples: ['collection'],
    }),
  ),
})
  .annotate({
    description:
      'A collection of items, including files and folders.\n\nCurrently, the only collection available\nis the `favorites` collection.\n\nThe contents of a collection can be explored in a\nsimilar way to which the contents of a folder is\nexplored.',
  })
  .annotate({ identifier: 'Collection' })

export type Collection = Schema.Schema.Type<typeof CollectionSchema>

export const CollectionsSchema = Schema.Struct({
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    offset: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [2000],
        }),
    ),
    order: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          by: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The field to order by',
              jsonSchemaExamples: ['type'],
            }),
          ),
          direction: Schema.optionalKey(
            Schema.Literals(['ASC', 'DESC']).annotate({
              description: 'The direction to order by, either ascending or descending',
              jsonSchemaExamples: ['ASC'],
            }),
          ),
        }).annotate({ description: 'The order in which a pagination is ordered' }),
      ).annotate({
        description:
          'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      }),
    ),
    total_count: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [5000],
        }),
    ),
  }).annotate({ description: 'The part of an API response that describes pagination' }).fields,
  ...Schema.Struct({ entries: Schema.optionalKey(Schema.Array(CollectionSchema)) }).fields,
})
  .annotate({ description: 'A list of collections' })
  .annotate({ identifier: 'Collections' })

export type Collections = Schema.Schema.Type<typeof CollectionsSchema>

export const CommentBaseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this comment.',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('comment').annotate({
      description: '`comment`',
      jsonSchemaExamples: ['comment'],
    }),
  ),
})
  .annotate({ description: 'Base representation of a comment.' })
  .annotate({ identifier: 'Comment--Base' })

export type CommentBase = Schema.Schema.Type<typeof CommentBaseSchema>

export const CommentSchema = (() => {
  const M0 = CommentBaseSchema
  const M1 = Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time this comment was created',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    created_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({
          description: 'A mini user object representing the author of the\ncomment',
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    is_reply_comment: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether or not this comment is a reply to another\ncomment',
        jsonSchemaExamples: [true],
      }),
    ),
    item: Schema.optionalKey(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The unique identifier for this object',
            jsonSchemaExamples: ['11446498'],
          }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The type for this object',
            jsonSchemaExamples: ['file'],
          }),
        ),
      })
        .annotate({ description: 'The bare basic reference for an object' })
        .check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Unknown.annotate({ description: 'The file this comment was placed on' }),
            )(input),
          ),
        ),
    ),
    message: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The text of the comment, as provided by the user',
        jsonSchemaExamples: ['@Aaron Levie these tigers are cool!'],
      }),
    ),
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time this comment was last modified',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({ description: 'Standard representation of a comment.' })
  .annotate({ identifier: 'Comment' })

export type Comment = Schema.Schema.Type<typeof CommentSchema>

export const CommentFullSchema = (() => {
  const M0 = CommentSchema
  const M1 = Schema.Struct({
    tagged_message: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The string representing the comment text with\n@mentions included. @mention format is @[id:username]\nwhere `id` is user's Box ID and `username` is\ntheir display name.",
        jsonSchemaExamples: ['@[1234567:Aaron Levie] these tigers are cool!'],
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    description:
      'Comments are messages created on files. Comments\ncan be made independently or created as responses to other\ncomments',
  })
  .annotate({ identifier: 'Comment--Full' })

export type CommentFull = Schema.Schema.Type<typeof CommentFullSchema>

export const CommentsSchema = Schema.Struct({
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    offset: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [2000],
        }),
    ),
    order: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          by: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The field to order by',
              jsonSchemaExamples: ['type'],
            }),
          ),
          direction: Schema.optionalKey(
            Schema.Literals(['ASC', 'DESC']).annotate({
              description: 'The direction to order by, either ascending or descending',
              jsonSchemaExamples: ['ASC'],
            }),
          ),
        }).annotate({ description: 'The order in which a pagination is ordered' }),
      ).annotate({
        description:
          'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      }),
    ),
    total_count: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [5000],
        }),
    ),
  }).annotate({ description: 'The part of an API response that describes pagination' }).fields,
  ...Schema.Struct({ entries: Schema.optionalKey(Schema.Array(CommentSchema)) }).fields,
})
  .annotate({ description: 'A list of comments' })
  .annotate({ identifier: 'Comments' })

export type Comments = Schema.Schema.Type<typeof CommentsSchema>

export const FileConflictSchema = (() => {
  const M0 = FileMiniSchema
  const M1 = Schema.Struct({
    file_version: Schema.optionalKey(FileVersionMiniSchema),
    sha1: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The SHA1 hash of the file.',
        jsonSchemaExamples: ['85136C79CBF9FE36BB9D05D0639C70C265C18D37'],
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({ description: 'A representation of a file that is used to show' })
  .annotate({ identifier: 'FileConflict' })

export type FileConflict = Schema.Schema.Type<typeof FileConflictSchema>

export const ConflictErrorSchema = (() => {
  const M0 = ClientErrorSchema
  const M1 = Schema.Struct({
    context_info: Schema.optionalKey(
      Schema.Struct({
        conflicts: Schema.optionalKey(
          Schema.Array(FileConflictSchema).annotate({
            description: 'A list of the file conflicts that caused this error.',
          }),
        ),
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    description: 'The error that occurs when a file can not be created due\nto a conflict.',
  })
  .annotate({ identifier: 'ConflictError' })

export type ConflictError = Schema.Schema.Type<typeof ConflictErrorSchema>

export const DevicePinnerSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this device pin.',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  owned_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user that the device pin belongs to' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  product_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of device being pinned',
      jsonSchemaExamples: ['iPad'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('device_pinner').annotate({
      description: '`device_pinner`',
      jsonSchemaExamples: ['device_pinner'],
    }),
  ),
})
  .annotate({
    description:
      'Device pins allow enterprises to control what devices can\nuse native Box applications.',
  })
  .annotate({ identifier: 'DevicePinner' })

export type DevicePinner = Schema.Schema.Type<typeof DevicePinnerSchema>

export const DevicePinnersSchema = Schema.Struct({
  entries: Schema.optionalKey(Schema.Array(DevicePinnerSchema)),
  limit: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(100n)))
    .annotate({
      description:
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
      jsonSchemaExamples: [200],
    }),
  next_marker: Schema.optionalKey(
    Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The marker for the start of the next page of results.',
        jsonSchemaExamples: [3000],
      }),
  ),
  order: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        by: Schema.optionalKey(
          Schema.Literal('id').annotate({
            description: 'The field that is ordered by',
            jsonSchemaExamples: ['id'],
          }),
        ),
        direction: Schema.optionalKey(
          Schema.Literals(['asc', 'desc']).annotate({
            description: 'The direction to order by, either ascending or descending',
            jsonSchemaExamples: ['asc'],
          }),
        ),
      }).annotate({ description: 'The order in which a pagination is ordered' }),
    ).annotate({ description: 'The order by which items are returned.' }),
  ),
})
  .annotate({ description: 'A list of device pins' })
  .annotate({ identifier: 'DevicePinners' })

export type DevicePinners = Schema.Schema.Type<typeof DevicePinnersSchema>

export const EmailAliasSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email address',
      jsonSchemaExamples: ['alias@example.com'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this object',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  is_confirmed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the email address has been confirmed',
      jsonSchemaExamples: [true],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('email_alias').annotate({
      description: '`email_alias`',
      jsonSchemaExamples: ['email_alias'],
    }),
  ),
})
  .annotate({ description: 'An email alias for a user.' })
  .annotate({ identifier: 'EmailAlias' })

export type EmailAlias = Schema.Schema.Type<typeof EmailAliasSchema>

export const EmailAliasesSchema = Schema.Struct({
  entries: Schema.optionalKey(Schema.Array(EmailAliasSchema)),
  total_count: Schema.optionalKey(
    Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The number of email aliases.', jsonSchemaExamples: [5000] }),
  ),
})
  .annotate({ description: 'A list of email aliases' })
  .annotate({ identifier: 'EmailAliases' })

export type EmailAliases = Schema.Schema.Type<typeof EmailAliasesSchema>

export const EnterpriseBaseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this enterprise',
      jsonSchemaExamples: ['1910967'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('enterprise').annotate({
      description: '`enterprise`',
      jsonSchemaExamples: ['enterprise'],
    }),
  ),
})
  .annotate({
    description:
      'A mini representation of a enterprise, used when\nnested within another resource.',
  })
  .annotate({ identifier: 'Enterprise--Base' })

export type EnterpriseBase = Schema.Schema.Type<typeof EnterpriseBaseSchema>

export const UserSchema = (() => {
  const M0 = UserMiniSchema
  const M1 = Schema.Struct({
    address: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description: 'The user’s address',
        jsonSchemaExamples: ['900 Jefferson Ave, Redwood City, CA 94063'],
      }),
    ),
    avatar_url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'URL of the user’s avatar image',
        jsonSchemaExamples: ['https://www.box.com/api/avatar/large/181216415'],
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When the user object was created',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    job_title: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: 'The user’s job title', jsonSchemaExamples: ['CEO'] }),
    ),
    language: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The language of the user, formatted in modified version of the\n[ISO 639-1](/guides/api-calls/language-codes) format.',
        jsonSchemaExamples: ['en'],
      }),
    ),
    max_upload_size: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The maximum individual file size in bytes the user can have',
          jsonSchemaExamples: [2147483648],
        }),
    ),
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When the user object was last modified',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    notification_email: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The email address to send the notifications to.',
              jsonSchemaExamples: ['notifications@example.com'],
            }),
          ),
          is_confirmed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Specifies if this email address has been confirmed.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ).annotate({
        description:
          "An alternate notification email address to which email\nnotifications are sent. When it's confirmed, this will be\nthe email address to which notifications are sent instead of\nto the primary email address.",
      }),
    ),
    phone: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: 'The user’s phone number', jsonSchemaExamples: ['6509241374'] }),
    ),
    space_amount: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The user’s total available space amount in bytes',
          jsonSchemaExamples: [11345156112],
        }),
    ),
    space_used: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The amount of space in use by the user',
          jsonSchemaExamples: [1237009912],
        }),
    ),
    status: Schema.optionalKey(
      Schema.Literals([
        'active',
        'inactive',
        'cannot_delete_edit',
        'cannot_delete_edit_upload',
      ]).annotate({ description: "The user's account status", jsonSchemaExamples: ['active'] }),
    ),
    timezone: Schema.optionalKey(
      Schema.String.annotate({
        description: "The user's timezone",
        jsonSchemaExamples: ['Africa/Bujumbura'],
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    description:
      'A standard representation of a user, as returned from any\nuser API endpoints by default',
  })
  .annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const EventSourceSchema = Schema.Struct({
  classification: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: "The classification's name",
          jsonSchemaExamples: ['Top Secret'],
        }),
      ),
    }).annotate({
      description:
        'The object containing classification information for the item that\ntriggered the event. This field will not appear if the item does not\nhave a classification set.',
    }),
  ),
  item_id: Schema.String.annotate({
    description: 'The unique identifier that represents the\nitem.\n',
    jsonSchemaExamples: ['560284318361'],
  }),
  item_name: Schema.String.annotate({
    description: 'The name of the item.\n',
    jsonSchemaExamples: ['report.pdf'],
  }),
  item_type: Schema.Literals(['file', 'folder']).annotate({
    description: 'The type of the item that the event\nrepresents. Can be `file` or `folder`.\n',
    jsonSchemaExamples: ['file'],
  }),
  owned_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user who owns this item.' })
      const M2 = Schema.Unknown
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  parent: Schema.optionalKey(
    Schema.NullOr(
      (() => {
        const M0 = FolderMiniSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  ),
})
  .annotate({
    description: 'The source file or folder that triggered an event in\nthe event stream.',
  })
  .annotate({ identifier: 'EventSource' })

export type EventSource = Schema.Schema.Type<typeof EventSourceSchema>

export const EventSchema = Schema.Struct({
  additional_details: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'This object provides additional information about the event if available.\n\nThis can include how a user performed an event as well as additional\ninformation to correlate an event to external KeySafe logs. Not all events\nhave an `additional_details` object.  This object is only available in the\nEnterprise Events.',
      jsonSchemaExamples: [{ key: 'value' }],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the event object was created',
      jsonSchemaExamples: ['2022-12-12T10:53:43-08:00'],
    }),
  ),
  created_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The user that performed the action represented by the event.\nSome events may be performed by users not logged into Box.\nIn that case, not all attributes of the object are populated and the\nevent is attributed to a unknown user (`user_id = 2`)',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  event_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the event object. You can use this to detect duplicate events',
      jsonSchemaExamples: ['f82c3ba03e41f7e8a7608363cc6c0390183c3f83'],
    }),
  ),
  event_type: Schema.optionalKey(
    Schema.Literals([
      'ACCESS_GRANTED',
      'ACCESS_REVOKED',
      'ADD_DEVICE_ASSOCIATION',
      'ADD_LOGIN_ACTIVITY_DEVICE',
      'ADMIN_LOGIN',
      'APPLICATION_CREATED',
      'APPLICATION_PUBLIC_KEY_ADDED',
      'APPLICATION_PUBLIC_KEY_DELETED',
      'CHANGE_ADMIN_ROLE',
      'CHANGE_FOLDER_PERMISSION',
      'COLLABORATION_ACCEPT',
      'COLLABORATION_EXPIRATION',
      'COLLABORATION_INVITE',
      'COLLABORATION_REMOVE',
      'COLLABORATION_ROLE_CHANGE',
      'COLLAB_ADD_COLLABORATOR',
      'COLLAB_INVITE_COLLABORATOR',
      'COLLAB_REMOVE_COLLABORATOR',
      'COLLAB_ROLE_CHANGE',
      'COMMENT_CREATE',
      'COMMENT_DELETE',
      'CONTENT_ACCESS',
      'CONTENT_WORKFLOW_ABNORMAL_DOWNLOAD_ACTIVITY',
      'CONTENT_WORKFLOW_AUTOMATION_ADD',
      'CONTENT_WORKFLOW_AUTOMATION_DELETE',
      'CONTENT_WORKFLOW_POLICY_ADD',
      'CONTENT_WORKFLOW_SHARING_POLICY_VIOLATION',
      'CONTENT_WORKFLOW_UPLOAD_POLICY_VIOLATION',
      'COPY',
      'DATA_RETENTION_CREATE_RETENTION',
      'DATA_RETENTION_REMOVE_RETENTION',
      'DELETE',
      'DELETE_USER',
      'DEVICE_TRUST_CHECK_FAILED',
      'DOWNLOAD',
      'EDIT',
      'EDIT_USER',
      'EMAIL_ALIAS_CONFIRM',
      'EMAIL_ALIAS_REMOVE',
      'ENABLE_TWO_FACTOR_AUTH',
      'ENTERPRISE_APP_AUTHORIZATION_UPDATE',
      'FAILED_LOGIN',
      'FILE_MARKED_MALICIOUS',
      'FILE_WATERMARKED_DOWNLOAD',
      'GROUP_ADD_ITEM',
      'GROUP_ADD_USER',
      'GROUP_CREATION',
      'GROUP_DELETION',
      'GROUP_EDITED',
      'GROUP_REMOVE_ITEM',
      'GROUP_REMOVE_USER',
      'ITEM_COPY',
      'ITEM_CREATE',
      'ITEM_DOWNLOAD',
      'ITEM_MAKE_CURRENT_VERSION',
      'ITEM_MODIFY',
      'ITEM_MOVE',
      'ITEM_OPEN',
      'ITEM_PREVIEW',
      'ITEM_RENAME',
      'ITEM_SHARED',
      'ITEM_SHARED_CREATE',
      'ITEM_SHARED_UNSHARE',
      'ITEM_SHARED_UPDATE',
      'ITEM_SYNC',
      'ITEM_TRASH',
      'ITEM_UNDELETE_VIA_TRASH',
      'ITEM_UNSYNC',
      'ITEM_UPLOAD',
      'LEGAL_HOLD_ASSIGNMENT_CREATE',
      'LEGAL_HOLD_ASSIGNMENT_DELETE',
      'LEGAL_HOLD_POLICY_CREATE',
      'LEGAL_HOLD_POLICY_DELETE',
      'LEGAL_HOLD_POLICY_UPDATE',
      'LOCK',
      'LOCK_CREATE',
      'LOCK_DESTROY',
      'LOGIN',
      'MASTER_INVITE_ACCEPT',
      'MASTER_INVITE_REJECT',
      'METADATA_INSTANCE_CREATE',
      'METADATA_INSTANCE_DELETE',
      'METADATA_INSTANCE_UPDATE',
      'METADATA_TEMPLATE_CREATE',
      'METADATA_TEMPLATE_DELETE',
      'METADATA_TEMPLATE_UPDATE',
      'MOVE',
      'NEW_USER',
      'PREVIEW',
      'REMOVE_DEVICE_ASSOCIATION',
      'REMOVE_LOGIN_ACTIVITY_DEVICE',
      'RENAME',
      'RETENTION_POLICY_ASSIGNMENT_ADD',
      'SHARE',
      'SHARE_EXPIRATION',
      'SHIELD_ALERT',
      'SHIELD_EXTERNAL_COLLAB_ACCESS_BLOCKED',
      'SHIELD_EXTERNAL_COLLAB_ACCESS_BLOCKED_MISSING_JUSTIFICATION',
      'SHIELD_EXTERNAL_COLLAB_INVITE_BLOCKED',
      'SHIELD_EXTERNAL_COLLAB_INVITE_BLOCKED_MISSING_JUSTIFICATION',
      'SHIELD_JUSTIFICATION_APPROVAL',
      'SIGN_DOCUMENT_ASSIGNED',
      'SIGN_DOCUMENT_CANCELLED',
      'SIGN_DOCUMENT_COMPLETED',
      'SIGN_DOCUMENT_CONVERTED',
      'SIGN_DOCUMENT_CREATED',
      'SIGN_DOCUMENT_DECLINED',
      'SIGN_DOCUMENT_EXPIRED',
      'SIGN_DOCUMENT_SIGNED',
      'SIGN_DOCUMENT_VIEWED_BY_SIGNED',
      'SIGNER_DOWNLOADED',
      'SIGNER_FORWARDED',
      'STORAGE_EXPIRATION',
      'TAG_ITEM_CREATE',
      'TASK_ASSIGNMENT_CREATE',
      'TASK_ASSIGNMENT_DELETE',
      'TASK_ASSIGNMENT_UPDATE',
      'TASK_CREATE',
      'TASK_UPDATE',
      'TERMS_OF_SERVICE_ACCEPT',
      'TERMS_OF_SERVICE_REJECT',
      'UNDELETE',
      'UNLOCK',
      'UNSHARE',
      'UPDATE_COLLABORATION_EXPIRATION',
      'UPDATE_SHARE_EXPIRATION',
      'UPLOAD',
      'USER_AUTHENTICATE_OAUTH2_ACCESS_TOKEN_CREATE',
      'WATERMARK_LABEL_CREATE',
      'WATERMARK_LABEL_DELETE',
    ])
      .annotate({
        description: 'An event type that can trigger an event',
        jsonSchemaExamples: ['FILE_MARKED_MALICIOUS'],
      })
      .check(
        Schema.makeFilter((input) =>
          Schema.is(
            Schema.Unknown.annotate({ description: 'The event type that triggered this event' }),
          )(input),
        ),
      ),
  ),
  recorded_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the event object was recorded in database',
      jsonSchemaExamples: ['2022-12-12T10:54:43-08:00'],
    }),
  ),
  session_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The session of the user that performed the action. Not all events will\npopulate this attribute.',
      jsonSchemaExamples: ['70090280850c8d2a1933c1'],
    }),
  ),
  source: Schema.optionalKey(
    Schema.Union([UserSchema, EventSourceSchema, FileSchema, FolderSchema]).check(
      Schema.makeFilter((input) =>
        Schema.is(
          Schema.Unknown.annotate({
            description:
              'The resource that triggered this event. For more information,\ncheck out the guide on event triggers.',
          }),
        )(input),
      ),
    ),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: '`event`', jsonSchemaExamples: ['event'] }),
  ),
})
  .annotate({ description: 'The description of an event that happened within Box' })
  .annotate({ identifier: 'Event' })

export type Event = Schema.Schema.Type<typeof EventSchema>

export const EventsSchema = Schema.Struct({
  chunk_size: Schema.optionalKey(
    Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The number of events returned in this response.',
        jsonSchemaExamples: [2],
      }),
  ),
  entries: Schema.optionalKey(Schema.Array(EventSchema)),
  next_stream_position: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The stream position of the start of the next page (chunk)\nof events.',
      jsonSchemaExamples: ['1152922976252290886'],
    }),
  ),
})
  .annotate({ description: 'A list of event objects' })
  .annotate({ identifier: 'Events' })

export type Events = Schema.Schema.Type<typeof EventsSchema>

export const MetadataBaseSchema = Schema.Struct({
  $parent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier of the item that this metadata instance\nhas been attached to. This combines the `type` and the `id`\nof the parent in the form `{type}_{id}`.',
      jsonSchemaExamples: ['folder_59449484661,'],
    }),
  ),
  $scope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An ID for the scope in which this template\nhas been applied. This will be `enterprise_{enterprise_id}` for templates\ndefined for use in this enterprise, and `global` for general templates\nthat are available to all enterprises using Box.',
      jsonSchemaExamples: ['enterprise_27335'],
    }),
  ),
  $template: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the template',
      jsonSchemaExamples: ['marketingCollateral'],
    }),
  ),
  $version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The version of the metadata instance. This version starts at 0 and\nincreases every time a user-defined property is modified.',
      jsonSchemaExamples: [1],
    }),
  ),
})
  .annotate({ description: 'The base representation of a metadata instance.' })
  .annotate({ identifier: 'Metadata--Base' })

export type MetadataBase = Schema.Schema.Type<typeof MetadataBaseSchema>

export const MetadataSchema = MetadataBaseSchema.annotate({
  description: 'An instance of a metadata template, which has been applied to a file or\nfolder.',
}).annotate({ identifier: 'Metadata' })

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const FileFullSchema = (() => {
  const M0 = FileSchema
  const M1 = Schema.Struct({
    allowed_invitee_roles: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
          'editor',
          'viewer',
          'previewer',
          'uploader',
          'previewer uploader',
          'viewer uploader',
          'co-owner',
        ]),
      ).annotate({
        description:
          'A list of the types of roles that user can be invited at\nwhen sharing this file.',
        jsonSchemaExamples: [['editor']],
      }),
    ),
    classification: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          color: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The color that is used to display the\nclassification label in a user-interface. Colors are defined by the admin\nor co-admin who created the classification in the Box web app.',
              jsonSchemaExamples: ['#FF0000'],
            }),
          ),
          definition: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An explanation of the meaning of this classification.',
              jsonSchemaExamples: ['Content that should not be shared outside the company.'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the classification',
              jsonSchemaExamples: ['Top Secret'],
            }),
          ),
        })
          .annotate({ description: 'The classification applied to an item' })
          .check(
            Schema.makeFilter((input) =>
              Schema.is(
                Schema.Unknown.annotate({
                  description: 'Details about the classification applied to this file.',
                }),
              )(input),
            ),
          ),
      ),
    ),
    comment_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of comments on this file',
        jsonSchemaExamples: [10],
      }),
    ),
    disposition_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The retention expiration timestamp for the given file',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    expires_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'When the file will automatically be deleted',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    expiring_embed_link: Schema.optionalKey(
      Schema.Struct({
        ...Schema.Struct({
          access_token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The requested access token.',
              jsonSchemaExamples: [
                'c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ',
              ],
            }),
          ),
          expires_in: Schema.optionalKey(
            Schema.Union([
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
                description: 'The time in seconds in seconds by which this token will expire.',
                jsonSchemaExamples: [3600],
              }),
          ),
          restricted_to: Schema.optionalKey(
            Schema.Array(FileScopeSchema).annotate({
              description:
                'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
            }),
          ),
          token_type: Schema.optionalKey(
            Schema.Literal('bearer').annotate({
              description: 'The type of access token returned.',
              jsonSchemaExamples: ['bearer'],
            }),
          ),
        }).annotate({ description: 'The basics of an access token' }).fields,
        ...Schema.Struct({
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'The actual expiring embed URL for this file, constructed\nfrom the file ID and access tokens specified in this object.',
              jsonSchemaExamples: ['https://cloud.app.box.com/preview/expiring_embed/...'],
            }),
          ),
        }).fields,
      })
        .annotate({ description: 'An expiring Box Embed Link.' })
        .check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Unknown.annotate({
                description:
                  'Requesting this field creates an expiring Box Embed URL for an\nembedded preview session in an `iframe`.\n\nThis URL will expire after 60 seconds and the session will\nexpire after 60 minutes.\n\nNot all file types are supported for these embed URLs. Box Embed\nis not optimized for mobile browsers and should not be used in web\nexperiences designed for mobile devices. Many UI elements, like\nthe **download** and **print** options might not show in mobile\nbrowsers.',
              }),
            )(input),
          ),
        ),
    ),
    extension: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Indicates the (optional) file extension for this file. By default,\nthis is set to an empty string.',
        jsonSchemaExamples: ['pdf'],
      }),
    ),
    has_collaborations: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Specifies if this file has any other collaborators.',
        jsonSchemaExamples: [true],
      }),
    ),
    is_accessible_via_shared_link: Schema.optionalKey(
      Schema.Literals([true, false]).annotate({
        description:
          'Specifies if the file can be accessed\nvia the direct shared link or a shared link\nto a parent folder.',
        jsonSchemaExamples: [true],
      }),
    ),
    is_externally_owned: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Specifies if this file is owned by a user outside of the\nauthenticated enterprise.',
        jsonSchemaExamples: [true],
      }),
    ),
    is_package: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if the file is a package. Packages are commonly used\nby Mac Applications and can include iWork files.',
        jsonSchemaExamples: [true],
      }),
    ),
    lock: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          app_type: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals(['gsuite', 'office_wopi', 'office_wopiplus', 'other']),
            ).annotate({
              description:
                'If the lock is managed by an application rather than a user, this\nfield identifies the type of the application that holds the lock.\nThis is an open enum and may be extended with additional values in\nthe future.',
              jsonSchemaExamples: ['office_wopiplus'],
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The time this lock was created at.',
              jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
            }),
          ),
          created_by: Schema.optionalKey(
            (() => {
              const M0 = UserMiniSchema
              const M1 = Schema.Unknown.annotate({ description: 'The user who created the lock.' })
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
          expired_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The time this lock is to expire at, which might be in the past.',
              jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique identifier for this lock',
              jsonSchemaExamples: ['11446498'],
            }),
          ),
          is_download_prevented: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether or not the file can be downloaded while locked.',
              jsonSchemaExamples: [true],
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literal('lock').annotate({
              description: '`lock`',
              jsonSchemaExamples: ['lock'],
            }),
          ),
        })
          .annotate({
            description:
              'The lock held on a file. A lock prevents a file from being moved,\nrenamed, or otherwise changed by anyone else than the user who created the\nlock.',
          })
          .check(
            Schema.makeFilter((input) =>
              Schema.is(
                Schema.Unknown.annotate({
                  description:
                    'The lock held on this file. If there is no lock, this can either\nbe `null` or have a timestamp in the past.',
                }),
              )(input),
            ),
          ),
      ),
    ),
    metadata: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Record(Schema.String, MetadataSchema).annotate({
          description:
            'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.',
          jsonSchemaExamples: [
            {
              marketingCollateral: {
                $canEdit: true,
                $id: '01234500-12f1-1234-aa12-b1d234cb567e',
                $parent: 'folder_59449484661',
                $scope: 'enterprise_27335',
                $template: 'marketingCollateral',
                $type: 'properties-6bcba49f-ca6d-4d2a-a758-57fe6edf44d0',
                $typeVersion: 2,
                $version: 1,
              },
            },
          ],
        }),
      )
        .annotate({
          description:
            'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.\n\nTo access the metadata for a file or folder, first use the\nmetadata endpoints to determine the metadata templates available to your\nenterprise.\n\nThen use the `GET /files/:id` or `GET /folder/:id`\nendpoint with the `fields` query parameter to get\nthe metadata by ID.\n\nTo request a metadata instance for a particular `scope` and `templateKey`\nuse the following format for the `fields` parameter:\n`metadata.<scope>.<templateKey>`\n\nFor example, `?fields=metadata.enterprise_27335.marketingCollateral`.',
          jsonSchemaExamples: [
            {
              enterprise_27335: {
                marketingCollateral: {
                  $canEdit: true,
                  $id: '01234500-12f1-1234-aa12-b1d234cb567e',
                  $parent: 'folder_59449484661',
                  $scope: 'enterprise_27335',
                  $template: 'marketingCollateral',
                  $type: 'properties-6bcba49f-ca6d-4d2a-a758-57fe6edf44d0',
                  $typeVersion: 2,
                  $version: 1,
                },
              },
            },
          ],
        })
        .check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Unknown.annotate({
                description:
                  'An object containing the metadata instances that have been\nattached to this file.\n\nEach metadata instance is uniquely identified by its `scope` and\n`templateKey`. There can only be one instance of any metadata\ntemplate attached to each file. Each metadata instance is nested\nwithin an object with the `templateKey` as the key, which again\nitself is nested in an object with the `scope` as the key.',
              }),
            )(input),
          ),
        ),
    ),
    permissions: Schema.optionalKey(
      Schema.Struct({
        ...Schema.Struct({
          can_delete: Schema.Boolean.annotate({
            description: 'Specifies if the current user can delete this item.',
            jsonSchemaExamples: [true],
          }),
          can_download: Schema.Boolean.annotate({
            description: 'Specifies if the current user can download this item.',
            jsonSchemaExamples: [true],
          }),
          can_invite_collaborator: Schema.Boolean.annotate({
            description:
              'Specifies if the current user can invite new\nusers to collaborate on this item, and if the user can\nupdate the role of a user already collaborated on this\nitem.',
            jsonSchemaExamples: [true],
          }),
          can_rename: Schema.Boolean.annotate({
            description: 'Specifies if the user can rename this item.',
            jsonSchemaExamples: [true],
          }),
          can_set_share_access: Schema.Boolean.annotate({
            description:
              'Specifies if the user can change the access level of an\nexisting shared link on this item.',
            jsonSchemaExamples: [true],
          }),
          can_share: Schema.Boolean.annotate({
            description: 'Specifies if the user can create a shared link for this item.',
            jsonSchemaExamples: [true],
          }),
        }).annotate({ description: 'The permissions that the authenticated user has for an item.' })
          .fields,
        ...Schema.Struct({
          can_annotate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Specifies if the user can place annotations on this file.',
              jsonSchemaExamples: [true],
            }),
          ),
          can_comment: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Specifies if the user can place comments on this file.',
              jsonSchemaExamples: [true],
            }),
          ),
          can_preview: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Specifies if the user can preview this file.',
              jsonSchemaExamples: [true],
            }),
          ),
          can_upload: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Specifies if the user can upload a new version of this file.',
              jsonSchemaExamples: [true],
            }),
          ),
          can_view_annotations_all: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Specifies if the user view all annotations placed on this file',
              jsonSchemaExamples: [true],
            }),
          ),
          can_view_annotations_self: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Specifies if the user view annotations placed by themselves\non this file',
              jsonSchemaExamples: [true],
            }),
          ),
        }).fields,
      })
        .annotate({ description: 'The permissions that the authenticated user has for a file.' })
        .check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Unknown.annotate({
                description: 'Describes the permissions that the current user has\nfor this file.',
              }),
            )(input),
          ),
          Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input)),
        ),
    ),
    representations: Schema.optionalKey(
      Schema.Struct({
        entries: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              content: Schema.optionalKey(
                Schema.Struct({
                  url_template: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The download URL that can be used to fetch the representation.\nMake sure to make an authenticated API call to this endpoint.\n\nThis URL is a template and will require the `{+asset_path}` to\nbe replaced by a path. In general, for unpaged representations\nit can be replaced by an empty string.\n\nFor paged representations, replace the `{+asset_path}` with the\npage to request plus the extension for the file, for example\n`1.pdf`.\n\nWhen requesting the download URL the following additional\nquery params can be passed along.\n\n* `set_content_disposition_type` - Sets the\n`Content-Disposition` header in the API response with the\nspecified disposition type of either `inline` or `attachment`.\nIf not supplied, the `Content-Disposition` header is not\nincluded in the response.\n\n* `set_content_disposition_filename` - Allows the application to\n  define the representation's file name used in the\n  `Content-Disposition` header.  If not defined, the filename\n  is derived from the source file name in Box combined with the\n  extension of the representation.",
                      jsonSchemaExamples: [
                        'https://dl.boxcloud.com/api/2.0/internal_files/123/versions/345/representations/png_paged_2048x2048/content/{+asset_path}?watermark_content=4567',
                      ],
                    }),
                  ),
                }).annotate({
                  description:
                    'An object containing the URL that can be used to actually fetch\nthe representation.',
                }),
              ),
              info: Schema.optionalKey(
                Schema.Struct({
                  url: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The API URL that can be used to get more info on this file\nrepresentation. Make sure to make an authenticated API call\nto this endpoint.',
                      jsonSchemaExamples: [
                        'https://api.box.com/2.0/internal_files/123/versions/345/representations/png_paged_2048x2048',
                      ],
                    }),
                  ),
                }).annotate({
                  description:
                    'An object containing the URL that can be used to fetch more info\non this representation.',
                }),
              ),
              properties: Schema.optionalKey(
                Schema.Struct({
                  dimensions: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The width by height size of this representation in pixels.',
                      jsonSchemaExamples: ['2048x2048'],
                    }),
                  ),
                  paged: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Indicates if the representation is build up out of multiple\npages.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  thumb: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Indicates if the representation can be used as a thumbnail of\nthe file.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                }).annotate({
                  description: 'An object containing the size and type of this presentation.',
                }),
              ),
              representation: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Indicates the file type of the returned representation.',
                  jsonSchemaExamples: ['png'],
                }),
              ),
              status: Schema.optionalKey(
                Schema.Struct({
                  state: Schema.optionalKey(
                    Schema.Literals(['success', 'viewable', 'pending', 'none']).annotate({
                      description:
                        'The status of the representation.\n\n* `success` defines the representation as ready to be viewed.\n* `viewable` defines a video to be ready for viewing.\n* `pending` defines the representation as to be generated. Retry\n  this endpoint to re-check the status.\n* `none` defines that the representation will be created when\n  requested. Request the URL defined in the `info` object to\n  trigger this generation.',
                      jsonSchemaExamples: ['success'],
                    }),
                  ),
                }).annotate({
                  description: 'An object containing the status of this representation.',
                }),
              ),
            }).annotate({ description: 'A file representation' }),
          ).annotate({ description: 'A list of files' }),
        ),
      })
        .annotate({ description: 'A list of file representations' })
        .check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Unknown.annotate({
                description:
                  'A list of representations for a file that can be used to\ndisplay a placeholder of the file in your application. By default\nthis returns all representations and we recommend using the\n`x-rep-hints` header to further customize the desired\nrepresentations.',
              }),
            )(input),
          ),
        ),
    ),
    shared_link_permission_options: Schema.optionalKey(
      Schema.NullOr(
        Schema.Array(Schema.Literals(['can_preview', 'can_download', 'can_edit'])),
      ).annotate({
        description:
          'A list of the types of roles that user can be invited at\nwhen sharing this file.',
        jsonSchemaExamples: [['can_preview']],
      }),
    ),
    tags: Schema.optionalKey(
      Schema.Array(Schema.String)
        .check(Schema.isMinLength(1), Schema.isMaxLength(100))
        .annotate({
          description:
            "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
          jsonSchemaExamples: [['approved']],
        })
        .check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
    ),
    uploader_display_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The display name of the user that uploaded the file. In most cases this is the\nname of the user logged in at the time of the upload.\n\nIf the file was uploaded using a File Request form that requires the user to\nprovide an email address, this field is populated with that email address. If\nan email address was not required in the File Request form, this field is set\nto return a value of `File Request`.\n\nIn all other anonymous cases where no email was provided this field\nwill default to a value of `Someone`.',
        jsonSchemaExamples: ['Ellis Wiggins'],
      }),
    ),
    version_number: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The version number of this file',
        jsonSchemaExamples: ['1'],
      }),
    ),
    watermark_info: Schema.optionalKey(
      Schema.Struct({
        is_watermarked: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Specifies if this item has a watermark applied.',
            jsonSchemaExamples: [true],
          }),
        ),
      })
        .annotate({ description: 'Details about the watermark applied to this item' })
        .check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Unknown.annotate({
                description: 'Details about the watermark applied to this file',
              }),
            )(input),
          ),
        ),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    description:
      'A full representation of a file, as can be returned from any\nfile API endpoints by default',
  })
  .annotate({ identifier: 'File--Full' })

export type FileFull = Schema.Schema.Type<typeof FileFullSchema>

export const FileRequestSchema = Schema.Struct({
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the file request was created.',
    jsonSchemaExamples: ['2020-09-28T10:53:43-08:00'],
  }),
  created_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user who created this file request.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The optional description of this file request. This is\nshown in the Box UI to users uploading files.\n\nThis defaults to description of the file request that was\ncopied to create this file request.',
      jsonSchemaExamples: ['Following documents are requested for your process'],
    }),
  ),
  etag: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The HTTP `etag` of this file. This can be used in combination with\nthe `If-Match` header when updating a file request. By providing that\nheader, a change will only be performed on the  file request if the `etag`\non the file request still matches the `etag` provided in the `If-Match`\nheader.',
      jsonSchemaExamples: ['1'],
    }),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date after which a file request will no longer accept new\nsubmissions.\n\nAfter this date, the `status` will automatically be set to\n`inactive`.',
      jsonSchemaExamples: ['2020-09-28T10:53:43-08:00'],
    }),
  ),
  folder: (() => {
    const M0 = FolderMiniSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The folder that this file request is associated with.\n\nFiles submitted through the file request form will be\nuploaded to this folder.',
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this file request.',
      jsonSchemaExamples: ['42037322'],
      readOnly: true,
    }),
  ),
  is_description_required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether a file request submitter is required to provide\na description of the files they are submitting.\n\nWhen this setting is set to true, the Box UI will show\na description field on the file request form.\n\nThis defaults to setting of file request that was\ncopied to create this file request.',
      jsonSchemaExamples: [true],
    }),
  ),
  is_email_required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether a file request submitter is required to provide\ntheir email address.\n\nWhen this setting is set to true, the Box UI will show\nan email field on the file request form.\n\nThis defaults to setting of file request that was\ncopied to create this file request.',
      jsonSchemaExamples: [true],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['active', 'inactive']).annotate({
      description:
        'The status of the file request. This defaults\nto `active`.\n\nWhen the status is set to `inactive`, the file request\nwill no longer accept new submissions, and any visitor\nto the file request URL will receive a `HTTP 404` status\ncode.\n\nThis defaults to status of file request that was\ncopied to create this file request.',
      jsonSchemaExamples: ['active'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The title of file request. This is shown\nin the Box UI to users uploading files.\n\nThis defaults to title of the file request that was\ncopied to create this file request.',
      jsonSchemaExamples: ['Please upload documents'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('file_request').annotate({
      description: '`file_request`',
      jsonSchemaExamples: ['file_request'],
      readOnly: true,
    }),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the file request was last updated.',
    jsonSchemaExamples: ['2020-09-28T10:53:43-08:00'],
  }),
  updated_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The user who last modified this file request.',
      })
      const M2 = Schema.Unknown
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The generated URL for this file request. This URL can be shared\nwith users to let them upload files to the associated folder.',
      jsonSchemaExamples: ['/f/19e57f40ace247278a8e3d336678c64a'],
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'A standard representation of a file request, as returned\nfrom any file request API endpoints by default.',
  })
  .annotate({ identifier: 'FileRequest' })

export type FileRequest = Schema.Schema.Type<typeof FileRequestSchema>

export const FileRequestUpdateRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional new description for the file request. This can be\nused to change the description of the file request.\n\nThis will default to the value on the existing file request.',
      jsonSchemaExamples: ['Please upload required documents'],
    }),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date after which a file request will no longer accept new\nsubmissions.\n\nAfter this date, the `status` will automatically be set to\n`inactive`.\n\nThis will default to the value on the existing file request.',
      jsonSchemaExamples: ['2020-09-28T10:53:43-08:00'],
    }),
  ),
  is_description_required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether a file request submitter is required to provide\na description of the files they are submitting.\n\nWhen this setting is set to true, the Box UI will show\na description field on the file request form.\n\nThis will default to the value on the existing file request.',
      jsonSchemaExamples: [true],
    }),
  ),
  is_email_required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether a file request submitter is required to provide\ntheir email address.\n\nWhen this setting is set to true, the Box UI will show\nan email field on the file request form.\n\nThis will default to the value on the existing file request.',
      jsonSchemaExamples: [true],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['active', 'inactive']).annotate({
      description:
        'An optional new status of the file request.\n\nWhen the status is set to `inactive`, the file request\nwill no longer accept new submissions, and any visitor\nto the file request URL will receive a `HTTP 404` status\ncode.\n\nThis will default to the value on the existing file request.',
      jsonSchemaExamples: ['active'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional new title for the file request. This can be\nused to change the title of the file request.\n\nThis will default to the value on the existing file request.',
      jsonSchemaExamples: ['Please upload required documents'],
    }),
  ),
})
  .annotate({ description: 'The request body to update a file request.' })
  .annotate({ identifier: 'FileRequestUpdateRequest' })

export type FileRequestUpdateRequest = Schema.Schema.Type<typeof FileRequestUpdateRequestSchema>

export const FileRequestCopyRequestSchema = (() => {
  const M0 = FileRequestUpdateRequestSchema
  const M1 = Schema.Struct({
    folder: Schema.optionalKey(
      Schema.Struct({
        id: Schema.String.annotate({
          description: 'The ID of the folder to associate the new\nfile request to.',
          jsonSchemaExamples: ['42037322'],
        }),
        type: Schema.optionalKey(
          Schema.Literal('folder').annotate({
            description: '`folder`',
            jsonSchemaExamples: ['folder'],
          }),
        ),
      }).annotate({ description: 'The folder to associate the new file request to.' }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({ description: 'The request body to copy a file request.' })
  .annotate({ identifier: 'FileRequestCopyRequest' })

export type FileRequestCopyRequest = Schema.Schema.Type<typeof FileRequestCopyRequestSchema>

export const FileVersionSchema = (() => {
  const M0 = FileVersionMiniSchema
  const M1 = Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When the file version object was created',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When the file version object was last updated',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    modified_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The user who last updated the file version',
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the file version',
        jsonSchemaExamples: ['tigers.jpeg'],
      }),
    ),
    purged_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'When the file version object will be permanently deleted.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    restored_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'When the file version was restored from the trash.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    restored_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The user who restored the file version from the trash.',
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    size: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'Size of the file version in bytes',
          jsonSchemaExamples: [629644],
        }),
    ),
    trashed_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'When the file version object was trashed.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    trashed_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({ description: 'The user who trashed the file version' })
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    uploader_display_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The display name of the user that uploaded the file. In most cases this is the\nname of the user logged in at the time of the upload.\n\nIf the file was uploaded using a File Request form that requires the user to\nprovide an email address, this field is populated with that email address. If\nan email address was not required in the File Request form, this field is set\nto return a value of `File Request`.\n\nIn all other anonymous cases where no email was provided this field\nwill default to a value of `Someone`.',
        jsonSchemaExamples: ['Ellis Wiggins'],
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({ description: 'A standard representation of a file version' })
  .annotate({ identifier: 'FileVersion' })

export type FileVersion = Schema.Schema.Type<typeof FileVersionSchema>

export const FileVersionFullSchema = (() => {
  const M0 = FileVersionSchema
  const M1 = Schema.Struct({
    version_number: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The version number of this file version',
        jsonSchemaExamples: ['1'],
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    description:
      'A full representation of a file version, as can be returned from any\nfile version API endpoints by default',
  })
  .annotate({ identifier: 'FileVersion--Full' })

export type FileVersionFull = Schema.Schema.Type<typeof FileVersionFullSchema>

export const LegalHoldPolicyAssignmentBaseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this legal hold assignment',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('legal_hold_policy_assignment').annotate({
      description: '`legal_hold_policy_assignment`',
      jsonSchemaExamples: ['legal_hold_policy_assignment'],
    }),
  ),
})
  .annotate({
    description:
      "Legal Hold Assignments are used to assign Legal Hold\nPolicies to Users, Folders, Files, or File Versions.\n\nCreating a Legal Hold Assignment puts a hold\non the File-Versions that belong to the Assignment's\n'apply-to' entity.",
  })
  .annotate({ identifier: 'LegalHoldPolicyAssignment--Base' })

export type LegalHoldPolicyAssignmentBase = Schema.Schema.Type<
  typeof LegalHoldPolicyAssignmentBaseSchema
>

export const LegalHoldPolicyMiniSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this legal hold policy',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('legal_hold_policy').annotate({
      description: '`legal_hold_policy`',
      jsonSchemaExamples: ['legal_hold_policy'],
    }),
  ),
})
  .annotate({ description: 'A mini legal hold policy' })
  .annotate({ identifier: 'LegalHoldPolicy--Mini' })

export type LegalHoldPolicyMini = Schema.Schema.Type<typeof LegalHoldPolicyMiniSchema>

export const LegalHoldPolicyAssignmentSchema = (() => {
  const M0 = LegalHoldPolicyAssignmentBaseSchema
  const M1 = Schema.Struct({
    assigned_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When the legal hold policy assignment object was\ncreated',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    assigned_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The user who created the legal hold policy\nassignment',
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    assigned_to: Schema.optionalKey(
      Schema.Union([FileSchema, FolderSchema, WebLinkSchema]).check(
        Schema.makeFilter((input) =>
          Schema.is(
            Schema.Unknown.annotate({
              description:
                'The item that the the legal hold policy\nis assigned to. Includes type and ID.',
            }),
          )(input),
        ),
      ),
    ),
    deleted_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          "When the assignment release request was sent.\n(Because it can take time for an assignment to fully\ndelete, this isn't quite the same time that the\nassignment is fully deleted). If null, Assignment\nwas not deleted.",
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    legal_hold_policy: Schema.optionalKey(
      (() => {
        const M0 = LegalHoldPolicyMiniSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The policy that the legal hold policy assignment\nis part of',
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    description:
      "Legal Hold Assignments are used to assign Legal Hold\nPolicies to Users, Folders, Files, or File Versions.\n\nCreating a Legal Hold Assignment puts a hold\non the File-Versions that belong to the Assignment's\n'apply-to' entity.",
  })
  .annotate({ identifier: 'LegalHoldPolicyAssignment' })

export type LegalHoldPolicyAssignment = Schema.Schema.Type<typeof LegalHoldPolicyAssignmentSchema>

export const FileVersionLegalHoldSchema = Schema.Struct({
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Time that this File-Version-Legal-Hold was\ndeleted.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  file: Schema.optionalKey(
    (() => {
      const M0 = FileMiniSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The file for the file version held.\nNote that there is no guarantee that the current\nversion of this file is held.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  file_version: Schema.optionalKey(
    (() => {
      const M0 = FileVersionMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The file version that is held' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this file version legal hold',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  legal_hold_policy_assignments: Schema.optionalKey(
    Schema.Array(LegalHoldPolicyAssignmentSchema).annotate({
      description: 'List of assignments contributing to this Hold.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('file_version_legal_hold').annotate({
      description: '`file_version_legal_hold`',
      jsonSchemaExamples: ['file_version_legal_hold'],
    }),
  ),
})
  .annotate({
    description: 'File-Version-Legal-Hold is an entity representing all\nholds on a File Version.',
  })
  .annotate({ identifier: 'FileVersionLegalHold' })

export type FileVersionLegalHold = Schema.Schema.Type<typeof FileVersionLegalHoldSchema>

export const FileVersionLegalHoldsSchema = Schema.Struct({
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    next_marker: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The marker for the start of the next page of results.',
          jsonSchemaExamples: [3000],
        }),
    ),
    prev_marker: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The marker for the start of the previous page of results.',
          jsonSchemaExamples: [1000],
        }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination',
  }).fields,
  ...Schema.Struct({ entries: Schema.optionalKey(Schema.Array(FileVersionLegalHoldSchema)) })
    .fields,
})
  .annotate({ description: 'A list of file version legal holds.' })
  .annotate({ identifier: 'FileVersionLegalHolds' })

export type FileVersionLegalHolds = Schema.Schema.Type<typeof FileVersionLegalHoldsSchema>

export const RetentionPolicyBaseSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier that represents a retention policy.',
    jsonSchemaExamples: ['12345'],
  }),
  type: Schema.Literal('retention_policy').annotate({
    description: '`retention_policy`',
    jsonSchemaExamples: ['retention_policy'],
  }),
})
  .annotate({ description: 'A base representation of a retention policy.' })
  .annotate({ identifier: 'RetentionPolicy--Base' })

export type RetentionPolicyBase = Schema.Schema.Type<typeof RetentionPolicyBaseSchema>

export const RetentionPolicyMiniSchema = (() => {
  const M0 = RetentionPolicyBaseSchema
  const M1 = Schema.Struct({
    disposition_action: Schema.optionalKey(
      Schema.Literals(['permanently_delete', 'remove_retention']).annotate({
        description:
          'The disposition action of the retention policy.\nThis action can be `permanently_delete`, which\nwill cause the content retained by the policy\nto be permanently deleted, or `remove_retention`,\nwhich will lift the retention policy from the content,\nallowing it to be deleted by users,\nonce the retention policy has expired.',
        jsonSchemaExamples: ['permanently_delete'],
      }),
    ),
    policy_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name given to the retention policy.',
        jsonSchemaExamples: ['Some Policy Name'],
      }),
    ),
    retention_length: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
        jsonSchemaExamples: ['365'],
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    description:
      'A mini representation of a retention policy, used when\nnested within another resource.',
  })
  .annotate({ identifier: 'RetentionPolicy--Mini' })

export type RetentionPolicyMini = Schema.Schema.Type<typeof RetentionPolicyMiniSchema>

export const FileVersionRetentionSchema = Schema.Struct({
  applied_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When this file version retention object was\ncreated',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  disposition_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the retention expires on this file\nversion retention',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  file: Schema.optionalKey(
    (() => {
      const M0 = FileMiniSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The file this file version retention was applied to',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  file_version: Schema.optionalKey(
    (() => {
      const M0 = FileVersionMiniSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The file version this file version retention was\napplied to',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this file version retention.',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('file_version_retention').annotate({
      description: '`file_version_retention`',
      jsonSchemaExamples: ['file_version_retention'],
    }),
  ),
  winning_retention_policy: Schema.optionalKey(
    (() => {
      const M0 = RetentionPolicyMiniSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The winning retention policy applied to this file\nversion retention. A file version can have multiple\nretention policies applied.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      'A retention policy blocks permanent deletion of content\nfor a specified amount of time. Admins can apply policies to\nspecified folders, or an entire enterprise. A file version retention\nis a  record for a retained file version. To use this feature,\nyou must  have the manage retention policies scope enabled for your\nAPI key via  your application management console. For more information\nabout retention policies, please visit our help documentation',
  })
  .annotate({ identifier: 'FileVersionRetention' })

export type FileVersionRetention = Schema.Schema.Type<typeof FileVersionRetentionSchema>

export const FileVersionRetentionsSchema = Schema.Struct({
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    next_marker: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The marker for the start of the next page of results.',
          jsonSchemaExamples: [3000],
        }),
    ),
    prev_marker: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The marker for the start of the previous page of results.',
          jsonSchemaExamples: [1000],
        }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination',
  }).fields,
  ...Schema.Struct({ entries: Schema.optionalKey(Schema.Array(FileVersionRetentionSchema)) })
    .fields,
})
  .annotate({ description: 'A list of file version retentions.' })
  .annotate({ identifier: 'FileVersionRetentions' })

export type FileVersionRetentions = Schema.Schema.Type<typeof FileVersionRetentionsSchema>

export const FileVersionsSchema = Schema.Struct({
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    offset: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [2000],
        }),
    ),
    order: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          by: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The field to order by',
              jsonSchemaExamples: ['type'],
            }),
          ),
          direction: Schema.optionalKey(
            Schema.Literals(['ASC', 'DESC']).annotate({
              description: 'The direction to order by, either ascending or descending',
              jsonSchemaExamples: ['ASC'],
            }),
          ),
        }).annotate({ description: 'The order in which a pagination is ordered' }),
      ).annotate({
        description:
          'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      }),
    ),
    total_count: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [5000],
        }),
    ),
  }).annotate({ description: 'The part of an API response that describes pagination' }).fields,
  ...Schema.Struct({ entries: Schema.optionalKey(Schema.Array(FileVersionSchema)) }).fields,
})
  .annotate({ description: 'A list of file versions' })
  .annotate({ identifier: 'FileVersions' })

export type FileVersions = Schema.Schema.Type<typeof FileVersionsSchema>

export const FilesSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(FileSchema).annotate({ description: 'A list of files' }),
  ),
  total_count: Schema.optionalKey(
    Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The number of files.', jsonSchemaExamples: [1] }),
  ),
})
  .annotate({ description: 'A list of files' })
  .annotate({ identifier: 'Files' })

export type Files = Schema.Schema.Type<typeof FilesSchema>

export const FilesUnderRetentionSchema = Schema.Struct({
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    next_marker: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The marker for the start of the next page of results.',
          jsonSchemaExamples: [3000],
        }),
    ),
    prev_marker: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The marker for the start of the previous page of results.',
          jsonSchemaExamples: [1000],
        }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination',
  }).fields,
  ...Schema.Struct({ entries: Schema.optionalKey(Schema.Array(FileMiniSchema)) }).fields,
})
  .annotate({ description: 'A list of files under retention.' })
  .annotate({ identifier: 'FilesUnderRetention' })

export type FilesUnderRetention = Schema.Schema.Type<typeof FilesUnderRetentionSchema>

export const FolderFullSchema = (() => {
  const M0 = FolderSchema
  const M1 = Schema.Struct({
    allowed_invitee_roles: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
          'editor',
          'viewer',
          'previewer',
          'uploader',
          'previewer uploader',
          'viewer uploader',
          'co-owner',
        ]),
      ).annotate({
        description:
          'A list of the types of roles that user can be invited at\nwhen sharing this folder.',
        jsonSchemaExamples: [['editor']],
      }),
    ),
    allowed_shared_link_access_levels: Schema.optionalKey(
      Schema.Array(Schema.Literals(['open', 'company', 'collaborators'])).annotate({
        description:
          'A list of access levels that are available\nfor this folder.\n\nFor some folders, like the root folder, this will always\nbe an empty list as sharing is not allowed at that level.',
        jsonSchemaExamples: [['open']],
      }),
    ),
    can_non_owners_invite: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Specifies if users who are not the owner\nof the folder can invite new collaborators to the folder.',
        jsonSchemaExamples: [true],
      }).check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
    ),
    can_non_owners_view_collaborators: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Specifies if collaborators who are not owners\nof this folder are restricted from viewing other\ncollaborations on this folder.\n\nIt also restricts non-owners from inviting new\ncollaborators.',
        jsonSchemaExamples: [true],
      }),
    ),
    classification: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          color: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The color that is used to display the\nclassification label in a user-interface. Colors are defined by the admin\nor co-admin who created the classification in the Box web app.',
              jsonSchemaExamples: ['#FF0000'],
            }),
          ),
          definition: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An explanation of the meaning of this classification.',
              jsonSchemaExamples: ['Content that should not be shared outside the company.'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the classification',
              jsonSchemaExamples: ['Top Secret'],
            }),
          ),
        })
          .annotate({ description: 'The classification applied to an item' })
          .check(
            Schema.makeFilter((input) =>
              Schema.is(
                Schema.Unknown.annotate({
                  description: 'Details about the classification applied to this folder.',
                }),
              )(input),
            ),
          ),
      ),
    ),
    has_collaborations: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Specifies if this folder has any other collaborators.',
        jsonSchemaExamples: [true],
      }),
    ),
    is_accessible_via_shared_link: Schema.optionalKey(
      Schema.Literals([true, false]).annotate({
        description:
          'Specifies if the folder can be accessed\nwith the direct shared link or a shared link\nto a parent folder.',
        jsonSchemaExamples: [true],
      }),
    ),
    is_collaboration_restricted_to_enterprise: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Specifies if new invites to this folder are restricted to users\nwithin the enterprise. This does not affect existing\ncollaborations.',
        jsonSchemaExamples: [true],
      }).check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
    ),
    is_externally_owned: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Specifies if this folder is owned by a user outside of the\nauthenticated enterprise.',
        jsonSchemaExamples: [true],
      }),
    ),
    metadata: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Record(Schema.String, MetadataSchema).annotate({
          description:
            'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.',
          jsonSchemaExamples: [
            {
              marketingCollateral: {
                $canEdit: true,
                $id: '01234500-12f1-1234-aa12-b1d234cb567e',
                $parent: 'folder_59449484661',
                $scope: 'enterprise_27335',
                $template: 'marketingCollateral',
                $type: 'properties-6bcba49f-ca6d-4d2a-a758-57fe6edf44d0',
                $typeVersion: 2,
                $version: 1,
              },
            },
          ],
        }),
      )
        .annotate({
          description:
            'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.\n\nTo access the metadata for a file or folder, first use the\nmetadata endpoints to determine the metadata templates available to your\nenterprise.\n\nThen use the `GET /files/:id` or `GET /folder/:id`\nendpoint with the `fields` query parameter to get\nthe metadata by ID.\n\nTo request a metadata instance for a particular `scope` and `templateKey`\nuse the following format for the `fields` parameter:\n`metadata.<scope>.<templateKey>`\n\nFor example, `?fields=metadata.enterprise_27335.marketingCollateral`.',
          jsonSchemaExamples: [
            {
              enterprise_27335: {
                marketingCollateral: {
                  $canEdit: true,
                  $id: '01234500-12f1-1234-aa12-b1d234cb567e',
                  $parent: 'folder_59449484661',
                  $scope: 'enterprise_27335',
                  $template: 'marketingCollateral',
                  $type: 'properties-6bcba49f-ca6d-4d2a-a758-57fe6edf44d0',
                  $typeVersion: 2,
                  $version: 1,
                },
              },
            },
          ],
        })
        .check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Unknown.annotate({
                description:
                  'An object containing the metadata instances that have been\nattached to this folder.\n\nEach metadata instance is uniquely identified by its `scope` and\n`templateKey`. There can only be one instance of any metadata\ntemplate attached to each folder. Each metadata instance is nested\nwithin an object with the `templateKey` as the key, which again\nitself is nested in an object with the `scope` as the key.',
              }),
            )(input),
          ),
        ),
    ),
    permissions: Schema.optionalKey(
      Schema.Struct({
        ...Schema.Struct({
          can_delete: Schema.Boolean.annotate({
            description: 'Specifies if the current user can delete this item.',
            jsonSchemaExamples: [true],
          }),
          can_download: Schema.Boolean.annotate({
            description: 'Specifies if the current user can download this item.',
            jsonSchemaExamples: [true],
          }),
          can_invite_collaborator: Schema.Boolean.annotate({
            description:
              'Specifies if the current user can invite new\nusers to collaborate on this item, and if the user can\nupdate the role of a user already collaborated on this\nitem.',
            jsonSchemaExamples: [true],
          }),
          can_rename: Schema.Boolean.annotate({
            description: 'Specifies if the user can rename this item.',
            jsonSchemaExamples: [true],
          }),
          can_set_share_access: Schema.Boolean.annotate({
            description:
              'Specifies if the user can change the access level of an\nexisting shared link on this item.',
            jsonSchemaExamples: [true],
          }),
          can_share: Schema.Boolean.annotate({
            description: 'Specifies if the user can create a shared link for this item.',
            jsonSchemaExamples: [true],
          }),
        }).annotate({ description: 'The permissions that the authenticated user has for an item.' })
          .fields,
        ...Schema.Struct({
          can_upload: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Specifies if the user can upload into this folder.',
              jsonSchemaExamples: [true],
            }),
          ),
        }).fields,
      })
        .annotate({ description: 'The permissions that the authenticated user has for a folder.' })
        .check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Unknown.annotate({
                description: 'Describes the permissions that the current user has\nfor this folder',
              }),
            )(input),
          ),
          Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input)),
        ),
    ),
    sync_state: Schema.optionalKey(
      Schema.Literals(['synced', 'not_synced', 'partially_synced']).annotate({
        description:
          "Specifies whether a folder should be synced to a\nuser's device or not. This is used by Box Sync\n(discontinued) and is not used by Box Drive.",
        jsonSchemaExamples: ['synced'],
      }),
    ),
    tags: Schema.optionalKey(
      Schema.Array(Schema.String)
        .check(Schema.isMinLength(1), Schema.isMaxLength(100))
        .annotate({
          description:
            "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
          jsonSchemaExamples: [['approved']],
        })
        .check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
    ),
    watermark_info: Schema.optionalKey(
      Schema.Struct({
        is_watermarked: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Specifies if this item has a watermark applied.',
            jsonSchemaExamples: [true],
          }),
        ),
      })
        .annotate({ description: 'Details about the watermark applied to this item' })
        .check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Unknown.annotate({
                description: 'Details about the watermark applied to this folder',
              }),
            )(input),
          ),
          Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input)),
        ),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    description:
      'A full representation of a folder, as can be returned from any\nfolder API endpoints by default',
  })
  .annotate({ identifier: 'Folder--Full' })

export type FolderFull = Schema.Schema.Type<typeof FolderFullSchema>

export const FolderLockSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the folder lock object was created.',
      jsonSchemaExamples: ['2020-09-14T23:12:53Z'],
    }),
  ),
  created_by: Schema.optionalKey(
    (() => {
      const M0 = UserBaseSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The user or group that created the lock.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  folder: Schema.optionalKey(
    (() => {
      const M0 = FolderMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The folder that the lock applies to.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this folder lock.',
      jsonSchemaExamples: ['12345678'],
    }),
  ),
  lock_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The lock type, always `freeze`.',
      jsonSchemaExamples: ['freeze'],
    }),
  ),
  locked_operations: Schema.optionalKey(
    Schema.Struct({
      delete: Schema.Boolean.annotate({
        description: 'Whether deleting the folder is restricted.',
        jsonSchemaExamples: [true],
      }),
      move: Schema.Boolean.annotate({
        description: 'Whether moving the folder is restricted.',
        jsonSchemaExamples: [true],
      }),
    }).annotate({
      description:
        'The operations that have been locked. Currently the `move`\nand `delete` operations cannot be locked separately, and both need to be\nset to `true`.\n',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object type, always `folder_lock`.',
      jsonSchemaExamples: ['folder_lock'],
    }),
  ),
})
  .annotate({
    description:
      'Folder locks define access restrictions placed by folder owners\nto prevent specific folders from being moved or deleted.',
  })
  .annotate({ identifier: 'FolderLock' })

export type FolderLock = Schema.Schema.Type<typeof FolderLockSchema>

export const FolderLocksSchema = Schema.Struct({
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    next_marker: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The marker for the start of the next page of results.',
          jsonSchemaExamples: [3000],
        }),
    ),
    prev_marker: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The marker for the start of the previous page of results.',
          jsonSchemaExamples: [1000],
        }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination',
  }).fields,
  ...Schema.Struct({ entries: Schema.optionalKey(Schema.Array(FolderLockSchema)) }).fields,
})
  .annotate({ description: 'A list of folder locks' })
  .annotate({ identifier: 'FolderLocks' })

export type FolderLocks = Schema.Schema.Type<typeof FolderLocksSchema>

export const GroupBaseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this object',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('group').annotate({ description: '`group`', jsonSchemaExamples: ['group'] }),
  ),
})
  .annotate({ description: 'A base representation of a group.' })
  .annotate({ identifier: 'Group--Base' })

export type GroupBase = Schema.Schema.Type<typeof GroupBaseSchema>

export const GroupMiniSchema = (() => {
  const M0 = GroupBaseSchema
  const M1 = Schema.Struct({
    group_type: Schema.optionalKey(
      Schema.Literals(['managed_group', 'all_users_group']).annotate({
        description: 'The type of the group.',
        jsonSchemaExamples: ['managed_group'],
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the group',
        jsonSchemaExamples: ['Support'],
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({ description: 'Mini representation of a group, including id and name of\ngroup.' })
  .annotate({ identifier: 'Group--Mini' })

export type GroupMini = Schema.Schema.Type<typeof GroupMiniSchema>

export const GroupSchema = (() => {
  const M0 = GroupMiniSchema
  const M1 = Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When the group object was created',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When the group object was last modified',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    description:
      'A standard representation of a group, as returned from any\ngroup API endpoints by default',
  })
  .annotate({ identifier: 'Group' })

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const GroupFullSchema = (() => {
  const M0 = GroupSchema
  const M1 = Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description: 'Human readable description of the group.',
        jsonSchemaExamples: ['Support Group - as imported from Active Directory'],
      }),
    ),
    external_sync_identifier: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group. Example values of this field\ncould be an Active Directory Object ID or a Google\nGroup ID.  We recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
        jsonSchemaExamples: ['AD:123456'],
      }),
    ),
    invitability_level: Schema.optionalKey(
      Schema.Literals(['admins_only', 'admins_and_members', 'all_managed_users']).annotate({
        description:
          "Specifies who can invite the group to collaborate\non items.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
        jsonSchemaExamples: ['admins_only'],
      }),
    ),
    member_viewability_level: Schema.optionalKey(
      Schema.Literals(['admins_only', 'admins_and_members', 'all_managed_users']).annotate({
        description:
          "Specifies who can view the members of the group\n(Get Memberships for Group).\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin\n* `admins_and_members` - all admins and group members\n* `all_managed_users` - all managed users in the\n  enterprise",
        jsonSchemaExamples: ['admins_only'],
      }),
    ),
    permissions: Schema.optionalKey(
      Schema.Struct({
        can_invite_as_collaborator: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Specifies if the user can invite the group to collaborate on any items.',
            jsonSchemaExamples: [true],
          }),
        ),
      })
        .annotate({ description: 'The permissions that the authenticated user has for a group.' })
        .check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Unknown.annotate({
                description: 'Describes the permissions that the current user has\nfor this group.',
              }),
            )(input),
          ),
        ),
    ),
    provenance: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description:
          'Keeps track of which external source this group is\ncoming from (e.g. "Active Directory", "Google Groups",\n"Facebook Groups").  Setting this will\nalso prevent Box users from editing the group name\nand its members directly via the Box web application.\nThis is desirable for one-way syncing of groups.',
        jsonSchemaExamples: ['Active Directory'],
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    description:
      'Groups contain a set of users, and can be used in place of\nusers in some operations, such as collaborations.',
  })
  .annotate({ identifier: 'Group--Full' })

export type GroupFull = Schema.Schema.Type<typeof GroupFullSchema>

export const GroupMembershipSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time this membership was created.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  group: Schema.optionalKey(
    (() => {
      const M0 = GroupMiniSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The group that the membership applies to',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this group membership',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  modified_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time this membership was last modified.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  role: Schema.optionalKey(
    Schema.Literals(['member', 'admin']).annotate({
      description: 'The role of the user in the group.',
      jsonSchemaExamples: ['member'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('group_membership').annotate({
      description: '`group_membership`',
      jsonSchemaExamples: ['group_membership'],
    }),
  ),
  user: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user that the membership applies to' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  .annotate({ description: 'Membership is used to signify that a user is part of a\ngroup.' })
  .annotate({ identifier: 'GroupMembership' })

export type GroupMembership = Schema.Schema.Type<typeof GroupMembershipSchema>

export const GroupMembershipsSchema = Schema.Struct({
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    offset: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [2000],
        }),
    ),
    order: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          by: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The field to order by',
              jsonSchemaExamples: ['type'],
            }),
          ),
          direction: Schema.optionalKey(
            Schema.Literals(['ASC', 'DESC']).annotate({
              description: 'The direction to order by, either ascending or descending',
              jsonSchemaExamples: ['ASC'],
            }),
          ),
        }).annotate({ description: 'The order in which a pagination is ordered' }),
      ).annotate({
        description:
          'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      }),
    ),
    total_count: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [5000],
        }),
    ),
  }).annotate({ description: 'The part of an API response that describes pagination' }).fields,
  ...Schema.Struct({ entries: Schema.optionalKey(Schema.Array(GroupMembershipSchema)) }).fields,
})
  .annotate({ description: 'A list of group memberships.' })
  .annotate({ identifier: 'GroupMemberships' })

export type GroupMemberships = Schema.Schema.Type<typeof GroupMembershipsSchema>

export const GroupsSchema = Schema.Struct({
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    offset: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [2000],
        }),
    ),
    order: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          by: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The field to order by',
              jsonSchemaExamples: ['type'],
            }),
          ),
          direction: Schema.optionalKey(
            Schema.Literals(['ASC', 'DESC']).annotate({
              description: 'The direction to order by, either ascending or descending',
              jsonSchemaExamples: ['ASC'],
            }),
          ),
        }).annotate({ description: 'The order in which a pagination is ordered' }),
      ).annotate({
        description:
          'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      }),
    ),
    total_count: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [5000],
        }),
    ),
  }).annotate({ description: 'The part of an API response that describes pagination' }).fields,
  ...Schema.Struct({ entries: Schema.optionalKey(Schema.Array(GroupMiniSchema)) }).fields,
})
  .annotate({ description: 'A list of groups.' })
  .annotate({ identifier: 'Groups' })

export type Groups = Schema.Schema.Type<typeof GroupsSchema>

export const InviteSchema = Schema.Struct({
  actionable_by: Schema.optionalKey(UserMiniSchema),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the invite was created',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this invite',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  invited_by: Schema.optionalKey(UserMiniSchema),
  invited_to: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The unique identifier for this enterprise.',
          jsonSchemaExamples: ['11446498'],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the enterprise',
          jsonSchemaExamples: ['Acme Inc.'],
        }),
      ),
      type: Schema.optionalKey(
        Schema.Literal('enterprise').annotate({
          description: '`enterprise`',
          jsonSchemaExamples: ['enterprise'],
        }),
      ),
    }).annotate({ description: 'A representation of a Box enterprise' }),
  ),
  modified_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the invite was modified.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the invite',
      jsonSchemaExamples: ['pending'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('invite').annotate({ description: '`invite`', jsonSchemaExamples: ['invite'] }),
  ),
})
  .annotate({ description: 'An invite for a user to an enterprise.' })
  .annotate({ identifier: 'Invite' })

export type Invite = Schema.Schema.Type<typeof InviteSchema>

export const KeywordSkillCardSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The optional date and time this card was created at.',
      jsonSchemaExamples: ['2018-04-13T13:53:23-07:00'],
    }),
  ),
  entries: Schema.Array(
    Schema.Struct({
      text: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The text of the keyword.',
          jsonSchemaExamples: ['keyword1'],
        }),
      ),
    }).annotate({ description: 'An entry in the `entries` attribute of a metadata card' }),
  ).annotate({ description: 'An list of entries in the metadata card.' }),
  invocation: Schema.Struct({
    id: Schema.String.annotate({
      description:
        'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
      jsonSchemaExamples: ['image-recognition-service-123'],
    }),
    type: Schema.Literal('skill_invocation').annotate({
      description: '`skill_invocation`',
      jsonSchemaExamples: ['skill_invocation'],
    }),
  }).annotate({
    description:
      'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
  }),
  skill: Schema.Struct({
    id: Schema.String.annotate({
      description: 'A custom identifier that represent the service that\napplied this metadata.',
      jsonSchemaExamples: ['image-recognition-service'],
    }),
    type: Schema.Literal('service').annotate({
      description: '`service`',
      jsonSchemaExamples: ['service'],
    }),
  }).annotate({ description: 'The service that applied this metadata.' }),
  skill_card_title: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.String.annotate({
          description: 'An optional identifier for the title.',
          jsonSchemaExamples: ['labels'],
        }),
      ),
      message: Schema.String.annotate({
        description: 'The actual title to show in the UI.',
        jsonSchemaExamples: ['Labels'],
      }),
    }).annotate({ description: 'The title of the card.' }),
  ),
  skill_card_type: Schema.Literal('keyword').annotate({
    description: '`keyword`',
    jsonSchemaExamples: ['keyword'],
  }),
  type: Schema.Literal('skill_card').annotate({
    description: '`skill_card`',
    jsonSchemaExamples: ['skill_card'],
  }),
})
  .annotate({ description: 'A skill card that contains a set of keywords' })
  .annotate({ identifier: 'KeywordSkillCard' })

export type KeywordSkillCard = Schema.Schema.Type<typeof KeywordSkillCardSchema>

export const LegalHoldPolicySchema = (() => {
  const M0 = LegalHoldPolicyMiniSchema
  const M1 = Schema.Struct({
    assignment_counts: Schema.optionalKey(
      Schema.Struct({
        file: Schema.optionalKey(
          Schema.Union([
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
              description: 'The number of files this policy is applied to',
              jsonSchemaExamples: [3],
            }),
        ),
        file_version: Schema.optionalKey(
          Schema.Union([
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
              description: 'The number of file versions this policy is applied to',
              jsonSchemaExamples: [4],
            }),
        ),
        folder: Schema.optionalKey(
          Schema.Union([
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
              description: 'The number of folders this policy is applied to',
              jsonSchemaExamples: [2],
            }),
        ),
        user: Schema.optionalKey(
          Schema.Union([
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
              description: 'The number of users this policy is applied to',
              jsonSchemaExamples: [1],
            }),
        ),
      }).annotate({
        description: 'Counts of assignments within this a legal hold policy by item type',
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When the legal hold policy object was created',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    created_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The user who created the legal hold policy object',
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    deleted_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          "When the policy release request was sent. (Because\nit can take time for a policy to fully delete, this\nisn't quite the same time that the policy is fully deleted).\n\nIf `null`, the policy was not deleted.",
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ).annotate({
        description:
          'Description of the legal hold policy. Optional\nproperty with a 500 character limit.',
        jsonSchemaExamples: ['Postman created policy'],
      }),
    ),
    filter_ended_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'User-specified, optional date filter applies to\nCustodian assignments only',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    filter_started_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'User-specified, optional date filter applies to\nCustodian assignments only',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'When the legal hold policy object was modified.\nDoes not update when assignments are added or removed.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    policy_name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 254, {
          expected: 'a string of at most 254 characters',
        }),
      ).annotate({
        description: 'Name of the legal hold policy.',
        jsonSchemaExamples: ['Policy 4'],
      }),
    ),
    release_notes: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ).annotate({
        description: 'Optional notes about why the policy was created.',
        jsonSchemaExamples: ['Example'],
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['active', 'applying', 'releasing', 'released']).annotate({
        description:
          "* 'active' - the policy is not in a transition state\n* 'applying' - that the policy is in the process of\n  being applied\n* 'releasing' - that the process is in the process\n  of being released\n* 'released' - the policy is no longer active",
        jsonSchemaExamples: ['active'],
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    description:
      'Legal Hold Policy information describes the basic\ncharacteristics of the Policy, such as name, description,\nand filter dates.',
  })
  .annotate({ identifier: 'LegalHoldPolicy' })

export type LegalHoldPolicy = Schema.Schema.Type<typeof LegalHoldPolicySchema>

export const LegalHoldPoliciesSchema = Schema.Struct({
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    next_marker: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The marker for the start of the next page of results.',
          jsonSchemaExamples: [3000],
        }),
    ),
    prev_marker: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The marker for the start of the previous page of results.',
          jsonSchemaExamples: [1000],
        }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination',
  }).fields,
  ...Schema.Struct({ entries: Schema.optionalKey(Schema.Array(LegalHoldPolicySchema)) }).fields,
})
  .annotate({ description: 'A list of legal hold policies.' })
  .annotate({ identifier: 'LegalHoldPolicies' })

export type LegalHoldPolicies = Schema.Schema.Type<typeof LegalHoldPoliciesSchema>

export const LegalHoldPolicyAssignmentsSchema = Schema.Struct({
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    next_marker: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The marker for the start of the next page of results.',
          jsonSchemaExamples: [3000],
        }),
    ),
    prev_marker: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The marker for the start of the previous page of results.',
          jsonSchemaExamples: [1000],
        }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination',
  }).fields,
  ...Schema.Struct({
    entries: Schema.optionalKey(Schema.Array(LegalHoldPolicyAssignmentBaseSchema)),
  }).fields,
})
  .annotate({ description: 'A list of legal hold policies assignments.' })
  .annotate({ identifier: 'LegalHoldPolicyAssignments' })

export type LegalHoldPolicyAssignments = Schema.Schema.Type<typeof LegalHoldPolicyAssignmentsSchema>

export const MetadataFullSchema = (() => {
  const M0 = MetadataSchema
  const M1 = Schema.Struct({
    $canEdit: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the user can edit this metadata instance.',
        jsonSchemaExamples: [true],
      }),
    ),
    $id: Schema.optionalKey(
      Schema.String.check(
        Schema.isUUID(),
        Schema.makeFilter((input) => [...input].length <= 36, {
          expected: 'a string of at most 36 characters',
        }),
      ).annotate({
        description: 'A UUID to identify the metadata instance.',
        jsonSchemaExamples: ['01234500-12f1-1234-aa12-b1d234cb567e'],
      }),
    ),
    $type: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A unique identifier for the "type" of this instance. This is an\ninternal system property and should not be used by a client\napplication.',
        jsonSchemaExamples: ['properties-6bcba49f-ca6d-4d2a-a758-57fe6edf44d0'],
      }),
    ),
    $typeVersion: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The last-known version of the template of the object. This is an\ninternal system property and should not be used by a client\napplication.',
        jsonSchemaExamples: [2],
      }),
    ),
  })
  const M2 = Schema.Record(
    Schema.String,
    Schema.Unknown.annotate({ jsonSchemaExamples: ['Aaron Levie'] }),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    description: 'An instance of a metadata template, which has been applied to a file or\nfolder.',
  })
  .annotate({ identifier: 'Metadata--Full' })

export type MetadataFull = Schema.Schema.Type<typeof MetadataFullSchema>

export const MetadataCascadePolicySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the metadata cascade policy object',
      jsonSchemaExamples: ['6fd4ff89-8fc1-42cf-8b29-1890dedd26d7'],
    }),
  ),
  owner_enterprise: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The ID of the enterprise that owns the policy.',
          jsonSchemaExamples: ['690678'],
        }),
      ),
      type: Schema.optionalKey(
        Schema.Literal('enterprise').annotate({
          description: '`enterprise`',
          jsonSchemaExamples: ['enterprise'],
        }),
      ),
    }).annotate({ description: 'The enterprise that owns this policy.' }),
  ),
  parent: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The ID of the folder the policy is applied to.',
          jsonSchemaExamples: ['1234567'],
        }),
      ),
      type: Schema.optionalKey(
        Schema.Literal('folder').annotate({
          description: '`folder`',
          jsonSchemaExamples: ['folder'],
        }),
      ),
    }).annotate({ description: 'Represent the folder the policy is applied to.' }),
  ),
  scope: Schema.optionalKey(
    Schema.Literals(['global', 'enterprise_*']).annotate({
      description:
        "The scope of the of the template that is cascaded down to the folder's\nchildren.",
      jsonSchemaExamples: ['global'],
    }),
  ),
  templateKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The key of the template that is cascaded down to the folder's\nchildren.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: e://get-metadata-templates-enterprise\n[file]: e://get-files-id-metadata\n[folder]: e://get-folders-id-metadata",
      jsonSchemaExamples: ['productInfo'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('metadata_cascade_policy').annotate({
      description: '`metadata_cascade_policy`',
      jsonSchemaExamples: ['metadata_cascade_policy'],
    }),
  ),
})
  .annotate({
    description:
      'A metadata cascade policy automatically applies a metadata template instance\nto all the files and folders within the targeted folder.',
  })
  .annotate({ identifier: 'MetadataCascadePolicy' })

export type MetadataCascadePolicy = Schema.Schema.Type<typeof MetadataCascadePolicySchema>

export const MetadataCascadePoliciesSchema = Schema.Struct({
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    next_marker: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The marker for the start of the next page of results.',
          jsonSchemaExamples: [3000],
        }),
    ),
    prev_marker: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The marker for the start of the previous page of results.',
          jsonSchemaExamples: [1000],
        }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination',
  }).fields,
  ...Schema.Struct({ entries: Schema.optionalKey(Schema.Array(MetadataCascadePolicySchema)) })
    .fields,
})
  .annotate({ description: 'A list of metadata cascade policies.' })
  .annotate({ identifier: 'MetadataCascadePolicies' })

export type MetadataCascadePolicies = Schema.Schema.Type<typeof MetadataCascadePoliciesSchema>

export const MetadataFieldFilterDateRangeSchema = Schema.Record(
  Schema.String,
  Schema.Struct({
    gt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Specifies the (inclusive) lower bound for the metadata field\nvalue. The value of a field must be greater than (`gt`) or\nequal to this value for the search query to match this\ntemplate.',
        jsonSchemaExamples: ['2016-08-01T00:00:00Z'],
      }),
    ),
    lt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Specifies the (inclusive) upper bound for the metadata field\nvalue. The value of a field must be lower than (`lt`) or\nequal to this value for the search query to match this\ntemplate.',
        jsonSchemaExamples: ['2017-08-01T00:00:00Z'],
      }),
    ),
  }).annotate({
    description: 'Match a `date` metadata field to a range of values.',
    jsonSchemaExamples: [{ gt: '2016-08-01T00:00:00Z', lt: '2017-08-01T00:00:00Z' }],
  }),
)
  .annotate({
    description:
      'Specifies which `date` field on the template to filter the search\nresults by, specifying a range of dates that can match.',
    jsonSchemaExamples: [
      { expirationDate: { gt: '2016-08-01T00:00:00Z', lt: '2017-08-01T00:00:00Z' } },
    ],
  })
  .annotate({ identifier: 'MetadataFieldFilterDateRange' })

export type MetadataFieldFilterDateRange = Schema.Schema.Type<
  typeof MetadataFieldFilterDateRangeSchema
>

export const MetadataFieldFilterFloatSchema = Schema.Record(
  Schema.String,
  Schema.Number.annotate({
    description:
      'A mapping between a metadata `float` field key and\nthe value to match search results on.',
    jsonSchemaExamples: [10000],
  }),
)
  .annotate({
    description: 'Specifies which `float` field on the template to filter the search\nresults by.',
    jsonSchemaExamples: [{ contractValue: 10000 }],
  })
  .annotate({ identifier: 'MetadataFieldFilterFloat' })

export type MetadataFieldFilterFloat = Schema.Schema.Type<typeof MetadataFieldFilterFloatSchema>

export const MetadataFieldFilterFloatRangeSchema = Schema.Record(
  Schema.String,
  Schema.Struct({
    gt: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Specifies the (inclusive) lower bound for the metadata field\nvalue. The value of a field must be greater than (`gt`) or\nequal to this value for the search query to match this\ntemplate.',
        jsonSchemaExamples: [100000],
      }),
    ),
    lt: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Specifies the (inclusive) upper bound for the metadata field\nvalue. The value of a field must be lower than (`lt`) or\nequal to this value for the search query to match this\ntemplate.',
        jsonSchemaExamples: [200000],
      }),
    ),
  }).annotate({
    description:
      'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
    jsonSchemaExamples: [{ gt: 100000, lt: 200000 }],
  }),
)
  .annotate({
    description:
      'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
    jsonSchemaExamples: [{ contractValue: { gt: 100000, lt: 200000 } }],
  })
  .annotate({ identifier: 'MetadataFieldFilterFloatRange' })

export type MetadataFieldFilterFloatRange = Schema.Schema.Type<
  typeof MetadataFieldFilterFloatRangeSchema
>

export const MetadataFieldFilterMultiSelectSchema = Schema.Record(
  Schema.String,
  Schema.Array(Schema.String).annotate({
    description:
      'A mapping between a metadata `multiSelect` field key and\nthe one or more values to match search results on.\n\nWhen performing a search, the query will essentially\nperform an `OR` operation to match any template where any of\nthe provided values match this field.',
    jsonSchemaExamples: [['online', 'enterprise']],
  }),
)
  .annotate({
    description:
      'Specifies the values to match for a `multiSelect` metadata\nfield. When performing a search, the query will essentially\nperform an `OR` operation to match any template where any of\nthe provided values match this field.',
    jsonSchemaExamples: [{ category: ['online', 'enterprise'] }],
  })
  .annotate({ identifier: 'MetadataFieldFilterMultiSelect' })

export type MetadataFieldFilterMultiSelect = Schema.Schema.Type<
  typeof MetadataFieldFilterMultiSelectSchema
>

export const MetadataFieldFilterStringSchema = Schema.Record(
  Schema.String,
  Schema.String.annotate({
    description:
      'A mapping between a metadata `string` field key and\nthe value to match search results on.',
    jsonSchemaExamples: ['online'],
  }),
)
  .annotate({
    description: 'Specifies which text field on the template to filter the search\nresults by.',
    jsonSchemaExamples: [{ category: 'online' }],
  })
  .annotate({ identifier: 'MetadataFieldFilterString' })

export type MetadataFieldFilterString = Schema.Schema.Type<typeof MetadataFieldFilterStringSchema>

export const MetadataFilterSchema = Schema.Struct({
  filters: Schema.optionalKey(
    Schema.Union([
      MetadataFieldFilterStringSchema,
      MetadataFieldFilterFloatSchema,
      MetadataFieldFilterMultiSelectSchema,
      MetadataFieldFilterFloatRangeSchema,
      MetadataFieldFilterDateRangeSchema,
    ]).check(
      Schema.makeFilter((input) =>
        Schema.is(
          Schema.Unknown.annotate({
            description:
              'Specifies which fields on the template to filter the search\nresults by. When more than one field is specified, the query\nperforms a logical `AND` to ensure that the instance of the\ntemplate matches each of the fields specified.',
          }),
        )(input),
      ),
      Schema.makeFilter((input) =>
        Schema.is(
          Schema.Unknown.annotate({
            jsonSchemaExamples: [{ category: 'online', contractValue: 1000000 }],
          }),
        )(input),
      ),
    ),
  ),
  scope: Schema.optionalKey(
    Schema.Literals(['global', 'enterprise', 'enterprise_{enterprise_id}']).annotate({
      description:
        'Specifies the scope of the template to filter search results by.\n\nThis will be `enterprise_{enterprise_id}` for templates defined\nfor use in this enterprise, and `global` for general templates\nthat are available to all enterprises using Box.',
      jsonSchemaExamples: ['enterprise'],
    }),
  ),
  templateKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The key of the template to filter search results by.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: e://get-metadata-templates-enterprise\n[file]: e://get-files-id-metadata\n[folder]: e://get-folders-id-metadata",
      jsonSchemaExamples: ['contract'],
    }),
  ),
})
  .annotate({ description: 'A metadata template to filter the search results by.' })
  .annotate({ identifier: 'MetadataFilter' })

export type MetadataFilter = Schema.Schema.Type<typeof MetadataFilterSchema>

export const MetadataQuerySchema = Schema.Struct({
  ancestor_folder_id: Schema.String.annotate({
    description:
      'The ID of the folder that you are restricting the query to. A\nvalue of zero will return results from all folders you have access\nto. A non-zero value will only return results found in the folder\ncorresponding to the ID or in any of its subfolders.',
    jsonSchemaExamples: ['0'],
  }),
  fields: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'By default, this endpoint returns only the most basic info about the items for\nwhich the query matches. This attribute can be used to specify a list of\nadditional attributes to return for any item, including its metadata.\n\nThis attribute takes a list of item fields, metadata template identifiers,\nor metadata template field identifiers.\n\nFor example:\n\n* `created_by` will add the details of the user who created the item to\nthe response.\n* `metadata.<scope>.<templateKey>` will return the mini-representation\nof the metadata instance identified by the `scope` and `templateKey`.\n* `metadata.<scope>.<templateKey>.<field>` will return all the mini-representation\nof the metadata instance identified by the `scope` and `templateKey` plus\nthe field specified by the `field` name. Multiple fields for the same\n`scope` and `templateKey` can be defined.',
      jsonSchemaExamples: [
        [
          'extension',
          'created_at',
          'item_status',
          'metadata.enterprise_1234.contracts',
          'metadata.enterprise_1234.regions.location',
        ],
      ],
    }),
  ),
  from: Schema.String.annotate({
    description:
      'Specifies the template used in the query. Must be in the form\n`scope.templateKey`. Not all templates can be used in this field,\nmost notably the built-in, Box-provided classification templates\ncan not be used in a query.',
    jsonSchemaExamples: ['enterprise_123456.someTemplate'],
  }),
  limit: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(100),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
    .annotate({
      description:
        'A value between 0 and 100 that indicates the maximum number of results\nto return for a single request. This only specifies a maximum\nboundary and will not guarantee the minimum number of results\nreturned.',
      jsonSchemaExamples: [50],
    }),
  marker: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Marker to use for requesting the next page.',
      jsonSchemaExamples: [
        'AAAAAmVYB1FWec8GH6yWu2nwmanfMh07IyYInaa7DZDYjgO1H4KoLW29vPlLY173OKsci6h6xGh61gG73gnaxoS+o0BbI1/h6le6cikjlupVhASwJ2Cj0tOD9wlnrUMHHw3/ISf+uuACzrOMhN6d5fYrbidPzS6MdhJOejuYlvsg4tcBYzjauP3+VU51p77HFAIuObnJT0ff',
      ],
    }),
  ),
  order_by: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        direction: Schema.optionalKey(
          Schema.Literals(['ASC', 'DESC', 'asc', 'desc']).annotate({
            description:
              'The direction to order by, either ascending or descending.\n\nThe `ordering` direction must be the same for each item in the\narray.',
            jsonSchemaExamples: ['asc'],
          }),
        ),
        field_key: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The metadata template field to order by.\n\nThe `field_key` represents the `key` value of a field from the\nmetadata template being searched for.',
            jsonSchemaExamples: ['amount'],
          }),
        ),
      }).annotate({
        description:
          'An object representing one of the metadata template fields to sort the\nmetadata query results by.',
      }),
    ).annotate({
      description:
        'A list of template fields and directions to sort the metadata query\nresults by.\n\nThe ordering `direction` must be the same for each item in the array.',
    }),
  ),
  query: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The query to perform. A query is a logical expression that is very similar\nto a SQL `SELECT` statement. Values in the search query can be turned into\nparameters specified in the `query_param` arguments list to prevent having\nto manually insert search values into the query string.\n\nFor example, a value of `:amount` would represent the `amount` value in\n`query_params` object.',
      jsonSchemaExamples: ['value >= :amount'],
    }),
  ),
  query_params: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.annotate({
        description:
          'The value for the argument being used in the metadata search.\n\nThe type of this parameter must match the type of the corresponding\nmetadata template field.',
        jsonSchemaExamples: ['100'],
      }),
    ).annotate({
      description:
        'Set of arguments corresponding to the parameters specified in the\n`query`. The type of each parameter used in the `query_params` must match\nthe type of the corresponding metadata template field.',
      jsonSchemaExamples: [{ amount: '100' }],
    }),
  ),
})
  .annotate({
    description:
      'Create a search using SQL-like syntax to return items that match specific\nmetadata.',
  })
  .annotate({ identifier: 'MetadataQuery' })

export type MetadataQuery = Schema.Schema.Type<typeof MetadataQuerySchema>

export const MetadataQueryIndexSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        key: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The metadata template field key.',
            jsonSchemaExamples: ['vendor name'],
          }),
        ),
        sort_direction: Schema.optionalKey(
          Schema.Literals(['asc', 'desc']).annotate({
            description: 'The sort direction of the field.',
            jsonSchemaExamples: ['asc'],
          }),
        ),
      }).annotate({ description: 'The field which makes up the index.' }),
    ).annotate({ description: 'A list of template fields which make up the index.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the metadata query index.',
      jsonSchemaExamples: ['-9876'],
    }),
  ),
  status: Schema.Literals(['building', 'active', 'disabled']).annotate({
    description: 'The status of the metadata query index',
    jsonSchemaExamples: ['active'],
  }),
  type: Schema.String.annotate({
    description: 'Value is always `metadata_query_index`',
    jsonSchemaExamples: ['metadata_query_index'],
  }),
})
  .annotate({ description: 'A metadata query index' })
  .annotate({ identifier: 'MetadataQueryIndex' })

export type MetadataQueryIndex = Schema.Schema.Type<typeof MetadataQueryIndexSchema>

export const MetadataQueryIndicesSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(MetadataQueryIndexSchema).annotate({
      description: 'A collection of metadata query indices.',
    }),
  ),
  limit: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(100n)))
    .annotate({
      description: 'The limit that was used for this request.',
      jsonSchemaExamples: [100],
    }),
  next_marker: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The marker for the start of the next page of results.',
      jsonSchemaExamples: [
        '0!-M7487OpVfBTNBV-XsQjU50gQFlbFFu5nArMWD7Ck61GH_Qo40M1S2xN5zWZPBzEjaQS1SOjJiQoo5BsXEl1bCVLRZ2pTqo4SKp9tyqzWQK2L51KR_nC1EgF5I_TJSFw7uO2Bx4HweGETOjh5_2oPSWw5iMkM-OvGApeR0lGFO48FDKoyzJyLgz5aogxoKd8VE09CesOOnTnmZvrW0puylDc-hFjY5YLmWFBKox3SOWiSDwKFkmZGNHyjEzza1nSwbZg6CYsAdGsDwGJhuCeTNsFzP5Mo5qx9wMloS0lSPuf2CcBInbIJzl2CKlXF3FvqhANttpm2nzdBTQRSoJyJnjVBpf4Q_HjV2eb4KIZBBlLy067UCVdv2AAWQFd5E2i6s1YiGRTtgMEZntOSUYD4IYLMWWm5Ra7ke_SP32SL3GSjbBQYIyCVQ..',
      ],
    }),
  ),
})
  .annotate({ description: 'A collection of metadata query indices.' })
  .annotate({ identifier: 'MetadataQueryIndices' })

export type MetadataQueryIndices = Schema.Schema.Type<typeof MetadataQueryIndicesSchema>

export const MetadataQueryResultsSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(Schema.Union([FileSchema, FolderSchema])).annotate({
      description:
        'The mini representation of the files and folders that match the search\nterms.\n\nBy default, this endpoint returns only the most basic info about the\nitems. To get additional fields for each item, including any of the\nmetadata, use the `fields` attribute in the query.',
    }),
  ),
  limit: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(100n)))
    .annotate({
      description:
        'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
      jsonSchemaExamples: [100],
    }),
  next_marker: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The marker for the start of the next page of results.',
      jsonSchemaExamples: [
        '0!-M7487OpVfBTNBV-XsQjU50gQFlbFFu5nArMWD7Ck61GH_Qo40M1S2xN5zWZPBzEjaQS1SOjJiQoo5BsXEl1bCVLRZ2pTqo4SKp9tyqzWQK2L51KR_nC1EgF5I_TJSFw7uO2Bx4HweGETOjh5_2oPSWw5iMkM-OvGApeR0lGFO48FDKoyzJyLgz5aogxoKd8VE09CesOOnTnmZvrW0puylDc-hFjY5YLmWFBKox3SOWiSDwKFkmZGNHyjEzza1nSwbZg6CYsAdGsDwGJhuCeTNsFzP5Mo5qx9wMloS0lSPuf2CcBInbIJzl2CKlXF3FvqhANttpm2nzdBTQRSoJyJnjVBpf4Q_HjV2eb4KIZBBlLy067UCVdv2AAWQFd5E2i6s1YiGRTtgMEZntOSUYD4IYLMWWm5Ra7ke_SP32SL3GSjbBQYIyCVQ..',
      ],
    }),
  ),
})
  .annotate({ description: 'A page of files and folders that matched the metadata query.' })
  .annotate({ identifier: 'MetadataQueryResults' })

export type MetadataQueryResults = Schema.Schema.Type<typeof MetadataQueryResultsSchema>

export const MetadataTemplateSchema = Schema.Struct({
  copyInstanceOnItemCopy: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not to include the metadata when a file or folder is copied.',
      jsonSchemaExamples: [true],
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 4096, {
        expected: 'a string of at most 4096 characters',
      }),
    ).annotate({
      description:
        'The display name of the template. This can be seen in the Box web app\nand mobile apps.',
      jsonSchemaExamples: ['Product Info'],
    }),
  ),
  fields: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        ...Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ).annotate({
              description: 'A description of the field. This is not shown to the user.',
              jsonSchemaExamples: ['The category'],
            }),
          ),
          displayName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ).annotate({
            description:
              'The display name of the field as it is shown to the user in the web and\nmobile apps.',
            jsonSchemaExamples: ['Category'],
          }),
          hidden: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this field is hidden in the UI for the user and can only be set\nthrough the API instead.',
              jsonSchemaExamples: [true],
            }),
          ),
          key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description:
              'A unique identifier for the field. The identifier must\nbe unique within the template to which it belongs.',
            jsonSchemaExamples: ['category'],
          }),
          options: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                key: Schema.String.annotate({
                  description:
                    'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
                  jsonSchemaExamples: ['Category 1'],
                }),
              }).annotate({
                description:
                  'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
              }),
            ).annotate({
              description:
                'A list of options for this field. This is used in combination with the\n`enum` and `multiSelect` field types.',
            }),
          ),
          type: Schema.Literals(['string', 'float', 'date', 'enum', 'multiSelect']).annotate({
            description:
              'The type of field. The basic fields are a `string` field for text, a\n`float` field for numbers, and a `date` fields to present the user with a\ndate-time picker.\n\nAdditionally, metadata templates support an `enum` field for a basic list\nof items, and ` multiSelect` field for a similar list of items where the\nuser can select more than one value.',
            jsonSchemaExamples: ['string'],
          }),
        }).annotate({
          description:
            'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, or a list of options.',
        }).fields,
        ...Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique ID of the metadata template field.',
              jsonSchemaExamples: ['822227e0-47a5-921b-88a8-494760b2e6d2'],
            }),
          ),
          options: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ...Schema.Struct({
                  key: Schema.String.annotate({
                    description:
                      'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
                    jsonSchemaExamples: ['Category 1'],
                  }),
                }).annotate({
                  description:
                    'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
                }).fields,
                ...Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The internal unique identifier of the the option.',
                      jsonSchemaExamples: ['45dc2849-a4a7-40a9-a751-4a699a589190'],
                    }),
                  ),
                }).fields,
              }).annotate({
                description:
                  'An option for a Metadata Template Field.\n\nOptions are only present for fields of type `enum` and\n`multiSelect`. Options represent the value(s) a user can\nselect for the field either through the UI or through the API.',
              }),
            ).annotate({
              description:
                'A list of options for this field. This is used in combination\nwith the `enum` and `multiSelect` field types.',
            }),
          ),
        }).fields,
      }).annotate({
        description:
          'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, or a list of options.',
      }),
    ).annotate({
      description:
        'An ordered list of template fields which are part of the template. Each\nfield can be a regular text field, date field, number field, as well as a\nsingle or multi-select list.',
    }),
  ),
  hidden: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Defines if this template is visible in the Box web app UI, or if\nit is purely intended for usage through the API.',
      jsonSchemaExamples: [true],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the metadata template.',
      jsonSchemaExamples: ['58063d82-4128-7b43-bba9-92f706befcdf'],
    }),
  ),
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The scope of the metadata template can either be `global` or\n`enterprise_*`. The `global` scope is used for templates that are\navailable to any Box enterprise. The `enterprise_*` scope represents\ntemplates that have been created within a specific enterprise, where `*`\nwill be the ID of that enterprise.',
      jsonSchemaExamples: ['enterprise_123456'],
    }),
  ),
  templateKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z_][-a-zA-Z0-9_]*$/),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description:
        'A unique identifier for the template. This identifier is unique across\nthe `scope` of the enterprise to which the metadata template is being\napplied, yet is not necessarily unique across different enterprises.',
      jsonSchemaExamples: ['productInfo'],
    }),
  ),
  type: Schema.Literal('metadata_template').annotate({
    description: '`metadata_template`',
    jsonSchemaExamples: ['metadata_template'],
  }),
})
  .annotate({ description: 'A template for metadata that can be applied to files and folders' })
  .annotate({ identifier: 'MetadataTemplate' })

export type MetadataTemplate = Schema.Schema.Type<typeof MetadataTemplateSchema>

export const MetadataTemplatesSchema = Schema.Struct({
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    next_marker: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The marker for the start of the next page of results.',
          jsonSchemaExamples: [3000],
        }),
    ),
    prev_marker: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The marker for the start of the previous page of results.',
          jsonSchemaExamples: [1000],
        }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination',
  }).fields,
  ...Schema.Struct({ entries: Schema.optionalKey(Schema.Array(MetadataTemplateSchema)) }).fields,
})
  .annotate({ description: 'A list of metadata templates' })
  .annotate({ identifier: 'MetadataTemplates' })

export type MetadataTemplates = Schema.Schema.Type<typeof MetadataTemplatesSchema>

export const MetadatasSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(MetadataSchema).annotate({
      description: 'A list of metadata instances, as applied to this file or folder.',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The limit that was used for this page of results.',
      jsonSchemaExamples: [100],
    }),
  ),
})
  .annotate({
    description: 'A list of metadata instances that have been applied to a file or folder.',
  })
  .annotate({ identifier: 'Metadatas' })

export type Metadatas = Schema.Schema.Type<typeof MetadatasSchema>

export const OAuth2ErrorSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the error returned.',
      jsonSchemaExamples: ['invalid_client'],
    }),
  ),
  error_description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the error returned.',
      jsonSchemaExamples: ['The client credentials are not valid'],
    }),
  ),
})
  .annotate({ description: 'An OAuth 2.0 error' })
  .annotate({ identifier: 'OAuth2Error' })

export type OAuth2Error = Schema.Schema.Type<typeof OAuth2ErrorSchema>

export const PostOAuth2RevokeSchema = Schema.StructWithRest(
  Schema.Struct({
    client_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The Client ID of the application requesting to revoke the\naccess token.',
        jsonSchemaExamples: ['ly1nj6n11vionaie65emwzk575hnnmrk'],
      }),
    ),
    client_secret: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The client secret of the application requesting to revoke\nan access token.',
        jsonSchemaExamples: ['hOzsTeFlT6ko0dme22uGbQal04SBPYc1'],
      }),
    ),
    token: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The access token to revoke.',
        jsonSchemaExamples: ['n22JPxrh18m4Y0wIZPIqYZK7VRrsMTWW'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['grant_type'].every((key) => key in input)))
  .annotate({ description: 'A request to revoke an OAuth 2.0 token' })
  .annotate({ identifier: 'PostOAuth2Revoke' })

export type PostOAuth2Revoke = Schema.Schema.Type<typeof PostOAuth2RevokeSchema>

export const PostOAuth2TokenSchema = Schema.Struct({
  actor_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token used to create an annotator token.\nThis is a JWT assertion.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
      jsonSchemaExamples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
    }),
  ),
  actor_token_type: Schema.optionalKey(
    Schema.Literal('urn:ietf:params:oauth:token-type:id_token').annotate({
      description:
        'The type of `actor_token` passed in.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
      jsonSchemaExamples: ['urn:ietf:params:oauth:token-type:id_token'],
    }),
  ),
  assertion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A JWT assertion for which to request a new access token.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:jwt-bearer`\nas the `grant_type`.',
      jsonSchemaExamples: ['xxxxx.yyyyy.zzzzz'],
    }),
  ),
  box_shared_link: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Full URL of the shared link on the file or folder\nthat the token should be generated for.',
      jsonSchemaExamples: ['https://cloud.box.com/s/123456'],
    }),
  ),
  box_subject_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Used in combination with `client_credentials` as the `grant_type`.\nValue is determined by `box_subject_type`. If `user` use user ID and if\n`enterprise` use enterprise ID.',
      jsonSchemaExamples: ['123456789'],
    }),
  ),
  box_subject_type: Schema.optionalKey(
    Schema.Literals(['enterprise', 'user']).annotate({
      description: 'Used in combination with `client_credentials` as the `grant_type`.',
      jsonSchemaExamples: ['enterprise'],
    }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Client ID of the application requesting an access token.\n\nUsed in combination with `authorization_code`, `client_credentials`, or\n`urn:ietf:params:oauth:grant-type:jwt-bearer` as the `grant_type`.',
      jsonSchemaExamples: ['ly1nj6n11vionaie65emwzk575hnnmrk'],
    }),
  ),
  client_secret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The client secret of the application requesting an access token.\n\nUsed in combination with `authorization_code`, `client_credentials`, or\n`urn:ietf:params:oauth:grant-type:jwt-bearer` as the `grant_type`.',
      jsonSchemaExamples: ['hOzsTeFlT6ko0dme22uGbQal04SBPYc1'],
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The client-side authorization code passed to your application by\nBox in the browser redirect after the user has successfully\ngranted your application permission to make API calls on their\nbehalf.\n\nUsed in combination with `authorization_code` as the `grant_type`.',
      jsonSchemaExamples: ['n22JPxrh18m4Y0wIZPIqYZK7VRrsMTWW'],
    }),
  ),
  grant_type: Schema.Literals([
    'authorization_code',
    'refresh_token',
    'client_credentials',
    'urn:ietf:params:oauth:grant-type:jwt-bearer',
    'urn:ietf:params:oauth:grant-type:token-exchange',
  ]).annotate({
    description:
      'The type of request being made, either using a client-side obtained\nauthorization code, a refresh token, a JWT assertion, client credentials\ngrant or another access token for the purpose of downscoping a token.',
    jsonSchemaExamples: ['authorization_code'],
  }),
  refresh_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A refresh token used to get a new access token with.\n\nUsed in combination with `refresh_token` as the `grant_type`.',
      jsonSchemaExamples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
    }),
  ),
  resource: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Full URL for the file that the token should be generated for.',
      jsonSchemaExamples: ['https://api.box.com/2.0/files/123456'],
    }),
  ),
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The space-delimited list of scopes that you want apply to the\nnew access token.\n\nThe `subject_token` will need to have all of these scopes or\nthe call will error with **401 Unauthorized**.',
      jsonSchemaExamples: ['item_upload item_preview base_explorer'],
    }),
  ),
  subject_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token to exchange for a downscoped token. This can be a regular\naccess token, a JWT assertion, or an app token.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
      jsonSchemaExamples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
    }),
  ),
  subject_token_type: Schema.optionalKey(
    Schema.Literal('urn:ietf:params:oauth:token-type:access_token').annotate({
      description:
        'The type of `subject_token` passed in.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
      jsonSchemaExamples: ['urn:ietf:params:oauth:token-type:access_token'],
    }),
  ),
})
  .annotate({ description: 'A request for a new OAuth 2.0 token' })
  .annotate({ identifier: 'PostOAuth2Token' })

export type PostOAuth2Token = Schema.Schema.Type<typeof PostOAuth2TokenSchema>

export const PostOAuth2TokenRefreshAccessTokenSchema = Schema.Struct({
  client_id: Schema.String.annotate({
    description: 'The client ID of the application requesting to refresh the token.',
    jsonSchemaExamples: ['ly1nj6n11vionaie65emwzk575hnnmrk'],
  }),
  client_secret: Schema.String.annotate({
    description: 'The client secret of the application requesting to refresh the token.',
    jsonSchemaExamples: ['hOzsTeFlT6ko0dme22uGbQal04SBPYc1'],
  }),
  grant_type: Schema.Literal('refresh_token').annotate({
    description: 'The type of request being made, in this case a refresh request.',
    jsonSchemaExamples: ['refresh_token'],
  }),
  refresh_token: Schema.String.annotate({
    description: 'The refresh token to refresh.',
    jsonSchemaExamples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
  }),
})
  .annotate({
    description:
      'A request to refresh an Access Token. Use this API to refresh an expired\nAccess Token using a valid Refresh Token.',
  })
  .annotate({ identifier: 'PostOAuth2Token--RefreshAccessToken' })

export type PostOAuth2TokenRefreshAccessToken = Schema.Schema.Type<
  typeof PostOAuth2TokenRefreshAccessTokenSchema
>

export const RealtimeServerSchema = Schema.Struct({
  max_retries: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The maximum number of retries this server will\nallow before a new long poll should be started by\ngetting a [new list of server](#options-events).',
      jsonSchemaExamples: [10],
    }),
  ),
  retry_timeout: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The maximum number of seconds without a response\nafter which you should retry the long poll connection.\n\nThis helps to overcome network issues where the long\npoll looks to be working but no packages are coming\nthrough.',
      jsonSchemaExamples: [610],
    }),
  ),
  ttl: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time in minutes for which this server is available',
      jsonSchemaExamples: [10],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: '`realtime_server`',
      jsonSchemaExamples: ['realtime_server'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL for the server.',
      jsonSchemaExamples: [
        'http://2.realtime.services.box.net/subscribe?channel=cc807c9c4869ffb1c81a&stream_type=all',
      ],
    }),
  ),
})
  .annotate({ description: 'A real-time server that can be used for\nlong polling user events' })
  .annotate({ identifier: 'RealtimeServer' })

export type RealtimeServer = Schema.Schema.Type<typeof RealtimeServerSchema>

export const RealtimeServersSchema = Schema.Struct({
  chunk_size: Schema.optionalKey(
    Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The number of items in this response.', jsonSchemaExamples: [1] }),
  ),
  entries: Schema.optionalKey(Schema.Array(RealtimeServerSchema)),
})
  .annotate({ description: 'A list of real-time servers that can\nbe used for long-polling.' })
  .annotate({ identifier: 'RealtimeServers' })

export type RealtimeServers = Schema.Schema.Type<typeof RealtimeServersSchema>

export const RecentItemSchema = Schema.Struct({
  interacted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time of the most recent interaction.',
      jsonSchemaExamples: ['2018-04-13T13:53:23-07:00'],
    }),
  ),
  interaction_shared_link: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the item was accessed through a shared link it will appear here,\notherwise this will be null.',
      jsonSchemaExamples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
    }),
  ),
  interaction_type: Schema.optionalKey(
    Schema.Literals([
      'item_preview',
      'item_upload',
      'item_comment',
      'item_open',
      'item_modify',
    ]).annotate({
      description: 'The most recent type of access the user performed on\nthe item.',
      jsonSchemaExamples: ['item_preview'],
    }),
  ),
  item: Schema.optionalKey(
    Schema.Union([FileSchema, FolderSchema, WebLinkSchema]).check(
      Schema.makeFilter((input) =>
        Schema.is(Schema.Unknown.annotate({ description: 'The item that was recently accessed.' }))(
          input,
        ),
      ),
    ),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: '`recent_item`', jsonSchemaExamples: ['recent_item'] }),
  ),
})
  .annotate({ description: 'A recent item accessed by a user.' })
  .annotate({ identifier: 'RecentItem' })

export type RecentItem = Schema.Schema.Type<typeof RecentItemSchema>

export const RecentItemsSchema = Schema.Struct({
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    next_marker: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The marker for the start of the next page of results.',
          jsonSchemaExamples: [3000],
        }),
    ),
    prev_marker: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The marker for the start of the previous page of results.',
          jsonSchemaExamples: [1000],
        }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination',
  }).fields,
  ...Schema.Struct({ entries: Schema.optionalKey(Schema.Array(RecentItemSchema)) }).fields,
})
  .annotate({ description: 'A list of recent items.' })
  .annotate({ identifier: 'RecentItems' })

export type RecentItems = Schema.Schema.Type<typeof RecentItemsSchema>

export const RetentionPoliciesSchema = Schema.Struct({
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(RetentionPolicyMiniSchema).annotate({
        description: 'A list in which each entry represents a retention policy object.',
      }),
    ),
  }).fields,
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    next_marker: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The marker for the start of the next page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
      }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination',
  }).fields,
})
  .annotate({ description: 'A list of retention policies.' })
  .annotate({ identifier: 'RetentionPolicies' })

export type RetentionPolicies = Schema.Schema.Type<typeof RetentionPoliciesSchema>

export const RetentionPolicySchema = (() => {
  const M0 = RetentionPolicyMiniSchema
  const M1 = Schema.Struct({
    are_owners_notified: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Determines if owners and co-owners of items\nunder the policy are notified when\nthe retention duration is about to end.',
        jsonSchemaExamples: [false],
      }),
    ),
    assignment_counts: Schema.optionalKey(
      Schema.Struct({
        enterprise: Schema.optionalKey(
          Schema.Union([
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
              description:
                'The number of enterprise assignments this policy has. The maximum value is 1.',
              jsonSchemaExamples: [1],
            }),
        ),
        folder: Schema.optionalKey(
          Schema.Union([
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
              description: 'The number of folder assignments this policy has.',
              jsonSchemaExamples: [1],
            }),
        ),
        metadata_template: Schema.optionalKey(
          Schema.Union([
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
              description: 'The number of metadata template assignments this policy has.',
              jsonSchemaExamples: [1],
            }),
        ),
      }).annotate({ description: 'Counts the retention policy assignments for each item type.' }),
    ),
    can_owner_extend_retention: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Determines if the owner of items under the policy\ncan extend the retention when the original\nretention duration is about to end.',
        jsonSchemaExamples: [false],
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When the retention policy object was created.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    created_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'A mini user object representing the user that\ncreated the retention policy.',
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    custom_notification_recipients: Schema.optionalKey(
      Schema.Array(UserMiniSchema).annotate({
        description: 'A list of users notified when the retention policy duration is about to end.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The additional text description of the retention policy.',
        jsonSchemaExamples: ['Policy to retain all reports for at least one month'],
      }),
    ),
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When the retention policy object was last modified.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    policy_type: Schema.optionalKey(
      Schema.Literals(['finite', 'indefinite']).annotate({
        description:
          'The type of the retention policy. A retention\npolicy type can either be `finite`, where a\nspecific amount of time to retain the content is known\nupfront, or `indefinite`, where the amount of time\nto retain the content is still unknown.',
        jsonSchemaExamples: ['finite'],
      }),
    ),
    retention_type: Schema.optionalKey(
      Schema.Literals(['modifiable', 'non-modifiable']).annotate({
        description:
          'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\n you can add or remove folders, shorten or lengthen\n the policy duration, or delete the assignment.\n Use this type if your retention policy\n is not related to any regulatory purposes.\n\n* `non-modifiable`: You can modify the retention policy\n only in a limited way: add a folder, lengthen the duration,\n retire the policy, change the disposition action\n or notification settings. You cannot perform other actions,\n such as deleting the assignment or shortening the\n policy duration. Use this type to ensure\n compliance with regulatory retention policies.',
        jsonSchemaExamples: ['non-modifiable'],
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['active', 'retired']).annotate({
        description:
          'The status of the retention policy. The status of\na policy will be `active`, unless explicitly retired by an\nadministrator, in which case the status will be `retired`.\nOnce a policy has been retired, it cannot become\nactive again.',
        jsonSchemaExamples: ['active'],
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    description:
      'A retention policy blocks permanent deletion of content\nfor a specified amount of time. Admins can create retention\npolicies and then later assign them to specific folders, metadata\ntemplates, or their entire enterprise.  To use this feature, you must\nhave the manage retention policies scope enabled\nfor your API key via your application management console.',
  })
  .annotate({ identifier: 'RetentionPolicy' })

export type RetentionPolicy = Schema.Schema.Type<typeof RetentionPolicySchema>

export const RetentionPolicyAssignmentSchema = Schema.Struct({
  assigned_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the retention policy assignment object was\ncreated.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  assigned_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'A mini user object representing the user that\ncreated the retention policy assignment.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  assigned_to: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The ID of the folder, enterprise, or metadata template\nthe policy is assigned to.',
          jsonSchemaExamples: ['a983f69f-e85f-4ph4-9f46-4afdf9c1af65'],
        }),
      ),
      type: Schema.optionalKey(
        Schema.Literals(['folder', 'enterprise', 'metadata_template']).annotate({
          description: 'The type of resource the policy is assigned to.',
          jsonSchemaExamples: ['metadata_template'],
        }),
      ),
    }).annotate({
      description:
        'The `type` and `id` of the content that is under\nretention. The `type` can either be `folder`\n`enterprise`, or `metadata_template`.',
    }),
  ),
  filter_fields: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.NullOr(
          Schema.Struct({
            field: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The metadata attribute key id.',
                jsonSchemaExamples: ['a0f4ee4e-1dc1-4h90-a8a9-aef55fc681d4'],
              }),
            ),
            value: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The metadata attribute field id. For value, only\nenum and multiselect types are supported.',
                jsonSchemaExamples: ['0c27b756-0p87-4fe0-a43a-59fb661ccc4e'],
              }),
            ),
          }),
        ),
      ),
    ).annotate({
      description:
        'An array of field objects. Values are only returned if the `assigned_to`\ntype is `metadata_template`. Otherwise, the array is blank.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for a retention policy assignment.',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  retention_policy: Schema.optionalKey(
    (() => {
      const M0 = RetentionPolicyMiniSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'A mini representation of a retention policy object\nthat has been assigned to the content.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  start_date_field: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date the retention policy assignment begins.',
      jsonSchemaExamples: ['upload_date'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('retention_policy_assignment').annotate({
      description: '`retention_policy_assignment`',
      jsonSchemaExamples: ['retention_policy_assignment'],
    }),
  ),
})
  .annotate({
    description:
      'A retention assignment represents a rule specifying\nthe files a retention policy retains.\nAssignments can retain files based on their folder or metadata,\nor hold all files in the enterprise.',
  })
  .annotate({ identifier: 'RetentionPolicyAssignment' })

export type RetentionPolicyAssignment = Schema.Schema.Type<typeof RetentionPolicyAssignmentSchema>

export const RetentionPolicyAssignmentBaseSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier that represents a file version.',
    jsonSchemaExamples: ['12345'],
  }),
  type: Schema.Literal('retention_policy_assignment').annotate({
    description: '`retention_policy_assignment`',
    jsonSchemaExamples: ['retention_policy_assignment'],
  }),
})
  .annotate({ description: 'A base representation of a retention policy assignment.' })
  .annotate({ identifier: 'RetentionPolicyAssignment--Base' })

export type RetentionPolicyAssignmentBase = Schema.Schema.Type<
  typeof RetentionPolicyAssignmentBaseSchema
>

export const RetentionPolicyAssignmentsSchema = Schema.Struct({
  ...Schema.Struct({
    entries: Schema.optionalKey(Schema.Array(RetentionPolicyAssignmentBaseSchema)),
  }).fields,
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    next_marker: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The marker for the start of the next page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
      }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination',
  }).fields,
})
  .annotate({ description: 'A list of retention policy assignments.' })
  .annotate({ identifier: 'RetentionPolicyAssignments' })

export type RetentionPolicyAssignments = Schema.Schema.Type<typeof RetentionPolicyAssignmentsSchema>

export const SearchResultWithSharedLinkSchema = Schema.Struct({
  accessible_via_shared_link: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'The optional shared link through which the user has access to this\nitem. This value is only returned for items for which the user has\nrecently accessed the file through a shared link. For all other\nitems this value will return `null`.',
      jsonSchemaExamples: ['https://www.box.com/s/vspke7y05sb214wjokpk'],
    }),
  ),
  item: Schema.optionalKey(
    Schema.Union([FileSchema, FolderSchema, WebLinkSchema]).check(
      Schema.makeFilter((input) =>
        Schema.is(
          Schema.Unknown.annotate({
            description: 'The file, folder or web link that matched the\nsearch query.',
          }),
        )(input),
      ),
    ),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The result type. The value is always `search_result`.',
      jsonSchemaExamples: ['search_result'],
    }),
  ),
})
  .annotate({
    description:
      'A single of files, folder or web link that matched the search query,\nincluding the additional information about the shared link through\nwhich the item has been shared with the user.\n\nThis response format is only returned when the\n`include_recent_shared_links` query parameter has been set to `true`.',
  })
  .annotate({ identifier: 'SearchResultWithSharedLink' })

export type SearchResultWithSharedLink = Schema.Schema.Type<typeof SearchResultWithSharedLinkSchema>

export const SearchResultsSchema = Schema.Struct({
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
          jsonSchemaExamples: [1000],
        }),
    ),
    offset: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter used.',
          jsonSchemaExamples: [2000],
        }),
    ),
    total_count: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'One greater than the offset of the last entry in the search results.\nThe total number of entries in the collection may be less than\n`total_count`.',
          jsonSchemaExamples: [5000],
        }),
    ),
  }).fields,
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(Schema.Union([FileSchema, FolderSchema, WebLinkSchema])).annotate({
        description: 'The search results for the query provided.',
      }),
    ),
  }).fields,
})
  .annotate({
    description: 'A list of files, folders and web links that matched the search query.',
  })
  .annotate({ identifier: 'SearchResults' })

export type SearchResults = Schema.Schema.Type<typeof SearchResultsSchema>

export const SearchResultsWithSharedLinksSchema = Schema.Struct({
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
          jsonSchemaExamples: [1000],
        }),
    ),
    offset: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter used.',
          jsonSchemaExamples: [2000],
        }),
    ),
    total_count: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'One greater than the offset of the last entry in the search results.\nThe total number of entries in the collection may be less than\n`total_count`.',
          jsonSchemaExamples: [5000],
        }),
    ),
  }).fields,
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(SearchResultWithSharedLinkSchema).annotate({
        description:
          'The search results for the query provided, including the\nadditional information about any shared links through\nwhich the item has been shared with the user.',
      }),
    ),
  }).fields,
})
  .annotate({
    description:
      'A list of files, folders and web links that matched the search query,\nincluding the additional information about any shared links through\nwhich the item has been shared with the user.\n\nThis response format is only returned when the `include_recent_shared_links`\nquery parameter has been set to `true`.',
  })
  .annotate({ identifier: 'SearchResultsWithSharedLinks' })

export type SearchResultsWithSharedLinks = Schema.Schema.Type<
  typeof SearchResultsWithSharedLinksSchema
>

export const SessionTerminationMessageSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the termination job status',
      jsonSchemaExamples: [
        'Request is successful, please check the admin events for the status of the job',
      ],
    }),
  ),
})
  .annotate({ description: 'A message informing about the\ntermination job status' })
  .annotate({ identifier: 'SessionTerminationMessage' })

export type SessionTerminationMessage = Schema.Schema.Type<typeof SessionTerminationMessageSchema>

export const ShieldInformationBarrierSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'ISO date time string when this\nshield information barrier object was created.',
      jsonSchemaExamples: ['2020-06-26T18:44:45.869Z'],
    }),
  ),
  created_by: Schema.optionalKey(
    (() => {
      const M0 = UserBaseSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The user who created this shield information barrier.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  enabled_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'ISO date time string when this shield information barrier was enabled.',
      jsonSchemaExamples: ['2020-07-26T18:44:45.869Z'],
    }),
  ),
  enabled_by: Schema.optionalKey(
    (() => {
      const M0 = UserBaseSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The user that enabled this shield information barrier.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  enterprise: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseBaseSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The `type` and `id` of enterprise this barrier is under.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the shield information barrier',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['draft', 'pending', 'disabled', 'enabled', 'invalid']).annotate({
      description: 'Status of the shield information barrier',
      jsonSchemaExamples: ['draft'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('shield_information_barrier').annotate({
      description: 'The type of the shield information barrier',
      jsonSchemaExamples: ['shield_information_barrier'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'ISO date time string when this shield information barrier was updated.',
      jsonSchemaExamples: ['2020-07-26T18:44:45.869Z'],
    }),
  ),
  updated_by: Schema.optionalKey(
    (() => {
      const M0 = UserBaseSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The user that updated this shield information barrier.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  .annotate({ description: 'A standard representation of a\nshield information barrier object' })
  .annotate({ identifier: 'ShieldInformationBarrier' })

export type ShieldInformationBarrier = Schema.Schema.Type<typeof ShieldInformationBarrierSchema>

export const ShieldInformationBarrierBaseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the shield information barrier',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('shield_information_barrier').annotate({
      description: 'The type of the shield information barrier',
      jsonSchemaExamples: ['shield_information_barrier'],
    }),
  ),
})
  .annotate({ description: 'A base representation of a\nshield information barrier object' })
  .annotate({ identifier: 'ShieldInformationBarrier--Base' })

export type ShieldInformationBarrierBase = Schema.Schema.Type<
  typeof ShieldInformationBarrierBaseSchema
>

export const ShieldInformationBarrierReferenceSchema = Schema.Struct({
  shield_information_barrier: Schema.optionalKey(ShieldInformationBarrierBaseSchema),
})
  .annotate({ description: 'A shield information barrier reference for requests and responses' })
  .annotate({ identifier: 'ShieldInformationBarrierReference' })

export type ShieldInformationBarrierReference = Schema.Schema.Type<
  typeof ShieldInformationBarrierReferenceSchema
>

export const ShieldInformationBarrierReportBaseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the shield information barrier report',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('shield_information_barrier_report').annotate({
      description: 'The type of the shield information barrier report',
      jsonSchemaExamples: ['shield_information_barrier_report'],
    }),
  ),
})
  .annotate({ description: 'A base representation of a\nshield information barrier report object' })
  .annotate({ identifier: 'ShieldInformationBarrierReport--Base' })

export type ShieldInformationBarrierReportBase = Schema.Schema.Type<
  typeof ShieldInformationBarrierReportBaseSchema
>

export const ShieldInformationBarrierReportDetailsSchema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Struct({
      folder_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Folder ID for locating this report',
          jsonSchemaExamples: ['124235'],
        }),
      ),
    }),
  ),
})
  .annotate({
    description:
      'Indicates which folder the report\nfile is located and any errors when generating the report.',
  })
  .annotate({ identifier: 'ShieldInformationBarrierReportDetails' })

export type ShieldInformationBarrierReportDetails = Schema.Schema.Type<
  typeof ShieldInformationBarrierReportDetailsSchema
>

export const ShieldInformationBarrierReportSchema = (() => {
  const M0 = ShieldInformationBarrierReportBaseSchema
  const M1 = Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'ISO date time string when this\nshield information barrier report object was created.',
        jsonSchemaExamples: ['2020-06-26T18:44:45.869Z'],
      }),
    ),
    created_by: Schema.optionalKey(
      (() => {
        const M0 = UserBaseSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The user who created this shield information barrier report.',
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    details: Schema.optionalKey(ShieldInformationBarrierReportDetailsSchema),
    shield_information_barrier: Schema.optionalKey(ShieldInformationBarrierReferenceSchema),
    status: Schema.optionalKey(
      Schema.Literals(['pending', 'error', 'done', 'cancelled']).annotate({
        description: 'Status of the shield information report',
        jsonSchemaExamples: ['pending'],
      }),
    ),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'ISO date time string when this\nshield information barrier report was updated.',
        jsonSchemaExamples: ['2020-07-26T18:44:45.869Z'],
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    description: 'A standard representation\nof a shield information barrier report object',
  })
  .annotate({ identifier: 'ShieldInformationBarrierReport' })

export type ShieldInformationBarrierReport = Schema.Schema.Type<
  typeof ShieldInformationBarrierReportSchema
>

export const ShieldInformationBarrierSegmentSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'ISO date time string when this shield information\nbarrier object was created.',
      jsonSchemaExamples: ['2020-06-26T18:44:45.869Z'],
    }),
  ),
  created_by: Schema.optionalKey(
    (() => {
      const M0 = UserBaseSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The user who created this shield information barrier segment.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the shield information barrier segment',
      jsonSchemaExamples: [
        "'Corporate division that engages in advisory_based financial\n transactions on behalf of individuals, corporations, and governments.'",
      ],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the shield information barrier segment',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the shield information barrier segment',
      jsonSchemaExamples: ['Investment Banking'],
    }),
  ),
  shield_information_barrier: Schema.optionalKey(ShieldInformationBarrierBaseSchema),
  type: Schema.optionalKey(
    Schema.Literal('shield_information_barrier_segment').annotate({
      description: 'The type of the shield information barrier segment',
      jsonSchemaExamples: ['shield_information_barrier_segment'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'ISO date time string when this\nshield information barrier segment was updated.',
      jsonSchemaExamples: ['2020-07-26T18:44:45.869Z'],
    }),
  ),
  updated_by: Schema.optionalKey(
    (() => {
      const M0 = UserBaseSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The user that updated this shield information barrier segment.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  .annotate({ description: 'A shield information barrier segment object' })
  .annotate({ identifier: 'ShieldInformationBarrierSegment' })

export type ShieldInformationBarrierSegment = Schema.Schema.Type<
  typeof ShieldInformationBarrierSegmentSchema
>

export const ShieldInformationBarrierSegmentMemberBaseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the\nshield information barrier segment member',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('shield_information_barrier_segment_member').annotate({
      description: 'The type of the shield information barrier segment member',
      jsonSchemaExamples: ['shield_information_barrier_segment_member'],
    }),
  ),
})
  .annotate({
    description: 'A base representation of a\nshield information barrier segment member object',
  })
  .annotate({ identifier: 'ShieldInformationBarrierSegmentMember--Base' })

export type ShieldInformationBarrierSegmentMemberBase = Schema.Schema.Type<
  typeof ShieldInformationBarrierSegmentMemberBaseSchema
>

export const ShieldInformationBarrierSegmentMemberMiniSchema = (() => {
  const M0 = ShieldInformationBarrierSegmentMemberBaseSchema
  const M1 = Schema.Struct({
    user: Schema.optionalKey(
      (() => {
        const M0 = UserBaseSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'The `type` and `id` of the requested shield information barrier segment member.',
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    description: 'A mini representation of a\nshield information barrier segment member object',
  })
  .annotate({ identifier: 'ShieldInformationBarrierSegmentMember--Mini' })

export type ShieldInformationBarrierSegmentMemberMini = Schema.Schema.Type<
  typeof ShieldInformationBarrierSegmentMemberMiniSchema
>

export const ShieldInformationBarrierSegmentMemberSchema = (() => {
  const M0 = ShieldInformationBarrierSegmentMemberMiniSchema
  const M1 = Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'ISO date time string when this shield\ninformation barrier object was created.',
        jsonSchemaExamples: ['2020-06-26T18:44:45.869Z'],
      }),
    ),
    created_by: Schema.optionalKey(
      (() => {
        const M0 = UserBaseSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The user who created this shield information barrier segment member.',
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    shield_information_barrier: Schema.optionalKey(ShieldInformationBarrierBaseSchema),
    shield_information_barrier_segment: Schema.optionalKey(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The ID reference of the requesting\nshield information barrier segment.',
            jsonSchemaExamples: ['432554'],
          }),
        ),
        type: Schema.optionalKey(
          Schema.Literal('shield_information_barrier_segment').annotate({
            description: 'The type of the shield information barrier segment',
            jsonSchemaExamples: ['shield_information_barrier_segment'],
          }),
        ),
      }).annotate({
        description: 'The `type` and `id` of the requested\nshield information barrier segment.',
      }),
    ),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'ISO date time string when this\nshield information barrier segment Member was updated.',
        jsonSchemaExamples: ['2020-07-26T18:44:45.869Z'],
      }),
    ),
    updated_by: Schema.optionalKey(
      (() => {
        const M0 = UserBaseSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The user that updated this shield information barrier segment Member.',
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    user: Schema.optionalKey(
      (() => {
        const M0 = UserBaseSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'The `type` and `id` of the requested shield information barrier segment member.',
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    description: 'A standard representation of a\nshield information barrier segment member object',
  })
  .annotate({ identifier: 'ShieldInformationBarrierSegmentMember' })

export type ShieldInformationBarrierSegmentMember = Schema.Schema.Type<
  typeof ShieldInformationBarrierSegmentMemberSchema
>

export const ShieldInformationBarrierSegmentRestrictionBaseSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier for the\nshield information barrier segment restriction.',
        jsonSchemaExamples: ['11446498'],
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literal('shield_information_barrier_segment_restriction').annotate({
        description: 'Shield information barrier segment restriction',
        jsonSchemaExamples: ['shield_information_barrier_segment_restriction'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      ['shield_information_barrier_segment', 'restricted_segment'].every((key) => key in input),
    ),
  )
  .annotate({
    description:
      'A base representation of\na segment restriction object for\nthe shield information barrier',
  })
  .annotate({ identifier: 'ShieldInformationBarrierSegmentRestriction--Base' })

export type ShieldInformationBarrierSegmentRestrictionBase = Schema.Schema.Type<
  typeof ShieldInformationBarrierSegmentRestrictionBaseSchema
>

export const ShieldInformationBarrierSegmentRestrictionMiniSchema = (() => {
  const M0 = ShieldInformationBarrierSegmentRestrictionBaseSchema
  const M1 = Schema.Struct({
    restricted_segment: Schema.optionalKey(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The ID reference of the\nrestricted shield information barrier segment.',
            jsonSchemaExamples: ['1910967'],
          }),
        ),
        type: Schema.optionalKey(
          Schema.Literal('shield_information_barrier_segment').annotate({
            description: 'The type of the shield information segment',
            jsonSchemaExamples: ['shield_information_barrier_segment'],
          }),
        ),
      }).annotate({
        description: 'The `type` and `id` of the\nrestricted shield information barrier segment.',
      }),
    ),
    shield_information_barrier_segment: Schema.optionalKey(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The ID reference of the\nrequesting shield information barrier segment.',
            jsonSchemaExamples: ['1910967'],
          }),
        ),
        type: Schema.optionalKey(
          Schema.Literal('shield_information_barrier_segment').annotate({
            description: 'The type of the shield information barrier segment',
            jsonSchemaExamples: ['shield_information_barrier_segment'],
          }),
        ),
      }).annotate({
        description: 'The `type` and `id` of the\nrequested shield information barrier segment.',
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    description:
      'A mini representation of\na segment restriction object for\nthe shield information barrier',
  })
  .annotate({ identifier: 'ShieldInformationBarrierSegmentRestriction--Mini' })

export type ShieldInformationBarrierSegmentRestrictionMini = Schema.Schema.Type<
  typeof ShieldInformationBarrierSegmentRestrictionMiniSchema
>

export const ShieldInformationBarrierSegmentRestrictionSchema = (() => {
  const M0 = ShieldInformationBarrierSegmentRestrictionMiniSchema
  const M1 = Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'ISO date time string when this\nshield information barrier\nSegment Restriction object was created.',
        jsonSchemaExamples: ['2020-06-26T18:44:45.869Z'],
      }),
    ),
    created_by: Schema.optionalKey(
      (() => {
        const M0 = UserBaseSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The user who created this shield information barrier segment Restriction.',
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    shield_information_barrier: Schema.optionalKey(ShieldInformationBarrierBaseSchema),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'ISO date time string when this\nshield information barrier segment\nRestriction was updated.',
        jsonSchemaExamples: ['2020-07-26T18:44:45.869Z'],
      }),
    ),
    updated_by: Schema.optionalKey(
      (() => {
        const M0 = UserBaseSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The user that updated this shield information barrier segment Restriction.',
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    description:
      'A standard representation of a\nsegment restriction of a shield information barrier\nobject',
  })
  .annotate({ identifier: 'ShieldInformationBarrierSegmentRestriction' })

export type ShieldInformationBarrierSegmentRestriction = Schema.Schema.Type<
  typeof ShieldInformationBarrierSegmentRestrictionSchema
>

export const SignRequestPrefillTagSchema = Schema.Struct({
  checkbox_value: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Checkbox prefill value', jsonSchemaExamples: [true] }),
  ),
  date_value: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date prefill value',
      jsonSchemaExamples: ['2021-04-26T08:12:13.982Z'],
    }),
  ),
  document_tag_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This references the ID of a specific tag contained in a file of the sign request.',
      jsonSchemaExamples: ['1234'],
    }),
  ),
  text_value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Text prefill value', jsonSchemaExamples: ['text'] }),
  ),
})
  .annotate({
    description:
      'Prefill tags are used to prefill placeholders with signer input data. Only\none value field can be included.',
  })
  .annotate({ identifier: 'SignRequestPrefillTag' })

export type SignRequestPrefillTag = Schema.Schema.Type<typeof SignRequestPrefillTagSchema>

export const SignRequestBaseSchema = Schema.StructWithRest(
  Schema.Struct({
    are_reminders_enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Reminds signers to sign a document on day 3, 8, 13 and 18. Reminders are only sent to outstanding signers.',
        jsonSchemaExamples: [true],
      }),
    ),
    are_text_signatures_enabled: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(true)),
    ).annotate({
      description: 'Disables the usage of signatures generated by typing (text).',
      jsonSchemaExamples: [true],
    }),
    days_valid: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(730),
        ),
      ).annotate({
        description:
          'Number of days after which this request will automatically expire if not completed.',
        jsonSchemaExamples: [2],
      }),
    ),
    declined_redirect_url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The uri that a signer will be redirected to after declining to sign a document.',
        jsonSchemaExamples: ['https://declined-redirect.com'],
      }),
    ),
    email_message: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Message to include in sign request email. The field is cleaned through sanitization of specific characters. However, some html tags are allowed. Links included in the message are also converted to hyperlinks in the email. The message may contain the following html tags including `a`, `abbr`, `acronym`, `b`, `blockquote`, `code`, `em`, `i`, `ul`, `li`, `ol`, and `strong`. Be aware that when the text to html ratio is too high, the email may end up in spam filters. Custom styles on these tags are not allowed. If this field is not passed, a default message will be used.',
        jsonSchemaExamples: ['Hello! Please sign the document below'],
      }),
    ),
    email_subject: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Subject of sign request email. This is cleaned by sign request. If this field is not passed, a default subject will be used.',
        jsonSchemaExamples: ['Sign Request from Acme'],
      }),
    ),
    external_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'This can be used to reference an ID in an external system that the sign request is related to.',
        jsonSchemaExamples: ['123'],
      }),
    ),
    is_document_preparation_needed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if the sender should receive a `prepare_url` in the response to complete document preparation via UI.',
        jsonSchemaExamples: [true],
      }),
    ),
    is_phone_verification_required_to_view: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'Forces signers to verify a text message prior to viewing the document. You must specify the phone number of signers to have this setting apply to them.',
        jsonSchemaExamples: [true],
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Name of the sign request.',
        jsonSchemaExamples: ['name'],
      }),
    ),
    parent_folder: (() => {
      const M0 = FolderMiniSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The destination folder to place final, signed document and signing\nlog. Only `ID` and `type` fields are required. The root folder,\nfolder ID `0`, cannot be used.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    prefill_tags: Schema.optionalKey(
      Schema.Array(SignRequestPrefillTagSchema).annotate({
        description:
          "When a document contains sign related tags in the content, you can prefill them using this `prefill_tags` by referencing the 'id' of the tag as the `external_id` field of the prefill tag.",
      }),
    ),
    redirect_url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'When specified, signature request will be redirected to this url when a document is signed.',
        jsonSchemaExamples: ['https://www.example.com'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['source_files'].every((key) => key in input)))
  .annotate({ description: 'A request to create a sign request object' })
  .annotate({ identifier: 'SignRequest--Base' })

export type SignRequestBase = Schema.Schema.Type<typeof SignRequestBaseSchema>

export const SignRequestCreateSignerSchema = Schema.Struct({
  declined_redirect_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The URL that a signer will be redirect\nto after declining to sign a document.\nDefining this URL overrides default or global\ndeclined redirect URL settings for a specific signer.',
      jsonSchemaExamples: ['https://declined-example.com'],
    }),
  ),
  email: Schema.String.annotate({
    description: 'Email address of the signer',
    jsonSchemaExamples: ['example@gmail.com'],
  }),
  embed_url_external_user_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User ID for the signer in an external application responsible\nfor authentication when accessing the embed URL.',
      jsonSchemaExamples: ['1234'],
    }),
  ),
  is_in_person: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Used in combination with an embed URL for a sender. After the\nsender signs, they are redirected to the next `in_person` signer.',
      jsonSchemaExamples: [true],
    }),
  ),
  login_required: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'If set to true, signer will need to login to a Box account\nbefore signing the request. If the signer does not have\nan existing account, they will have an option to create\na free Box account.',
      jsonSchemaExamples: [true],
    }),
  ),
  order: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Order of the signer',
      jsonSchemaExamples: [2],
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If set, the signer is required to enter the password before they are able\nto sign a document. This field is write only.',
      jsonSchemaExamples: ['SecretPassword123'],
      writeOnly: true,
    }),
  ),
  redirect_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The URL that a signer will be redirected\nto after signing a document. Defining this URL\noverrides default or global redirect URL\nsettings for a specific signer.\nIf no declined redirect URL is specified,\nthis URL will be used for decline actions as well.',
      jsonSchemaExamples: ['https://example.com'],
    }),
  ),
  role: Schema.Literals(['signer', 'approver', 'final_copy_reader'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('signer')))
    .annotate({
      description:
        'Defines the role of the signer in the sign request. A `signer`\nmust sign the document and an `approver` must approve the document. A\n`final_copy_reader` only receives the final signed document and signing\nlog.',
      jsonSchemaExamples: ['signer'],
    }),
  verification_phone_number: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If set, this phone number is be used to verify the signer\nvia two factor authentication before they are able to sign the document.',
      jsonSchemaExamples: ['6314578901'],
    }),
  ),
})
  .annotate({ description: 'The schema for a Signer in a POST Sign Request request body' })
  .annotate({ identifier: 'SignRequestCreateSigner' })

export type SignRequestCreateSigner = Schema.Schema.Type<typeof SignRequestCreateSignerSchema>

export const SignRequestSignerInputSchema = (() => {
  const M0 = SignRequestPrefillTagSchema
  const M1 = Schema.Struct({
    content_type: Schema.optionalKey(
      Schema.Literals([
        'initial',
        'stamp',
        'signature',
        'company',
        'title',
        'email',
        'full_name',
        'first_name',
        'last_name',
        'text',
        'date',
        'checkbox',
        'attachment',
      ]).annotate({ description: 'Content type of input', jsonSchemaExamples: ['signature'] }),
    ),
    page_index: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Index of page that the input is on',
        jsonSchemaExamples: [4],
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals(['signature', 'date', 'text', 'checkbox']).annotate({
        description: 'Type of input',
        jsonSchemaExamples: ['text'],
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({ description: 'Input created by a Signer on a Sign Request' })
  .annotate({ identifier: 'SignRequestSignerInput' })

export type SignRequestSignerInput = Schema.Schema.Type<typeof SignRequestSignerInputSchema>

export const SignRequestSignerSchema = (() => {
  const M0 = SignRequestCreateSignerSchema
  const M1 = Schema.Struct({
    embed_url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'URL to direct a signer to for signing',
        jsonSchemaExamples: ['https://example.com'],
        readOnly: true,
      }),
    ),
    has_viewed_document: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Set to `true` if the signer views the document',
        jsonSchemaExamples: [true],
        readOnly: true,
      }),
    ),
    inputs: Schema.optionalKey(
      Schema.Array(SignRequestSignerInputSchema).annotate({ readOnly: true }),
    ),
    signer_decision: Schema.optionalKey(
      Schema.Struct({
        finalized_at: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'Date and Time that the decision was made',
            jsonSchemaExamples: ['2021-04-26T08:12:13.982Z'],
          }),
        ),
        type: Schema.optionalKey(
          Schema.Literals(['signed', 'declined']).annotate({
            description: 'Type of decision made by the signer',
            jsonSchemaExamples: ['signed'],
          }),
        ),
      }).annotate({ description: 'Final decision made by the signer' }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({ description: 'The schema for a Signer in a GET Sign Request request body' })
  .annotate({ identifier: 'SignRequestSigner' })

export type SignRequestSigner = Schema.Schema.Type<typeof SignRequestSignerSchema>

export const SignRequestSchema = (() => {
  const M0 = SignRequestBaseSchema
  const M1 = Schema.Struct({
    auto_expire_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'Uses `days_valid` to calculate the date and time, in GMT, the sign request will expire if unsigned.',
        jsonSchemaExamples: ['2021-04-26T08:12:13.982Z'],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Sign request ID', jsonSchemaExamples: ['12345'] }),
    ),
    prepare_url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'This URL is returned if `is_document_preparation_needed` is\nset to `true` in the request. It is used to prepare the sign request\nvia UI. The sign request is not sent until preparation is complete.',
        jsonSchemaExamples: ['https://prepareurl.com'],
      }),
    ),
    sign_files: Schema.optionalKey(
      Schema.Struct({
        files: Schema.optionalKey(Schema.Array(FileMiniSchema)),
        is_ready_for_download: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Indicates whether the `sign_files` documents are processing\nand the PDFs may be out of date. A change to any document\nrequires processing on all `sign_files`. We\nrecommended waiting until processing is finished\n(and this value is true) before downloading the PDFs.',
            jsonSchemaExamples: [true],
          }),
        ),
      }).annotate({
        description:
          'List of files that will be signed, which are copies of the original\nsource files. A new version of these files are created as signers sign\nand can be downloaded at any point in the signing process.',
      }),
    ),
    signature_color: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Force a specific color for the signature (blue, black, or red).',
        jsonSchemaExamples: ['blue'],
      }),
    ),
    signers: Schema.optionalKey(
      Schema.Array(SignRequestSignerSchema).annotate({
        description: 'Array of signers for the sign request',
      }),
    ),
    signing_log: Schema.optionalKey(
      (() => {
        const M0 = FileMiniSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'Reference to a file that holds a log of all signer activity for\nthe request',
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    source_files: Schema.optionalKey(
      Schema.Array(FileMiniSchema).annotate({
        description:
          'List of files to create a signing document from. Only the ID and type fields are required for each file. The array will be empty if the `source_files` are deleted.',
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals([
        'converting',
        'created',
        'sent',
        'viewed',
        'signed',
        'cancelled',
        'declined',
        'error_converting',
        'error_sending',
        'expired',
      ]).annotate({
        description: 'Describes the status of the sign request',
        jsonSchemaExamples: ['converting'],
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literal('sign-request').annotate({
        description: 'object type',
        jsonSchemaExamples: ['sign-request'],
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({ description: 'A Sign Request Object' })
  .annotate({ identifier: 'SignRequest' })

export type SignRequest = Schema.Schema.Type<typeof SignRequestSchema>

export const SignRequestCreateRequestSchema = (() => {
  const M0 = SignRequestBaseSchema
  const M1 = Schema.Struct({
    signature_color: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['blue', 'black', 'red'])).annotate({
        description: 'Force a specific signature color (blue, black, or red).',
        jsonSchemaExamples: ['blue'],
      }),
    ),
    signers: Schema.optionalKey(
      Schema.Array(SignRequestCreateSignerSchema).annotate({
        description:
          'Array of signers for the sign request. 35 is the\nmax number of signers permitted.',
      }),
    ),
    source_files: Schema.optionalKey(
      Schema.Array(FileMiniSchema).annotate({
        description:
          'List of files to create a signing document from. This is currently\nlimited to 10 files. Only the ID and type fields are required\nfor each file. The array will be empty if the `source_files`\nare deleted.',
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({ description: 'A request to create a sign request object' })
  .annotate({ identifier: 'SignRequestCreateRequest' })

export type SignRequestCreateRequest = Schema.Schema.Type<typeof SignRequestCreateRequestSchema>

export const SignRequestsSchema = Schema.Struct({
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    next_marker: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The marker for the start of the next page of results.',
          jsonSchemaExamples: [3000],
        }),
    ),
    prev_marker: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The marker for the start of the previous page of results.',
          jsonSchemaExamples: [1000],
        }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination',
  }).fields,
  ...Schema.Struct({ entries: Schema.optionalKey(Schema.Array(SignRequestSchema)) }).fields,
})
  .annotate({
    description:
      'A standard representation of a sign request, as returned from any Box Sign\nAPI endpoints by default.',
  })
  .annotate({ identifier: 'SignRequests' })

export type SignRequests = Schema.Schema.Type<typeof SignRequestsSchema>

export const SkillCardSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The optional date and time this card was created at.',
      jsonSchemaExamples: ['2018-04-13T13:53:23-07:00'],
    }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'An optional total duration in seconds.\n\nUsed with a `skill_card_type` of `transcript` or\n`timeline`.',
      jsonSchemaExamples: [1000],
    }),
  ),
  entries: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        appears: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              end: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The time in seconds when an\nentry should stop appearing on a timeline. For\na `skill_card_type` of `transcript` this value\nis ignored.',
                  jsonSchemaExamples: [20],
                }),
              ),
              start: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The time in seconds when an\nentry should start appearing on a timeline.',
                  jsonSchemaExamples: [1],
                }),
              ),
            }).annotate({ description: 'The timestamp for an entry.' }),
          ).annotate({
            description:
              'Defines a list of timestamps for an entry. This is\nused with a `skill_card_type` of `transcript` as\nwell as `timeline` to place items on a timeline.\n\nFor a `skill_card_type` of `transcript` there can\nonly be one entry in this list for each item, and\nonly the `start` time is used to place the\ntranscript on the timeline.',
          }),
        ),
        image_url: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The image to show on a for an entry that appears\non a timeline. This image URL is required for any\n`timeline` cards. The image will be shown in a\nlist of items (for example faces), and clicking\nthe image will show the user where that entry\nappears during the duration of this entry.',
            jsonSchemaExamples: ['https://example.com/image1.jpg'],
          }),
        ),
        text: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The text of the entry. This would be the actual\nkeyword in a `keyword` card, the line of a\ntranscript in a `transcript` card, or the display\nname for an item when using the `timeline` entry.',
            jsonSchemaExamples: ['keyword1'],
          }),
        ),
      }).annotate({ description: 'An entry in the `entries` attribute of a metadata card' }),
    ).annotate({
      description:
        'An optional list of entries in the metadata card.\n\nThis field is used with a `skill_card_type` of\n`transcript`, `keyword` or `timeline`.',
    }),
  ),
  invocation: Schema.Struct({
    id: Schema.String.annotate({
      description:
        'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
      jsonSchemaExamples: ['image-recognition-service-123'],
    }),
    type: Schema.Literal('skill_invocation').annotate({
      description: '`skill_invocation`',
      jsonSchemaExamples: ['skill_invocation'],
    }),
  }).annotate({
    description:
      'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
  }),
  skill: Schema.Struct({
    id: Schema.String.annotate({
      description: 'A custom identifier that represent the service that\napplied this metadata.',
      jsonSchemaExamples: ['image-recognition-service'],
    }),
    type: Schema.Literal('service').annotate({
      description: '`service`',
      jsonSchemaExamples: ['service'],
    }),
  }).annotate({ description: 'The service that applied this metadata.' }),
  skill_card_title: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.String.annotate({
          description: 'An optional identifier for the title.',
          jsonSchemaExamples: ['my_transcripts'],
        }),
      ),
      message: Schema.String.annotate({
        description: 'The actual title to show in the UI.',
        jsonSchemaExamples: ['My Transcripts'],
      }),
    }).annotate({ description: 'The title of the card.' }),
  ),
  skill_card_type: Schema.Literals(['transcript', 'keyword', 'timeline', 'status']).annotate({
    description: 'The type of card to add to the file.',
    jsonSchemaExamples: ['status'],
  }),
  status: Schema.optionalKey(
    Schema.Struct({
      code: Schema.Literals([
        'invoked',
        'processing',
        'success',
        'transient_failure',
        'permanent_failure',
      ]).annotate({
        description:
          'A code for the status of this Skill invocation. By\ndefault each of these will have their own accompanied\nmessages. These can be adjusted by setting the `message`\nvalue on this object.',
        jsonSchemaExamples: ['success'],
      }),
      message: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A custom message that can be provided with this status.\nThis will be shown in the web app to the end user.',
          jsonSchemaExamples: ["We're preparing to process your file. Please hold on!"],
        }),
      ),
    }).annotate({
      description:
        'Used with a card of type `status` to set the status of the skill. This can be used to show a message to the user while the Skill is processing the data.',
    }),
  ),
  type: Schema.Literal('skill_card').annotate({
    description: '`skill_card`',
    jsonSchemaExamples: ['skill_card'],
  }),
})
  .annotate({ description: 'A generic Box Skill metadata card.' })
  .annotate({ identifier: 'SkillCard' })

export type SkillCard = Schema.Schema.Type<typeof SkillCardSchema>

export const TimelineSkillCardSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The optional date and time this card was created at.',
      jsonSchemaExamples: ['2018-04-13T13:53:23-07:00'],
    }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'An total duration in seconds of the timeline.',
      jsonSchemaExamples: [1000],
    }),
  ),
  entries: Schema.Array(
    Schema.Struct({
      appears: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            end: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The time in seconds when an\nentry should stop appearing on a timeline.',
                jsonSchemaExamples: [20],
              }),
            ),
            start: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The time in seconds when an\nentry should start appearing on a timeline.',
                jsonSchemaExamples: [1],
              }),
            ),
          }).annotate({ description: 'The timestamp for an entry.' }),
        ).annotate({
          description:
            'Defines a list of timestamps for when this item should appear on the\ntimeline.',
        }),
      ),
      image_url: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The image to show on a for an entry that appears\non a timeline. This image URL is required for every entry.\n\nThe image will be shown in a\nlist of items (for example faces), and clicking\nthe image will show the user where that entry\nappears during the duration of this entry.',
          jsonSchemaExamples: ['https://example.com/image1.jpg'],
        }),
      ),
      text: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The text of the entry. This would be the display\nname for an item being placed on the timeline, for example the name\nof the person who was detected in a video.',
          jsonSchemaExamples: ['John'],
        }),
      ),
    }).annotate({ description: "An single item that's placed on multiple items on the timeline." }),
  ).annotate({ description: 'A list of entries on the timeline.' }),
  invocation: Schema.Struct({
    id: Schema.String.annotate({
      description:
        'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
      jsonSchemaExamples: ['image-recognition-service-123'],
    }),
    type: Schema.Literal('skill_invocation').annotate({
      description: '`skill_invocation`',
      jsonSchemaExamples: ['skill_invocation'],
    }),
  }).annotate({
    description:
      'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
  }),
  skill: Schema.Struct({
    id: Schema.String.annotate({
      description: 'A custom identifier that represent the service that\napplied this metadata.',
      jsonSchemaExamples: ['image-recognition-service'],
    }),
    type: Schema.Literal('service').annotate({
      description: '`service`',
      jsonSchemaExamples: ['service'],
    }),
  }).annotate({ description: 'The service that applied this metadata.' }),
  skill_card_title: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.String.annotate({
          description: 'An optional identifier for the title.',
          jsonSchemaExamples: ['Faces'],
        }),
      ),
      message: Schema.String.annotate({
        description: 'The actual title to show in the UI.',
        jsonSchemaExamples: ['Faces'],
      }),
    }).annotate({ description: 'The title of the card.' }),
  ),
  skill_card_type: Schema.Literal('timeline').annotate({
    description: '`timeline`',
    jsonSchemaExamples: ['timeline'],
  }),
  type: Schema.Literal('skill_card').annotate({
    description: '`skill_card`',
    jsonSchemaExamples: ['skill_card'],
  }),
})
  .annotate({
    description: 'A Box Skill metadata card that places a list of images on a\ntimeline.',
  })
  .annotate({ identifier: 'TimelineSkillCard' })

export type TimelineSkillCard = Schema.Schema.Type<typeof TimelineSkillCardSchema>

export const TranscriptSkillCardSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The optional date and time this card was created at.',
      jsonSchemaExamples: ['2018-04-13T13:53:23-07:00'],
    }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'An optional total duration in seconds.\n\nUsed with a `skill_card_type` of `transcript` or\n`timeline`.',
      jsonSchemaExamples: [1000],
    }),
  ),
  entries: Schema.Array(
    Schema.Struct({
      appears: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            start: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The time in seconds when an\nentry should start appearing on a timeline.',
                jsonSchemaExamples: [1],
              }),
            ),
          }).annotate({ description: 'The timestamp for an entry.' }),
        ).annotate({
          description:
            'Defines when a transcribed bit of text appears. This only includes a\nstart time and no end time.',
        }),
      ),
      text: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The text of the entry. This would be the transcribed text assigned\nto the entry on the timeline.',
          jsonSchemaExamples: ['Hi, and welcome to this video...'],
        }),
      ),
    }).annotate({ description: 'An entry in the `entries` attribute of a metadata card' }),
  ).annotate({
    description:
      'An list of entries for the card. This represents the individual entries of\nthe transcription.',
  }),
  invocation: Schema.Struct({
    id: Schema.String.annotate({
      description:
        'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
      jsonSchemaExamples: ['transciption-service-123'],
    }),
    type: Schema.Literal('skill_invocation').annotate({
      description: '`skill_invocation`',
      jsonSchemaExamples: ['skill_invocation'],
    }),
  }).annotate({
    description:
      'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
  }),
  skill: Schema.Struct({
    id: Schema.String.annotate({
      description: 'A custom identifier that represent the service that\napplied this metadata.',
      jsonSchemaExamples: ['transciption-service'],
    }),
    type: Schema.Literal('service').annotate({
      description: '`service`',
      jsonSchemaExamples: ['service'],
    }),
  }).annotate({ description: 'The service that applied this metadata.' }),
  skill_card_title: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.String.annotate({
          description: 'An optional identifier for the title.',
          jsonSchemaExamples: ['my_transcripts'],
        }),
      ),
      message: Schema.String.annotate({
        description: 'The actual title to show in the UI.',
        jsonSchemaExamples: ['My Transcripts'],
      }),
    }).annotate({ description: 'The title of the card.' }),
  ),
  skill_card_type: Schema.Literal('transcript').annotate({
    description: '`transcript`',
    jsonSchemaExamples: ['transcript'],
  }),
  type: Schema.Literal('skill_card').annotate({
    description: '`skill_card`',
    jsonSchemaExamples: ['skill_card'],
  }),
})
  .annotate({ description: 'A Box Skill metadata card that adds a transcript to a file.' })
  .annotate({ identifier: 'TranscriptSkillCard' })

export type TranscriptSkillCard = Schema.Schema.Type<typeof TranscriptSkillCardSchema>

export const StatusSkillCardSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The optional date and time this card was created at.',
      jsonSchemaExamples: ['2018-04-13T13:53:23-07:00'],
    }),
  ),
  invocation: Schema.Struct({
    id: Schema.String.annotate({
      description:
        'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
      jsonSchemaExamples: ['image-recognition-service-123'],
    }),
    type: Schema.Literal('skill_invocation').annotate({
      description: '`skill_invocation`',
      jsonSchemaExamples: ['skill_invocation'],
    }),
  }).annotate({
    description:
      'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
  }),
  skill: Schema.Struct({
    id: Schema.String.annotate({
      description: 'A custom identifier that represent the service that\napplied this metadata.',
      jsonSchemaExamples: ['image-recognition-service'],
    }),
    type: Schema.Literal('service').annotate({
      description: '`service`',
      jsonSchemaExamples: ['service'],
    }),
  }).annotate({ description: 'The service that applied this metadata.' }),
  skill_card_title: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.String.annotate({
          description: 'An optional identifier for the title.',
          jsonSchemaExamples: ['status'],
        }),
      ),
      message: Schema.String.annotate({
        description: 'The actual title to show in the UI.',
        jsonSchemaExamples: ['Status'],
      }),
    }).annotate({ description: 'The title of the card.' }),
  ),
  skill_card_type: Schema.Literal('status').annotate({
    description: '`status`',
    jsonSchemaExamples: ['status'],
  }),
  status: Schema.Struct({
    code: Schema.Literals([
      'invoked',
      'processing',
      'success',
      'transient_failure',
      'permanent_failure',
    ]).annotate({
      description:
        'A code for the status of this Skill invocation. By\ndefault each of these will have their own accompanied\nmessages. These can be adjusted by setting the `message`\nvalue on this object.',
      jsonSchemaExamples: ['success'],
    }),
    message: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A custom message that can be provided with this status.\nThis will be shown in the web app to the end user.',
        jsonSchemaExamples: ["We're preparing to process your file. Please hold on!"],
      }),
    ),
  }).annotate({
    description:
      'Sets the status of the skill. This can be used to show a message to the user while the Skill is processing the data, or if it was not able to process the file.',
  }),
  type: Schema.Literal('skill_card').annotate({
    description: '`skill_card`',
    jsonSchemaExamples: ['skill_card'],
  }),
})
  .annotate({
    description: 'A Box Skill metadata card that puts a status message in the metadata sidebar.',
  })
  .annotate({ identifier: 'StatusSkillCard' })

export type StatusSkillCard = Schema.Schema.Type<typeof StatusSkillCardSchema>

export const SkillCardsMetadataSchema = Schema.Struct({
  $canEdit: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the user can edit this metadata',
      jsonSchemaExamples: [true],
    }),
  ),
  $id: Schema.optionalKey(
    Schema.String.check(
      Schema.isUUID(),
      Schema.makeFilter((input) => [...input].length <= 36, {
        expected: 'a string of at most 36 characters',
      }),
    ).annotate({
      description: 'A UUID to identify the metadata object',
      jsonSchemaExamples: ['01234500-12f1-1234-aa12-b1d234cb567e'],
    }),
  ),
  $parent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An ID for the parent folder',
      jsonSchemaExamples: ['folder_59449484661,'],
    }),
  ),
  $scope: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An ID for the scope in which this template\nhas been applied',
      jsonSchemaExamples: ['enterprise_27335'],
    }),
  ),
  $template: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the template',
      jsonSchemaExamples: ['properties'],
    }),
  ),
  $type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique identifier for the "type" of this instance. This is an internal\nsystem property and should not be used by a client application.',
      jsonSchemaExamples: ['properties-6bcba49f-ca6d-4d2a-a758-57fe6edf44d0'],
    }),
  ),
  $typeVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The last-known version of the template of the object. This is an internal\nsystem property and should not be used by a client application.',
      jsonSchemaExamples: [2],
    }),
  ),
  $version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The version of the metadata object. Starts at 0 and increases every time\na user-defined property is modified.',
      jsonSchemaExamples: [1],
    }),
  ),
  cards: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        SkillCardSchema,
        KeywordSkillCardSchema,
        TimelineSkillCardSchema,
        TranscriptSkillCardSchema,
        StatusSkillCardSchema,
      ]),
    ).annotate({ description: 'A list of Box Skill cards that have been applied to this file.' }),
  ),
})
  .annotate({ description: 'The metadata assigned to a using for Box skills.' })
  .annotate({ identifier: 'SkillCardsMetadata' })

export type SkillCardsMetadata = Schema.Schema.Type<typeof SkillCardsMetadataSchema>

export const SkillInvocationSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time this invocation was created.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  enterprise: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The unique identifier for this enterprise.',
          jsonSchemaExamples: ['11446498'],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the enterprise',
          jsonSchemaExamples: ['Acme Inc.'],
        }),
      ),
      type: Schema.optionalKey(
        Schema.Literal('enterprise').annotate({
          description: '`enterprise`',
          jsonSchemaExamples: ['enterprise'],
        }),
      ),
    })
      .annotate({ description: 'A representation of a Box enterprise' })
      .check(
        Schema.makeFilter((input) =>
          Schema.is(
            Schema.Unknown.annotate({
              description: 'The enterprise that this invocation was triggered for',
            }),
          )(input),
        ),
      ),
  ),
  event: Schema.optionalKey(
    (() => {
      const M0 = EventSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The event that triggered this invocation',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the invocation request.',
      jsonSchemaExamples: ['fd1d2e53-35f5-41fb-9c25-4ba326daf2f9_341016304'],
    }),
  ),
  skill: Schema.optionalKey(
    Schema.Struct({
      api_key: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The client ID of the application',
          jsonSchemaExamples: ['hxel2s12wd2h9r8ne103c4gjbqefofih'],
        }),
      ),
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The unique identifier for this skill',
          jsonSchemaExamples: ['11446498'],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the skill',
          jsonSchemaExamples: ['Hello World Skill'],
        }),
      ),
      type: Schema.optionalKey(
        Schema.Literal('skill').annotate({ description: '`skill`', jsonSchemaExamples: ['skill'] }),
      ),
    })
      .annotate({ description: 'An object representing a skill' })
      .check(
        Schema.makeFilter((input) =>
          Schema.is(
            Schema.Unknown.annotate({ description: 'The skill that triggered this invocation' }),
          )(input),
        ),
      ),
  ),
  source: Schema.optionalKey(
    Schema.Union([FileSchema, FolderSchema]).check(
      Schema.makeFilter((input) =>
        Schema.is(
          Schema.Unknown.annotate({
            description: 'The item that caused the invocation to trigger',
          }),
        )(input),
      ),
    ),
  ),
  status: Schema.optionalKey(
    Schema.Struct({
      additional_info: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Additional status information.',
          jsonSchemaExamples: ['Example'],
        }),
      ),
      error_code: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Error code information, if error occurred.',
          jsonSchemaExamples: ['400'],
        }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Status information',
          jsonSchemaExamples: ['Example'],
        }),
      ),
      state: Schema.optionalKey(
        Schema.Literals([
          'invoked',
          'processing',
          'success',
          'transient_failure',
          'permanent_failure',
        ]).annotate({
          description:
            'The state of this event.\n\n* `invoked` - Triggered the skill with event details to start\n  applying skill on the file.\n* `processing` - Currently processing.\n* `success` - Completed processing with a success.\n* `transient_failure` - Encountered an issue which can be\n  retried.\n* `permanent_failure` -  Encountered a permanent issue and\n  retry would not help.',
          jsonSchemaExamples: ['invoked'],
        }),
      ),
    }).annotate({ description: 'The details status of this event.' }),
  ),
  token: Schema.optionalKey(
    Schema.Struct({
      read: Schema.optionalKey(
        Schema.Struct({
          access_token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The requested access token.',
              jsonSchemaExamples: [
                'c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ',
              ],
            }),
          ),
          expires_in: Schema.optionalKey(
            Schema.Union([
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
                description: 'The time in seconds in seconds by which this token will expire.',
                jsonSchemaExamples: [3600],
              }),
          ),
          restricted_to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
              jsonSchemaExamples: [
                '[{"scope":"gcm"}, {"scope":"item_upload","object_id":933941692081,"object_type":"file"}, {"scope":"manage_skill_invocations"}]',
              ],
            }),
          ),
          token_type: Schema.optionalKey(
            Schema.Literal('bearer').annotate({
              description: 'The type of access token returned.',
              jsonSchemaExamples: ['bearer'],
            }),
          ),
        }).annotate({ description: 'The basics of an access token' }),
      ),
      write: Schema.optionalKey(
        Schema.Struct({
          access_token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The requested access token.',
              jsonSchemaExamples: [
                'c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ',
              ],
            }),
          ),
          expires_in: Schema.optionalKey(
            Schema.Union([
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
                description: 'The time in seconds in seconds by which this token will expire.',
                jsonSchemaExamples: [3600],
              }),
          ),
          restricted_to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
              jsonSchemaExamples: [
                '[{"scope":"gcm"}, {"scope":"item_upload","object_id":933941692081,"object_type":"file"}, {"scope":"manage_skill_invocations"}]',
              ],
            }),
          ),
          token_type: Schema.optionalKey(
            Schema.Literal('bearer').annotate({
              description: 'The type of access token returned.',
              jsonSchemaExamples: ['bearer'],
            }),
          ),
        }).annotate({ description: 'The basics of an access token' }),
      ),
    }).annotate({ description: 'The read-only and read-write access tokens for this item' }),
  ),
  trigger: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Action that triggered the invocation',
      jsonSchemaExamples: ['FILE_CONTENT'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('skill_invocation').annotate({
      description: '`skill_invocation`',
      jsonSchemaExamples: ['skill_invocation'],
    }),
  ),
})
  .annotate({ description: "The payload of a Box skill as sent to a skill's\n`invocation_url`." })
  .annotate({ identifier: 'SkillInvocation' })

export type SkillInvocation = Schema.Schema.Type<typeof SkillInvocationSchema>

export const StoragePolicyMiniSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this storage policy',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('storage_policy').annotate({
      description: '`storage_policy`',
      jsonSchemaExamples: ['storage_policy'],
    }),
  ),
})
  .annotate({ description: 'A mini description of a Storage Policy object' })
  .annotate({ identifier: 'StoragePolicy--Mini' })

export type StoragePolicyMini = Schema.Schema.Type<typeof StoragePolicyMiniSchema>

export const StoragePolicySchema = (() => {
  const M0 = StoragePolicyMiniSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A descriptive name of the region',
        jsonSchemaExamples: ['Montreal / Dublin'],
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({ description: 'The Storage Policy object describes the storage zone.' })
  .annotate({ identifier: 'StoragePolicy' })

export type StoragePolicy = Schema.Schema.Type<typeof StoragePolicySchema>

export const StoragePoliciesSchema = Schema.Struct({
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    next_marker: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The marker for the start of the next page of results.',
          jsonSchemaExamples: [3000],
        }),
    ),
    prev_marker: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The marker for the start of the previous page of results.',
          jsonSchemaExamples: [1000],
        }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination',
  }).fields,
  ...Schema.Struct({ entries: Schema.optionalKey(Schema.Array(StoragePolicySchema)) }).fields,
})
  .annotate({ description: 'A list of storage policies.' })
  .annotate({ identifier: 'StoragePolicies' })

export type StoragePolicies = Schema.Schema.Type<typeof StoragePoliciesSchema>

export const StoragePolicyAssignmentSchema = Schema.Struct({
  assigned_to: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The unique identifier for this object',
          jsonSchemaExamples: ['11446498'],
        }),
      ),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The type for this object',
          jsonSchemaExamples: ['file'],
        }),
      ),
    })
      .annotate({ description: 'The bare basic reference for an object' })
      .check(
        Schema.makeFilter((input) =>
          Schema.is(
            Schema.Unknown.annotate({
              description: 'The enterprise or use the policy is assigned to',
            }),
          )(input),
        ),
      ),
  ),
  storage_policy: Schema.optionalKey(
    (() => {
      const M0 = StoragePolicyMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The assigned storage policy' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  .annotate({ description: 'The assignment of a storage policy to a user or enterprise' })
  .annotate({ identifier: 'StoragePolicyAssignment' })

export type StoragePolicyAssignment = Schema.Schema.Type<typeof StoragePolicyAssignmentSchema>

export const StoragePolicyAssignmentsSchema = Schema.Struct({
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    next_marker: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The marker for the start of the next page of results.',
          jsonSchemaExamples: [3000],
        }),
    ),
    prev_marker: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The marker for the start of the previous page of results.',
          jsonSchemaExamples: [1000],
        }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination',
  }).fields,
  ...Schema.Struct({ entries: Schema.optionalKey(Schema.Array(StoragePolicyAssignmentSchema)) })
    .fields,
})
  .annotate({ description: 'A list of storage policy assignments.' })
  .annotate({ identifier: 'StoragePolicyAssignments' })

export type StoragePolicyAssignments = Schema.Schema.Type<typeof StoragePolicyAssignmentsSchema>

export const TaskAssignmentSchema = Schema.Struct({
  assigned_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date at which this task was assigned to the user.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  assigned_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user who assigned this task.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  assigned_to: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The user that the task has been assigned to.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  completed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date at which this task assignment was\ncompleted. This will be `null` if the task is not completed yet.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this task assignment',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  item: Schema.optionalKey(
    (() => {
      const M0 = FileMiniSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The file that the task has been assigned to.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A message that will is included with the task\nassignment. This is visible to the assigned user in the web and mobile\nUI.',
      jsonSchemaExamples: ['Please review'],
    }),
  ),
  reminded_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date at which the assigned user was reminded of this task\nassignment.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  resolution_state: Schema.optionalKey(
    Schema.Literals(['completed', 'incomplete', 'approved', 'rejected']).annotate({
      description:
        'The current state of the assignment. The available states depend on\nthe `action` value of the task object.',
      jsonSchemaExamples: ['incomplete'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('task_assignment').annotate({
      description: '`task_assignment`',
      jsonSchemaExamples: ['task_assignment'],
    }),
  ),
})
  .annotate({
    description: 'A task assignment defines which task is assigned to which user to complete.',
  })
  .annotate({ identifier: 'TaskAssignment' })

export type TaskAssignment = Schema.Schema.Type<typeof TaskAssignmentSchema>

export const TaskAssignmentsSchema = Schema.Struct({
  entries: Schema.optionalKey(Schema.Array(TaskAssignmentSchema)),
  total_count: Schema.optionalKey(
    Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The total number of items in this collection.',
        jsonSchemaExamples: [100],
      }),
  ),
})
  .annotate({ description: 'A list of task assignments' })
  .annotate({ identifier: 'TaskAssignments' })

export type TaskAssignments = Schema.Schema.Type<typeof TaskAssignmentsSchema>

export const TaskSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.Literals(['review', 'complete']).annotate({
      description: 'The type of task the task assignee will be prompted to\nperform.',
      jsonSchemaExamples: ['review'],
    }),
  ),
  completion_rule: Schema.optionalKey(
    Schema.Literals(['all_assignees', 'any_assignee']).annotate({
      description:
        'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` requires all assignees to review or\napprove the the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the the task in order for it to be considered completed.',
      jsonSchemaExamples: ['all_assignees'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the task object was created',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  created_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user who created the task' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  due_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the task is due',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this task',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  is_completed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the task has been completed',
      jsonSchemaExamples: [true],
    }),
  ),
  item: Schema.optionalKey(
    (() => {
      const M0 = FileMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The file associated with the task' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A message that will be included with the task',
      jsonSchemaExamples: ['Legal review'],
    }),
  ),
  task_assignment_collection: Schema.optionalKey(
    (() => {
      const M0 = TaskAssignmentsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'A collection of task assignment objects\nassociated with the task',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  type: Schema.optionalKey(
    Schema.Literal('task').annotate({ description: '`task`', jsonSchemaExamples: ['task'] }),
  ),
})
  .annotate({
    description:
      'A task allows for file-centric workflows within Box. Users can\ncreate tasks on files and assign them to other users for them to complete the\ntasks.',
  })
  .annotate({ identifier: 'Task' })

export type Task = Schema.Schema.Type<typeof TaskSchema>

export const TasksSchema = Schema.Struct({
  entries: Schema.optionalKey(Schema.Array(TaskSchema)),
  total_count: Schema.optionalKey(
    Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.',
        jsonSchemaExamples: [5000],
      }),
  ),
})
  .annotate({ description: 'A list of tasks' })
  .annotate({ identifier: 'Tasks' })

export type Tasks = Schema.Schema.Type<typeof TasksSchema>

export const TermsOfServiceSchema = (() => {
  const M0 = TermsOfServiceBaseSchema
  const M1 = Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When the legal item was created',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    enterprise: Schema.optionalKey(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The unique identifier for this enterprise.',
            jsonSchemaExamples: ['11446498'],
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The name of the enterprise',
            jsonSchemaExamples: ['Acme Inc.'],
          }),
        ),
        type: Schema.optionalKey(
          Schema.Literal('enterprise').annotate({
            description: '`enterprise`',
            jsonSchemaExamples: ['enterprise'],
          }),
        ),
      })
        .annotate({ description: 'A representation of a Box enterprise' })
        .check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Unknown.annotate({ description: 'The enterprise these terms apply to' }),
            )(input),
          ),
        ),
    ),
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When the legal item was modified.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description: 'Whether these terms are enabled or not',
        jsonSchemaExamples: ['enabled'],
      }),
    ),
    text: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The text for your terms and conditions. This text could be\nempty if the `status` is set to `disabled`.',
        jsonSchemaExamples: ['By using this service, you agree to ...'],
      }),
    ),
    tos_type: Schema.optionalKey(
      Schema.Literals(['managed', 'external']).annotate({
        description: 'Whether to apply these terms to managed users or external users',
        jsonSchemaExamples: ['managed'],
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    description: 'The root-level record that is supposed to represent a\nsingle Terms of Service.',
  })
  .annotate({ identifier: 'TermsOfService' })

export type TermsOfService = Schema.Schema.Type<typeof TermsOfServiceSchema>

export const TermsOfServiceUserStatusSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the legal item was created',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this terms of service user status',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  is_accepted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If the user has accepted the terms of services',
      jsonSchemaExamples: [true],
    }),
  ),
  modified_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the legal item was modified.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  tos: Schema.optionalKey(
    (() => {
      const M0 = TermsOfServiceBaseSchema
      const M1 = Schema.Unknown.annotate({ description: 'The terms of service' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  type: Schema.optionalKey(
    Schema.Literal('terms_of_service_user_status').annotate({
      description: '`terms_of_service_user_status`',
      jsonSchemaExamples: ['terms_of_service_user_status'],
    }),
  ),
  user: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  .annotate({ description: 'The association between a Terms of Service and a user' })
  .annotate({ identifier: 'TermsOfServiceUserStatus' })

export type TermsOfServiceUserStatus = Schema.Schema.Type<typeof TermsOfServiceUserStatusSchema>

export const TermsOfServiceUserStatusesSchema = Schema.Struct({
  entries: Schema.optionalKey(Schema.Array(TermsOfServiceUserStatusSchema)),
  total_count: Schema.optionalKey(
    Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The total number of objects.', jsonSchemaExamples: [2] }),
  ),
})
  .annotate({ description: 'A list of terms of service user statuses' })
  .annotate({ identifier: 'TermsOfServiceUserStatuses' })

export type TermsOfServiceUserStatuses = Schema.Schema.Type<typeof TermsOfServiceUserStatusesSchema>

export const TermsOfServicesSchema = Schema.Struct({
  entries: Schema.optionalKey(Schema.Array(TermsOfServiceSchema)),
  total_count: Schema.optionalKey(
    Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The total number of objects.', jsonSchemaExamples: [2] }),
  ),
})
  .annotate({ description: 'A list of terms of services' })
  .annotate({ identifier: 'TermsOfServices' })

export type TermsOfServices = Schema.Schema.Type<typeof TermsOfServicesSchema>

export const TrackingCodeSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the tracking code, which must be preconfigured in\nthe Admin Console',
      jsonSchemaExamples: ['department'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('tracking_code').annotate({
      description: '`tracking_code`',
      jsonSchemaExamples: ['tracking_code'],
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The value of the tracking code',
      jsonSchemaExamples: ['Sales'],
    }),
  ),
})
  .annotate({
    description:
      'Tracking codes allow an admin to generate reports from the admin console\nand assign an attribute to a specific group of users.\nThis setting must be enabled for an enterprise before it can be used.',
  })
  .annotate({ identifier: 'TrackingCode' })

export type TrackingCode = Schema.Schema.Type<typeof TrackingCodeSchema>

export const TrashFileSchema = Schema.Struct({
  content_created_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  content_modified_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the file was created on Box.',
    jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
  }),
  created_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user who created this file' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'The optional description of this file',
    jsonSchemaExamples: ['Contract for Q1 renewal'],
  }),
  etag: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
      jsonSchemaExamples: ['1'],
    }),
  ),
  file_version: Schema.optionalKey(
    (() => {
      const M0 = FileVersionMiniSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The information about the current version of the file.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  id: Schema.String.annotate({
    description:
      'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
    jsonSchemaExamples: ['123456789'],
  }),
  item_status: Schema.Literals(['active', 'trashed', 'deleted']).annotate({
    description:
      'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
    jsonSchemaExamples: ['trashed'],
  }),
  modified_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the file was last updated on Box.',
    jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
  }),
  modified_by: (() => {
    const M0 = UserMiniSchema
    const M1 = Schema.Unknown.annotate({ description: 'The user who last modified this file' })
    const M2 = Schema.Unknown
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
            Schema.decodeUnknownEffect(M2)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the file',
      jsonSchemaExamples: ['Contract.pdf'],
    }),
  ),
  owned_by: (() => {
    const M0 = UserMiniSchema
    const M1 = Schema.Unknown.annotate({ description: 'The user who owns this file' })
    const M2 = Schema.Unknown
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
            Schema.decodeUnknownEffect(M2)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  parent: Schema.optionalKey(
    Schema.NullOr(
      (() => {
        const M0 = FolderMiniSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The folder that this file is located within.',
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  ),
  path_collection: Schema.Struct({
    entries: Schema.Array(
      Schema.Struct({
        etag: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'This field is null for the Trash folder',
            jsonSchemaExamples: [null],
          }),
        ),
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The unique identifier that represent a folder.',
            jsonSchemaExamples: ['123456789'],
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The name of the Trash folder.',
            jsonSchemaExamples: ['Trash'],
          }),
        ),
        sequence_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'This field is null for the Trash folder',
            jsonSchemaExamples: [null],
          }),
        ),
        type: Schema.optionalKey(
          Schema.Literal('folder').annotate({
            description: '`folder`',
            jsonSchemaExamples: ['folder'],
          }),
        ),
      }).annotate({ description: 'The parent folder for this item' }),
    ).annotate({ description: "Array of folders for this item's path collection" }),
    total_count: Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The number of folders in this list.', jsonSchemaExamples: [1] }),
  })
    .annotate({ description: 'A list of parent folders for an item in the trash.' })
    .check(
      Schema.makeFilter((input) =>
        Schema.is(
          Schema.Unknown.annotate({
            description:
              'The tree of folders that this file is contained in,\nstarting at the root.',
          }),
        )(input),
      ),
      Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input)),
    ),
  purged_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The time at which this file is expected to be purged\nfrom the trash.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  sequence_id: Schema.String.annotate({
    description:
      'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
    jsonSchemaExamples: ['3'],
  }).check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
  sha1: Schema.String.annotate({
    description:
      'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
    jsonSchemaExamples: ['85136C79CBF9FE36BB9D05D0639C70C265C18D37'],
  }),
  shared_link: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The shared link for this file. This will\nbe `null` if a file has been trashed, since the link will no longer\nbe active.',
      jsonSchemaExamples: [null],
    }),
  ),
  size: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
    jsonSchemaExamples: [629644],
  }),
  trashed_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The time at which this file was put in the trash.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  type: Schema.Literal('file').annotate({ description: '`file`', jsonSchemaExamples: ['file'] }),
})
  .annotate({ description: 'Represents a trashed file.' })
  .annotate({ identifier: 'TrashFile' })

export type TrashFile = Schema.Schema.Type<typeof TrashFileSchema>

export const TrashFileRestoredSchema = Schema.Struct({
  content_created_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  content_modified_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the file was created on Box.',
    jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
  }),
  created_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user who created this file' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'The optional description of this file',
    jsonSchemaExamples: ['Contract for Q1 renewal'],
  }),
  etag: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
      jsonSchemaExamples: ['1'],
    }),
  ),
  file_version: Schema.optionalKey(
    (() => {
      const M0 = FileVersionMiniSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The information about the current version of the file.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  id: Schema.String.annotate({
    description:
      'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
    jsonSchemaExamples: ['123456789'],
  }),
  item_status: Schema.Literals(['active', 'trashed', 'deleted']).annotate({
    description:
      'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
    jsonSchemaExamples: ['active'],
  }),
  modified_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the file was last updated on Box.',
    jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
  }),
  modified_by: (() => {
    const M0 = UserMiniSchema
    const M1 = Schema.Unknown.annotate({ description: 'The user who last modified this file' })
    const M2 = Schema.Unknown
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
            Schema.decodeUnknownEffect(M2)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the file',
      jsonSchemaExamples: ['Contract.pdf'],
    }),
  ),
  owned_by: (() => {
    const M0 = UserMiniSchema
    const M1 = Schema.Unknown.annotate({ description: 'The user who owns this file' })
    const M2 = Schema.Unknown
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
            Schema.decodeUnknownEffect(M2)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  parent: Schema.optionalKey(
    Schema.NullOr(
      (() => {
        const M0 = FolderMiniSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The folder that this file is located within.',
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  ),
  path_collection: Schema.Struct({
    entries: Schema.Array(FolderMiniSchema).annotate({
      description: 'The parent folders for this item',
    }),
    total_count: Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The number of folders in this list.', jsonSchemaExamples: [1] }),
  })
    .annotate({ description: 'A list of parent folders for an item.' })
    .check(
      Schema.makeFilter((input) =>
        Schema.is(
          Schema.Unknown.annotate({
            description:
              'The tree of folders that this file is contained in,\nstarting at the root.',
          }),
        )(input),
      ),
      Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input)),
    ),
  purged_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The time at which this file is expected to be purged\nfrom the trash  - becomes `null` after restore.',
      jsonSchemaExamples: [null],
    }),
  ),
  sequence_id: Schema.String.annotate({
    description:
      'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
    jsonSchemaExamples: ['3'],
  }).check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
  sha1: Schema.String.annotate({
    description:
      'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
    jsonSchemaExamples: ['85136C79CBF9FE36BB9D05D0639C70C265C18D37'],
  }),
  shared_link: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The shared link for this file. This will\nbe `null` if a file had been trashed, even though the original shared\nlink does become active again.',
      jsonSchemaExamples: [null],
    }),
  ),
  size: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
    jsonSchemaExamples: [629644],
  }),
  trashed_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The time at which this file was put in the\ntrash - becomes `null` after restore.',
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.Literal('file').annotate({ description: '`file`', jsonSchemaExamples: ['file'] }),
})
  .annotate({ description: 'Represents a file restored from the trash.' })
  .annotate({ identifier: 'TrashFileRestored' })

export type TrashFileRestored = Schema.Schema.Type<typeof TrashFileRestoredSchema>

export const TrashFolderSchema = Schema.Struct({
  content_created_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The date and time at which this folder was originally\ncreated.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  content_modified_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The date and time at which this folder was last updated.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  created_by: (() => {
    const M0 = UserMiniSchema
    const M1 = Schema.Unknown.annotate({ description: 'The user who created this folder' })
    const M2 = Schema.Unknown
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
            Schema.decodeUnknownEffect(M2)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  )
    .annotate({
      description: 'The optional description of this folder',
      jsonSchemaExamples: ['Legal contracts for the new ACME deal'],
    })
    .check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
  etag: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
      jsonSchemaExamples: ['1'],
    }),
  ),
  folder_upload_email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The folder upload email for this folder. This will\nbe `null` if a folder has been trashed, since the upload will no longer\nwork.',
      jsonSchemaExamples: [null],
    }),
  ),
  id: Schema.String.annotate({
    description:
      'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
    jsonSchemaExamples: ['123456789'],
  }),
  item_status: Schema.Literals(['active', 'trashed', 'deleted']).annotate({
    description:
      'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
    jsonSchemaExamples: ['trashed'],
  }),
  modified_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  modified_by: (() => {
    const M0 = UserMiniSchema
    const M1 = Schema.Unknown.annotate({ description: 'The user who last modified this folder.' })
    const M2 = Schema.Unknown
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
            Schema.decodeUnknownEffect(M2)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  name: Schema.String.annotate({
    description: 'The name of the folder.',
    jsonSchemaExamples: ['Contracts'],
  }),
  owned_by: (() => {
    const M0 = UserMiniSchema
    const M1 = Schema.Unknown.annotate({ description: 'The user who owns this folder.' })
    const M2 = Schema.Unknown
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
            Schema.decodeUnknownEffect(M2)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  parent: Schema.optionalKey(
    Schema.NullOr(
      (() => {
        const M0 = FolderMiniSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  ),
  path_collection: Schema.Struct({
    entries: Schema.Array(
      Schema.Struct({
        etag: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'This field is null for the Trash folder',
            jsonSchemaExamples: [null],
          }),
        ),
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The unique identifier that represent a folder.',
            jsonSchemaExamples: ['123456789'],
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The name of the Trash folder.',
            jsonSchemaExamples: ['Trash'],
          }),
        ),
        sequence_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'This field is null for the Trash folder',
            jsonSchemaExamples: [null],
          }),
        ),
        type: Schema.optionalKey(
          Schema.Literal('folder').annotate({
            description: '`folder`',
            jsonSchemaExamples: ['folder'],
          }),
        ),
      }).annotate({ description: 'The parent folder for this item' }),
    ).annotate({ description: "Array of folders for this item's path collection" }),
    total_count: Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The number of folders in this list.', jsonSchemaExamples: [1] }),
  })
    .annotate({ description: 'A list of parent folders for an item in the trash.' })
    .check(
      Schema.makeFilter((input) =>
        Schema.is(
          Schema.Unknown.annotate({
            description:
              'The tree of folders that this file is contained in,\nstarting at the root.',
          }),
        )(input),
      ),
      Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input)),
    ),
  purged_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The time at which this folder is expected to be purged\nfrom the trash.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  sequence_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
      jsonSchemaExamples: ['3'],
    }).check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
  ),
  shared_link: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The shared link for this folder. This will\nbe `null` if a folder has been trashed, since the link will no longer\nbe active.',
      jsonSchemaExamples: [null],
    }),
  ),
  size: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The folder size in bytes.\n\nBe careful parsing this integer as its\nvalue can get very large.',
      jsonSchemaExamples: [629644],
    }),
  trashed_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The time at which this folder was put in the trash.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  type: Schema.Literal('folder').annotate({
    description: '`folder`',
    jsonSchemaExamples: ['folder'],
  }),
})
  .annotate({ description: 'Represents a trashed folder.' })
  .annotate({ identifier: 'TrashFolder' })

export type TrashFolder = Schema.Schema.Type<typeof TrashFolderSchema>

export const TrashFolderRestoredSchema = Schema.Struct({
  content_created_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The date and time at which this folder was originally\ncreated.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  content_modified_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The date and time at which this folder was last updated.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  created_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user who created this folder' })
      const M2 = Schema.Unknown
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    )
      .annotate({
        description: 'The optional description of this folder',
        jsonSchemaExamples: ['Legal contracts for the new ACME deal'],
      })
      .check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
  ),
  etag: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
      jsonSchemaExamples: ['1'],
    }),
  ),
  folder_upload_email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The folder upload email for this folder. This will\nbe `null` if a folder has been trashed, even though the original upload\nemail does become active again.',
      jsonSchemaExamples: [null],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
      jsonSchemaExamples: ['123456789'],
    }),
  ),
  item_status: Schema.optionalKey(
    Schema.Literals(['active', 'trashed', 'deleted']).annotate({
      description:
        'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
      jsonSchemaExamples: ['active'],
    }),
  ),
  modified_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  modified_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user who last modified this folder.' })
      const M2 = Schema.Unknown
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the folder.',
      jsonSchemaExamples: ['Contracts'],
    }),
  ),
  owned_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user who owns this folder.' })
      const M2 = Schema.Unknown
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  parent: Schema.optionalKey(
    Schema.NullOr(
      (() => {
        const M0 = FolderMiniSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  ),
  path_collection: Schema.optionalKey(
    Schema.Struct({
      entries: Schema.Array(FolderMiniSchema).annotate({
        description: 'The parent folders for this item',
      }),
      total_count: Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of folders in this list.', jsonSchemaExamples: [1] }),
    })
      .annotate({ description: 'A list of parent folders for an item.' })
      .check(
        Schema.makeFilter((input) =>
          Schema.is(
            Schema.Unknown.annotate({
              description:
                'The tree of folders that this file is contained in,\nstarting at the root.',
            }),
          )(input),
        ),
        Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input)),
      ),
  ),
  purged_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The time at which this folder is expected to be purged\nfrom the trash  - becomes `null` after restore.',
      jsonSchemaExamples: [null],
    }),
  ),
  sequence_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
      jsonSchemaExamples: ['3'],
    }).check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
  ),
  shared_link: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The shared link for this file. This will\nbe `null` if a folder had been trashed, even though the original shared\nlink does become active again.',
      jsonSchemaExamples: [null],
    }),
  ),
  size: Schema.optionalKey(
    Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The folder size in bytes.\n\nBe careful parsing this integer as its\nvalue can get very large.',
        jsonSchemaExamples: [629644],
      }),
  ),
  trashed_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The time at which this folder was put in the\ntrash - becomes `null` after restore.',
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('folder').annotate({ description: '`folder`', jsonSchemaExamples: ['folder'] }),
  ),
})
  .annotate({ description: 'Represents a folder restored from the trash.' })
  .annotate({ identifier: 'TrashFolderRestored' })

export type TrashFolderRestored = Schema.Schema.Type<typeof TrashFolderRestoredSchema>

export const TrashWebLinkSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When this file was created on Box’s servers.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  created_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user who created this web link' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description accompanying the web link. This is\nvisible within the Box web application.',
      jsonSchemaExamples: ['Example page'],
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The entity tag of this web link. Used with `If-Match`\nheaders.',
      jsonSchemaExamples: ['1'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this web link',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  item_status: Schema.optionalKey(
    Schema.Literals(['active', 'trashed', 'deleted']).annotate({
      description:
        'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted',
      jsonSchemaExamples: ['trashed'],
    }),
  ),
  modified_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When this file was last updated on the Box\nservers.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  modified_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The user who last modified this web link',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the web link',
      jsonSchemaExamples: ['My Bookmark'],
    }),
  ),
  owned_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user who owns this web link' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  parent: Schema.optionalKey(
    (() => {
      const M0 = FolderMiniSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The parent object the web link belongs to',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  path_collection: Schema.optionalKey(
    Schema.Struct({
      entries: Schema.Array(
        Schema.Struct({
          etag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'This field is null for the Trash folder',
              jsonSchemaExamples: [null],
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique identifier that represent a folder.',
              jsonSchemaExamples: ['123456789'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the Trash folder.',
              jsonSchemaExamples: ['Trash'],
            }),
          ),
          sequence_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'This field is null for the Trash folder',
              jsonSchemaExamples: [null],
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literal('folder').annotate({
              description: '`folder`',
              jsonSchemaExamples: ['folder'],
            }),
          ),
        }).annotate({ description: 'The parent folder for this item' }),
      ).annotate({ description: "Array of folders for this item's path collection" }),
      total_count: Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of folders in this list.', jsonSchemaExamples: [1] }),
    })
      .annotate({ description: 'A list of parent folders for an item in the trash.' })
      .check(
        Schema.makeFilter((input) =>
          Schema.is(
            Schema.Unknown.annotate({
              description:
                'The tree of folders that this web link is contained in,\nstarting at the root.',
            }),
          )(input),
        ),
        Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input)),
      ),
  ),
  purged_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'When this file will be permanently deleted.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  sequence_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
      jsonSchemaExamples: ['3'],
    }).check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
  ),
  shared_link: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The shared link for this bookmark. This will\nbe `null` if a bookmark has been trashed, since the link will no longer\nbe active.',
      jsonSchemaExamples: [null],
    }),
  ),
  trashed_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'When this file was last moved to the trash.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('web_link').annotate({
      description: '`web_link`',
      jsonSchemaExamples: ['web_link'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL this web link points to',
      jsonSchemaExamples: ['https://www.example.com/example/1234'],
    }),
  ),
})
  .annotate({ description: 'Represents a trashed web link.' })
  .annotate({ identifier: 'TrashWebLink' })

export type TrashWebLink = Schema.Schema.Type<typeof TrashWebLinkSchema>

export const TrashWebLinkRestoredSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When this file was created on Box’s servers.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  created_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user who created this web link' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description accompanying the web link. This is\nvisible within the Box web application.',
      jsonSchemaExamples: ['Example page'],
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The entity tag of this web link. Used with `If-Match`\nheaders.',
      jsonSchemaExamples: ['1'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this web link',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  item_status: Schema.optionalKey(
    Schema.Literals(['active', 'trashed', 'deleted']).annotate({
      description:
        'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted',
      jsonSchemaExamples: ['trashed'],
    }),
  ),
  modified_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When this file was last updated on the Box\nservers.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  modified_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The user who last modified this web link',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the web link',
      jsonSchemaExamples: ['My Bookmark'],
    }),
  ),
  owned_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user who owns this web link' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  parent: Schema.optionalKey(
    (() => {
      const M0 = FolderMiniSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The parent object the web link belongs to',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  path_collection: Schema.Struct({
    entries: Schema.Array(FolderMiniSchema).annotate({
      description: 'The parent folders for this item',
    }),
    total_count: Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The number of folders in this list.', jsonSchemaExamples: [1] }),
  })
    .annotate({ description: 'A list of parent folders for an item.' })
    .check(
      Schema.makeFilter((input) =>
        Schema.is(
          Schema.Unknown.annotate({
            description:
              'The tree of folders that this web link is contained in,\nstarting at the root.',
          }),
        )(input),
      ),
      Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input)),
    ),
  purged_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The time at which this bookmark will be permanently\ndeleted - becomes `null` after restore.',
      jsonSchemaExamples: [null],
    }),
  ),
  sequence_id: Schema.String.annotate({
    description:
      'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
    jsonSchemaExamples: ['3'],
  }).check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
  shared_link: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The shared link for this bookmark. This will\nbe `null` if a bookmark had been trashed, even though the original shared\nlink does become active again.',
      jsonSchemaExamples: [null],
    }),
  ),
  trashed_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The time at which this bookmark was put in the\ntrash - becomes `null` after restore.',
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('web_link').annotate({
      description: '`web_link`',
      jsonSchemaExamples: ['web_link'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL this web link points to',
      jsonSchemaExamples: ['https://www.example.com/example/1234'],
    }),
  ),
})
  .annotate({ description: 'Represents a web link restored from the trash.' })
  .annotate({ identifier: 'TrashWebLinkRestored' })

export type TrashWebLinkRestored = Schema.Schema.Type<typeof TrashWebLinkRestoredSchema>

export const UploadPartMiniSchema = Schema.Struct({
  offset: Schema.optionalKey(
    Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The offset of the chunk within the file\nin bytes. The lower bound of the position\nof the chunk within the file.',
        jsonSchemaExamples: [16777216],
      }),
  ),
  part_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique ID of the chunk.',
      jsonSchemaExamples: ['6F2D3486'],
    }),
  ),
  size: Schema.optionalKey(
    Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The size of the chunk in bytes.', jsonSchemaExamples: [3222784] }),
  ),
})
  .annotate({ description: 'The basic representation of an upload\nsession chunk.' })
  .annotate({ identifier: 'UploadPart--Mini' })

export type UploadPartMini = Schema.Schema.Type<typeof UploadPartMiniSchema>

export const UploadPartSchema = (() => {
  const M0 = UploadPartMiniSchema
  const M1 = Schema.Struct({
    sha1: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The SHA1 hash of the chunk.',
        jsonSchemaExamples: ['134b65991ed521fcfe4724b7d814ab8ded5185dc'],
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({ description: 'The representation of an upload\nsession chunk.' })
  .annotate({ identifier: 'UploadPart' })

export type UploadPart = Schema.Schema.Type<typeof UploadPartSchema>

export const UploadPartsSchema = Schema.Struct({
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    offset: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [2000],
        }),
    ),
    order: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          by: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The field to order by',
              jsonSchemaExamples: ['type'],
            }),
          ),
          direction: Schema.optionalKey(
            Schema.Literals(['ASC', 'DESC']).annotate({
              description: 'The direction to order by, either ascending or descending',
              jsonSchemaExamples: ['ASC'],
            }),
          ),
        }).annotate({ description: 'The order in which a pagination is ordered' }),
      ).annotate({
        description:
          'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      }),
    ),
    total_count: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [5000],
        }),
    ),
  }).annotate({ description: 'The part of an API response that describes pagination' }).fields,
  ...Schema.Struct({ entries: Schema.optionalKey(Schema.Array(UploadPartSchema)) }).fields,
})
  .annotate({ description: 'A list of uploaded chunks for an upload\nsession.' })
  .annotate({ identifier: 'UploadParts' })

export type UploadParts = Schema.Schema.Type<typeof UploadPartsSchema>

export const UploadSessionSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this session',
      jsonSchemaExamples: ['F971964745A5CD0C001BBE4E58196BFD'],
    }),
  ),
  num_parts_processed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of parts that have been uploaded and processed\nby the server. This starts at `0`.\n\nWhen committing a file files, inspecting this property can\nprovide insight if all parts have been uploaded correctly.',
      jsonSchemaExamples: [455],
    }),
  ),
  part_size: Schema.optionalKey(
    Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The  size in bytes that must be used for all parts of of the\nupload.\n\nOnly the last part is allowed to be of a smaller size.',
        jsonSchemaExamples: [1024],
      }),
  ),
  session_endpoints: Schema.optionalKey(
    Schema.Struct({
      abort: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The URL for used to abort the session.',
          jsonSchemaExamples: [
            'https://upload.box.com/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD',
          ],
        }),
      ),
      commit: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The URL used to commit the file',
          jsonSchemaExamples: [
            'https://upload.box.com/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD/commit',
          ],
        }),
      ),
      list_parts: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The URL users to list all parts.',
          jsonSchemaExamples: [
            'https://upload.box.com/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD/parts',
          ],
        }),
      ),
      log_event: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The URL used to get the upload log from.',
          jsonSchemaExamples: [
            'https://upload.box.com/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD/log',
          ],
        }),
      ),
      status: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The URL used to get the status of the upload.',
          jsonSchemaExamples: [
            'https://upload.box.com/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD',
          ],
        }),
      ),
      upload_part: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The URL to upload parts to',
          jsonSchemaExamples: [
            'https://upload.box.com/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD',
          ],
        }),
      ),
    })
      .annotate({ description: 'A list of endpoints for a chunked upload session.' })
      .check(
        Schema.makeFilter((input) =>
          Schema.is(
            Schema.Unknown.annotate({ description: 'A list of endpoints for this session.' }),
          )(input),
        ),
      ),
  ),
  session_expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when this session expires.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  total_parts: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of parts expected in this upload session,\nas determined by the file size and part size.',
      jsonSchemaExamples: [1000],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('upload_session').annotate({
      description: '`upload_session`',
      jsonSchemaExamples: ['upload_session'],
    }),
  ),
})
  .annotate({ description: 'An upload session for chunk uploading a file.' })
  .annotate({ identifier: 'UploadSession' })

export type UploadSession = Schema.Schema.Type<typeof UploadSessionSchema>

export const UploadUrlSchema = Schema.Struct({
  upload_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An optional access token to use to upload the file',
      jsonSchemaExamples: ['Pc3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQP'],
    }),
  ),
  upload_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL for an upload session that can be used to upload\nthe file.',
      jsonSchemaExamples: [
        'https://upload-las.app.box.com/api/2.0/files/content?upload_session_id=1234',
      ],
    }),
  ),
})
  .annotate({ description: 'The details for the upload session for the file.' })
  .annotate({ identifier: 'UploadUrl' })

export type UploadUrl = Schema.Schema.Type<typeof UploadUrlSchema>

export const UploadedPartSchema = Schema.Struct({ part: Schema.optionalKey(UploadPartSchema) })
  .annotate({
    description:
      'A chunk of a file uploaded as part of\nan upload session, as returned by some endpoints.',
  })
  .annotate({ identifier: 'UploadedPart' })

export type UploadedPart = Schema.Schema.Type<typeof UploadedPartSchema>

export const UserFullSchema = (() => {
  const M0 = UserSchema
  const M1 = Schema.Struct({
    can_see_managed_users: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the user can see other enterprise users in their contact list',
        jsonSchemaExamples: [true],
      }),
    ),
    enterprise: Schema.optionalKey(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The unique identifier for this enterprise.',
            jsonSchemaExamples: ['11446498'],
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The name of the enterprise',
            jsonSchemaExamples: ['Acme Inc.'],
          }),
        ),
        type: Schema.optionalKey(
          Schema.Literal('enterprise').annotate({
            description: '`enterprise`',
            jsonSchemaExamples: ['enterprise'],
          }),
        ),
      })
        .annotate({ description: 'A representation of a Box enterprise' })
        .check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Unknown.annotate({ description: 'Representation of the user’s enterprise' }),
            )(input),
          ),
        ),
    ),
    external_app_user_id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'An external identifier for an app user, which can be used to look up\nthe user. This can be used to tie user IDs from external identity\nproviders to Box users.',
        jsonSchemaExamples: ['my-user-1234'],
      }),
    ),
    hostname: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The root (protocol, subdomain, domain) of any links that need to be\ngenerated for the user',
        jsonSchemaExamples: ['https://example.app.box.com/'],
      }),
    ),
    is_exempt_from_device_limits: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether to exempt the user from Enterprise device limits',
        jsonSchemaExamples: [true],
      }),
    ),
    is_exempt_from_login_verification: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the user must use two-factor authentication',
        jsonSchemaExamples: [true],
      }),
    ),
    is_external_collab_restricted: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the user is allowed to collaborate with users outside their\nenterprise',
        jsonSchemaExamples: [true],
      }),
    ),
    is_platform_access_only: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the user is an App User',
        jsonSchemaExamples: [true],
      }),
    ),
    is_sync_enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the user can use Box Sync',
        jsonSchemaExamples: [true],
      }),
    ),
    my_tags: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Tags for all files and folders owned by the user. Values returned\nwill only contain tags that were set by the requester.',
        jsonSchemaExamples: [['important']],
      }),
    ),
    role: Schema.optionalKey(
      Schema.Literals(['admin', 'coadmin', 'user']).annotate({
        description: 'The user’s enterprise role',
        jsonSchemaExamples: ['admin'],
      }),
    ),
    tracking_codes: Schema.optionalKey(
      Schema.Array(TrackingCodeSchema).annotate({
        description:
          'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise\nbefore it can be used.',
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    description: 'A full representation of a user, as can be returned from any\nuser API endpoint.',
  })
  .annotate({ identifier: 'User--Full' })

export type UserFull = Schema.Schema.Type<typeof UserFullSchema>

export const UserAvatarSchema = Schema.Struct({
  pic_urls: Schema.optionalKey(
    Schema.Struct({
      large: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The location of a large-sized avatar.',
          jsonSchemaExamples: [
            'https://app.box.com/index.php?rm=pic_storage_auth&pic=euks pac3kv01!lipGQlQQOtCTCoB6zCOArUjVWLFJtLr5tn6aOZMCybhRx0NNuFQbVI36nw jtEk5YjUUz1KVdVuvU2yDhu_ftK_bvxeKP1Ffrx9vKGVvJ-UJc1z32p6n2CmFzzpc gSoX4pnPhFgydAL-u9jDspXUGElr-htDG_HPMiE9DZjqDueOxXHy8xe22wbaPAheC ao1emv8r_fmufaUgSndeMYmyZj-KqOYsLBrBNgdeiK5tZmPOQggAEUmyQPkrd8W92TQ6sSlIp0r',
          ],
        }),
      ),
      preview: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The location of the avatar preview.',
          jsonSchemaExamples: [
            'https://app.box.com/index.php?rm=pic_storage_auth&pic=euks! pac3kv01!8UcNPweOOAWj2DtHk_dCQB4wJpzyPkl7mT5nHj5ZdjY92ejYCBBZc95--403b29CW k-8hSo_uBjh5h9QG42Ihu-cOZ-816sej1kof3SOm5gjn7qjMAx89cHjUaNK-6XasRqSNboenjZ 04laZuV9vSH12BZGAYycIZvvQ5R66Go8xG5GTMARf2nBU84c4H_SL5iws-HeBS4oQJWOJh6FBl sSJDSTI74LGXqeZb3EY_As34VFC95F10uozoTOSubZmPYylPlaKXoKWk2f9wYQso1ZTN7sh-Gc 9Kp43zMLhArIWhok0Im6FlRAuWOQ03KYgL-k4L5EZp4Gw6B7uqVRwcBbsTwMIorWq1g',
          ],
        }),
      ),
      small: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The location of a small-sized avatar.',
          jsonSchemaExamples: [
            'https://app.box.com/index.php?rm=pic_storage_auth&pic=euks! pac3kv01!7B6R5cZLmurEV_xB-KkycPk8Oi7oENUX2O_qUtIuO4342CG IldyCto9hqiQP7uxqYU5V2w63Ft4ln4UVVLDtDZu903OqzkflY2O-Lq00 ubA29xU-RJ6b_KzJEWRYgUhX1zEl3dzWo12g8eWRE2rStf123DF7AYahNqM 1BmLmviL_nODc7SDQHedTXPAjxURUAra5BvtLe7B05AizbNXdPlCNp-LNh _S-eZ_RjDXcGO-MkRWd_3BOMHnvjf450t5BfKoJ15WhEfiMlfXH1tmouHXrsC 66cT6-pzF9E40Iir_zThqSlrFxzP_xcmXzHapr_k-0E2qr2TXp4iC396TSlEw',
          ],
        }),
      ),
    }).annotate({ description: 'Represents an object with user avatar URLs.' }),
  ),
})
  .annotate({
    description: 'A resource holding URLs to the\navatar uploaded to a Box application.',
  })
  .annotate({ identifier: 'UserAvatar' })

export type UserAvatar = Schema.Schema.Type<typeof UserAvatarSchema>

export const UsersSchema = Schema.Struct({
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    offset: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [2000],
        }),
    ),
    order: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          by: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The field to order by',
              jsonSchemaExamples: ['type'],
            }),
          ),
          direction: Schema.optionalKey(
            Schema.Literals(['ASC', 'DESC']).annotate({
              description: 'The direction to order by, either ascending or descending',
              jsonSchemaExamples: ['ASC'],
            }),
          ),
        }).annotate({ description: 'The order in which a pagination is ordered' }),
      ).annotate({
        description:
          'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      }),
    ),
    total_count: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [5000],
        }),
    ),
  }).annotate({ description: 'The part of an API response that describes pagination' }).fields,
  ...Schema.Struct({ entries: Schema.optionalKey(Schema.Array(UserSchema)) }).fields,
})
  .annotate({ description: 'A list of users.' })
  .annotate({ identifier: 'Users' })

export type Users = Schema.Schema.Type<typeof UsersSchema>

export const WatermarkSchema = Schema.Struct({
  watermark: Schema.optionalKey(
    Schema.Struct({
      created_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'When this watermark was created',
          jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      modified_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'When this task was modified',
          jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
    }),
  ),
})
  .annotate({
    description:
      "A watermark is a semi-transparent overlay on an embedded file\npreview that displays a viewer's email address or user ID\nand the time of access over a file's content",
  })
  .annotate({ identifier: 'Watermark' })

export type Watermark = Schema.Schema.Type<typeof WatermarkSchema>

export const WebhookMiniSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this webhook.',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  target: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The ID of the item to trigger a webhook',
          jsonSchemaExamples: ['1231232'],
        }),
      ),
      type: Schema.optionalKey(
        Schema.Literals(['file', 'folder']).annotate({
          description: 'The type of item to trigger a webhook',
          jsonSchemaExamples: ['file'],
        }),
      ),
    }).annotate({ description: 'The item that will trigger the webhook' }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('webhook').annotate({
      description: '`webhook`',
      jsonSchemaExamples: ['webhook'],
    }),
  ),
})
  .annotate({ description: 'Represents a configured webhook.' })
  .annotate({ identifier: 'Webhook--Mini' })

export type WebhookMini = Schema.Schema.Type<typeof WebhookMiniSchema>

export const WebhookSchema = (() => {
  const M0 = WebhookMiniSchema
  const M1 = Schema.Struct({
    address: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The URL that is notified by this webhook',
        jsonSchemaExamples: ['https://example.com/webhooks'],
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'A timestamp identifying the time that\nthe webhook was created.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    created_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({ description: 'The user who created the webhook' })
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    triggers: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
          'FILE.UPLOADED',
          'FILE.PREVIEWED',
          'FILE.DOWNLOADED',
          'FILE.TRASHED',
          'FILE.DELETED',
          'FILE.RESTORED',
          'FILE.COPIED',
          'FILE.MOVED',
          'FILE.LOCKED',
          'FILE.UNLOCKED',
          'FILE.RENAMED',
          'COMMENT.CREATED',
          'COMMENT.UPDATED',
          'COMMENT.DELETED',
          'TASK_ASSIGNMENT.CREATED',
          'TASK_ASSIGNMENT.UPDATED',
          'METADATA_INSTANCE.CREATED',
          'METADATA_INSTANCE.UPDATED',
          'METADATA_INSTANCE.DELETED',
          'FOLDER.CREATED',
          'FOLDER.RENAMED',
          'FOLDER.DOWNLOADED',
          'FOLDER.RESTORED',
          'FOLDER.DELETED',
          'FOLDER.COPIED',
          'FOLDER.MOVED',
          'FOLDER.TRASHED',
          'WEBHOOK.DELETED',
          'COLLABORATION.CREATED',
          'COLLABORATION.ACCEPTED',
          'COLLABORATION.REJECTED',
          'COLLABORATION.REMOVED',
          'COLLABORATION.UPDATED',
          'SHARED_LINK.DELETED',
          'SHARED_LINK.CREATED',
          'SHARED_LINK.UPDATED',
          'SIGN_REQUEST.COMPLETED',
          'SIGN_REQUEST.DECLINED',
          'SIGN_REQUEST.EXPIRED',
        ]).annotate({
          description: 'The event name that triggered this webhook',
          jsonSchemaExamples: ['FILE.UPLOADED'],
        }),
      ).annotate({
        description: 'An array of event names that this webhook is\nto be triggered for',
        jsonSchemaExamples: [['FILE.UPLOADED']],
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({ description: 'Represents a configured webhook.' })
  .annotate({ identifier: 'Webhook' })

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const WebhookInvocationSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'A timestamp identifying the time that\nthe webhook event was triggered.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  created_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user that triggered this event' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this webhook invocation',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  source: Schema.optionalKey(
    Schema.Union([FileSchema, FolderSchema]).check(
      Schema.makeFilter((input) =>
        Schema.is(
          Schema.Unknown.annotate({ description: 'The item that caused the event to trigger' }),
        )(input),
      ),
    ),
  ),
  trigger: Schema.optionalKey(
    Schema.Literals([
      'FILE.UPLOADED',
      'FILE.PREVIEWED',
      'FILE.DOWNLOADED',
      'FILE.TRASHED',
      'FILE.DELETED',
      'FILE.RESTORED',
      'FILE.COPIED',
      'FILE.MOVED',
      'FILE.LOCKED',
      'FILE.UNLOCKED',
      'FILE.RENAMED',
      'COMMENT.CREATED',
      'COMMENT.UPDATED',
      'COMMENT.DELETED',
      'TASK_ASSIGNMENT.CREATED',
      'TASK_ASSIGNMENT.UPDATED',
      'METADATA_INSTANCE.CREATED',
      'METADATA_INSTANCE.UPDATED',
      'METADATA_INSTANCE.DELETED',
      'FOLDER.CREATED',
      'FOLDER.RENAMED',
      'FOLDER.DOWNLOADED',
      'FOLDER.RESTORED',
      'FOLDER.DELETED',
      'FOLDER.COPIED',
      'FOLDER.MOVED',
      'FOLDER.TRASHED',
      'WEBHOOK.DELETED',
      'COLLABORATION.CREATED',
      'COLLABORATION.ACCEPTED',
      'COLLABORATION.REJECTED',
      'COLLABORATION.REMOVED',
      'COLLABORATION.UPDATED',
      'SHARED_LINK.DELETED',
      'SHARED_LINK.CREATED',
      'SHARED_LINK.UPDATED',
      'SIGN_REQUEST.COMPLETED',
      'SIGN_REQUEST.DECLINED',
      'SIGN_REQUEST.EXPIRED',
    ])
      .annotate({
        description: 'The event name that triggered this webhook',
        jsonSchemaExamples: ['FILE.UPLOADED'],
      })
      .check(
        Schema.makeFilter((input) =>
          Schema.is(
            Schema.Unknown.annotate({ description: 'The event name that triggered this webhook' }),
          )(input),
        ),
      ),
  ),
  type: Schema.optionalKey(
    Schema.Literal('webhook_event').annotate({
      description: '`webhook_event`',
      jsonSchemaExamples: ['webhook_event'],
    }),
  ),
  webhook: Schema.optionalKey(
    (() => {
      const M0 = WebhookSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The webhook object that triggered this event',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  .annotate({ description: 'The event that is sent to a webhook address when an event happens.' })
  .annotate({ identifier: 'WebhookInvocation' })

export type WebhookInvocation = Schema.Schema.Type<typeof WebhookInvocationSchema>

export const WebhooksSchema = Schema.Struct({
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    next_marker: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The marker for the start of the next page of results.',
          jsonSchemaExamples: [3000],
        }),
    ),
    prev_marker: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The marker for the start of the previous page of results.',
          jsonSchemaExamples: [1000],
        }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination',
  }).fields,
  ...Schema.Struct({ entries: Schema.optionalKey(Schema.Array(WebhookMiniSchema)) }).fields,
})
  .annotate({ description: 'A list of webhooks.' })
  .annotate({ identifier: 'Webhooks' })

export type Webhooks = Schema.Schema.Type<typeof WebhooksSchema>

export const WorkflowMiniSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description for a workflow.',
      jsonSchemaExamples: ['This workflow sets off a new hire approval flow'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the workflow',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  is_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Specifies if this workflow is enabled',
      jsonSchemaExamples: [true],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the workflow',
      jsonSchemaExamples: ['New Hire Workflow'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('workflow').annotate({
      description: '`workflow`',
      jsonSchemaExamples: ['workflow'],
    }),
  ),
})
  .annotate({
    description:
      'Box Relay Workflows are objects that represent a named collection of flows.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  })
  .annotate({ identifier: 'Workflow--Mini' })

export type WorkflowMini = Schema.Schema.Type<typeof WorkflowMiniSchema>

export const WorkflowSchema = (() => {
  const M0 = WorkflowMiniSchema
  const M1 = Schema.Struct({
    flows: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'When this flow was created',
              jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
            }),
          ),
          created_by: Schema.optionalKey(
            (() => {
              const M0 = UserBaseSchema
              const M1 = Schema.Unknown.annotate({ description: 'The user who created this flow' })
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
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The identifier of the flow',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          outcomes: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                action_type: Schema.optionalKey(
                  Schema.Literals([
                    'add_metadata',
                    'assign_task',
                    'copy_file',
                    'copy_folder',
                    'create_folder',
                    'delete_file',
                    'delete_folder',
                    'lock_file',
                    'move_file',
                    'move_folder',
                    'remove_watermark_file',
                    'rename_folder',
                    'restore_folder',
                    'share_file',
                    'share_folder',
                    'unlock_file',
                    'upload_file',
                    'wait_for_task',
                    'watermark_file',
                    'go_back_to_step',
                    'apply_file_classification',
                    'apply_folder_classification',
                    'send_notification',
                  ])
                    .annotate({
                      description: 'The type of outcome',
                      jsonSchemaExamples: ['assign_task'],
                    })
                    .check(
                      Schema.makeFilter((input) =>
                        Schema.is(Schema.Unknown.annotate({ description: 'The type of outcome' }))(
                          input,
                        ),
                      ),
                    ),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The identifier of the outcome',
                    jsonSchemaExamples: ['12345'],
                  }),
                ),
                if_rejected: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      action_type: Schema.optionalKey(
                        Schema.Literals([
                          'add_metadata',
                          'assign_task',
                          'copy_file',
                          'copy_folder',
                          'create_folder',
                          'delete_file',
                          'delete_folder',
                          'lock_file',
                          'move_file',
                          'move_folder',
                          'remove_watermark_file',
                          'rename_folder',
                          'restore_folder',
                          'share_file',
                          'share_folder',
                          'unlock_file',
                          'upload_file',
                          'wait_for_task',
                          'watermark_file',
                          'go_back_to_step',
                          'apply_file_classification',
                          'apply_folder_classification',
                          'send_notification',
                        ])
                          .annotate({
                            description: 'The type of outcome',
                            jsonSchemaExamples: ['assign_task'],
                          })
                          .check(
                            Schema.makeFilter((input) =>
                              Schema.is(
                                Schema.Unknown.annotate({ description: 'The type of outcome' }),
                              )(input),
                            ),
                          ),
                      ),
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The identifier of the outcome',
                          jsonSchemaExamples: ['12345'],
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The name of the outcome',
                          jsonSchemaExamples: ['Approval Rejection Outcome'],
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.Literal('outcome').annotate({
                          description: 'The outcomes resource type',
                          jsonSchemaExamples: ['outcome'],
                        }),
                      ),
                    }),
                  ).annotate({
                    description:
                      'If `action_type` is `assign_task` and the task is rejected, returns a\nlist of outcomes to complete',
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The name of the outcome',
                    jsonSchemaExamples: ['Task Approval Outcome'],
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.Literal('outcome').annotate({
                    description: 'The outcomes resource type',
                    jsonSchemaExamples: ['outcome'],
                  }),
                ),
              }).annotate({
                description: 'List of outcomes to perform once the conditions of trigger are met.',
              }),
            ).check(
              Schema.makeFilter((input) =>
                Schema.is(
                  Schema.Unknown.annotate({
                    description: 'Actions that are completed once the flow is triggered',
                  }),
                )(input),
              ),
            ),
          ),
          trigger: Schema.optionalKey(
            Schema.Struct({
              scope: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    object: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The id of the object',
                            jsonSchemaExamples: ['12345'],
                          }),
                        ),
                        type: Schema.optionalKey(
                          Schema.Literal('folder').annotate({
                            description: 'The type of the object',
                            jsonSchemaExamples: ['folder'],
                          }),
                        ),
                      }).annotate({ description: 'The object the `ref` points to' }),
                    ),
                    ref: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Indicates the path of the condition value to check',
                        jsonSchemaExamples: ['/event/source/parameters/folder'],
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.Literal('trigger_scope').annotate({
                        description: "The trigger scope's resource type",
                        jsonSchemaExamples: ['trigger_scope'],
                      }),
                    ),
                  }).annotate({
                    description: 'Object that describes where and how a Trigger condition is met',
                  }),
                ).annotate({ description: 'List of trigger scopes' }),
              ),
              trigger_type: Schema.optionalKey(
                Schema.Literal('WORKFLOW_MANUAL_START').annotate({
                  description: 'The type of trigger selected for this flow',
                  jsonSchemaExamples: ['WORKFLOW_MANUAL_START'],
                }),
              ),
              type: Schema.optionalKey(
                Schema.Literal('trigger').annotate({
                  description: "The trigger's resource type",
                  jsonSchemaExamples: ['trigger'],
                }),
              ),
            }).check(
              Schema.makeFilter((input) =>
                Schema.is(Schema.Unknown.annotate({ description: 'Trigger that initiates flow' }))(
                  input,
                ),
              ),
            ),
          ),
          type: Schema.optionalKey(
            Schema.Literal('flow').annotate({
              description: "The flow's resource type",
              jsonSchemaExamples: ['flow'],
            }),
          ),
        }).annotate({
          description:
            'A step in a Box Relay Workflow. Each flow contains a `Trigger` and\na collection of Outcomes to perform once the conditions of a\n`Trigger` are met',
        }),
      ).annotate({ description: 'A list of flows assigned to a workflow.' }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    description:
      'Box Relay Workflows are objects that represent a named collection of flows.\n\nYour application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  })
  .annotate({ identifier: 'Workflow' })

export type Workflow = Schema.Schema.Type<typeof WorkflowSchema>

export const WorkflowFullSchema = (() => {
  const M0 = WorkflowSchema
  const M1 = Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The date and time when the workflow was created on Box',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    created_by: Schema.optionalKey(
      (() => {
        const M0 = UserBaseSchema
        const M1 = Schema.Unknown.annotate({ description: 'The user who created this workflow' })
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The date and time when the workflow was last updated on Box',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    modified_by: Schema.optionalKey(
      (() => {
        const M0 = UserBaseSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The user who last modified this workflow',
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    description:
      'Box Relay Workflows are objects that represent a named collection of flows.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  })
  .annotate({ identifier: 'Workflow--Full' })

export type WorkflowFull = Schema.Schema.Type<typeof WorkflowFullSchema>

export const WorkflowsSchema = Schema.Struct({
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    next_marker: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The marker for the start of the next page of results.',
          jsonSchemaExamples: [3000],
        }),
    ),
    prev_marker: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The marker for the start of the previous page of results.',
          jsonSchemaExamples: [1000],
        }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination',
  }).fields,
  ...Schema.Struct({ entries: Schema.optionalKey(Schema.Array(WorkflowSchema)) }).fields,
})
  .annotate({
    description:
      'A list of workflows.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  })
  .annotate({ identifier: 'Workflows' })

export type Workflows = Schema.Schema.Type<typeof WorkflowsSchema>

export const ZipDownloadSchema = Schema.Struct({
  download_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URL that can be used to download the `zip` archive. A `Get` request to\nthis URL will start streaming the items requested. By default, this URL\nis only valid for a few seconds, until the `expires_at` time, unless a\ndownload is started after which it is valid for the duration of the\ndownload.\n\nIt is important to note that the domain and path of this URL might change\nbetween API calls, and therefore it's important to use this URL as-is.",
      jsonSchemaExamples: [
        'https://dl.boxcloud.com/2.0/zip_downloads/Lu6fA9Ob-jyysp3AAvMF4AkLEwZwAYbL=tgj2zIC=eK9RvJnJbjJl9rNh2qBgHDpyOCAOhpM=vajg2mKq8Mdd/content',
      ],
    }),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time and date when this archive will expire. After this time the\n`status_url` and `download_url` will return an error.\n\nBy default, these URLs are only valid for a few seconds, unless a download\nis started after which the `download_url` is valid for the duration of the\ndownload, and the `status_url` is valid for 12 hours from the start of the\ndownload.',
      jsonSchemaExamples: ['2019-08-29T23:59:00-07:00'],
    }),
  ),
  name_conflicts: Schema.optionalKey(
    Schema.Array(
      Schema.Array(
        Schema.Struct({
          download_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The new name of this item as it will appear in the\ndownloaded `zip` archive.',
              jsonSchemaExamples: ['3aa6a7.pdf'],
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The identifier of the item',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          original_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The original name of this item',
              jsonSchemaExamples: ['Report.pdf'],
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['file', 'folder']).annotate({
              description: 'The type of this item',
              jsonSchemaExamples: ['file'],
            }),
          ),
        }).annotate({
          description:
            "A file or folder for which a conflict was encountered, This object provides the type and identifier of the original item, as well as a mapping between its original name and it's new name as it will appear in the archive.",
        }),
      ).annotate({
        description:
          'An individual conflict that occurred when trying to create the archive.\nThis includes an array of 2 objects, each containing the original name\nand the renamed filename of a file or folder for which the names\nconflicted.',
      }),
    ).annotate({
      description:
        "A list of conflicts that occurred when trying to create the archive. This\nwould occur when multiple items have been requested with the\nsame name.\n\nTo solve these conflicts, the API will automatically rename an item\nand return a mapping between the original item's name and its new\nname.\n\nFor every conflict, both files will be renamed and therefore this list\nwill always be a multiple of 2.",
    }),
  ),
  status_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URL that can be used to get the status of the `zip` archive being\ndownloaded. A `Get` request to this URL will return the number of files\nin the archive as well as the number of items already downloaded or\nskipped. By default, this URL is only valid for a few seconds, until the\n`expires_at` time, unless a download is started after which the URL is\nvalid for 12 hours from the start of the download.\n\nIt is important to note that the domain and path of this URL might change\nbetween API calls, and therefore it's important to use this URL as-is.",
      jsonSchemaExamples: [
        'https://api.box.com/2.0/zip_downloads/Lu6fA9Ob-jyysp3AAvMF4AkLEwZwAYbL=tgj2zIC=eK9RvJnJbjJl9rNh2qBgHDpyOCAOhpM=vajg2mKq8Mdd/status',
      ],
    }),
  ),
})
  .annotate({
    description:
      'Represents a successful request to create a `zip` archive of a list of files\nand folders.',
    jsonSchemaExamples: [
      {
        download_url:
          'https://dl.boxcloud.com/2.0/zip_downloads/29l00nfxDyHOt7RphI9zT_w==nDnZEDjY2S8iEWWCHEEiptFxwoWojjlibZjJ6geuE5xnXENDTPxzgbks_yY=/content',
        expires_at: '2020-07-22T11:26:08Z',
        name_conflicts: [
          [
            { download_name: '3aa6a7.pdf', id: '12345', original_name: 'Report.pdf', type: 'file' },
            { download_name: '5d53f2.pdf', id: '34325', original_name: 'Report.pdf', type: 'file' },
          ],
        ],
        status_url:
          'https://api.box.com/2.0/zip_downloads/29l00nfxDyHOt7RphI9zT_w==nDnZEDjY2S8iEWWCHEEiptFxwoWojjlibZjJ6geuE5xnXENDTPxzgbks_yY=/status',
      },
    ],
  })
  .annotate({ identifier: 'ZipDownload' })

export type ZipDownload = Schema.Schema.Type<typeof ZipDownloadSchema>

export const ZipDownloadRequestSchema = Schema.Struct({
  download_file_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The optional name of the `zip` archive. This name will be appended by the\n`.zip` file extension, for example `January Financials.zip`.',
      jsonSchemaExamples: ['January Financials'],
    }),
  ),
  items: Schema.Array(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'The identifier of the item to add to the archive. When this item is\na folder then this can not be the root folder with ID `0`.',
        jsonSchemaExamples: ['12345'],
      }),
      type: Schema.Literals(['file', 'folder.']).annotate({
        description: 'The type of the item to add to the archive.',
        jsonSchemaExamples: ['file'],
      }),
    }).annotate({
      description: 'An item to add to the `zip` archive. This can be a file or a folder.',
    }),
  ).annotate({
    description: 'A list of items to add to the `zip` archive. These can\nbe folders or files.',
  }),
})
  .annotate({ description: 'A request to create a `zip` archive to download' })
  .annotate({ identifier: 'ZipDownloadRequest' })

export type ZipDownloadRequest = Schema.Schema.Type<typeof ZipDownloadRequestSchema>

export const ZipDownloadStatusSchema = Schema.Struct({
  downloaded_file_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'The number of files that have already been downloaded.',
      jsonSchemaExamples: [10],
    }),
  ),
  skipped_file_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'The number of files that have been skipped as they could not be\ndownloaded. In many cases this is due to permission issues that have\nsurfaced between the creation of the request for the archive and the\narchive being downloaded.',
      jsonSchemaExamples: [5],
    }),
  ),
  skipped_folder_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'The number of folders that have been skipped as they could not be\ndownloaded. In many cases this is due to permission issues that have\nsurfaced between the creation of the request for the archive and the\narchive being downloaded.',
      jsonSchemaExamples: [5],
    }),
  ),
  state: Schema.Literals(['in_progress', 'failed', 'success'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('in_progress')))
    .annotate({
      description: 'The state of the archive being downloaded.',
      jsonSchemaExamples: ['success'],
    }),
  total_file_count: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(10000),
    ).annotate({
      description: 'The total number of files in the archive.',
      jsonSchemaExamples: [20],
    }),
  ),
})
  .annotate({ description: 'The status of a `zip` archive being downloaded.' })
  .annotate({ identifier: 'ZipDownloadStatus' })

export type ZipDownloadStatus = Schema.Schema.Type<typeof ZipDownloadStatusSchema>

export const OAuth2SecuritySecurityScheme = {
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://account.box.com/api/oauth2/authorize',
      scopes: {
        manage_app_users: 'Provision and manage app users',
        manage_data_retention: 'Manage data retention polices',
        manage_enterprise_properties: 'Manage enterprise properties',
        manage_groups: "Manage an enterprise's groups",
        manage_legal_hold: 'Manage Legal Holds',
        manage_managed_users: 'Provision and manage managed users',
        manage_webhook: 'Create webhooks programmatically through the API',
        root_readonly: 'Read all files and folders stored in Box',
        root_readwrite: 'Read and write all files and folders stored in Box',
      },
      tokenUrl: 'https://api.box.com/oauth2/token',
    },
  },
  type: 'oauth2',
}
