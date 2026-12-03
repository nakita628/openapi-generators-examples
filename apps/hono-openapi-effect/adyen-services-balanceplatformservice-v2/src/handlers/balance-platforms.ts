import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  BalancePlatformSchema,
  PaginatedAccountHoldersResponseSchema,
  RestServiceErrorSchema,
  TransactionRulesResponseSchema,
  BalancePlatformConfigurationSchema,
  BalancePlatformConfigurationsSchema,
  BalanceWebhookSettingInfoSchema,
  BalanceWebhookSettingInfoUpdateSchema,
  CreateTransferLimitRequestSchema,
  DefaultErrorResponseEntitySchema,
  LimitStatusSchema,
  ScopeSchema,
  TransferLimitSchema,
  TransferLimitListResponseSchema,
  TransferTypeSchema,
  WebhookSettingSchema,
  WebhookSettingsSchema,
} from '../components'

export const balancePlatformsHandler = new Hono()
  .get(
    '/balancePlatforms/:id',
    describeRoute({
      tags: ['Platform'],
      summary: 'Get a balance platform',
      description: 'Returns a balance platform.',
      operationId: 'get-balancePlatforms-id',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BalancePlatformSchema)),
              examples: {
                success: { $ref: '#/components/examples/get-balancePlatforms-id-success-200' },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:id/accountHolders',
    describeRoute({
      tags: ['Platform'],
      summary: 'Get all account holders under a balance platform',
      description:
        'Returns a paginated list of all the account holders that belong to the balance platform. To fetch multiple pages, use the query parameters. \n\nFor example, to limit the page to 5 account holders and to skip the first 20, use `/balancePlatforms/{id}/accountHolders?limit=5&offset=20`.',
      operationId: 'get-balancePlatforms-id-accountHolders',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedAccountHoldersResponseSchema)),
              examples: {
                success: {
                  $ref: '#/components/examples/get-balancePlatforms-id-accountHolders-success-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          limit: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:id/transactionRules',
    describeRoute({
      tags: ['Platform'],
      summary: 'Get all transaction rules for a balance platform',
      description: 'Returns a list of transaction rules associated with a balance platform.',
      operationId: 'get-balancePlatforms-id-transactionRules',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransactionRulesResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:balancePlatformId/payoutSchedules',
    describeRoute({
      tags: ['Managed payout schedules'],
      summary: 'Get all managed payout schedules on your balance platform',
      description:
        'Returns a list of all the payout schedules that are configured for your balance platform. You can use query parameters to filter the elements that are returned in the list.',
      operationId: 'get-balancePlatforms-balancePlatformId-payoutSchedules',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BalancePlatformConfigurationsSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - the resource was not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ balancePlatformId: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          countryCode: Schema.optionalKey(Schema.String),
          currency: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:balancePlatformId/payoutSchedules/:id',
    describeRoute({
      tags: ['Managed payout schedules'],
      summary: 'Get a specific managed payout schedule on your balance platform',
      description:
        'Returns the specified managed payout schedule configured on your balance platform.',
      operationId: 'get-balancePlatforms-balancePlatformId-payoutSchedules-id',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BalancePlatformConfigurationSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - the resource was not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ balancePlatformId: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:balancePlatformId/webhooks/:webhookId/settings',
    describeRoute({
      tags: ['Balances'],
      summary: 'Get all balance webhook settings',
      description:
        'Returns all balance webhook settings configured for triggering [balance webhooks](https://docs.adyen.com/api-explorer/balance-webhooks/latest/post/balanceAccount.balance.updated).',
      operationId: 'get-balancePlatforms-balancePlatformId-webhooks-webhookId-settings',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookSettingsSchema)),
              examples: {
                'get-webhook-settings-200': {
                  summary: 'Get all webhook settings',
                  description: 'Retrieve all settings of a webhook',
                  value: {
                    webhookSettings: [
                      {
                        id: 'BWHS00000000000000000000000001',
                        type: 'balance',
                        target: { type: 'balancePlatform', id: 'YOUR_BALANCE_PLATFORM' },
                        currency: 'USD',
                        status: 'active',
                        conditions: [
                          { balanceType: 'available', conditionType: 'lessThan', value: 500000 },
                        ],
                      },
                      {
                        id: 'BWHS00000000000000000000000002',
                        type: 'balance',
                        target: { type: 'balanceAccount', id: 'BA00000000000000000LIABLE' },
                        currency: 'USD',
                        status: 'active',
                        conditions: [
                          {
                            balanceType: 'available',
                            conditionType: 'greaterThan',
                            value: 1000000,
                          },
                        ],
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - the payment was not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ balancePlatformId: Schema.String, webhookId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/balancePlatforms/:balancePlatformId/webhooks/:webhookId/settings',
    describeRoute({
      tags: ['Balances'],
      summary: 'Create a balance webhook setting',
      description:
        'Configures the criteria for triggering [balance webhooks](https://docs.adyen.com/api-explorer/balance-webhooks/1/post/balancePlatform.balanceAccount.balance.updated).\n\nAdyen sends balance webhooks to notify you of balance changes in your balance platform. They can be triggered when the balance reaches, exceeds, or drops below a specific value in a specific currency.\n\nYou can get notified about balance changes in your entire balance platform, in the balance accounts of a specific user, or a specific balance account. The hierarchy between the webhook settings are based on the following business logic:\n\n* Settings on a higher level apply to all lower level resources (balance platform > account holder > balance acocunt).\n\n* The most granular setting overrides higher level settings (balance account > account holder > balance platform).',
      operationId: 'post-balancePlatforms-balancePlatformId-webhooks-webhookId-settings',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookSettingSchema)),
              examples: {
                'create-webhook-setting': {
                  summary: 'Successfully created a webhook setting',
                  description: 'Successfully created a webhook setting',
                  value: {
                    id: 'BWHS00000000000000000000000001',
                    type: 'balance',
                    target: { type: 'balanceAccount', id: 'BA00000000000000000LIABLE' },
                    currency: 'USD',
                    status: 'active',
                    conditions: [
                      { balanceType: 'available', conditionType: 'lessThan', value: 500000 },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - the payment was not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ balancePlatformId: Schema.String, webhookId: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BalanceWebhookSettingInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:balancePlatformId/webhooks/:webhookId/settings/:settingId',
    describeRoute({
      tags: ['Balances'],
      summary: 'Get a balance webhook setting by id',
      description:
        'Returns the details of a specific balance webhook setting configured for triggering [balance webhooks](https://docs.adyen.com/api-explorer/balance-webhooks/latest/post/balanceAccount.balance.updated).',
      operationId: 'get-balancePlatforms-balancePlatformId-webhooks-webhookId-settings-settingId',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookSettingSchema)),
              examples: {
                'get-webhook-setting-by-id-200': {
                  summary: 'Get a webhook setting',
                  description: 'Retrieve the details of a webhook setting',
                  value: {
                    id: 'BWHS00000000000000000000000001',
                    type: 'balance',
                    target: { type: 'balancePlatform', id: 'YOUR_BALANCE_PLATFORM' },
                    currency: 'USD',
                    status: 'active',
                    conditions: [
                      { balanceType: 'available', conditionType: 'lessThan', value: 500000 },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - the payment was not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balancePlatformId: Schema.String,
          webhookId: Schema.String,
          settingId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/balancePlatforms/:balancePlatformId/webhooks/:webhookId/settings/:settingId',
    describeRoute({
      tags: ['Balances'],
      summary: 'Delete a balance webhook setting by id',
      description:
        'Deletes a balance webhook setting that contains the conditions for triggering [balance webhooks](https://docs.adyen.com/api-explorer/balance-webhooks/latest/post/balanceAccount.balance.updated).',
      operationId:
        'delete-balancePlatforms-balancePlatformId-webhooks-webhookId-settings-settingId',
      responses: {
        '204': {
          description:
            'No Content - the request has been successfully processed, but there is no additional content.',
          content: { 'application/json': {} },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - the payment was not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balancePlatformId: Schema.String,
          webhookId: Schema.String,
          settingId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/balancePlatforms/:balancePlatformId/webhooks/:webhookId/settings/:settingId',
    describeRoute({
      tags: ['Balances'],
      summary: 'Update a balance webhook setting by id',
      description:
        'Updates the conditions the balance change needs to meet for Adyen to send a [balance webhook](https://docs.adyen.com/api-explorer/balance-webhooks/latest/post/balanceAccount.balance.updated).',
      operationId: 'patch-balancePlatforms-balancePlatformId-webhooks-webhookId-settings-settingId',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookSettingSchema)),
              examples: {
                'deactivate-webhook-setting': {
                  summary: 'Successfully deactivated a webhook setting',
                  description: 'Successfully deactivated a webhook setting',
                  value: {
                    type: 'balance',
                    id: 'BWHS00000000000000000000000001',
                    target: { type: 'balanceAccount', id: 'BA00000000000000000LIABLE' },
                    currency: 'USD',
                    status: 'inactive',
                    conditions: [
                      { balanceType: 'available', conditionType: 'lessThan', value: 500000 },
                      { balanceType: 'balance', conditionType: 'greaterThan', value: 1000000 },
                    ],
                  },
                },
                'update-webhook-setting': {
                  summary: 'Successfully updated a webhook setting',
                  description: 'Successfully updated a webhook setting',
                  value: {
                    type: 'balance',
                    id: 'BWHS00000000000000000000000001',
                    target: { type: 'balanceAccount', id: 'BA00000000000000000LIABLE' },
                    currency: 'USD',
                    status: 'active',
                    conditions: [
                      { balanceType: 'available', conditionType: 'lessThan', value: 500000 },
                      { balanceType: 'balance', conditionType: 'greaterThan', value: 1000000 },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - the payment was not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balancePlatformId: Schema.String,
          webhookId: Schema.String,
          settingId: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BalanceWebhookSettingInfoUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:id/transferLimits',
    describeRoute({
      tags: ['Transfer limits - balance platform level'],
      summary: 'Filter and view the transfer limits',
      description:
        "Filter and view the transfer limits configured for your balance platform using the balance platform's unique `id` and the available query parameters.\n",
      operationId: 'get-balancePlatforms-id-transferLimits',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferLimitListResponseSchema)),
              examples: {
                'Response code 200: list of transfer limits': {
                  summary: 'Response code 200: list of transfer limits',
                  description: 'Response code 200: list of transfer limits',
                  value: {
                    transferLimits: [
                      {
                        amount: { currency: 'EUR', value: 10000 },
                        endsAt: '2026-08-13T23:00:00+01:00',
                        id: 'TRLI00000000000000000000000001',
                        limitStatus: 'active',
                        reference: 'Your reference for the transfer limit',
                        scaInformation: { exemption: 'initialLimit', status: 'notPerformed' },
                        scope: 'perTransaction',
                        startsAt: '2025-08-13T23:00:00+01:00',
                        transferType: 'instant',
                      },
                      {
                        amount: { currency: 'EUR', value: 20000 },
                        endsAt: '2026-08-13T23:00:00+01:00',
                        id: 'TRLI00000000000000000000000002',
                        limitStatus: 'active',
                        reference: 'Your reference for the transfer limit',
                        scaInformation: { exemption: 'initialLimit', status: 'notPerformed' },
                        scope: 'perTransaction',
                        startsAt: '2025-08-13T23:00:00+01:00',
                        transferType: 'all',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not found - One of the transfer limits could not be found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Content - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope: Schema.optionalKey(ScopeSchema),
          transferType: Schema.optionalKey(TransferTypeSchema),
          status: Schema.optionalKey(LimitStatusSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/balancePlatforms/:id/transferLimits',
    describeRoute({
      tags: ['Transfer limits - balance platform level'],
      summary: 'Create a transfer limit',
      description:
        'Create a transfer limit for your balance platform using the unique `id` of your balance platform.\n',
      operationId: 'post-balancePlatforms-id-transferLimits',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferLimitSchema)),
              examples: {
                'Create a transfer limit response': {
                  summary: 'Create a transfer limit response',
                  description: 'Create a transfer limit response',
                  value: {
                    amount: { currency: 'EUR', value: 10000 },
                    endsAt: '2026-08-13T23:00:00+01:00',
                    id: 'TRLI00000000000000000000000001',
                    limitStatus: 'pendingSCA',
                    reference: 'Your reference for the transfer limit',
                    scaInformation: { status: 'pending' },
                    scope: 'perTransaction',
                    startsAt: '2025-08-15T06:36:20+01:00',
                    transferType: 'all',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not found - One of the transfer limits could not be found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Content - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateTransferLimitRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:id/transferLimits/:transferLimitId',
    describeRoute({
      tags: ['Transfer limits - balance platform level'],
      summary: 'Get the details of a transfer limit',
      description: 'Get the details of a transfer limit using its unique `transferLimitId`.\n',
      operationId: 'get-balancePlatforms-id-transferLimits-transferLimitId',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferLimitSchema)),
              examples: {
                'Response code 200: transfer limit details': {
                  summary: 'Response code 200: transfer limit details',
                  description: 'Response code 200: transfer limit details',
                  value: {
                    amount: { currency: 'EUR', value: 10000 },
                    endsAt: '2026-08-13T23:00:00+01:00',
                    id: 'TRLI00000000000000000000000001',
                    limitStatus: 'active',
                    reference: 'Your reference for the transfer limit',
                    scaInformation: { exemption: 'initialLimit', status: 'notPerformed' },
                    scope: 'perTransaction',
                    startsAt: '2025-08-13T23:00:00+01:00',
                    transferType: 'all',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not found - One of the transfer limits could not be found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Content - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, transferLimitId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/balancePlatforms/:id/transferLimits/:transferLimitId',
    describeRoute({
      tags: ['Transfer limits - balance platform level'],
      summary: 'Delete a scheduled or pending transfer limit',
      description:
        'Delete a scheduled or pending transfer limit using its unique `transferLimitId`. You cannot delete an active limit.\n',
      operationId: 'delete-balancePlatforms-id-transferLimits-transferLimitId',
      responses: {
        '204': { description: 'No Content - The request has succeeded.' },
        '404': {
          description: 'Not found - One of the transfer limits could not be found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Content - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, transferLimitId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
