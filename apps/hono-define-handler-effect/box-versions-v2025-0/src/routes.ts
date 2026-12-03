import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ArchiveSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier that represents an archive.',
    jsonSchemaExamples: ['12345'],
  }),
  type: Schema.Literal('archive').annotate({
    description: 'The value is always `archive`.',
    jsonSchemaExamples: ['archive'],
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({
    description:
      'The name of the archive.\n\nThe following restrictions to the archive name apply: names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), names with trailing spaces, and names `.` and `..` are\nnot allowed.',
    jsonSchemaExamples: ['Archive'],
  }),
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
      description: 'The size of the archive in bytes.',
      jsonSchemaExamples: [123456789],
    }),
  description: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ).annotate({
    description: 'The description of the archive.',
    jsonSchemaExamples: ['This is an archive for important documents.'],
  }),
  owned_by: Schema.Struct({
    id: Schema.String.annotate({
      description: 'The unique identifier that represents a user who owns the archive.',
      jsonSchemaExamples: ['12345'],
    }),
    type: Schema.String.annotate({
      description: 'The value is always `user`.',
      jsonSchemaExamples: ['user'],
    }),
  }).annotate({
    description:
      'The part of an archive API response that describes the user who owns the archive.',
    jsonSchemaExamples: [{ id: '12345', type: 'user' }],
  }),
}).annotate({
  description:
    'An archive is a folder dedicated to storing content that is\nredundant, outdated, or trivial. Content in an archive is not accessible to its\nowner and collaborators.\nTo use this feature, you must request GCM scope for your Box application.',
})

export type Archive = Schema.Schema.Type<typeof ArchiveSchema>

export const ArchivesSchema = Schema.Struct({
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(ArchiveSchema).annotate({
        description: 'A list in which each entry represents an archive object.',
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
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the next page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
      }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination.',
  }).fields,
}).annotate({ description: 'A list of archives.' })

export type Archives = Schema.Schema.Type<typeof ArchivesSchema>

export const ClientErrorSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('error').annotate({
      description: 'The value will always be `error`.',
      jsonSchemaExamples: ['error'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The HTTP status of the response.',
      jsonSchemaExamples: [400],
    }),
  ),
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
      description: 'A Box-specific error code.',
      jsonSchemaExamples: ['item_name_invalid'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A short message describing the error.',
      jsonSchemaExamples: ['Method Not Allowed'],
    }),
  ),
  context_info: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)).annotate({
      description:
        'A free-form object that contains additional context\nabout the error. The possible fields are defined on\na per-endpoint basis. `message` is only one example.',
      jsonSchemaExamples: [{ message: 'Something went wrong' }],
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
  request_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique identifier for this response, which can be used\nwhen contacting Box support.',
      jsonSchemaExamples: ['abcdef123456'],
    }),
  ),
}).annotate({ description: 'A generic error.' })

export type ClientError = Schema.Schema.Type<typeof ClientErrorSchema>

export const CollaborationPermissionsSchema = Schema.Struct({
  is_co_owner_role_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The co-owner role is enabled for collaboration.',
      jsonSchemaExamples: [true],
    }),
  ),
  is_editor_role_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The editor role is enabled for collaboration.',
      jsonSchemaExamples: [true],
    }),
  ),
  is_previewer_role_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The previewer role is enabled for collaboration.',
      jsonSchemaExamples: [true],
    }),
  ),
  is_previewer_uploader_role_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The previewer uploader role is enabled for collaboration.',
      jsonSchemaExamples: [true],
    }),
  ),
  is_uploader_role_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The uploader role is enabled for collaboration.',
      jsonSchemaExamples: [true],
    }),
  ),
  is_viewer_role_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The viewer role is enabled for collaboration.',
      jsonSchemaExamples: [true],
    }),
  ),
  is_viewer_uploader_role_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The viewer uploader role is enabled for collaboration.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ description: 'The collaboration permissions.' })

export type CollaborationPermissions = Schema.Schema.Type<typeof CollaborationPermissionsSchema>

export const CustomSessionDurationGroupItemSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Group ID (numerical).', jsonSchemaExamples: ['1234'] }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Group Name.', jsonSchemaExamples: ['Group Name'] }),
  ),
}).annotate({ description: 'A custom session duration group item.' })

export type CustomSessionDurationGroupItem = Schema.Schema.Type<
  typeof CustomSessionDurationGroupItemSchema
>

export const DocGenBatchBaseSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier that represents a Box Doc Gen batch.',
    jsonSchemaExamples: ['12345'],
  }),
  type: Schema.Literal('docgen_batch').annotate({
    description: 'The value will always be `docgen_batch`.',
    jsonSchemaExamples: ['docgen_batch'],
  }),
}).annotate({
  description:
    'The basic representation of a Box Doc Gen batch object. A Box Doc Gen batch contains one or more Box Doc Gen jobs.',
})

export type DocGenBatchBase = Schema.Schema.Type<typeof DocGenBatchBaseSchema>

export const FileReferenceSchema = Schema.Struct({
  type: Schema.Literal('file').annotate({
    description: 'The value will always be `file`.',
    jsonSchemaExamples: ['file'],
  }),
  id: Schema.String.annotate({
    description: 'ID of the object.',
    jsonSchemaExamples: ['42037322'],
  }),
}).annotate({ description: 'File reference.' })

export type FileReference = Schema.Schema.Type<typeof FileReferenceSchema>

export const FileVersionBaseSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier that represent a file version.',
    jsonSchemaExamples: ['12345'],
  }),
  type: Schema.Literal('file_version').annotate({
    description: 'The value will always be `file_version`.',
    jsonSchemaExamples: ['file_version'],
  }),
}).annotate({
  description:
    'The bare basic representation of a file version, the minimal\namount of fields returned when using the `fields` query\nparameter.',
})

export type FileVersionBase = Schema.Schema.Type<typeof FileVersionBaseSchema>

export const DocGenDocumentGenerationDataSchema = Schema.Struct({
  generated_file_name: Schema.String.annotate({
    description: 'File name of the output file.',
    jsonSchemaExamples: ['New_Template'],
  }),
  user_input: Schema.Record(Schema.String, Schema.Unknown).annotate({
    jsonSchemaExamples: [{ name: 'Aaron Levie' }],
  }),
  external_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 36, {
        expected: 'a string of at most 36 characters',
      }),
    ).annotate({
      description:
        'An optional identifier supplied by the caller for this Box Doc Gen job.\nThe value is returned on job responses for correlation only. It is not\na Box resource ID, is not required to be unique, and cannot be used to\nlook up the job.',
      jsonSchemaExamples: ['111222_externalID'],
    }),
  ),
}).annotate({ description: 'The schema for for creating a Box Doc Gen job request.' })

export type DocGenDocumentGenerationData = Schema.Schema.Type<
  typeof DocGenDocumentGenerationDataSchema
>

