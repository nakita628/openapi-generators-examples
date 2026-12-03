import { t } from 'elysia'

export const ErrorDetailSchema = t.Object(
  {
    code: t.Optional(
      t.String({ example: null, description: 'The status code associated with the error detail' }),
    ),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    in: t.Optional(
      t.String({
        example: null,
        description: 'The name of the field or parameter in which the error was found.',
      }),
    ),
    message: t.String({
      example: null,
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: null,
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  },
)

export const ErrorSchema = t.Object(
  {
    category: t.String({ example: null, description: 'The error category' }),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    correlationId: t.String({
      format: 'uuid',
      example: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
    }),
    errors: t.Optional(
      t.Array(ErrorDetailSchema, {
        example: null,
        description: 'further information about the error',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      }),
    ),
    message: t.String({
      example: 'An error occurred',
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  },
)

export const PaymentAccountViewSchema = t.Object(
  {
    canPayout: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the account is capable of making payouts.',
    }),
    canTransact: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether the account is capable of processing transactions.',
    }),
    createdAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the payment account was created, in ISO 8601 format.',
      }),
    ),
    eligibleProcessorTypes: t.Array(
      t.UnionEnum(['NOT_ENROLLED', 'HS_PAYMENTS', 'BYO_STRIPE'], {
        example: null,
        default: undefined,
      }),
      {
        example: null,
        description:
          "An array of processor types that the account is eligible to use. Valid values include 'HS_PAYMENTS', and 'BYO_STRIPE'.",
      },
    ),
    enrollmentState: t.UnionEnum(
      [
        'ACTIVE',
        'DISCONNECTED',
        'IN_PROGRESS',
        'IN_UNDERWRITING',
        'NOT_STARTED',
        'OPTED_OUT',
        'REJECTED',
        'SUSPENDED',
      ],
      {
        example: null,
        description:
          "The current enrollment state of the payment account. Valid values include 'NOT_STARTED', 'IN_PROGRESS', 'IN_UNDERWRITING', 'ACTIVE', 'SUSPENDED', 'REJECTED', 'OPTED_OUT', and 'DISCONNECTED'.",
        default: undefined,
      },
    ),
    hasTransacted: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the account has ever processed a transaction.',
    }),
    id: t.String({ example: null, description: 'The portalId for the payment account.' }),
    lastTransactedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The date and time of the last transaction made with this account, in ISO 8601 format.',
      }),
    ),
    processorType: t.UnionEnum(['BYO_STRIPE', 'HS_PAYMENTS', 'NOT_ENROLLED'], {
      example: null,
      description:
        "The type of payment processor associated with the account. Valid values include 'NOT_ENROLLED', 'HS_PAYMENTS', and 'BYO_STRIPE'.",
      default: undefined,
    }),
    updatedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The date and time when the payment account was last updated, in ISO 8601 format.',
      }),
    ),
  },
  { example: null },
)
