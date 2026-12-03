import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ActionResponseSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp indicating when the action was completed.',
    jsonSchemaExamples: [null],
  }),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp indicating when the action was requested.',
      jsonSchemaExamples: [null],
    }),
  ),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp indicating when the action was started.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      'The current status of the action, with possible values: CANCELED, COMPLETE, PENDING, PROCESSING.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ActionResponse = Schema.Schema.Type<typeof ActionResponseSchema>

export const AssetFileMetadataSchema = Schema.Struct({
  archivedAt: Schema.optionalKey(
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
        description: 'Timestamp of when the object was archived (deleted).',
        jsonSchemaExamples: [null],
      }),
  ),
  children: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'If the object is a folder, contains the filenames of the files within the folder.',
      jsonSchemaExamples: [null],
    }),
  ),
  createdAt: Schema.Union([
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
      description: 'Timestamp of when the object was first created.',
      jsonSchemaExamples: [null],
    }),
  folder: Schema.Boolean.annotate({
    description: 'Determines whether or not this path points to a folder.',
    jsonSchemaExamples: [null],
  }),
  hash: Schema.optionalKey(
    Schema.String.annotate({
      description: "A unique identifier for the file's content, used to verify data integrity.",
      jsonSchemaExamples: [null],
    }),
  ),
  id: Schema.String.annotate({
    description: 'The path of the file in the CMS Developer File System.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'The name of the file.',
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.Union([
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
      description: 'Timestamp of when the object was last updated.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type AssetFileMetadata = Schema.Schema.Type<typeof AssetFileMetadataSchema>

export const ErrorDetailSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code associated with the error detail',
      jsonSchemaExamples: [null],
    }),
  ),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{missingScopes=[scope1, scope2]}'],
    }),
  ),
  in: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the field or parameter in which the error was found.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  jsonSchemaExamples: [null],
})

export type ErrorDetail = Schema.Schema.Type<typeof ErrorDetailSchema>

export const ErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The error category',
    jsonSchemaExamples: [null],
  }),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
    }),
  ),
  correlationId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for the request. Include this value with any error reports or support tickets',
    jsonSchemaExamples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorDetailSchema).annotate({
      description: 'further information about the error',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: ['An error occurred'],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  jsonSchemaExamples: [
    {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
  ],
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const FileExtractRequestSchema = Schema.Struct({
  path: Schema.String.annotate({
    description: 'The file system location where the zip file is to be extracted.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type FileExtractRequest = Schema.Schema.Type<typeof FileExtractRequestSchema>

export const TaskLocatorSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for the task.',
    jsonSchemaExamples: [null],
  }),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type TaskLocator = Schema.Schema.Type<typeof TaskLocatorSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'cms.source_code.read': '',
        'cms.source_code.write': '',
        content: '',
        marketplace_validation: '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'cms.source_code.read': { developer: true },
    'cms.source_code.write': { developer: true },
    content: { portal: ['public', 'private'], developer: false },
    marketplace_validation: { developer: true },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const postCmsSourceCode202609ExtractAsyncHandler = defineHandler({
  json: Schema.toStandardSchemaV1(FileExtractRequestSchema),
  response: Schema.toStandardSchemaV1(TaskLocatorSchema),
})

export const getCmsSourceCode202609ExtractAsyncTasksTaskIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      taskId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActionResponseSchema),
})

export const getCmsSourceCode202609EnvironmentContentPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      path: Schema.String.check(Schema.isPattern(/.+/)).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
})

export const putCmsSourceCode202609EnvironmentContentPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      path: Schema.String.check(Schema.isPattern(/.+/)).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.optionalKey(Schema.instanceOf(File).annotate({ jsonSchemaExamples: [null] })),
    }).annotate({ jsonSchemaExamples: [null] }),
  ),
  response: Schema.toStandardSchemaV1(AssetFileMetadataSchema),
})

export const postCmsSourceCode202609EnvironmentContentPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      path: Schema.String.check(Schema.isPattern(/.+/)).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.optionalKey(Schema.instanceOf(File).annotate({ jsonSchemaExamples: [null] })),
    }).annotate({ jsonSchemaExamples: [null] }),
  ),
  response: Schema.toStandardSchemaV1(AssetFileMetadataSchema),
})

export const deleteCmsSourceCode202609EnvironmentContentPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      path: Schema.String.check(Schema.isPattern(/.+/)).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
})

export const getCmsSourceCode202609EnvironmentMetadataPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      path: Schema.String.check(Schema.isPattern(/.+/)).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      properties: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(AssetFileMetadataSchema),
})

export const postCmsSourceCode202609EnvironmentValidatePathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.String.check(Schema.isPattern(/.+/)).annotate({
        jsonSchemaExamples: [null],
      }),
      path: Schema.String.check(Schema.isPattern(/.+/)).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.optionalKey(Schema.instanceOf(File).annotate({ jsonSchemaExamples: [null] })),
    }).annotate({ jsonSchemaExamples: [null] }),
  ),
})
