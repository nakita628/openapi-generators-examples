import { defineHandler } from 'hono/factory'
import * as z from 'zod'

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

export const PaymentAccountViewSchema = z
  .object({
    canPayout: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the account is capable of making payouts.',
        examples: [null],
      }),
    canTransact: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether the account is capable of processing transactions.',
        examples: [null],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the payment account was created, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    eligibleProcessorTypes: z
      .array(z.enum(['NOT_ENROLLED', 'HS_PAYMENTS', 'BYO_STRIPE']).meta({ examples: [null] }))
      .meta({
        description:
          "An array of processor types that the account is eligible to use. Valid values include 'HS_PAYMENTS', and 'BYO_STRIPE'.",
        examples: [null],
      }),
    enrollmentState: z
      .enum([
        'ACTIVE',
        'DISCONNECTED',
        'IN_PROGRESS',
        'IN_UNDERWRITING',
        'NOT_STARTED',
        'OPTED_OUT',
        'REJECTED',
        'SUSPENDED',
      ])
      .meta({
        description:
          "The current enrollment state of the payment account. Valid values include 'NOT_STARTED', 'IN_PROGRESS', 'IN_UNDERWRITING', 'ACTIVE', 'SUSPENDED', 'REJECTED', 'OPTED_OUT', and 'DISCONNECTED'.",
        examples: [null],
      }),
    hasTransacted: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the account has ever processed a transaction.',
        examples: [null],
      }),
    id: z.string().meta({ description: 'The portalId for the payment account.', examples: [null] }),
    lastTransactedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time of the last transaction made with this account, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    processorType: z
      .enum(['BYO_STRIPE', 'HS_PAYMENTS', 'NOT_ENROLLED'])
      .meta({
        description:
          "The type of payment processor associated with the account. Valid values include 'NOT_ENROLLED', 'HS_PAYMENTS', and 'BYO_STRIPE'.",
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the payment account was last updated, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PaymentAccountView = z.infer<typeof PaymentAccountViewSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: { 'commerce.payment_accounts.read': '', 'cpq.quotes.write': '' },
    },
  },
  'x-hubspot-app-availability': {
    'commerce.payment_accounts.read': { portal: ['public'], user: ['public'], developer: false },
    'cpq.quotes.write': { portal: ['public'], user: ['public'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getCommercePaymentAccounts202609StatusHandler = defineHandler({
  response: PaymentAccountViewSchema,
})