export const DocGenBatchCreateRequestSchema = Schema.Struct({
  file: (() => {
    const M0 = FileReferenceSchema
    const M1 = Schema.Unknown.annotate({
      description: 'A Box Doc Gen template that is used to generate the document.',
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
  file_version: Schema.optionalKey(
    (() => {
      const M0 = FileVersionBaseSchema
      const M1 = Schema.Unknown.annotate({ description: 'File version of a template.' })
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
  input_source: Schema.String.annotate({
    description:
      'Source of input. The value has to be `api` for all the API-based document generation requests.',
    jsonSchemaExamples: ['api'],
  }),
  destination_folder: Schema.Struct({
    type: Schema.Literal('folder').annotate({
      description: 'The value will always be `folder`.',
      jsonSchemaExamples: ['folder'],
    }),
    id: Schema.String.annotate({
      description: 'ID of the folder.',
      jsonSchemaExamples: ['42037322'],
    }),
  })
    .annotate({ description: 'Folder reference.' })
    .check(
      Schema.makeFilter((input) =>
        Schema.is(
          Schema.Unknown.annotate({ description: 'Destination folder for the generated files.' }),
        )(input),
      ),
    ),
  output_type: Schema.String.annotate({
    description: 'Type of the output file.',
    jsonSchemaExamples: ['docx'],
  }),
  document_generation_data: Schema.Array(DocGenDocumentGenerationDataSchema),
}).annotate({ description: 'The schema for creating a Box Doc Gen job batch request.' })

export type DocGenBatchCreateRequest = Schema.Schema.Type<typeof DocGenBatchCreateRequestSchema>

export const DocGenJobBaseSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier that represent a Box Doc Gen job.',
    jsonSchemaExamples: ['12345'],
  }),
  type: Schema.Literal('docgen_job').annotate({
    description: 'The value will always be `docgen_job`.',
    jsonSchemaExamples: ['docgen_job'],
  }),
}).annotate({ description: 'The basic representation of a Box Doc Gen job.' })

export type DocGenJobBase = Schema.Schema.Type<typeof DocGenJobBaseSchema>

export const DocGenJobSchema = (() => {
  const M0 = DocGenJobBaseSchema
  const M1 = Schema.Struct({
    external_id: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 36, {
          expected: 'a string of at most 36 characters',
        }),
      ).annotate({
        description:
          'An optional identifier supplied by the caller when the Box Doc Gen\njob was created. Returned for correlation only. It is not a Box\nresource ID, is not required to be unique, and cannot be used to\nlook up the job.',
        jsonSchemaExamples: ['111222_externalID'],
      }),
    ),
    batch: Schema.optionalKey(
      (() => {
        const M0 = DocGenBatchBaseSchema
        const M1 = Schema.Unknown.annotate({
          description: 'Box Doc Gen batch that the job belongs to.',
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
    template_file: Schema.optionalKey(
      (() => {
        const M0 = FileReferenceSchema
        const M1 = Schema.Unknown.annotate({ description: 'Box Doc Gen template used in the job.' })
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
    template_file_version: Schema.optionalKey(
      (() => {
        const M0 = FileVersionBaseSchema
        const M1 = Schema.Unknown.annotate({ description: 'File version of a template.' })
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
    output_file: Schema.optionalKey(
      Schema.Union([
        FileReferenceSchema,
        Schema.NullOr(
          Schema.StructWithRest(Schema.Struct({}), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
        ).annotate({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
      ]).check(
        Schema.makeFilter((input) =>
          Schema.is(
            Schema.Unknown.annotate({
              description:
                'The output file of the job. This property is `null` until the job is completed.',
            }),
          )(input),
        ),
      ),
    ),
    output_file_version: Schema.optionalKey(
      Schema.Union([
        FileVersionBaseSchema,
        Schema.NullOr(
          Schema.StructWithRest(Schema.Struct({}), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
        ).annotate({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
      ]).check(
        Schema.makeFilter((input) =>
          Schema.is(
            Schema.Unknown.annotate({
              description:
                'File version of the output file. This property is `null` until the job is completed.',
            }),
          )(input),
        ),
      ),
    ),
    status: Schema.optionalKey(
      Schema.Literals([
        'submitted',
        'completed',
        'failed',
        'completed_with_error',
        'pending',
      ]).annotate({ description: 'Status of the job.', jsonSchemaExamples: ['completed'] }),
    ),
    output_type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Type of the generated file.',
        jsonSchemaExamples: ['docx'],
      }),
    ),
    failures: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          errors: Schema.Array(Schema.String).annotate({
            description: 'A list of errors that occurred during document generation.',
            jsonSchemaExamples: [["The tag 'customer_name' was not provided in the input data."]],
          }),
          warnings: Schema.Array(Schema.String).annotate({
            description: 'A list of warnings that occurred during document generation.',
            jsonSchemaExamples: [
              ["The tag 'optional_field' was provided but not used in the template."],
            ],
          }),
        }),
      ).annotate({ description: 'Errors and warnings that occurred during document generation.' }),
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
})().annotate({ description: 'A standard representation of a Box Doc Gen job.' })

export type DocGenJob = Schema.Schema.Type<typeof DocGenJobSchema>

export const UserBaseSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for this user.',
    jsonSchemaExamples: ['11446498'],
  }),
  type: Schema.Literal('user').annotate({
    description: 'The value will always be `user`.',
    jsonSchemaExamples: ['user'],
  }),
}).annotate({
  description: 'A mini representation of a user, used when\nnested within another resource.',
})

export type UserBase = Schema.Schema.Type<typeof UserBaseSchema>

export const EnterpriseReferenceSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this enterprise.',
      jsonSchemaExamples: ['1910967'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('enterprise').annotate({
      description: 'The value will always be `enterprise`.',
      jsonSchemaExamples: ['enterprise'],
    }),
  ),
}).annotate({
  description: 'A reference to an enterprise, used when\nnested within another resource.',
})

export type EnterpriseReference = Schema.Schema.Type<typeof EnterpriseReferenceSchema>

export const DocGenJobFullSchema = (() => {
  const M0 = DocGenJobSchema
  const M1 = Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Time of job creation.',
        jsonSchemaExamples: ['2022-05-11T10:56:11-07:00'],
        readOnly: true,
      }),
    ),
    created_by: Schema.optionalKey(
      (() => {
        const M0 = UserBaseSchema
        const M1 = Schema.Unknown.annotate({ description: 'User who created the job.' })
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
        const M0 = EnterpriseReferenceSchema
        const M1 = Schema.Unknown.annotate({ description: 'ID of the enterprise.' })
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
    source: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Source of the request.',
        jsonSchemaExamples: ['api'],
        readOnly: true,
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
})().annotate({ description: 'A full representation of a Box Doc Gen job.' })

export type DocGenJobFull = Schema.Schema.Type<typeof DocGenJobFullSchema>

export const DocGenJobsSchema = Schema.Struct({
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
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the next page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
      }),
    ),
    prev_marker: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the previous page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
      }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination.',
  }).fields,
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(DocGenJobSchema).annotate({ description: 'List of jobs.' }),
    ),
  }).fields,
}).annotate({ description: 'A list of Box Doc Gen jobs with a standard set of parameters.' })

export type DocGenJobs = Schema.Schema.Type<typeof DocGenJobsSchema>

export const DocGenJobsFullSchema = Schema.Struct({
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
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the next page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
      }),
    ),
    prev_marker: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the previous page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
      }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination.',
  }).fields,
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(DocGenJobFullSchema).annotate({ description: 'List of jobs.' }),
    ),
  }).fields,
}).annotate({ description: 'A list of Box Doc Gen jobs with a full set of parameters.' })

export type DocGenJobsFull = Schema.Schema.Type<typeof DocGenJobsFullSchema>

export const DocGenTagSchema = Schema.Struct({
  tag_content: Schema.String.annotate({
    description: 'The content of the tag.',
    jsonSchemaExamples: ['{{item.name}}'],
    readOnly: true,
  }),
  tag_type: Schema.Literals([
    'text',
    'arithmetic',
    'conditional',
    'for-loop',
    'table-loop',
    'image',
  ]).annotate({ description: 'Type of the tag.', jsonSchemaExamples: ['text'], readOnly: true }),
  json_paths: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: ['products.name'], readOnly: true }),
  ).annotate({
    description: 'List of the paths.',
    jsonSchemaExamples: [['products', 'products.name']],
    readOnly: true,
  }),
}).annotate({ description: 'A Box Doc Gen template tag object.' })

export type DocGenTag = Schema.Schema.Type<typeof DocGenTagSchema>

export const DocGenTagsSchema = Schema.Struct({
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
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the next page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
      }),
    ),
    prev_marker: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the previous page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
      }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination.',
  }).fields,
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(DocGenTagSchema).annotate({ description: 'List of tags.' }),
    ),
  }).fields,
}).annotate({ description: 'A list of Box Doc Gen tags.' })

export type DocGenTags = Schema.Schema.Type<typeof DocGenTagsSchema>

export const DocGenTagsProcessingMessageSchema = Schema.Struct({
  message: Schema.String.annotate({
    description: 'A message informing the user that document tags are still being processed.',
    jsonSchemaExamples: ['Processing tags for this file.'],
    readOnly: true,
  }),
}).annotate({
  description: 'A message informing the user that document tags are still being processed.',
})

export type DocGenTagsProcessingMessage = Schema.Schema.Type<
  typeof DocGenTagsProcessingMessageSchema
>

export const DocGenTemplateBaseSchema = Schema.Struct({
  file: Schema.optionalKey(
    (() => {
      const M0 = FileReferenceSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Enable the file to generate a document from.',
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
}).annotate({
  description:
    'A base representation of a Box Doc Gen template, used when\nnested within another resource.',
})

export type DocGenTemplateBase = Schema.Schema.Type<typeof DocGenTemplateBaseSchema>

export const DocGenTemplateSchema = (() => {
  const M0 = DocGenTemplateBaseSchema
  const M1 = Schema.Struct({
    file_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The name of the template.',
        jsonSchemaExamples: ['Official contract'],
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
})().annotate({ description: 'A Box Doc Gen template object.' })

export type DocGenTemplate = Schema.Schema.Type<typeof DocGenTemplateSchema>

export const DocGenTemplateCreateRequestSchema = Schema.Struct({
  file: (() => {
    const M0 = FileReferenceSchema
    const M1 = Schema.Unknown.annotate({
      description: 'Marks the file as a Box Doc Gen template to generate the document from.',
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
}).annotate({ description: 'The schema for marking document as Box Doc Gen template.' })

export type DocGenTemplateCreateRequest = Schema.Schema.Type<
  typeof DocGenTemplateCreateRequestSchema
>

export const DocGenTemplatesSchema = Schema.Struct({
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
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the next page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
      }),
    ),
    prev_marker: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the previous page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
      }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination.',
  }).fields,
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(DocGenTemplateSchema).annotate({ description: 'A list of templates.' }),
    ),
  }).fields,
}).annotate({ description: 'List of Box Doc Gen templates.' })

export type DocGenTemplates = Schema.Schema.Type<typeof DocGenTemplatesSchema>

export const EnterpriseConfigurationItemSchema = Schema.Struct({
  is_used: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether a configuration is used for a given enterprise.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({
  description: 'The basic data included in each enterprise configuration response object.',
})

export type EnterpriseConfigurationItem = Schema.Schema.Type<
  typeof EnterpriseConfigurationItemSchema
>

export const EnterpriseConfigurationItemBooleanSchema = (() => {
  const M0 = EnterpriseConfigurationItemSchema
  const M1 = Schema.Struct({
    value: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'The value of the enterprise configuration as a boolean.',
        jsonSchemaExamples: [true],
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
})().annotate({ description: 'An enterprise configuration item with a boolean type value.' })

export type EnterpriseConfigurationItemBoolean = Schema.Schema.Type<
  typeof EnterpriseConfigurationItemBooleanSchema
>

export const EnterpriseConfigurationItemStringSchema = (() => {
  const M0 = EnterpriseConfigurationItemSchema
  const M1 = Schema.Struct({
    value: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The value of the enterprise configuration as a string.',
        jsonSchemaExamples: ['value of configuration'],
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
})().annotate({ description: 'An enterprise configuration item with a string type value.' })

export type EnterpriseConfigurationItemString = Schema.Schema.Type<
  typeof EnterpriseConfigurationItemStringSchema
>

export const EnterpriseConfigurationItemIntegerSchema = (() => {
  const M0 = EnterpriseConfigurationItemSchema
  const M1 = Schema.Struct({
    value: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'The value of the enterprise configuration as an integer.',
        jsonSchemaExamples: [1234],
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
})().annotate({ description: 'An enterprise configuration item with a integer type value.' })

export type EnterpriseConfigurationItemInteger = Schema.Schema.Type<
  typeof EnterpriseConfigurationItemIntegerSchema
>

export const ExternalCollabSecuritySettingsSchema = Schema.Struct({
  denylist_domains: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['example.com'] })).annotate({
      description:
        'List of domains that are not allowed for external collaboration. Applies if state is `denylist`.',
      jsonSchemaExamples: [['example.com']],
    }),
  ),
  denylist_emails: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['spam@example.com'] })).annotate({
      description:
        'List of email addresses that are not allowed for external collaboration. Applies if state is `denylist`.',
      jsonSchemaExamples: [['spam@example.com']],
    }),
  ),
  allowlist_domains: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['example.com'] })).annotate({
      description:
        'List of domains that are allowed for external collaboration. Applies if state is `allowlist`.',
      jsonSchemaExamples: [['example.com']],
    }),
  ),
  allowlist_emails: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['mail@example.com'] })).annotate({
      description:
        'List of email addresses that are allowed for external collaboration. Applies if state is `allowlist`.',
      jsonSchemaExamples: [['mail@example.com']],
    }),
  ),
  state: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The state of the external collaboration security settings. Possible values include `enabled`, `disabled`, `allowlist`, and `denylist`.',
      jsonSchemaExamples: ['enabled'],
    }),
  ),
  scheduled_status: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The status of the scheduling to apply external collaboration security settings. Possible values include `in_progress`, `scheduled`, `completed`, `failed`, and `scheduled_immediate`.',
      jsonSchemaExamples: ['inprogress'],
    }),
  ),
  scheduled_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Scheduled at.', jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'] }),
  ),
  factor_type_settings: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Factor type for the external collaborators authentication. Possible values include `totp`, `any`, or `unknown`.',
      jsonSchemaExamples: ['totp'],
    }),
  ),
}).annotate({ description: 'External collaboration security settings.' })

