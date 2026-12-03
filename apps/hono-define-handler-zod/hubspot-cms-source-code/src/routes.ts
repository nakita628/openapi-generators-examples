import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ActionResponseSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp indicating when the action was completed.',
        examples: [null],
      }),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp indicating when the action was requested.',
        examples: [null],
      })
      .exactOptional(),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp indicating when the action was started.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          'The current status of the action, with possible values: CANCELED, COMPLETE, PENDING, PROCESSING.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ActionResponse = z.infer<typeof ActionResponseSchema>

export const AssetFileMetadataSchema = z
  .object({
    archivedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Timestamp of when the object was archived (deleted).',
        examples: [null],
      })
      .exactOptional(),
    children: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'If the object is a folder, contains the filenames of the files within the folder.',
        examples: [null],
      })
      .exactOptional(),
    createdAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Timestamp of when the object was first created.', examples: [null] }),
    folder: z
      .boolean()
      .meta({
        description: 'Determines whether or not this path points to a folder.',
        examples: [null],
      }),
    hash: z
      .string()
      .meta({
        description: "A unique identifier for the file's content, used to verify data integrity.",
        examples: [null],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The path of the file in the CMS Developer File System.',
        examples: [null],
      }),
    name: z.string().meta({ description: 'The name of the file.', examples: [null] }),
    updatedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Timestamp of when the object was last updated.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type AssetFileMetadata = z.infer<typeof AssetFileMetadataSchema>

export const ErrorDetailSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'The status code associated with the error detail', examples: [null] })
      .exactOptional(),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    in: z
      .string()
      .meta({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: [null],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const ErrorSchema = z
  .object({
    category: z.string().meta({ description: 'The error category', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the request. Include this value with any error reports or support tickets',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({ description: 'further information about the error', examples: [null] })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: ['An error occurred'],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  })

export type Error = z.infer<typeof ErrorSchema>

export const FileExtractRequestSchema = z
  .object({
    path: z
      .string()
      .meta({
        description: 'The file system location where the zip file is to be extracted.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type FileExtractRequest = z.infer<typeof FileExtractRequestSchema>

export const TaskLocatorSchema = z
  .object({
    id: z.string().meta({ description: 'The unique identifier for the task.', examples: [null] }),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type TaskLocator = z.infer<typeof TaskLocatorSchema>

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
  json: FileExtractRequestSchema,
  response: TaskLocatorSchema,
})

export const getCmsSourceCode202609ExtractAsyncTasksTaskIdStatusHandler = defineHandler({
  param: z.object({
    taskId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
  response: ActionResponseSchema,
})

export const getCmsSourceCode202609EnvironmentContentPathHandler = defineHandler({
  param: z.object({
    environment: z.string().meta({ examples: [null] }),
    path: z
      .string()
      .regex(/.+/)
      .meta({ examples: [null] }),
  }),
})

export const putCmsSourceCode202609EnvironmentContentPathHandler = defineHandler({
  param: z.object({
    environment: z.string().meta({ examples: [null] }),
    path: z
      .string()
      .regex(/.+/)
      .meta({ examples: [null] }),
  }),
  form: z
    .object({
      file: z
        .file()
        .meta({ examples: [null] })
        .exactOptional(),
    })
    .meta({ examples: [null] }),
  response: AssetFileMetadataSchema,
})

export const postCmsSourceCode202609EnvironmentContentPathHandler = defineHandler({
  param: z.object({
    environment: z.string().meta({ examples: [null] }),
    path: z
      .string()
      .regex(/.+/)
      .meta({ examples: [null] }),
  }),
  form: z
    .object({
      file: z
        .file()
        .meta({ examples: [null] })
        .exactOptional(),
    })
    .meta({ examples: [null] }),
  response: AssetFileMetadataSchema,
})

export const deleteCmsSourceCode202609EnvironmentContentPathHandler = defineHandler({
  param: z.object({
    environment: z.string().meta({ examples: [null] }),
    path: z
      .string()
      .regex(/.+/)
      .meta({ examples: [null] }),
  }),
})

export const getCmsSourceCode202609EnvironmentMetadataPathHandler = defineHandler({
  param: z.object({
    environment: z.string().meta({ examples: [null] }),
    path: z
      .string()
      .regex(/.+/)
      .meta({ examples: [null] }),
  }),
  query: z.object({
    properties: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: AssetFileMetadataSchema,
})

export const postCmsSourceCode202609EnvironmentValidatePathHandler = defineHandler({
  param: z.object({
    environment: z
      .string()
      .regex(/.+/)
      .meta({ examples: [null] }),
    path: z
      .string()
      .regex(/.+/)
      .meta({ examples: [null] }),
  }),
  form: z
    .object({
      file: z
        .file()
        .meta({ examples: [null] })
        .exactOptional(),
    })
    .meta({ examples: [null] }),
})
