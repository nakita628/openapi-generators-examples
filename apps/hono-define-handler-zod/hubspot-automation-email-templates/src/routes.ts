import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const NextPageSchema = z
  .object({
    after: z
      .string()
      .meta({
        description:
          'A string that serves as the paging cursor token, indicating the position after the last successfully read resource.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'A string representing the URL link to the next page of results.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  })

export type NextPage = z.infer<typeof NextPageSchema>

export const ForwardPagingSchema = z
  .object({ next: NextPageSchema.exactOptional() })
  .meta({
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
    examples: [null],
  })

export type ForwardPaging = z.infer<typeof ForwardPagingSchema>

export const PublicFolderSchema = z
  .object({
    createdAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The timestamp indicating when the folder was created, represented as an integer in int64 format.',
        examples: [null],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the folder, represented as a string.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({ description: 'The name of the folder, represented as a string.', examples: [null] })
      .exactOptional(),
    updatedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The timestamp indicating when the folder was last updated, represented as an integer in int64 format.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicFolder = z.infer<typeof PublicFolderSchema>

export const CollectionResponsePublicFolderForwardPagingSchema = z
  .object({
    paging: ForwardPagingSchema.exactOptional(),
    results: z
      .array(PublicFolderSchema)
      .meta({
        description:
          'An array of PublicFolder objects, each representing a folder containing email templates.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponsePublicFolderForwardPaging = z.infer<
  typeof CollectionResponsePublicFolderForwardPagingSchema
>

export const PublicTemplateSchema = z
  .object({
    body: z
      .string()
      .meta({
        description: 'The content of the email template, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    createdAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The timestamp indicating when the email template was created, represented as an integer in int64 format.',
        examples: [null],
      })
      .exactOptional(),
    folderId: z
      .string()
      .meta({
        description:
          'The identifier of the folder where the email template is stored, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the email template, represented as a string.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({
        description: 'The name of the email template, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    ownerId: z
      .string()
      .meta({
        description: 'The identifier of the owner of the email template, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    subject: z
      .string()
      .meta({
        description: 'The subject line of the email template, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    updatedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The timestamp indicating when the email template was last updated, represented as an integer in int64 format.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicTemplate = z.infer<typeof PublicTemplateSchema>

export const CollectionResponsePublicTemplateForwardPagingSchema = z
  .object({
    paging: ForwardPagingSchema.exactOptional(),
    results: z
      .array(PublicTemplateSchema)
      .meta({
        description:
          'An array of public templates. Each item in the array is an object representing a template with properties such as id, name, subject, body, folderId, ownerId, createdAt, and updatedAt.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponsePublicTemplateForwardPaging = z.infer<
  typeof CollectionResponsePublicTemplateForwardPagingSchema
>

export const ErrorDetailSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'The status code associated with the error detail.', examples: [null] })
      .exactOptional(),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'Context about the error condition, represented as an object where each key is a context name and the value is an array of strings providing additional details.',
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
          'A human readable message describing the error along with remediation steps where appropriate. This is a required field.',
        examples: [null],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error.',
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
    category: z
      .string()
      .meta({ description: 'The error category, represented as a string.', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'An object providing context about the error condition, with additional properties as arrays of strings.',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the request, formatted as a UUID. Include this value with any error reports or support tickets.',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({
        description:
          'An array providing further information about the error, with each item being an ErrorDetail object.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps, represented as an object with string properties.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
        examples: ['An error occurred'],
      }),
    subCategory: z
      .string()
      .meta({
        description:
          'A specific category that contains more specific detail about the error, represented as a string.',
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

export const PublicTemplateInputSchema = z
  .object({
    body: z
      .string()
      .meta({
        description:
          'The main content of the email template. This is a required field and must be a string.',
        examples: [null],
      }),
    folderId: z
      .string()
      .meta({
        description:
          'The identifier of the folder in which the template is stored. This is an optional field and must be a string if provided.',
        examples: [null],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the email template. This is a required field and must be a string.',
        examples: [null],
      }),
    subject: z
      .string()
      .meta({
        description:
          'The subject line of the email template. This is an optional field and must be a string if provided.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicTemplateInput = z.infer<typeof PublicTemplateInputSchema>

export const PublicTemplateUpdateSchema = z
  .object({
    body: z
      .string()
      .meta({
        description: 'An object representing the body content of the email template.',
        examples: [null],
      })
      .exactOptional(),
    folderId: z
      .string()
      .meta({
        description:
          'An object representing the identifier of the folder where the email template is stored.',
        examples: [null],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'An object representing the name of the email template.',
        examples: [null],
      })
      .exactOptional(),
    subject: z
      .string()
      .meta({
        description: 'An object representing the subject line of the email template.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicTemplateUpdate = z.infer<typeof PublicTemplateUpdateSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: { 'automation.email_templates.read': '', 'automation.email_templates.write': '' },
    },
  },
  'x-hubspot-app-availability': {
    'automation.email_templates.read': { user: ['public', 'private'], developer: false },
    'automation.email_templates.write': { user: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getAutomationEmailTemplates202609Handler = defineHandler({
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponsePublicTemplateForwardPagingSchema,
})

export const postAutomationEmailTemplates202609Handler = defineHandler({
  json: PublicTemplateInputSchema,
  response: PublicTemplateSchema,
})

export const getAutomationEmailTemplates202609FoldersHandler = defineHandler({
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponsePublicFolderForwardPagingSchema,
})

export const getAutomationEmailTemplates202609TemplateIdHandler = defineHandler({
  param: z.object({
    templateId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
  response: PublicTemplateSchema,
})

export const patchAutomationEmailTemplates202609TemplateIdHandler = defineHandler({
  param: z.object({
    templateId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
  json: PublicTemplateUpdateSchema,
  response: PublicTemplateSchema,
})