export type ExternalCollabSecuritySettings = Schema.Schema.Type<
  typeof ExternalCollabSecuritySettingsSchema
>

export const KeysafeSettingsSchema = Schema.Struct({
  keysafe_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether KeySafe addon is enabled for the enterprise.',
      jsonSchemaExamples: [true],
    }),
  ),
  cloud_provider: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The cloud provider.',
      jsonSchemaExamples: [''],
    }),
  ),
  key_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The key ID.',
      jsonSchemaExamples: ['1234'],
    }),
  ),
  account_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The account ID.',
      jsonSchemaExamples: ['1234'],
    }),
  ),
  location_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The location ID.',
      jsonSchemaExamples: ['1234'],
    }),
  ),
  project_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The project ID.',
      jsonSchemaExamples: ['1234'],
    }),
  ),
  keyring_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The key ring ID.',
      jsonSchemaExamples: ['1234'],
    }),
  ),
}).annotate({ description: 'The KeySafe settings.' })

export type KeysafeSettings = Schema.Schema.Type<typeof KeysafeSettingsSchema>

export const EnterpriseConfigurationSecuritySchema = Schema.Struct({
  is_managed_user_signup_enabled: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Determines if users are allowed to sign up on their own.',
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
  is_managed_user_signup_notification_enabled: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Determines if users must sign up with your corporate email.',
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
  is_managed_user_signup_corporate_email_enabled: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description: 'When enabled, admin are emailed when new users are added.',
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
  is_new_user_notification_daily_digest_enabled: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Depends on `is_managed_user_signup_corporate_email_enabled`. A true value represents `In daily summary emails`. A false value represents `Immediately`.',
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
  is_managed_user_email_change_disabled: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description: 'When enabled, prevents users from changing their primary email address.',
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
  is_multi_factor_auth_required: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Determines if multi-factor authentication is required for all managed users.',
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
  is_weak_password_prevention_enabled: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'When enabled, prevents common words / email address to be used in a password.',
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
  is_password_leak_detection_enabled: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({ description: 'Enables exposed password detection.' })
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
  last_password_reset_at: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemSchema
      const M1 = Schema.Struct({
        value: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ).annotate({
            description: 'When an enterprise password reset was last applied.',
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
    })(),
  ),
  is_password_request_notification_enabled: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'When enabled, admins are notified when users request a forget password email.',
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
  is_password_change_notification_enabled: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description: 'When enabled, admins are notified when users change passwords in Settings.',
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
  is_strong_password_for_ext_collab_enabled: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Requires strong passwords for External Collaborators.',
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
  is_managed_user_migration_disabled: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Disables users from being migrated in or out of the enterprise.',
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
  join_link: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemStringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Join url for self sign up. Depends on `is_managed_user_signup_enabled`. Applies if `join_url` is not used.',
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
  join_url: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemStringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Join url for self sign up. Depends on `is_managed_user_signup_enabled`. Applies if `join_link` is not used.',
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
  failed_login_attempts_to_trigger_admin_notification: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemIntegerSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Number of failed login attempts before the primary admin is notified.',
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
  password_min_length: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemIntegerSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Minimum number of characters required for passwords.',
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
  password_min_uppercase_characters: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemIntegerSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Minimum number of upper case characters required in passwords.',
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
  password_min_numeric_characters: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemIntegerSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Minimum number of numbers required in passwords.',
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
  password_min_special_characters: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemIntegerSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Minimum number of symbols required in passwords.',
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
  password_reset_frequency: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemStringSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Determines if users must reset their passwords every specified time period.',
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
  previous_password_reuse_limit: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemStringSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Number of previous passwords users are prevented from using.',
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
  session_duration: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemStringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Value indicating time from the last activity a user can remain logged in without activity before being logged out.',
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
  external_collab_multi_factor_auth_settings: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemSchema
      const M1 = Schema.Unknown.annotate({
        description: 'External Collaborators multi-factor authentication settings.',
      })
      const M2 = Schema.Struct({
        value: Schema.optionalKey(
          Schema.Union([
            ExternalCollabSecuritySettingsSchema,
            Schema.NullOr(
              Schema.StructWithRest(Schema.Struct({}), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
            ).annotate({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
          ]).check(
            Schema.makeFilter((input) =>
              Schema.is(
                Schema.Unknown.annotate({ description: 'External collab security settings.' }),
              )(input),
            ),
          ),
        ),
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
  keysafe: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemSchema
      const M1 = Schema.Struct({
        value: Schema.optionalKey(
          Schema.Union([
            KeysafeSettingsSchema,
            Schema.NullOr(
              Schema.StructWithRest(Schema.Struct({}), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
            ).annotate({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
          ]).check(
            Schema.makeFilter((input) =>
              Schema.is(Schema.Unknown.annotate({ description: 'Keysafe settings.' }))(input),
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
    })(),
  ),
  is_custom_session_duration_enabled: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Enables custom session duration for select users.',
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
  custom_session_duration_value: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemStringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Value indicating duration users from specified groups can remain logged in without activity before being logged out.',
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
  custom_session_duration_groups: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemSchema
      const M1 = Schema.Unknown.annotate({ description: 'Groups for custom session duration.' })
      const M2 = Schema.Struct({
        value: Schema.optionalKey(Schema.Array(CustomSessionDurationGroupItemSchema)),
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
  multi_factor_auth_type: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemStringSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Managed Users multi-factor authentication requirement method type.',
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
  enforced_mfa_frequency: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Managed Users multi-factor authentication frequency. The default authentication frequency is set to 30 days, with authentication time calculated from the most recent successful MFA login.',
      })
      const M2 = Schema.Struct({
        value: Schema.optionalKey(
          Schema.Struct({
            days: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'Number of days before the user is required to authenticate again.',
                jsonSchemaExamples: [30],
              }),
            ),
            hours: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'Number of hours before the user is required to authenticate again.',
                jsonSchemaExamples: [24],
              }),
            ),
          }),
        ),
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
}).annotate({ description: 'The enterprise configuration for the security category.' })

export type EnterpriseConfigurationSecurity = Schema.Schema.Type<
  typeof EnterpriseConfigurationSecuritySchema
>

export const UserOrGroupReferenceSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['user', 'group']).annotate({
      description: 'The type `user` or `group`.',
      jsonSchemaExamples: ['user'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier of the user or group.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
}).annotate({ description: 'A reference to a user or group.' })

export type UserOrGroupReference = Schema.Schema.Type<typeof UserOrGroupReferenceSchema>

export const EnterpriseFeatureSettingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The identifier of the enterprise feature setting.',
      jsonSchemaExamples: ['eyJlbnRlcnByaXNlSWQiOiIxMTExNDQyNzY3IiwiZmVhdHVyZUlkIjoiY2FudmFzIn0='],
    }),
  ),
  feature: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The identifier of the feature.',
          jsonSchemaExamples: ['canvas'],
        }),
      ),
    }).annotate({ description: 'The feature.' }),
  ),
  state: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The state of the feature.',
      jsonSchemaExamples: ['enabled'],
    }),
  ),
  can_configure: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether the feature can be configured.',
      jsonSchemaExamples: [true],
    }),
  ),
  is_configured: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether the feature is configured.',
      jsonSchemaExamples: [true],
    }),
  ),
  allowlist: Schema.optionalKey(
    Schema.NullOr(Schema.Array(UserOrGroupReferenceSchema)).annotate({
      description: 'Enterprise feature setting is enabled for only this set of users and groups.',
    }),
  ),
  denylist: Schema.optionalKey(
    Schema.NullOr(Schema.Array(UserOrGroupReferenceSchema)).annotate({
      description:
        'Enterprise feature setting is enabled for everyone except this set of users and groups.',
    }),
  ),
}).annotate({ description: 'An enterprise feature setting.' })

export type EnterpriseFeatureSetting = Schema.Schema.Type<typeof EnterpriseFeatureSettingSchema>

export const EnterpriseFeatureSettingsItemSchema = (() => {
  const M0 = EnterpriseConfigurationItemSchema
  const M1 = Schema.Unknown.annotate({ description: 'The enterprise feature settings.' })
  const M2 = Schema.Struct({ value: Schema.optionalKey(EnterpriseFeatureSettingSchema) })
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
})().annotate({ description: 'An enterprise feature settings item.' })

export type EnterpriseFeatureSettingsItem = Schema.Schema.Type<
  typeof EnterpriseFeatureSettingsItemSchema
>

export const SharedLinkPermissionsSchema = Schema.Struct({
  shared_links_option: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The selected option for shared links permissions.',
      jsonSchemaExamples: ['settings_shared_link_preview'],
    }),
  ),
  default_shared_link_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The default shared link type.',
      jsonSchemaExamples: ['settings_default_shared_link_preview'],
    }),
  ),
  notes_shared_link_option: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The selected option for notes shared links permissions.',
      jsonSchemaExamples: ['settings_notes_option_to_edit'],
    }),
  ),
  default_notes_shared_link_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The default notes shared link type.',
      jsonSchemaExamples: ['settings_default_notes_shared_link_to_edit'],
    }),
  ),
}).annotate({ description: 'The shared link permissions for the enterprise.' })

export type SharedLinkPermissions = Schema.Schema.Type<typeof SharedLinkPermissionsSchema>

export const ListUserSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The ID of the user.',
      jsonSchemaExamples: [1234],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The name of the user.',
      jsonSchemaExamples: ['John Doe'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The email of the user.',
      jsonSchemaExamples: ['johndoe@box.com'],
    }),
  ),
}).annotate({ description: 'A user in allowlist or denylist.' })

export type ListUser = Schema.Schema.Type<typeof ListUserSchema>

