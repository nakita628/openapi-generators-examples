import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ListNetworkTokensResponseSchema,
  NetworkTokenActivationDataRequestSchema,
  NetworkTokenActivationDataResponseSchema,
  PaymentInstrumentSchema,
  PaymentInstrumentInfoSchema,
  PaymentInstrumentRevealInfoSchema,
  PaymentInstrumentRevealRequestSchema,
  PaymentInstrumentRevealResponseSchema,
  PaymentInstrumentUpdateRequestSchema,
  RestServiceErrorSchema,
  TransactionRulesResponseSchema,
  UpdatePaymentInstrumentSchema,
  AuthorisedCardUsersSchema,
  DefaultErrorResponseEntitySchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const paymentInstrumentsHandler = new Hono()
  .post(
    '/paymentInstruments',
    describeRoute({
      tags: ['Payment instruments'],
      summary: 'Create a payment instrument',
      description:
        'Creates a payment instrument to issue a physical card, a virtual card, or a business account to your user.\n\n For more information, refer to [Issue cards](https://docs.adyen.com/issuing/create-cards) or [Issue business accounts](https://docs.adyen.com/platforms/business-accounts).',
      operationId: 'post-paymentInstruments',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentInstrumentSchema)),
              examples: {
                createBusinessAccountNL: {
                  $ref: '#/components/examples/post-paymentInstruments-createBusinessAccountNL-200',
                },
                'createBusinessAccountNL-DELocalIBAN': {
                  $ref: '#/components/examples/post-paymentInstruments-createBusinessAccountNL-DELocalIBAN-200',
                },
                'createBusinessAccountNL-FRLocalIBAN': {
                  $ref: '#/components/examples/post-paymentInstruments-createBusinessAccountNL-FRLocalIBAN-200',
                },
                createBusinessAccountUK: {
                  $ref: '#/components/examples/post-paymentInstruments-createBusinessAccountUK-200',
                },
                createBusinessAccountUS: {
                  $ref: '#/components/examples/post-paymentInstruments-createBusinessAccountUS-200',
                },
                createPhysicalCard: {
                  $ref: '#/components/examples/post-paymentInstruments-createPhysicalCard-200',
                },
                createVirtualCard: {
                  $ref: '#/components/examples/post-paymentInstruments-createVirtualCard-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('json', toStandardSchemaV1(PaymentInstrumentInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentInstruments/reveal',
    describeRoute({
      tags: ['Payment instruments'],
      summary: 'Reveal the data of a payment instrument',
      description:
        'Returns the encrypted data of a specified payment instrument. These data include:\n\n- The primary account number (PAN)\n- The card verification code (CVC)\n- The expiry date\n\nYou can decrypt the data to reveal it in your user interface.\n\nTo make this request, your API credential must have the following role:\n* Bank Issuing PAN Reveal Webservice role',
      operationId: 'post-paymentInstruments-reveal',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentInstrumentRevealResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('json', toStandardSchemaV1(PaymentInstrumentRevealRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paymentInstruments/:id',
    describeRoute({
      tags: ['Payment instruments'],
      summary: 'Get a payment instrument',
      description: 'Returns the details of a payment instrument.',
      operationId: 'get-paymentInstruments-id',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentInstrumentSchema)),
              examples: {
                success: { $ref: '#/components/examples/get-paymentInstruments-id-success-200' },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/paymentInstruments/:id',
    describeRoute({
      tags: ['Payment instruments'],
      summary: 'Update a payment instrument',
      description:
        'Updates a payment instrument. Once a payment instrument is already active, you can only update its status. However, for cards created with **inactive** status, you can still update the balance account associated with the card.',
      operationId: 'patch-paymentInstruments-id',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdatePaymentInstrumentSchema)),
              examples: {
                updatePaymentInstrumentBalanceAccount: {
                  $ref: '#/components/examples/patch-paymentInstruments-id-updatePaymentInstrumentBalanceAccount-200',
                },
                updatePaymentInstrumentStatus: {
                  $ref: '#/components/examples/patch-paymentInstruments-id-updatePaymentInstrumentStatus-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(PaymentInstrumentUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paymentInstruments/:id/networkTokenActivationData',
    describeRoute({
      tags: ['Payment instruments'],
      summary: 'Get network token activation data',
      description: 'Get the network token activation data for a payment instrument.',
      operationId: 'get-paymentInstruments-id-networkTokenActivationData',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NetworkTokenActivationDataResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentInstruments/:id/networkTokenActivationData',
    describeRoute({
      tags: ['Payment instruments'],
      summary: 'Create network token provisioning data',
      description:
        "Create provisioning data for a network token. Use the provisioning data to add a user's payment instrument to their digital wallet.",
      operationId: 'post-paymentInstruments-id-networkTokenActivationData',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NetworkTokenActivationDataResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(NetworkTokenActivationDataRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paymentInstruments/:id/networkTokens',
    describeRoute({
      tags: ['Payment instruments'],
      summary: 'List network tokens',
      description: 'List the network tokens connected to a payment instrument.',
      operationId: 'get-paymentInstruments-id-networkTokens',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListNetworkTokensResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paymentInstruments/:id/reveal',
    describeRoute({
      tags: ['Payment instruments'],
      summary: 'Get the PAN of a payment instrument',
      description:
        'Returns the primary account number (PAN) of a payment instrument.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/issuing/manage-access/api-credentials-web-service#api-permissions):\n\n* Balance Platform BCL PCI role',
      operationId: 'get-paymentInstruments-id-reveal',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentInstrumentRevealInfoSchema)),
              examples: {
                success: {
                  $ref: '#/components/examples/get-paymentInstruments-id-reveal-success-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paymentInstruments/:id/transactionRules',
    describeRoute({
      tags: ['Payment instruments'],
      summary: 'Get all transaction rules for a payment instrument',
      description: 'Returns a list of transaction rules associated with a payment instrument.',
      operationId: 'get-paymentInstruments-id-transactionRules',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransactionRulesResponseSchema)),
              examples: {
                success: {
                  $ref: '#/components/examples/get-paymentInstruments-id-transactionRules-success-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paymentInstruments/:paymentInstrumentId/authorisedCardUsers',
    describeRoute({
      tags: ['Authorized card users'],
      summary: 'Get authorized users for a card.',
      description: 'Returns the authorized users for a card.',
      operationId: 'get-paymentInstruments-paymentInstrumentId-authorisedCardUsers',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AuthorisedCardUsersSchema)),
              examples: {
                authorisedCardUsers: {
                  summary: 'List of authorised users of the payment instrument.',
                  description:
                    'The response returned the list of authorised users of the payment instrument.',
                  value: {
                    legalEntityIds: ['LE328V522322685LV3KTNF35M', 'LE328SW223226B5LWVWNQ8THN'],
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'authorisedCardUsers-401': {
                  summary: 'Unauthorized',
                  description: 'Authentication failed.',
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
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'authorisedCardUsers-403': {
                  summary: 'Forbidden',
                  description:
                    "Most commonly happens when user does not have sufficient roles or doesn't own requested resource.",
                  value: {
                    type: 'https://docs.adyen.com/errors/forbidden',
                    errorCode: '00_403',
                    title: 'Forbidden',
                    detail: 'Not allowed for card partner yet.',
                    requestId: 'd42c493b5176df89e51516c6060cc34c',
                    status: 403,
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
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'authorisedCardUsers-404': {
                  summary: 'Entity not found',
                  description: 'Given payment instrument or legal entities not found.',
                  value: {
                    type: 'https://docs.adyen.com/errors/not-found',
                    errorCode: '999_404_001',
                    title: 'Entity not found',
                    detail:
                      'Given payment instrument does not exist in our system. PI: PI3222722322935MDMZ9J83KH',
                    requestId: '2fd2bd9cd4739575c5c562f0ff1e7396',
                    status: 404,
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'authorisedCardUsers-422': {
                  summary: 'Business constraint violation',
                  description: 'Response returned when request fields were invalid.',
                  value: {
                    type: 'https://docs.adyen.com/errors/unprocessable-entity',
                    errorCode: '999_422_002',
                    title: 'Business constraint violation',
                    detail: 'There is not any legal entity tied to this payment instrument.',
                    requestId: '4949a74bb7be732e559808a8ac3a86fc',
                    status: 422,
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ paymentInstrumentId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentInstruments/:paymentInstrumentId/authorisedCardUsers',
    describeRoute({
      tags: ['Authorized card users'],
      summary: 'Create authorized users for a card.',
      description:
        'Assigns authorized users to a card. Users must have the **authorisedPaymentInstrumentUser** capability to be able to use the card.',
      operationId: 'post-paymentInstruments-paymentInstrumentId-authorisedCardUsers',
      responses: {
        '204': { description: 'Successful operation' },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'authorisedCardUsers-post-400': {
                  summary: 'Bad request',
                  description:
                    'Response returned when request parsing has failed or some request fields were invalid.',
                  value: {
                    type: 'https://docs.adyen.com/errors/bad-request',
                    errorCode: '999_400_000',
                    title: 'Bad request',
                    detail:
                      'Payment instrument already linked with legal entities. Please use patch method.',
                    requestId: '24433d4ef9de1fa82be15274638f5d49',
                    status: 400,
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'authorisedCardUsers-401': {
                  summary: 'Unauthorized',
                  description: 'Authentication failed.',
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
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'authorisedCardUsers-403': {
                  summary: 'Forbidden',
                  description:
                    "Most commonly happens when user does not have sufficient roles or doesn't own requested resource.",
                  value: {
                    type: 'https://docs.adyen.com/errors/forbidden',
                    errorCode: '00_403',
                    title: 'Forbidden',
                    detail: 'Not allowed for card partner yet.',
                    requestId: 'd42c493b5176df89e51516c6060cc34c',
                    status: 403,
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'authorisedCardUsers-post-422': {
                  summary: 'Business constraint violation',
                  description: 'Response returned when request fields were invalid.',
                  value: {
                    type: 'https://docs.adyen.com/errors/unprocessable-entity',
                    errorCode: '999_422_002',
                    title: 'Business constraint violation',
                    detail: 'Given payment instrument is not a multi use payment instrument.',
                    requestId: '4a7beaa203f673074e029916d4325602',
                    status: 422,
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ paymentInstrumentId: Type.String() }))),
    validator('json', toStandardSchemaV1(AuthorisedCardUsersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/paymentInstruments/:paymentInstrumentId/authorisedCardUsers',
    describeRoute({
      tags: ['Authorized card users'],
      summary: 'Delete the authorized users for a card.',
      description: 'Deletes the list of authorized users assigned to a card.',
      operationId: 'delete-paymentInstruments-paymentInstrumentId-authorisedCardUsers',
      responses: {
        '204': { description: 'Successful operation' },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'authorisedCardUsers-401': {
                  summary: 'Unauthorized',
                  description: 'Authentication failed.',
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
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'authorisedCardUsers-403': {
                  summary: 'Forbidden',
                  description:
                    "Most commonly happens when user does not have sufficient roles or doesn't own requested resource.",
                  value: {
                    type: 'https://docs.adyen.com/errors/forbidden',
                    errorCode: '00_403',
                    title: 'Forbidden',
                    detail: 'Not allowed for card partner yet.',
                    requestId: 'd42c493b5176df89e51516c6060cc34c',
                    status: 403,
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ paymentInstrumentId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/paymentInstruments/:paymentInstrumentId/authorisedCardUsers',
    describeRoute({
      tags: ['Authorized card users'],
      summary: 'Update the authorized users for a card.',
      description:
        'Updates the list of authorized users for a card.\n\n>This request replaces all existing authorized users for the card.',
      operationId: 'patch-paymentInstruments-paymentInstrumentId-authorisedCardUsers',
      responses: {
        '204': { description: 'Successful operation' },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'authorisedCardUsers-patch-400': {
                  summary: 'Bad request',
                  description:
                    'Response returned when request parsing has failed or some request fields were invalid.',
                  value: {
                    type: 'https://docs.adyen.com/errors/bad-request',
                    errorCode: '999_400_000',
                    title: 'Bad request',
                    detail:
                      "Payment instrument hasn't linked with any legal entity reference Please use post method.",
                    requestId: 'a852d1b1c0fcbb7177b3bd16a0a2f6d7',
                    status: 400,
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'authorisedCardUsers-401': {
                  summary: 'Unauthorized',
                  description: 'Authentication failed.',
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
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'authorisedCardUsers-403': {
                  summary: 'Forbidden',
                  description:
                    "Most commonly happens when user does not have sufficient roles or doesn't own requested resource.",
                  value: {
                    type: 'https://docs.adyen.com/errors/forbidden',
                    errorCode: '00_403',
                    title: 'Forbidden',
                    detail: 'Not allowed for card partner yet.',
                    requestId: 'd42c493b5176df89e51516c6060cc34c',
                    status: 403,
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'authorisedCardUsers-patch-422': {
                  summary: 'Business constraint violation',
                  description: 'Response returned when request fields were invalid.',
                  value: {
                    type: 'https://docs.adyen.com/errors/unprocessable-entity',
                    errorCode: '999_422_002',
                    title: 'Business constraint violation',
                    detail: 'Request must have maximum 10 legal entity reference.',
                    requestId: 'aeadb5646efe065f5e027d2fb6b137ec',
                    status: 422,
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ paymentInstrumentId: Type.String() }))),
    validator('json', toStandardSchemaV1(AuthorisedCardUsersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
