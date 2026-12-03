import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const NextPageSchema = z
  .object({
    after: z
      .string()
      .meta({
        description:
          'A string token used as a cursor for pagination, indicating the position after the last item on the current page.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'A string containing the URL link to the next page of results.',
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

export const PublicTeamSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the team, represented as a string.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({ description: 'The name of the team, represented as a string.', examples: [null] }),
    primary: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether this team is the primary team.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicTeam = z.infer<typeof PublicTeamSchema>

export const PublicOwnerSchema = z
  .object({
    archived: z
      .boolean()
      .meta({ description: 'Indicates whether the owner is archived.', examples: [null] }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the owner was created.', examples: [null] }),
    email: z
      .string()
      .meta({ description: 'The email address of the owner.', examples: [null] })
      .exactOptional(),
    firstName: z
      .string()
      .meta({ description: 'The first name of the owner.', examples: [null] })
      .exactOptional(),
    id: z.string().meta({ description: 'The unique identifier of the owner.', examples: [null] }),
    lastName: z
      .string()
      .meta({ description: 'The last name of the owner.', examples: [null] })
      .exactOptional(),
    teams: z
      .array(PublicTeamSchema)
      .meta({
        description:
          'An array of teams associated with the owner, where each team is represented by a PublicTeam object.',
        examples: [null],
      })
      .exactOptional(),
    type: z
      .enum(['PERSON', 'QUEUE'])
      .meta({
        description: 'The type of the owner, which can be either PERSON or QUEUE.',
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the owner was last updated.',
        examples: [null],
      }),
    userId: z
      .int32()
      .meta({ description: 'The user ID of the owner.', examples: [null] })
      .exactOptional(),
    userIdIncludingInactive: z
      .int32()
      .meta({
        description: 'The user ID of the owner, including inactive users.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicOwner = z.infer<typeof PublicOwnerSchema>

export const CollectionResponsePublicOwnerForwardPagingSchema = z
  .object({
    paging: ForwardPagingSchema.exactOptional(),
    results: z
      .array(PublicOwnerSchema)
      .meta({
        description:
          'An array of PublicOwner objects, each representing an individual owner with their specific details.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponsePublicOwnerForwardPaging = z.infer<
  typeof CollectionResponsePublicOwnerForwardPagingSchema
>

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

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        automation: '',
        'crm.objects.owners.read': '',
        'crm.pipelines.approval.read': '',
        'crm.pipelines.governance.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    automation: { portal: ['public', 'private'], developer: false },
    'crm.objects.owners.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.pipelines.approval.read': { portal: ['public', 'private'], developer: false },
    'crm.pipelines.governance.write': { portal: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getCrmOwners202609Handler = defineHandler({
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    archived: z
      .stringbool()
      .default(false)
      .meta({ examples: [null] })
      .exactOptional(),
    email: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponsePublicOwnerForwardPagingSchema,
})

export const getCrmOwners202609OwnerIdHandler = defineHandler({
  param: z.object({
    ownerId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
  query: z.object({
    archived: z
      .stringbool()
      .default(false)
      .meta({ examples: [null] })
      .exactOptional(),
    idProperty: z
      .enum(['id', 'userId'])
      .default('id')
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: PublicOwnerSchema,
})