export const EnterpriseConfigurationContentAndSharingSchema = Schema.Struct({
  enterprise_feature_settings: Schema.optionalKey(
    Schema.Array(EnterpriseFeatureSettingsItemSchema),
  ),
  sharing_item_type: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemStringSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The selected option for the type of items that sharing is enable for.',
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
  shared_link_company_definition: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemStringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The definition of the company for shared links (such as `enterprise_id`, `users_with_email_domain`).',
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
  shared_link_access: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemStringSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The selected option for who has access to shared links.',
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
  shared_link_default_access: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemStringSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The selected option for the access level of shared links.',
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
  shared_link_default_permissions_selected: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The permissions selected for shared links for each type.',
      })
      const M2 = Schema.Struct({ value: Schema.optionalKey(SharedLinkPermissionsSchema) })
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
  is_open_custom_urls_disabled: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Disables custom shared link URLs for public access.',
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
  is_custom_domain_hidden_in_shared_link: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Hides the custom domain in shared links.',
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
  collaboration_permissions: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemSchema
      const M1 = Schema.Struct({ value: Schema.optionalKey(CollaborationPermissionsSchema) })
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
  default_collaboration_role: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemStringSchema
      const M1 = Schema.Unknown.annotate({ description: 'The current default collaboration role.' })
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
  is_invite_privilege_restricted: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Restrict invites to only admin, folder owners, and co-owners.',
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
  collaboration_restrictions: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The collaboration restrictions for the enterprise.',
      })
      const M2 = Schema.Struct({
        value: Schema.optionalKey(
          Schema.Array(
            Schema.String.annotate({
              description:
                'The collaboration restriction. Possible values: `internal`, `external`.',
              jsonSchemaExamples: ['internal'],
            }),
          ).annotate({ jsonSchemaExamples: [['internal']] }),
        ),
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
  is_collaborator_invite_links_disabled: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Disables users to invite collaborators using invite links.',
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
  is_invite_group_collaborator_disabled: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Disables users to invite group collaborators.',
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
  is_ownership_transfer_restricted: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Prevents ownership transfer to external users.',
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
  external_collaboration_status: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The external collaboration status.\nPossible values: `enable_external_collaboration`, `limit_collaboration_to_allowlisted_domains`, `limit_collaboration_to_users_within_enterprise`.',
      })
      const M2 = Schema.Struct({
        value: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The external collaboration status.',
            jsonSchemaExamples: ['enable_external_collaboration'],
          }),
        ),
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
  external_collaboration_allowlist_users: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The external collaboration allowlist users.',
      })
      const M2 = Schema.Struct({ value: Schema.optionalKey(Schema.Array(ListUserSchema)) })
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
  is_watermarking_enterprise_feature_enabled: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Enables watermarking enterprise feature.',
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
  is_root_content_creation_restricted: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Only admins can create and delete first-level folders, files, and bookmarks.',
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
  is_tag_creation_restricted: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({ description: 'Only selected users can create tags.' })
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
  tag_creation_restriction: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemStringSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The selected option for tag creation restriction.',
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
  is_email_uploads_enabled: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({ description: 'Enables email uploads.' })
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
  is_custom_settings_enabled: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({ description: 'Enables custom settings.' })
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
  is_forms_login_required: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Require uploaders to log in with a Box account for Forms.',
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
  is_forms_branding_default_enabled: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Company brand color and logo defaults to Logo for use on Brand Color for Forms.',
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
  is_cc_free_trial_active: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Indicates if the enterprise is on a free trial.',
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
  is_file_request_editors_allowed: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Indicates if editors are allowed for file requests feature.',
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
  is_file_request_branding_default_enabled: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Company brand color and logo defaults to Logo for use on Brand Color for File Requests.',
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
  is_file_request_login_required: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Require uploaders to log in with a Box account for File Requests.',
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
  is_shared_links_expiration_enabled: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({ description: 'Enables shared links expiration.' })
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
  shared_links_expiration_days: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemIntegerSchema
      const M1 = Schema.Unknown.annotate({ description: 'The expiration time for shared links.' })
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
  is_public_shared_links_expiration_enabled: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({ description: 'Enables public shared links expiration.' })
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
  public_shared_links_expiration_days: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemIntegerSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The expiration time for public shared links.',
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
  shared_expiration_target: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemStringSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The selected option of types for applying shared link expiration.',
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
  is_shared_links_expiration_notification_enabled: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Enables shared links expiration notification.',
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
  shared_links_expiration_notification_days: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemIntegerSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The number of days before expiration to notify users.',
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
  is_shared_links_expiration_notification_prevented: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Prevents users from disabling shared links expiration notification.',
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
  is_auto_delete_enabled: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({ description: 'Enables auto delete.' })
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
  auto_delete_days: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemIntegerSchema
      const M1 = Schema.Unknown.annotate({ description: 'The number of days before auto delete.' })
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
  is_auto_delete_expiration_modification_prevented: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Prevents users from modifying auto delete expiration.',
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
  auto_delete_target: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemStringSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The selected option of types for applying auto delete.',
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
  is_collaboration_expiration_enabled: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({ description: 'Enables collaboration expiration.' })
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
  collaboration_expiration_days: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemIntegerSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The number of days before collaboration expiration.',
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
  is_collaboration_expiration_modification_prevented: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Prevents users from modifying collaboration expiration.',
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
  is_collaboration_expiration_notification_enabled: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Enables collaboration expiration notification.',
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
  collaboration_expiration_target: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemStringSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The selected option of types for applying collaboration expiration.',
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
  trash_auto_clear_time: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemIntegerSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The time before items are permanently deleted from the trash in seconds.',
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
  permanent_deletion_access: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemStringSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The selected option for who can delete items from the trash.',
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
  permanent_deletion_allowlist_users: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The allowlist users for permanently deleting items from the trash.',
      })
      const M2 = Schema.Struct({ value: Schema.optionalKey(Schema.Array(ListUserSchema)) })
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
}).annotate({ description: 'The enterprise configuration for the content and sharing category.' })

export type EnterpriseConfigurationContentAndSharing = Schema.Schema.Type<
  typeof EnterpriseConfigurationContentAndSharingSchema
>

export const UserTrackingCodeSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.NullOr(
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
        ),
    ).annotate({ description: 'The ID of the user tracking code.', jsonSchemaExamples: [1234] }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The name of the user tracking code.',
      jsonSchemaExamples: ['Employee ID'],
    }),
  ),
}).annotate({ description: 'A user tracking code.' })

export type UserTrackingCode = Schema.Schema.Type<typeof UserTrackingCodeSchema>

export const EnterpriseConfigurationUserSettingsSchema = Schema.Struct({
  enterprise_feature_settings: Schema.optionalKey(
    Schema.Array(EnterpriseFeatureSettingsItemSchema),
  ),
  user_invites_expiration_time_frame: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemStringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Determines the time frame for any unaccepted invitation to your Box enterprise account to expire.',
      })
      const M2 = Schema.Unknown.annotate({
        jsonSchemaExamples: [{ is_used: true, value: '7 days' }],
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
  is_username_change_restricted: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Determines if users are restricted from changing their username in Account Settings.',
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
  is_box_sync_restricted_for_new_users: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Determines if Box Sync is restricted for new users.',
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
  is_view_all_users_enabled_for_new_users: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Determines if new users can see all managed users in their contacts when inviting collaborators.',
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
  is_device_limit_exemption_enabled_for_new_users: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Determines if new users are exempt from the maximum number of devices specified in the Device Protection settings.',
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
  is_external_collaboration_restricted_for_new_users: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Determines if new users will not be allowed to create folders that can have external collaborators.',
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
  is_unlimited_storage_enabled_for_new_users: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Determines if new users are given unlimited storage.',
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
  new_user_default_storage_limit: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemIntegerSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Determines the default storage limit for new users. Does not apply if `is_unlimited_storage_enabled_for_new_users` is true.',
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
  new_user_default_timezone: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemStringSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Determines the default timezone for new users.',
      })
      const M2 = Schema.Unknown.annotate({
        jsonSchemaExamples: [{ is_used: true, value: 'GMT-05:00 America\\/Chicago CDT' }],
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
  new_user_default_language: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemStringSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Determines the default language for new users.',
      })
      const M2 = Schema.Unknown.annotate({
        jsonSchemaExamples: [{ is_used: true, value: 'English (US)' }],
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
  is_enterprise_sso_required: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Value indicating if SSO is required for all users.',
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
  is_enterprise_sso_in_testing: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Value indicating if SSO is in testing mode for all users.',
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
  is_sso_auto_add_groups_enabled: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Determines if any new groups received for a user upon login through SSO but not present in the enterprise will be auto added to the enterprise.',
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
  is_sso_auto_add_user_to_groups_enabled: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Determines if a user will be added to enterprise groups received upon user login through SSO.',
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
  is_sso_auto_remove_user_from_groups_enabled: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Determines if a user will be removed from enterprise groups upon user login through SSO.',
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
  user_tracking_codes: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Properties that are assigned as additional values to users, like employee ID or region.',
      })
      const M2 = Schema.Struct({ value: Schema.optionalKey(Schema.Array(UserTrackingCodeSchema)) })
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
  number_of_user_tracking_codes_remaining: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemIntegerSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The remaining number of `user_tracking_codes` that can be created.',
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
  is_instant_login_restricted: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseConfigurationItemBooleanSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Determines if users are restricted from granting (limited) access for Box Support for troubleshooting.',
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
}).annotate({ description: 'The enterprise configuration for the user settings category.' })

export type EnterpriseConfigurationUserSettings = Schema.Schema.Type<
  typeof EnterpriseConfigurationUserSettingsSchema
>

