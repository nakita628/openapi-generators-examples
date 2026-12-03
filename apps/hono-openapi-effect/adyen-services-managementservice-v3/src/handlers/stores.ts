import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ListStoresResponseSchema,
  LogoSchema,
  RestServiceErrorSchema,
  StoreSchema,
  StoreCreationWithMerchantCodeRequestSchema,
  TerminalSettingsSchema,
  UpdateStoreRequestSchema,
} from '../components'

export const storesHandler = new Hono()
  .get(
    '/stores',
    describeRoute({
      tags: ['Account - store level'],
      summary: 'Get a list of stores',
      description:
        'Returns a list of stores. The list is grouped into pages as defined by the query parameters.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Stores read\n* Management API—Stores read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'get-stores',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListStoresResponseSchema)),
              examples: { success: { $ref: '#/components/examples/get-stores-success-200' } },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.optionalKey(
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
          pageSize: Schema.optionalKey(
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
          reference: Schema.optionalKey(Schema.String),
          merchantId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stores',
    describeRoute({
      tags: ['Account - store level'],
      summary: 'Create a store',
      description:
        'Creates a store for the merchant account specified in the request.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Stores read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'post-stores',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreSchema)),
              examples: {
                'post-stores': { $ref: '#/components/examples/post-stores-post-stores-200' },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(StoreCreationWithMerchantCodeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stores/:storeId',
    describeRoute({
      tags: ['Account - store level'],
      summary: 'Get a store',
      description:
        'Returns the details of the store identified in the path.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Stores read\n* Management API—Stores read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'get-stores-storeId',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreSchema)),
              examples: {
                success: { $ref: '#/components/examples/get-stores-storeId-success-200' },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ storeId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stores/:storeId',
    describeRoute({
      tags: ['Account - store level'],
      summary: 'Update a store',
      description:
        'Updates the store identified in the path.\nYou can only update some store parameters.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Stores read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'patch-stores-storeId',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreSchema)),
              examples: {
                'patch-stores': {
                  $ref: '#/components/examples/patch-stores-storeId-patch-stores-200',
                },
                'patch-stores-subMerchantData': {
                  $ref: '#/components/examples/patch-stores-storeId-patch-stores-subMerchantData-200',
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
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ storeId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateStoreRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stores/:storeId/terminalLogos',
    describeRoute({
      tags: ['Terminal settings - store level'],
      summary: 'Get the terminal logo',
      description:
        'Returns the logo that is configured for a specific payment terminal model at the store identified in the path. \nThe logo is returned as a Base64-encoded string. You need to Base64-decode the string to get the actual image file. \nThis logo applies to all terminals of that model under the store unless a different logo is configured for an individual terminal.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read\n* Management API—Terminal settings read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'get-stores-storeId-terminalLogos',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LogoSchema)),
              examples: {
                success: {
                  $ref: '#/components/examples/get-stores-storeId-terminalLogos-success-200',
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
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ storeId: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ model: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stores/:storeId/terminalLogos',
    describeRoute({
      tags: ['Terminal settings - store level'],
      summary: 'Update the terminal logo',
      description:
        'Updates the logo that is configured for a specific payment terminal model at the store identified in the path. You can update the logo for only one terminal model at a time.\nThis logo applies to all terminals of the specified model under the store, unless a different logo is configured for an individual terminal. \n\n* To change the logo, specify the image file as a Base64-encoded string.\n* To restore the logo inherited from a higher level (merchant or company account), specify an empty logo value.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'patch-stores-storeId-terminalLogos',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LogoSchema)),
              examples: {
                'remove-logo': {
                  $ref: '#/components/examples/patch-stores-storeId-terminalLogos-remove-logo-200',
                },
                'upload-logo': {
                  $ref: '#/components/examples/patch-stores-storeId-terminalLogos-upload-logo-200',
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
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ storeId: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ model: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(LogoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stores/:storeId/terminalSettings',
    describeRoute({
      tags: ['Terminal settings - store level'],
      summary: 'Get terminal settings',
      description:
        'Returns the payment terminal settings that are configured for the store identified in the path. These settings apply to all terminals under the store unless different values are configured for an individual terminal.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read\n* Management API—Terminal settings read and write\n\nFor [sensitive terminal settings](https://docs.adyen.com/point-of-sale/automating-terminal-management/configure-terminals-api#sensitive-terminal-settings), your API credential must have the following role:\n* Management API—Terminal settings Advanced read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'get-stores-storeId-terminalSettings',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TerminalSettingsSchema)),
              examples: {
                success: {
                  $ref: '#/components/examples/get-stores-storeId-terminalSettings-success-200',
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
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ storeId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stores/:storeId/terminalSettings',
    describeRoute({
      tags: ['Terminal settings - store level'],
      summary: 'Update terminal settings',
      description:
        "Updates payment terminal settings for the store identified in the path. These settings apply to all terminals under the store, unless different values are configured for an individual terminal.\n\n* To change a parameter value, include the full object that contains the parameter, even if you don't want to change all parameters in the object.\n* To restore a parameter value inherited from a higher level, include the full object that contains the parameter, and specify an empty value for the parameter or omit the parameter.\n* Objects that are not included in the request are not updated.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read and write\n\nFor [sensitive terminal settings](https://docs.adyen.com/point-of-sale/automating-terminal-management/configure-terminals-api#sensitive-terminal-settings), your API credential must have the following role:\n* Management API—Terminal settings Advanced read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).",
      operationId: 'patch-stores-storeId-terminalSettings',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TerminalSettingsSchema)),
              examples: {
                'add-eap-peap-and-psk-wifi-profiles': {
                  $ref: '#/components/examples/patch-stores-storeId-terminalSettings-add-eap-peap-and-psk-wifi-profiles-200',
                },
                'add-eap-tls-wifi-profile': {
                  $ref: '#/components/examples/patch-stores-storeId-terminalSettings-add-eap-tls-wifi-profile-200',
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
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ storeId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TerminalSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stores/:storeId/terminalThemes/unapply',
    describeRoute({
      tags: ['Terminal themes - store level'],
      summary: 'Unapply a terminal theme',
      description:
        'Resets the theme assignment for the store specified in the path. The Android terminals under this store will switch to the theme from the next higher level where a custom theme is applied (merchant account or company) or the default Adyen theme. However, if a custom theme is applied to individual terminals, those terminals continue to use their current theme.\n\nThe theme itself remains unchanged and is not deleted. \n\nIf no custom theme is currently applied to the store, this request returns a **200 OK** response without error. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions):\n- Management API - Terminal themes read and write',
      operationId: 'post-stores-storeId-terminalThemes-unapply',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              examples: {
                'unapply-terminal-theme-200': {
                  summary: 'Theme unapplied successfully',
                  description: 'unapply-terminal-theme-200',
                  value: { status: 'success' },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                'unapply-terminal-theme-401': {
                  summary: 'Unauthorized — missing or invalid credentials',
                  description: 'unapply-terminal-theme-401',
                  value: {
                    type: 'https://docs.adyen.com/errors/unauthorized',
                    title: 'Unauthorized',
                    status: 401,
                    errorCode: '00_401',
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              examples: {
                'unapply-terminal-theme-403': {
                  summary: 'Forbidden — caller does not have access to the account',
                  description: 'unapply-terminal-theme-403',
                  value: {
                    type: 'https://docs.adyen.com/errors/forbidden',
                    title: 'Forbidden',
                    detail: 'You do not have access to the requested account',
                    requestId: 'd42c493b5176df89e51516c6060cc34c',
                    status: 403,
                    errorCode: '00_403',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              examples: {
                'unapply-terminal-theme-404': {
                  summary: 'Not Found — account not found or not accessible',
                  description: 'unapply-terminal-theme-404',
                  value: {
                    type: 'https://docs.adyen.com/errors/not-found',
                    title: 'Not Found',
                    detail: 'Cannot find or cannot access the account',
                    requestId: 'f7a3b2c1d4e5f6a7b8c9d0e1f2a3b4c5',
                    status: 404,
                    errorCode: '00_404',
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': {
              examples: {
                'unapply-terminal-theme-500': {
                  summary: 'Internal server error',
                  description: 'unapply-terminal-theme-500',
                  value: {
                    type: 'https://docs.adyen.com/errors/internal-server-error',
                    title: 'Internal Server Error',
                    status: 500,
                    errorCode: '00_500',
                  },
                },
              },
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ storeId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stores/:storeId/terminalThemes/:id/apply',
    describeRoute({
      tags: ['Terminal themes - store level'],
      summary: 'Apply a terminal theme',
      description:
        'Applies the terminal theme specified by its ID to all Android terminals under this store, unless a different theme is applied to an individual terminal.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions):\n- Management API - Terminal themes read and write',
      operationId: 'post-stores-storeId-terminalThemes-id-apply',
      responses: {
        '200': { description: 'OK' },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                'apply-terminal-theme-401': {
                  summary: 'Unauthorized — missing or invalid credentials',
                  description: 'apply-terminal-theme-401',
                  value: {
                    type: 'https://docs.adyen.com/errors/unauthorized',
                    title: 'Unauthorized',
                    status: 401,
                    errorCode: '00_401',
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              examples: {
                'apply-terminal-theme-store-403': {
                  summary:
                    "Forbidden — theme is not owned by the store's merchant or its parent company",
                  description: 'apply-terminal-theme-store-403',
                  value: {
                    type: 'https://docs.adyen.com/errors/forbidden',
                    title: 'Forbidden',
                    detail:
                      'To apply a theme, it must be owned by the merchant account that the store or terminal belongs to, or the company',
                    requestId: 'd42c493b5176df89e51516c6060cc34c',
                    status: 403,
                    errorCode: '00_403',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              examples: {
                'apply-terminal-theme-404': {
                  summary: 'Not Found — account or theme not found',
                  description: 'apply-terminal-theme-404',
                  value: {
                    type: 'https://docs.adyen.com/errors/not-found',
                    title: 'Not Found',
                    detail: 'Account not found or not accessible',
                    requestId: 'f7a3b2c1d4e5f6a7b8c9d0e1f2a3b4c5',
                    status: 404,
                    errorCode: '00_404',
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': {
              examples: {
                'apply-terminal-theme-500': {
                  summary: 'Internal server error',
                  description: 'apply-terminal-theme-500',
                  value: {
                    type: 'https://docs.adyen.com/errors/internal-server-error',
                    title: 'Internal Server Error',
                    status: 500,
                    errorCode: '00_500',
                  },
                },
              },
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ storeId: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
