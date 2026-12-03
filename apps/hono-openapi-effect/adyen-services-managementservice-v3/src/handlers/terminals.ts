import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ListTerminalsResponseSchema,
  LogoSchema,
  RestServiceErrorSchema,
  ScheduleTerminalActionsRequestSchema,
  ScheduleTerminalActionsResponseSchema,
  TerminalReassignmentRequestSchema,
  TerminalSettingsSchema,
} from '../components'

export const terminalsHandler = new Hono()
  .get(
    '/terminals',
    describeRoute({
      tags: ['Terminals - terminal level'],
      summary: 'Get a list of terminals',
      description:
        'Returns the payment terminals that the API credential has access to and that match the query parameters. \nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API — Terminal actions read\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'get-terminals',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListTerminalsResponseSchema)),
              examples: { success: { $ref: '#/components/examples/get-terminals-success-200' } },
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
          searchQuery: Schema.optionalKey(Schema.String),
          otpQuery: Schema.optionalKey(Schema.String),
          countries: Schema.optionalKey(Schema.String),
          merchantIds: Schema.optionalKey(Schema.String),
          storeIds: Schema.optionalKey(Schema.String),
          brandModels: Schema.optionalKey(Schema.String),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terminals/scheduleActions',
    describeRoute({
      tags: ['Terminal actions - terminal level'],
      summary: 'Create a terminal action',
      description:
        'Schedules a [terminal action](https://docs.adyen.com/point-of-sale/automating-terminal-management/terminal-actions-api) by specifying the action and the terminals that the action must be applied to. \n\nThe following restrictions apply:\n* You can schedule only one action at a time. For example, to install a new app version and remove an old app version, you have to make two API requests. \n* The maximum number of terminals in a request is **100**. For example, to apply an action to 250 terminals, you have to divide the terminals over three API requests. \n* If there is an error with one or more terminal IDs in the request, the action is scheduled for none of the terminals. You need to fix the error and try again. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal actions read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'post-terminals-scheduleActions',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScheduleTerminalActionsResponseSchema)),
              examples: {
                'install-app': {
                  $ref: '#/components/examples/post-terminals-scheduleActions-install-app-200',
                },
                'uninstall-cert': {
                  $ref: '#/components/examples/post-terminals-scheduleActions-uninstall-cert-200',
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
              examples: {
                'verification-error': {
                  $ref: '#/components/examples/post-terminals-scheduleActions-verification-error-422',
                },
              },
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
    validator('json', Schema.toStandardSchemaV1(ScheduleTerminalActionsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terminals/:terminalId/reassign',
    describeRoute({
      tags: ['Terminals - terminal level'],
      summary: 'Reassign a terminal',
      description:
        'Reassigns a payment terminal to a company account, merchant account, merchant account inventory, or a store.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Assign Terminal\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'post-terminals-terminalId-reassign',
      responses: {
        '200': {
          description:
            'No Content - look at the actual response code for the status of the request. ',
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ terminalId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TerminalReassignmentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/terminals/:terminalId/terminalLogos',
    describeRoute({
      tags: ['Terminal settings - terminal level'],
      summary: 'Get the terminal logo',
      description:
        'Returns the logo that is configured for the payment terminal identified in the path.\nThe logo is returned as a Base64-encoded string. You need to Base64-decode the string to get the actual image file.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read\n* Management API—Terminal settings read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'get-terminals-terminalId-terminalLogos',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LogoSchema)),
              examples: {
                success: {
                  $ref: '#/components/examples/get-terminals-terminalId-terminalLogos-success-200',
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ terminalId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/terminals/:terminalId/terminalLogos',
    describeRoute({
      tags: ['Terminal settings - terminal level'],
      summary: 'Update the logo',
      description:
        'Updates the logo for the payment terminal identified in the path.\n\n* To change the logo, specify the image file as a Base64-encoded string.\n* To restore the logo inherited from a higher level (store, merchant account, or company account), specify an empty logo value.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'patch-terminals-terminalId-terminalLogos',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LogoSchema)),
              examples: {
                'remove-logo': {
                  $ref: '#/components/examples/patch-terminals-terminalId-terminalLogos-remove-logo-200',
                },
                'upload-logo': {
                  $ref: '#/components/examples/patch-terminals-terminalId-terminalLogos-upload-logo-200',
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ terminalId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(LogoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/terminals/:terminalId/terminalSettings',
    describeRoute({
      tags: ['Terminal settings - terminal level'],
      summary: 'Get terminal settings',
      description:
        'Returns the settings that are configured for the payment terminal identified in the path.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read\n* Management API—Terminal settings read and write\n\nFor [sensitive terminal settings](https://docs.adyen.com/point-of-sale/automating-terminal-management/configure-terminals-api#sensitive-terminal-settings), your API credential must have the following role:\n* Management API—Terminal settings Advanced read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'get-terminals-terminalId-terminalSettings',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TerminalSettingsSchema)),
              examples: {
                success: {
                  $ref: '#/components/examples/get-terminals-terminalId-terminalSettings-success-200',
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ terminalId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/terminals/:terminalId/terminalSettings',
    describeRoute({
      tags: ['Terminal settings - terminal level'],
      summary: 'Update terminal settings',
      description:
        "Updates the settings that are configured for the payment terminal identified in the path.\n\n* To change a parameter value, include the full object that contains the parameter, even if you don't want to change all parameters in the object.\n* To restore a parameter value inherited from a higher level, include the full object that contains the parameter, and specify an empty value for the parameter or omit the parameter.\n* Objects that are not included in the request are not updated.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read and write\n\nFor [sensitive terminal settings](https://docs.adyen.com/point-of-sale/automating-terminal-management/configure-terminals-api#sensitive-terminal-settings), your API credential must have the following role:\n* Management API—Terminal settings Advanced read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).",
      operationId: 'patch-terminals-terminalId-terminalSettings',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TerminalSettingsSchema)),
              examples: {
                'add-eap-peap-and-psk-wifi-profiles': {
                  $ref: '#/components/examples/patch-terminals-terminalId-terminalSettings-add-eap-peap-and-psk-wifi-profiles-200',
                },
                'add-eap-tls-wifi-profile': {
                  $ref: '#/components/examples/patch-terminals-terminalId-terminalSettings-add-eap-tls-wifi-profile-200',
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ terminalId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TerminalSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terminals/:terminalId/terminalThemes/unapply',
    describeRoute({
      tags: ['Terminal themes - terminal level'],
      summary: 'Unapply a terminal theme',
      description:
        'Resets the theme assignment for the Android terminal specified in the path. The terminal will switch to the theme from the next higher level where a custom theme is applied (store, merchant account, or company) or the default Adyen theme. The terminal must be [deployed or boarded](https://docs.adyen.com/api-explorer/Management/3/get/terminals#responses-200-data-assignment-status).\n\nThe theme itself remains unchanged and is not deleted. \n\nIf no custom theme is currently applied to the terminal, this request returns a **200 OK** response without error. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions):\n- Management API - Terminal themes read and write',
      operationId: 'post-terminals-terminalId-terminalThemes-unapply',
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
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': {
              examples: {
                'unapply-terminal-theme-terminal-422': {
                  summary:
                    'Unprocessable - the terminal is in the inventory status instead of deployed or boarded.',
                  description: 'unapply-terminal-theme-terminal-422',
                  value: {
                    type: 'https://docs.adyen.com/errors/validation',
                    title: 'Unprocessable Entity',
                    detail: 'To apply or unapply a theme the terminal must be deployed or boarded',
                    requestId: 'd42c493b5176df89e51516c6060cc34c',
                    status: 422,
                    errorCode: '00_422',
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ terminalId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terminals/:terminalId/terminalThemes/:id/apply',
    describeRoute({
      tags: ['Terminal themes - terminal level'],
      summary: 'Apply a terminal theme',
      description:
        'Applies the terminal theme specified by its ID to the specified Android terminal. The terminal must be [deployed or boarded](https://docs.adyen.com/api-explorer/Management/3/get/terminals#responses-200-data-assignment-status).\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions):\n- Management API - Terminal themes read and write',
      operationId: 'post-terminals-terminalId-terminalThemes-id-apply',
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
                'apply-terminal-theme-terminal-403': {
                  summary:
                    "Forbidden — theme is not owned by the terminal's merchant or its parent company",
                  description: 'apply-terminal-theme-terminal-403',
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
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': {
              examples: {
                'apply-terminal-theme-terminal-422': {
                  summary:
                    'Unprocessable - the terminal is in the inventory status instead of deployed or boarded.',
                  description: 'apply-terminal-theme-terminal-422',
                  value: {
                    type: 'https://docs.adyen.com/errors/validation',
                    title: 'Unprocessable Entity',
                    detail: 'To apply or unapply a theme the terminal must be deployed or boarded',
                    requestId: 'd42c493b5176df89e51516c6060cc34c',
                    status: 422,
                    errorCode: '00_422',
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
      Schema.toStandardSchemaV1(Schema.Struct({ terminalId: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