export const ShieldRuleItemSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier of the shield rule.',
      jsonSchemaExamples: ['1234567890'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('shield_rule').annotate({
      description: 'The value will always be `shield_rule`.',
      jsonSchemaExamples: ['shield_rule'],
    }),
  ),
  rule_category: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The category of the shield rule.',
      jsonSchemaExamples: ['Malicious Content'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the shield rule.',
      jsonSchemaExamples: ['Block malicious files'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the shield rule.',
      jsonSchemaExamples: ['Blocks files identified as malicious content'],
    }),
  ),
  priority: Schema.optionalKey(
    Schema.Literals(['informational', 'low', 'medium', 'high', 'critical']).annotate({
      description: 'The priority level of the shield rule.',
      jsonSchemaExamples: ['high'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the shield rule was created.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  modified_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the shield rule was last modified.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
}).annotate({ description: 'A Shield rule item.' })

export type ShieldRuleItem = Schema.Schema.Type<typeof ShieldRuleItemSchema>

export const EnterpriseConfigurationShieldSchema = Schema.Struct({
  shield_rules: Schema.optionalKey(
    Schema.Array(ShieldRuleItemSchema).annotate({
      description: 'The shield rules configuration for the enterprise.',
    }),
  ),
}).annotate({ description: 'The enterprise configuration for the shield category.' })

export type EnterpriseConfigurationShield = Schema.Schema.Type<
  typeof EnterpriseConfigurationShieldSchema
>

export const EnterpriseConfigurationSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier of the enterprise configuration which is the ID of the enterprise.',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('enterprise_configuration').annotate({
      description: 'The value will always be `enterprise_configuration`.',
      jsonSchemaExamples: ['enterprise_configuration'],
    }),
  ),
  security: Schema.optionalKey(
    Schema.Union([
      EnterpriseConfigurationSecuritySchema,
      Schema.NullOr(
        Schema.StructWithRest(Schema.Struct({}), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
      ).annotate({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
    ]).check(
      Schema.makeFilter((input) =>
        Schema.is(
          Schema.Unknown.annotate({
            description: 'The enterprise configurations for the security category.',
          }),
        )(input),
      ),
    ),
  ),
  content_and_sharing: Schema.optionalKey(
    Schema.Union([
      EnterpriseConfigurationContentAndSharingSchema,
      Schema.NullOr(
        Schema.StructWithRest(Schema.Struct({}), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
      ).annotate({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
    ]).check(
      Schema.makeFilter((input) =>
        Schema.is(
          Schema.Unknown.annotate({
            description: 'The enterprise configurations for the content and sharing category.',
          }),
        )(input),
      ),
    ),
  ),
  user_settings: Schema.optionalKey(
    Schema.Union([
      EnterpriseConfigurationUserSettingsSchema,
      Schema.NullOr(
        Schema.StructWithRest(Schema.Struct({}), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
      ).annotate({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
    ]).check(
      Schema.makeFilter((input) =>
        Schema.is(
          Schema.Unknown.annotate({
            description: 'The enterprise configurations for the user settings category.',
          }),
        )(input),
      ),
    ),
  ),
  shield: Schema.optionalKey(
    Schema.Union([
      EnterpriseConfigurationShieldSchema,
      Schema.NullOr(
        Schema.StructWithRest(Schema.Struct({}), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
      ).annotate({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
    ]).check(
      Schema.makeFilter((input) =>
        Schema.is(
          Schema.Unknown.annotate({
            description:
              'The enterprise configurations for the shield category. If shield is turned off for given enterprise, the response will be 404.',
          }),
        )(input),
      ),
    ),
  ),
}).annotate({ description: 'The enterprise configuration for a given enterprise.' })

export type EnterpriseConfiguration = Schema.Schema.Type<typeof EnterpriseConfigurationSchema>

export const ExternalUserDeletionResultSchema = Schema.Struct({
  user_id: Schema.String.annotate({
    description: 'The ID of the external user.',
    jsonSchemaExamples: ['12345'],
  }),
  status: Schema.Number.check(Schema.isInt()).annotate({
    description: "HTTP status code for a specific user's deletion request.",
    jsonSchemaExamples: [202],
  }),
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deletion request status details. This property is only present when the deletion request is not successful.',
    }),
  ),
}).annotate({ description: 'Result of a single external user deletion request.' })

export type ExternalUserDeletionResult = Schema.Schema.Type<typeof ExternalUserDeletionResultSchema>

export const UserReferenceSchema = Schema.Struct({
  type: Schema.Literal('user').annotate({
    description: 'The value is always `user`.',
    jsonSchemaExamples: ['user'],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier for the user.',
    jsonSchemaExamples: ['12345'],
  }),
}).annotate({ description: 'User reference.' })

export type UserReference = Schema.Schema.Type<typeof UserReferenceSchema>

export const ExternalUsersSubmitDeleteJobRequestSchema = Schema.Struct({
  external_users: Schema.Array(UserReferenceSchema).annotate({
    description: 'List of external users to delete.',
  }),
}).annotate({
  description: 'Request to submit a job to delete external users from the current enterprise.',
})

export type ExternalUsersSubmitDeleteJobRequest = Schema.Schema.Type<
  typeof ExternalUsersSubmitDeleteJobRequestSchema
>

export const ExternalUsersSubmitDeleteJobResponseSchema = Schema.Struct({
  entries: Schema.Array(ExternalUserDeletionResultSchema).annotate({
    description: 'Array of results of each external user deletion request.',
  }),
}).annotate({
  description:
    'Multi-status response containing the result for each external user deletion request.',
})

export type ExternalUsersSubmitDeleteJobResponse = Schema.Schema.Type<
  typeof ExternalUsersSubmitDeleteJobResponseSchema
>

export const FolderReferenceSchema = Schema.Struct({
  type: Schema.Literal('folder').annotate({
    description: 'The value will always be `folder`.',
    jsonSchemaExamples: ['folder'],
  }),
  id: Schema.String.annotate({
    description: 'ID of the folder.',
    jsonSchemaExamples: ['42037322'],
  }),
}).annotate({ description: 'Folder reference.' })

export type FolderReference = Schema.Schema.Type<typeof FolderReferenceSchema>

export const GroupBaseSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for this object.',
    jsonSchemaExamples: ['11446498'],
  }),
  type: Schema.Literal('group').annotate({
    description: 'The value will always be `group`.',
    jsonSchemaExamples: ['group'],
  }),
}).annotate({ description: 'A base representation of a group.' })

export type GroupBase = Schema.Schema.Type<typeof GroupBaseSchema>

export const GroupMiniSchema = (() => {
  const M0 = GroupBaseSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the group.',
        jsonSchemaExamples: ['Support'],
      }),
    ),
    group_type: Schema.optionalKey(
      Schema.Literals(['managed_group', 'all_users_group']).annotate({
        description: 'The type of the group.',
        jsonSchemaExamples: ['managed_group'],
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
})().annotate({ description: 'Mini representation of a group, including id and name of\ngroup.' })

export type GroupMini = Schema.Schema.Type<typeof GroupMiniSchema>

export const HubBaseSchema = Schema.Struct({
  id: Schema.String.annotate({
    description:
      'The unique identifier that represent a Box Hub.\n\nThe ID for any Box Hub can be determined\nby visiting a Box Hub in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/hubs/123`\nthe `hub_id` is `123`.',
    jsonSchemaExamples: ['12345'],
  }),
  type: Schema.Literal('hubs').annotate({
    description: 'The value will always be `hubs`.',
    jsonSchemaExamples: ['hubs'],
  }),
}).annotate({ description: 'The bare basic representation of a Box Hub.' })

export type HubBase = Schema.Schema.Type<typeof HubBaseSchema>

export const UserMiniSchema = (() => {
  const M0 = UserBaseSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({
        description: 'The display name of this user.',
        jsonSchemaExamples: ['Aaron Levie'],
      }),
    ),
    login: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({
        description: 'The primary email address of this user.',
        jsonSchemaExamples: ['ceo@example.com'],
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
})().annotate({
  description:
    'A mini representation of a user, as can be returned when nested within other\nresources.',
})

export type UserMini = Schema.Schema.Type<typeof UserMiniSchema>

export const HubSchema = (() => {
  const M0 = HubBaseSchema
  const M1 = Schema.Struct({
    title: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The title given to the Box Hub.',
        jsonSchemaExamples: ['Contracts'],
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the Box Hub. First 200 characters are returned.',
        jsonSchemaExamples: ['All the contracts for the company.'],
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
        jsonSchemaExamples: ['2012-12-12T10:53:43Z'],
      }),
    ),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The date and time when the Box Hub was last updated.',
        jsonSchemaExamples: ['2012-12-12T10:53:43Z'],
      }),
    ),
    created_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({ description: 'The user who created this Box Hub.' })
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
    updated_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The user who last modified this Box Hub.',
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
    view_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The number of views for the Box Hub.',
        jsonSchemaExamples: [506],
      }),
    ),
    is_ai_enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates if AI features are enabled for the Box Hub.',
        jsonSchemaExamples: [true],
      }),
    ),
    is_collaboration_restricted_to_enterprise: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates if collaboration is restricted to the enterprise.',
        jsonSchemaExamples: [true],
      }),
    ),
    can_non_owners_invite: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates if non-owners can invite others to the Box Hub.',
        jsonSchemaExamples: [true],
      }),
    ),
    can_shared_link_be_created: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates if a shared link can be created for the Box Hub.',
        jsonSchemaExamples: [true],
      }),
    ),
    can_public_shared_link_be_created: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates if a public shared link can be created for the Box Hub.',
        jsonSchemaExamples: [true],
      }),
    ),
    copy_hub_access: Schema.optionalKey(
      Schema.Literals(['all', 'company', 'none']).annotate({
        description:
          'Specifies who is allowed to copy the Box Hub.\n\n* `all` - Any user with access to the Hub can copy it.\n* `company` - Only users within the same enterprise as the Hub can copy it.\n* `none` - No one can copy the Hub.',
        jsonSchemaExamples: ['company'],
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
})().annotate({
  description:
    'A standard representation of a Box Hub, as returned from any\nBox Hubs API endpoints by default.',
})

export type Hub = Schema.Schema.Type<typeof HubSchema>

export const HubCollaborationUserSchema = (() => {
  const M0 = UserBaseSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({
        description:
          'The display name of this user. If the collaboration status is `pending`, an empty string is returned.',
        jsonSchemaExamples: ['Aaron Levie'],
      }),
    ),
    login: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({
        description:
          'The primary email address of this user. If the collaboration status is `pending`, an empty string is returned.',
        jsonSchemaExamples: ['ceo@example.com'],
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
})().annotate({
  description:
    'A mini representation of a user, can be returned only when\nthe status is `pending`.',
})

export type HubCollaborationUser = Schema.Schema.Type<typeof HubCollaborationUserSchema>

export const HubAccessGranteeSchema = Schema.Union([
  HubCollaborationUserSchema,
  GroupMiniSchema,
]).annotate({ description: 'The user or group that is granted access.' })

export type HubAccessGrantee = Schema.Schema.Type<typeof HubAccessGranteeSchema>

export const HubDocumentBlockSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for this block.',
    jsonSchemaExamples: ['c9588f08-22d7-4d17-8ca9-f1e61c98c0bd'],
  }),
  parent_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The unique identifier of the parent block. Null for direct children of the page.',
      jsonSchemaExamples: ['d97f7c26-0d9b-42a1-a00d-6e6db9619e0f'],
    }),
  ),
}).annotate({ description: 'Base block in the Box Hub Document.' })

