import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AccountHolderSchema,
  AccountHolderInfoSchema,
  AccountHolderUpdateRequestSchema,
  GetTaxFormResponseSchema,
  PaginatedBalanceAccountsResponseSchema,
  RestServiceErrorSchema,
  TransactionRulesResponseSchema,
  TaxFormSummaryResponseSchema,
} from '../components'

export const accountHoldersHandler = new Hono()
  .post(
    '/accountHolders',
    describeRoute({
      tags: ['Account holders'],
      summary: 'Create an account holder',
      description:
        'Creates an account holder linked to a [legal entity](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities).\n\n',
      operationId: 'post-accountHolders',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(AccountHolderSchema),
              examples: {
                createAccountHolder: {
                  $ref: '#/components/examples/post-accountHolders-createAccountHolder-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('json', AccountHolderInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accountHolders/:id',
    describeRoute({
      tags: ['Account holders'],
      summary: 'Get an account holder',
      description: 'Returns an account holder.',
      operationId: 'get-accountHolders-id',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(AccountHolderSchema),
              examples: {
                success: { $ref: '#/components/examples/get-accountHolders-id-success-200' },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accountHolders/:id',
    describeRoute({
      tags: ['Account holders'],
      summary: 'Update an account holder',
      description:
        'Updates an account holder. When updating an account holder resource, if a parameter is not provided in the request, it is left unchanged.',
      operationId: 'patch-accountHolders-id',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(AccountHolderSchema),
              examples: {
                requestAccountHolderCapability: {
                  $ref: '#/components/examples/patch-accountHolders-id-requestAccountHolderCapability-200',
                },
                updateAccountHolderStatus: {
                  $ref: '#/components/examples/patch-accountHolders-id-updateAccountHolderStatus-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', AccountHolderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accountHolders/:id/balanceAccounts',
    describeRoute({
      tags: ['Account holders'],
      summary: 'Get all balance accounts of an account holder',
      description:
        'Returns a paginated list of the balance accounts associated with an account holder. To fetch multiple pages, use the query parameters. \n\nFor example, to limit the page to 5 balance accounts and skip the first 10, use `/accountHolders/{id}/balanceAccounts?limit=5&offset=10`.',
      operationId: 'get-accountHolders-id-balanceAccounts',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(PaginatedBalanceAccountsResponseSchema),
              examples: {
                success: {
                  $ref: '#/components/examples/get-accountHolders-id-balanceAccounts-success-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accountHolders/:id/taxForms',
    describeRoute({
      tags: ['Account holders'],
      summary: 'Get a tax form',
      description:
        'Generates a tax form for account holders operating in the US. For more information, refer to US tax forms for [marketplaces](https://docs.adyen.com/marketplaces/us-tax-forms/) or [platforms](https://docs.adyen.com/platforms/us-tax-forms/) .',
      operationId: 'get-accountHolders-id-taxForms',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(GetTaxFormResponseSchema),
              examples: {
                success: {
                  $ref: '#/components/examples/get-accountHolders-id-taxForms-success-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '404': {
          description: 'The requested tax form was not available.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-404' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        formType: v.picklist(['US1099k', 'US1099nec']),
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        legalEntityId: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accountHolders/:id/transactionRules',
    describeRoute({
      tags: ['Account holders'],
      summary: 'Get all transaction rules for an account holder',
      description: 'Returns a list of transaction rules associated with an account holder.',
      operationId: 'get-accountHolders-id-transactionRules',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: { 'application/json': { schema: resolver(TransactionRulesResponseSchema) } },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accountHolders/:id/taxFormSummary',
    describeRoute({
      tags: ['Account holders'],
      summary: 'Get summary of tax forms for an account holder',
      description: 'Returns a summary of all tax forms for an account holder.',
      operationId: 'get-accountHolders-id-taxFormSummary',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(TaxFormSummaryResponseSchema),
              examples: {
                'get-tax-form-summary-200': {
                  summary: 'Summary of tax forms for an account holder',
                  description: 'Summary of tax forms for an account holder',
                  value: {
                    data: [
                      { legalEntityId: 'LE123', taxYears: [2023] },
                      { legalEntityId: 'LE987', taxYears: [2024, 2025] },
                    ],
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('query', v.object({ formType: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