export type HubDocumentBlock = Schema.Schema.Type<typeof HubDocumentBlockSchema>

export const HubCalloutBoxTextBlockSchema = (() => {
  const M0 = HubDocumentBlockSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(
      Schema.Literal('callout_box').annotate({
        description: 'The type of this block. The value is always `callout_box`.',
        jsonSchemaExamples: ['callout_box'],
      }),
    ),
    fragment: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Text content of the block. Includes rich text formatting.',
        jsonSchemaExamples: ['This is the callout box'],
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
})().annotate({ description: 'A callout box block in the Box Hub Document.' })

export type HubCalloutBoxTextBlock = Schema.Schema.Type<typeof HubCalloutBoxTextBlockSchema>

export const TermsOfServiceBaseSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for this terms of service.',
    jsonSchemaExamples: ['11446498'],
  }),
  type: Schema.Literal('terms_of_service').annotate({
    description: 'The value will always be `terms_of_service`.',
    jsonSchemaExamples: ['terms_of_service'],
  }),
}).annotate({
  description: 'The root-level record that is supposed to represent a\nsingle Terms of Service.',
})

export type TermsOfServiceBase = Schema.Schema.Type<typeof TermsOfServiceBaseSchema>

export const HubCollaborationSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for this collaboration.',
    jsonSchemaExamples: ['12345678'],
  }),
  type: Schema.Literal('hub_collaboration').annotate({
    description: 'The value will always be `hub_collaboration`.',
    jsonSchemaExamples: ['hub_collaboration'],
  }),
  hub: Schema.optionalKey(HubBaseSchema),
  accessible_by: Schema.optionalKey(HubAccessGranteeSchema),
  role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The level of access granted to a Box Hub.\nPossible values are `editor`, `viewer`, and `co-owner`.',
      jsonSchemaExamples: ['editor'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['accepted', 'pending', 'rejected']).annotate({
      description:
        'The status of the collaboration invitation. If the status\nis `pending`, `login` and `name` return an empty string.',
      jsonSchemaExamples: ['accepted'],
    }),
  ),
  acceptance_requirements_status: Schema.optionalKey(
    Schema.Struct({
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
      strong_password_requirement: Schema.optionalKey(
        Schema.Struct({
          enterprise_has_strong_password_required_for_external_users: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not the enterprise that owns the content requires\na strong password to collaborate on the content, or enforces\nan exposed password detection for the external collaborators.',
              jsonSchemaExamples: [true],
            }),
          ),
          user_has_strong_password: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether or not the user has a strong and not exposed password set\nfor their account. The field is `null` when a strong password is\nnot required.',
              jsonSchemaExamples: [true],
            }),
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
}).annotate({
  description:
    'A Box Hub collaboration object grants a user or group access \nto a Box Hub with permissions defined by a specific role.',
})

export type HubCollaboration = Schema.Schema.Type<typeof HubCollaborationSchema>

export const HubCollaborationCreateRequestSchema = Schema.Struct({
  hub: Schema.Struct({
    type: Schema.Literal('hubs').annotate({
      description: 'The value will always be `hubs`.',
      jsonSchemaExamples: ['hubs'],
    }),
    id: Schema.String.annotate({
      description: 'ID of the object.',
      jsonSchemaExamples: ['42037322'],
    }),
  }).annotate({ description: 'Box Hubs reference.' }),
  accessible_by: Schema.Struct({
    type: Schema.String.annotate({
      description: 'The type of collaborator to invite.\nPossible values are `user` or `group`.',
      jsonSchemaExamples: ['user'],
    }),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The ID of the user or group.\n\nAlternatively, use `login` to specify a user by email\naddress.',
        jsonSchemaExamples: ['23522323'],
      }),
    ),
    login: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The email address of the user who gets access to the item.\n\nAlternatively, use `id` to specify a user by user ID.',
        jsonSchemaExamples: ['john@example.com'],
      }),
    ),
  }).annotate({ description: 'The user or group who gets access to the item.' }),
  role: Schema.String.annotate({
    description:
      'The level of access granted to a Box Hub.\nPossible values are `editor`, `viewer`, and `co-owner`.',
    jsonSchemaExamples: ['editor'],
  }),
}).annotate({ description: 'Request body for creating a new Box Hub collaboration.' })

export type HubCollaborationCreateRequest = Schema.Schema.Type<
  typeof HubCollaborationCreateRequestSchema
>

export const HubCollaborationsSchema = Schema.Struct({
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(HubCollaborationSchema).annotate({
        description: 'A list of Box Hub collaborations.',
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
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the next page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
      }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination.',
  }).fields,
}).annotate({ description: 'A list of Box Hub collaborations.' })

export type HubCollaborations = Schema.Schema.Type<typeof HubCollaborationsSchema>

export const HubCollaborationUpdateRequestSchema = Schema.Struct({
  role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The level of access granted to a Box Hub.\nPossible values are `editor`, `viewer`, and `co-owner`.',
      jsonSchemaExamples: ['editor'],
    }),
  ),
}).annotate({ description: 'Request body for updating an existing Box Hub collaboration.' })

export type HubCollaborationUpdateRequest = Schema.Schema.Type<
  typeof HubCollaborationUpdateRequestSchema
>

export const HubCopyRequestSchema = Schema.Struct({
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description:
        'Title of the Box Hub. It cannot be empty and should be less than 50 characters.',
      jsonSchemaExamples: ['Hub Title'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the Box Hub.',
      jsonSchemaExamples: ['This is a description of the Box Hub.'],
    }),
  ),
  include_items: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, the items which the user has Editor or Owner access to in the original Box Hub will be copied to the new Box Hub.\nDefaults to false.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ description: 'Request schema for copying a Box Hub.' })

export type HubCopyRequest = Schema.Schema.Type<typeof HubCopyRequestSchema>

export const HubCreateRequestSchema = Schema.Struct({
  title: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({
    description: 'Title of the Box Hub. It cannot be empty and should be less than 50 characters.',
    jsonSchemaExamples: ['Hub Title'],
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the Box Hub.',
      jsonSchemaExamples: ['This is a description of the Box Hub.'],
    }),
  ),
}).annotate({ description: 'Request schema for creating a new Box Hub.' })

export type HubCreateRequest = Schema.Schema.Type<typeof HubCreateRequestSchema>

export const HubDividerBlockSchema = (() => {
  const M0 = HubDocumentBlockSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(
      Schema.Literal('divider').annotate({
        description: 'The type of this block. The value is always `divider`.',
        jsonSchemaExamples: ['divider'],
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
})().annotate({ description: 'A divider block in the Box Hub Document.' })

export type HubDividerBlock = Schema.Schema.Type<typeof HubDividerBlockSchema>

export const HubParagraphTextBlockSchema = (() => {
  const M0 = HubDocumentBlockSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(
      Schema.Literal('paragraph').annotate({
        description: 'The type of this block. The value is always `paragraph`.',
        jsonSchemaExamples: ['paragraph'],
      }),
    ),
    fragment: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Text content of the block. Includes rich text formatting.',
        jsonSchemaExamples: ['This is the paragraph'],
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
})().annotate({ description: 'A paragraph block in the Box Hub Document.' })

export type HubParagraphTextBlock = Schema.Schema.Type<typeof HubParagraphTextBlockSchema>

export const HubSectionTitleTextBlockSchema = (() => {
  const M0 = HubDocumentBlockSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(
      Schema.Literal('section_title').annotate({
        description: 'The type of this block. The value is always `section_title`.',
        jsonSchemaExamples: ['section_title'],
      }),
    ),
    fragment: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Text content of the block. Includes rich text formatting.',
        jsonSchemaExamples: ['This is the section title'],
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
})().annotate({ description: 'A section title block in the Box Hub Document.' })

export type HubSectionTitleTextBlock = Schema.Schema.Type<typeof HubSectionTitleTextBlockSchema>

export const HubItemListBlockSchema = (() => {
  const M0 = HubDocumentBlockSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(
      Schema.Literal('item_list').annotate({
        description: 'The type of this block. The value is always `item_list`.',
        jsonSchemaExamples: ['item_list'],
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
})().annotate({ description: 'An item list block in the Box Hub Document.' })

export type HubItemListBlock = Schema.Schema.Type<typeof HubItemListBlockSchema>

export const HubDocumentBlockEntrySchema = Schema.Union([
  HubParagraphTextBlockSchema,
  HubSectionTitleTextBlockSchema,
  HubCalloutBoxTextBlockSchema,
  HubItemListBlockSchema,
  HubDividerBlockSchema,
]).annotate({
  description:
    'A single block in a Hub Document Blocks list.\nText-bearing block types (`paragraph`, `section_title`, `callout_box`)\ninclude a `fragment` property with rich text content.',
})

export type HubDocumentBlockEntry = Schema.Schema.Type<typeof HubDocumentBlockEntrySchema>

export const HubDocumentBlocksSchema = Schema.Struct({
  ...Schema.Struct({
    entries: Schema.Array(HubDocumentBlockEntrySchema).annotate({
      description: 'Ordered list of blocks.',
    }),
    type: Schema.Literal('document_blocks').annotate({
      description: 'The value will always be `document_blocks`.',
      jsonSchemaExamples: ['document_blocks'],
    }),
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
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the next page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
      }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination.',
  }).fields,
}).annotate({ description: 'A list of Hub Document blocks.' })

export type HubDocumentBlocks = Schema.Schema.Type<typeof HubDocumentBlocksSchema>

export const HubDocumentPageSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for this page.',
    jsonSchemaExamples: ['d97f7c26-0d9b-42a1-a00d-6e6db9619e0f'],
  }),
  type: Schema.String.annotate({
    description: 'The type of this resource. The value is always `page`.',
    jsonSchemaExamples: ['page'],
  }),
  parent_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The unique identifier of the parent page. Null for root-level pages.',
      jsonSchemaExamples: ['d97f7c26-0d9b-42a1-a00d-6e6db9619e0f'],
    }),
  ),
  title_fragment: Schema.String.annotate({
    description: 'The title text of the page. Includes rich text formatting.',
    jsonSchemaExamples: ['This is the home page title'],
  }),
}).annotate({ description: 'A Page in the Box Hub Document.' })

export type HubDocumentPage = Schema.Schema.Type<typeof HubDocumentPageSchema>

export const HubDocumentPagesSchema = Schema.Struct({
  ...Schema.Struct({
    entries: Schema.Array(HubDocumentPageSchema).annotate({
      description: 'Ordered list of pages.',
    }),
    type: Schema.Literal('document_pages').annotate({
      description: 'The value will always be `document_pages`.',
      jsonSchemaExamples: ['document_pages'],
    }),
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
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the next page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
      }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination.',
  }).fields,
}).annotate({ description: 'A list of Hub Document Pages.' })

export type HubDocumentPages = Schema.Schema.Type<typeof HubDocumentPagesSchema>

export const HubItemSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for this item.',
    jsonSchemaExamples: ['12345678'],
  }),
  type: Schema.Literals(['file', 'folder', 'web_link']).annotate({
    description: 'The type of the item.',
    jsonSchemaExamples: ['file'],
  }),
  name: Schema.String.annotate({
    description: 'The name of the item.',
    jsonSchemaExamples: ['My File'],
  }),
}).annotate({ description: 'A Box Hub Item is a Box Item that is referenced in a Box Hub.' })

export type HubItem = Schema.Schema.Type<typeof HubItemSchema>

export const WeblinkReferenceSchema = Schema.Struct({
  type: Schema.Literal('web_link').annotate({
    description: 'The value will always be `web_link`.',
    jsonSchemaExamples: ['web_link'],
  }),
  id: Schema.String.annotate({
    description: 'ID of the web link.',
    jsonSchemaExamples: ['42037322'],
  }),
}).annotate({ description: 'Web link reference.' })

export type WeblinkReference = Schema.Schema.Type<typeof WeblinkReferenceSchema>

export const HubItemReferenceSchema = Schema.Union([
  FileReferenceSchema,
  FolderReferenceSchema,
  WeblinkReferenceSchema,
]).annotate({ description: 'Reference to an item that can be added to a Box Hub.' })

export type HubItemReference = Schema.Schema.Type<typeof HubItemReferenceSchema>

export const HubItemOperationSchema = Schema.Struct({
  action: Schema.Literals(['add', 'remove']).annotate({
    description: 'The action to perform on a Box Hub item.',
    jsonSchemaExamples: ['add'],
  }),
  item: HubItemReferenceSchema,
  parent_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the parent block to add the item to. Must be an Item List block. If not provided, the item will be added to the first page's first Item List block.",
      jsonSchemaExamples: ['c9588f08-22d7-4d17-8ca9-f1e61c98c0bd'],
    }),
  ),
}).annotate({ description: 'An operation to perform on a Box Hub item.' })

export type HubItemOperation = Schema.Schema.Type<typeof HubItemOperationSchema>

export const HubItemOperationResultSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The action performed on the item.',
      jsonSchemaExamples: ['add'],
    }),
  ),
  item: Schema.optionalKey(HubItemReferenceSchema),
  parent_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the parent block the item was added to.',
      jsonSchemaExamples: ['721d97d7-ac8a-4e5e-adb6-ef11af4e6d9e'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The HTTP status code of the operation.',
      jsonSchemaExamples: [200],
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error message if the operation failed.',
      jsonSchemaExamples: ['Item not found'],
    }),
  ),
}).annotate({ description: 'Result of a Box Hub item operation.' })

export type HubItemOperationResult = Schema.Schema.Type<typeof HubItemOperationResultSchema>

export const HubItemsSchema = Schema.Struct({
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(HubItemSchema).annotate({ description: 'A list of Box Hub items.' }),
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
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the next page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
      }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination.',
  }).fields,
}).annotate({ description: 'A list of Box Hub items.' })

export type HubItems = Schema.Schema.Type<typeof HubItemsSchema>

export const HubItemsManageRequestSchema = Schema.Struct({
  operations: Schema.optionalKey(
    Schema.Array(HubItemOperationSchema).annotate({
      description: 'List of operations to perform on Box Hub items.',
    }),
  ),
}).annotate({ description: 'Request schema for managing Box Hub items.' })

export type HubItemsManageRequest = Schema.Schema.Type<typeof HubItemsManageRequestSchema>

export const HubItemsManageResponseSchema = Schema.Struct({
  operations: Schema.Array(HubItemOperationResultSchema).annotate({
    description: 'List of operations performed on Box Hub items.',
  }),
}).annotate({
  description: 'Response schema for the status of Box Hub items management operations.',
})

export type HubItemsManageResponse = Schema.Schema.Type<typeof HubItemsManageResponseSchema>

export const HubsSchema = Schema.Struct({
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(HubSchema).annotate({ description: 'A list of hubs.' }),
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
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the next page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
      }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination.',
  }).fields,
}).annotate({ description: 'A paginated list of hubs.' })

export type Hubs = Schema.Schema.Type<typeof HubsSchema>

export const HubUpdateRequestSchema = Schema.Struct({
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description:
        'Title of the Box Hub. It cannot be empty and should be less than 50 characters.',
      jsonSchemaExamples: ['Hub Title'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the Box Hub.',
      jsonSchemaExamples: ['This is a description of the Box Hub.'],
    }),
  ),
  is_ai_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if AI features are enabled for the Box Hub.',
      jsonSchemaExamples: [true],
    }),
  ),
  is_collaboration_restricted_to_enterprise: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if collaboration is restricted to the enterprise.',
      jsonSchemaExamples: [true],
    }),
  ),
  can_non_owners_invite: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if non-owners can invite others to the Box Hub.',
      jsonSchemaExamples: [true],
    }),
  ),
  can_shared_link_be_created: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if a shared link can be created for the Box Hub.',
      jsonSchemaExamples: [true],
    }),
  ),
  can_public_shared_link_be_created: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if a public shared link can be created for the Box Hub.',
      jsonSchemaExamples: [true],
    }),
  ),
  copy_hub_access: Schema.optionalKey(
    Schema.Literals(['all', 'company', 'none']).annotate({
      description:
        'Specifies who is allowed to copy the Box Hub.\n\n* `all` - Any user with access to the Hub can copy it.\n* `company` - Only users within the same enterprise as the Hub can copy it.\n* `none` - No one can copy the Hub.',
      jsonSchemaExamples: ['company'],
    }),
  ),
}).annotate({ description: 'Request schema for updating an existing Box Hub.' })

export type HubUpdateRequest = Schema.Schema.Type<typeof HubUpdateRequestSchema>

export const ShieldListContentCountrySchema = Schema.Struct({
  type: Schema.Literal('country').annotate({
    description: 'The type of content in the shield list.',
    jsonSchemaExamples: ['country'],
  }),
  country_codes: Schema.Array(Schema.String)
    .check(Schema.isUnique())
    .annotate({ description: 'List of country codes values.', jsonSchemaExamples: [['US', 'PL']] }),
}).annotate({
  description: 'Representation of content of a Shield List that contains countries data.',
})

export type ShieldListContentCountry = Schema.Schema.Type<typeof ShieldListContentCountrySchema>

export const ShieldListContentDomainSchema = Schema.Struct({
  type: Schema.Literal('domain').annotate({
    description: 'The type of content in the shield list.',
    jsonSchemaExamples: ['domain'],
  }),
  domains: Schema.Array(Schema.String)
    .check(Schema.isUnique())
    .annotate({ description: 'List of domain.', jsonSchemaExamples: [['box.com', 'example.com']] }),
}).annotate({
  description: 'Representation of content of a Shield List that contains domains data.',
})

export type ShieldListContentDomain = Schema.Schema.Type<typeof ShieldListContentDomainSchema>

export const ShieldListContentEmailSchema = Schema.Struct({
  type: Schema.Literal('email').annotate({
    description: 'The type of content in the shield list.',
    jsonSchemaExamples: ['email'],
  }),
  email_addresses: Schema.Array(Schema.String)
    .check(Schema.isUnique())
    .annotate({
      description: 'List of emails.',
      jsonSchemaExamples: [['example1@box.com', 'example2@gmail.com']],
    }),
}).annotate({
  description: 'Representation of content of a Shield List that contains email addresses data.',
})

export type ShieldListContentEmail = Schema.Schema.Type<typeof ShieldListContentEmailSchema>

export const ShieldListContentIpSchema = Schema.Struct({
  type: Schema.Literal('ip').annotate({
    description: 'The type of content in the shield list.',
    jsonSchemaExamples: ['ip'],
  }),
  ip_addresses: Schema.Array(Schema.String)
    .check(Schema.isUnique())
    .annotate({
      description: 'List of ip addresses and CIDRs.',
      jsonSchemaExamples: [['127.0.0.1', '80.12.12.12/24']],
    }),
}).annotate({
  description: 'Representation of content of a Shield List that contains ip addresses data.',
})

export type ShieldListContentIp = Schema.Schema.Type<typeof ShieldListContentIpSchema>

export const ShieldListContentIntegrationSchema = Schema.Struct({
  type: Schema.Literal('integration').annotate({
    description: 'The type of content in the shield list.',
    jsonSchemaExamples: ['integration'],
  }),
  integrations: Schema.Array(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The ID of the integration.',
          jsonSchemaExamples: ['505e40b5-5d04-446a-9268-72a0ccc13669'],
        }),
      ),
    }),
  )
    .check(Schema.isUnique())
    .annotate({ description: 'List of integration.' }),
}).annotate({
  description: 'Representation of content of a Shield List that contains integrations data.',
})

export type ShieldListContentIntegration = Schema.Schema.Type<
  typeof ShieldListContentIntegrationSchema
>

export const ShieldListContentSchema = Schema.Union([
  ShieldListContentCountrySchema,
  ShieldListContentDomainSchema,
  ShieldListContentEmailSchema,
  ShieldListContentIpSchema,
  ShieldListContentIntegrationSchema,
]).annotate({ description: 'Representation of content of a Shield List.' })

export type ShieldListContent = Schema.Schema.Type<typeof ShieldListContentSchema>

export const ShieldListSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the shield list.',
    jsonSchemaExamples: ['90fb0e17-c332-40ed-b4f9-fa8908fbbb24'],
  }),
  type: Schema.String.annotate({
    description: 'Type of the object.',
    jsonSchemaExamples: ['shield_list'],
  }),
  name: Schema.String.annotate({
    description: 'Name of the shield list.',
    jsonSchemaExamples: ['Shield List Name'],
  }),
  enterprise: (() => {
    const M0 = EnterpriseReferenceSchema
    const M1 = Schema.Unknown.annotate({
      description: 'Enterprise for which this list belongs to.',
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
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of Shield List.',
      jsonSchemaExamples: ['A list of things that are shielded'],
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'ISO date time string when this shield list object was created.',
    jsonSchemaExamples: ['2025-01-13T15:31:01.896Z'],
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'ISO date time string when this shield list object was updated.',
    jsonSchemaExamples: ['2025-01-13T15:31:01.896Z'],
  }),
  content: (() => {
    const M0 = ShieldListContentSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'Specifies the type of elements in this Shield List and includes the elements themselves.',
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
}).annotate({ description: 'A standard representation of a Shield List.' })

export type ShieldList = Schema.Schema.Type<typeof ShieldListSchema>

export const ShieldListMiniSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique global identifier for this list.',
    jsonSchemaExamples: ['12345678-1234-1234-1234-123456789012'],
  }),
  type: Schema.Literal('shield_list').annotate({
    description: 'The type of object.',
    jsonSchemaExamples: ['shield_list'],
  }),
  name: Schema.String.annotate({
    description: 'Name of Shield List.',
    jsonSchemaExamples: ['My Shield List'],
  }),
  content: Schema.Struct({
    type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The type of content in the shield list.',
        jsonSchemaExamples: ['country_code'],
      }),
    ),
  }),
}).annotate({ description: 'A mini representation of a Shield List.' })

export type ShieldListMini = Schema.Schema.Type<typeof ShieldListMiniSchema>

export const ShieldListContentRequestSchema = Schema.Union([
  ShieldListContentCountrySchema,
  ShieldListContentDomainSchema,
  ShieldListContentEmailSchema,
  ShieldListContentIpSchema,
]).annotate({ description: 'Representation of content of a Shield List.' })

export type ShieldListContentRequest = Schema.Schema.Type<typeof ShieldListContentRequestSchema>

export const ShieldListsSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(ShieldListMiniSchema).annotate({ description: 'A list of shield list objects.' }),
  ),
}).annotate({ description: 'List of Shield List objects.' })

export type ShieldLists = Schema.Schema.Type<typeof ShieldListsSchema>

export const ShieldListsCreateSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the shield list.',
    jsonSchemaExamples: ['My Shield List'],
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of Shield List.',
      jsonSchemaExamples: ['A list of things that are shielded'],
    }),
  ),
  content: (() => {
    const M0 = ShieldListContentRequestSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'Specifies the type of elements in this Shield List and includes the elements themselves.\nIt is not possible to update Integration Shield Lists by Public API.',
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
}).annotate({ description: 'The schema for Shield List create request.' })

export type ShieldListsCreate = Schema.Schema.Type<typeof ShieldListsCreateSchema>

export const ShieldListsUpdateSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the shield list.',
    jsonSchemaExamples: ['My Shield List'],
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of Shield List.',
      jsonSchemaExamples: ['A list of things that are shielded'],
    }),
  ),
  content: (() => {
    const M0 = ShieldListContentRequestSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'Specifies the type of elements in this Shield List and includes the elements themselves.\nIt is not possible to update Integration Shield Lists by Public API.',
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
}).annotate({ description: 'The schema for Shield List update request.' })

export type ShieldListsUpdate = Schema.Schema.Type<typeof ShieldListsUpdateSchema>

export const BoxVersionHeaderParamsSchema = Schema.Literal('2025.0')

export const OAuth2SecuritySecurityScheme = {
  type: 'oauth2',
  description: 'The access token received from the authorization server in the OAuth 2.0 flow.',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://account.box.com/api/oauth2/authorize',
      tokenUrl: 'https://api.box.com/oauth2/token',
      scopes: {
        root_readonly: 'Read all files and folders stored in Box',
        root_readwrite: 'Read and write all files and folders stored in Box',
        manage_app_users: 'Provision and manage app users',
        manage_managed_users: 'Provision and manage managed users',
        manage_groups: "Manage an enterprise's groups",
        manage_webhook: 'Create webhooks programmatically through the API',
        manage_enterprise_properties: 'Manage enterprise properties',
        manage_data_retention: 'Manage data retention polices',
        manage_legal_hold: 'Manage Legal Holds',
      },
    },
  },
}

export const getDocgenTemplatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      marker: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  response: Schema.toStandardSchemaV1(DocGenTemplatesSchema),
})

export const postDocgenTemplatesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  json: Schema.toStandardSchemaV1(DocGenTemplateCreateRequestSchema),
  response: Schema.toStandardSchemaV1(DocGenTemplateBaseSchema),
})

export const getDocgenTemplatesTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  response: Schema.toStandardSchemaV1(DocGenTemplateSchema),
})

export const deleteDocgenTemplatesTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
})

export const getDocgenTemplatesTemplateIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      template_version_id: Schema.optionalKey(Schema.String),
      marker: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  response: Schema.toStandardSchemaV1(
    Schema.Union([DocGenTagsSchema, DocGenTagsProcessingMessageSchema]),
  ),
})

export const getDocgenJobsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  response: Schema.toStandardSchemaV1(DocGenJobSchema),
})

export const getDocgenJobsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      marker: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  response: Schema.toStandardSchemaV1(DocGenJobsFullSchema),
})

export const getDocgenTemplateJobsTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      marker: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  response: Schema.toStandardSchemaV1(DocGenJobsSchema),
})

export const getDocgenBatchJobsBatchIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ batch_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      marker: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  response: Schema.toStandardSchemaV1(DocGenJobsSchema),
})

export const postDocgenBatchesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  json: Schema.toStandardSchemaV1(DocGenBatchCreateRequestSchema),
  response: Schema.toStandardSchemaV1(DocGenBatchBaseSchema),
})

export const getEnterpriseConfigurationsEnterpriseIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ enterprise_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      categories: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  response: Schema.toStandardSchemaV1(EnterpriseConfigurationSchema),
})

export const getHubsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(Schema.String),
      scope: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('relevance'))),
      direction: Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
      marker: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  response: Schema.toStandardSchemaV1(HubsSchema),
})

export const postHubsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  json: Schema.toStandardSchemaV1(HubCreateRequestSchema),
  response: Schema.toStandardSchemaV1(HubSchema),
})

export const getHubsHubIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ hub_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  response: Schema.toStandardSchemaV1(HubSchema),
})

export const putHubsHubIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ hub_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  json: Schema.toStandardSchemaV1(HubUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(HubSchema),
})

export const deleteHubsHubIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ hub_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
})

export const postHubsHubIdCopyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ hub_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  json: Schema.toStandardSchemaV1(HubCopyRequestSchema),
  response: Schema.toStandardSchemaV1(HubSchema),
})

export const postHubsHubIdManageItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ hub_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  json: Schema.toStandardSchemaV1(HubItemsManageRequestSchema),
  response: Schema.toStandardSchemaV1(HubItemsManageResponseSchema),
})

export const getEnterpriseHubsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(Schema.String),
      sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('relevance'))),
      direction: Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
      marker: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  response: Schema.toStandardSchemaV1(HubsSchema),
})

export const getHubCollaborationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      hub_id: Schema.String,
      marker: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  response: Schema.toStandardSchemaV1(HubCollaborationsSchema),
})

export const postHubCollaborationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  json: Schema.toStandardSchemaV1(HubCollaborationCreateRequestSchema),
  response: Schema.toStandardSchemaV1(HubCollaborationSchema),
})

export const getHubCollaborationsHubCollaborationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ hub_collaboration_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  response: Schema.toStandardSchemaV1(HubCollaborationSchema),
})

export const putHubCollaborationsHubCollaborationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ hub_collaboration_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  json: Schema.toStandardSchemaV1(HubCollaborationUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(HubCollaborationSchema),
})

export const deleteHubCollaborationsHubCollaborationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ hub_collaboration_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
})

export const getHubItemsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      hub_id: Schema.String,
      parent_id: Schema.optionalKey(Schema.String),
      marker: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  response: Schema.toStandardSchemaV1(HubItemsSchema),
})

export const getHubDocumentPagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      hub_id: Schema.String,
      marker: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  response: Schema.toStandardSchemaV1(HubDocumentPagesSchema),
})

export const getHubDocumentBlocksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      hub_id: Schema.String,
      page_id: Schema.String,
      marker: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  response: Schema.toStandardSchemaV1(HubDocumentBlocksSchema),
})

export const getShieldListsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  response: Schema.toStandardSchemaV1(ShieldListsSchema),
})

export const postShieldListsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  json: Schema.toStandardSchemaV1(ShieldListsCreateSchema),
  response: Schema.toStandardSchemaV1(ShieldListSchema),
})

export const getShieldListsShieldListIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shield_list_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  response: Schema.toStandardSchemaV1(ShieldListSchema),
})

export const putShieldListsShieldListIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shield_list_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  json: Schema.toStandardSchemaV1(ShieldListsUpdateSchema),
  response: Schema.toStandardSchemaV1(ShieldListSchema),
})

export const deleteShieldListsShieldListIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shield_list_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
})

export const getArchivesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
      marker: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  response: Schema.toStandardSchemaV1(ArchivesSchema),
})

export const postArchivesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({
        description: 'The name of the archive.',
        jsonSchemaExamples: ['Some Archive'],
      }),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The description of the archive.',
          jsonSchemaExamples: ['This is an archive for important documents.'],
        }),
      ),
      storage_policy_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The ID of the storage policy that the archive is assigned to.',
          jsonSchemaExamples: ['100001'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ArchiveSchema),
})

export const putArchivesArchiveIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ archive_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the archive.',
          jsonSchemaExamples: ['Some Archive'],
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The description of the archive.',
          jsonSchemaExamples: ['This is an archive for important documents.'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ArchiveSchema),
})

export const deleteArchivesArchiveIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ archive_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
})

export const postExternalUsersSubmitDeleteJobHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  json: Schema.toStandardSchemaV1(ExternalUsersSubmitDeleteJobRequestSchema),
  response: Schema.toStandardSchemaV1(ExternalUsersSubmitDeleteJobResponseSchema),
})
