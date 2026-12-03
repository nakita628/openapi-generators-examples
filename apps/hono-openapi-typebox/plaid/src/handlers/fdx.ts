import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PlaidErrorSchema,
  GetRecipientsResponseSchema,
  GetConsentsResponseSchema,
  GetRecipientResponseSchema,
  FDXErrorSchema,
  FDXConsentGrantSchema,
  FDXConsentRevocationSchema,
  FDXConsentRevocationsSchema,
  FDXConsentGrantStatusSchema,
  FDXNotificationSchema,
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

export const fdxHandler = new Hono()
  .post(
    '/fdx/notifications',
    describeRoute({
      tags: ['plaid'],
      description: 'A generic webhook receiver endpoint for FDX Event Notifications',
      externalDocs: { url: '/api/fdx/notifications/#post' },
      summary: 'Webhook receiver for fdx notifications',
      operationId: 'fdxNotifications',
      responses: {
        '200': { description: 'OK' },
        default: {
          description: 'Error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(FDXNotificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fdx/recipients',
    describeRoute({
      tags: ['plaid'],
      summary: 'Get Recipients',
      operationId: 'getRecipients',
      description:
        "Returns metadata for every recipient (application) your customers have connected to via Plaid's App Directory.",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetRecipientsResponseSchema)),
              example: {
                recipients: [
                  {
                    recipient_id: '98c8990b-72a9-4dc2-a4c5-f45b9b269178',
                    client_name: 'My Example Client',
                    logo_uri: 'https://client-logos.plaid.com/logo.png',
                    joined_date: '2021-08-31',
                    category: 'Robo advisors',
                    connection_count: 128,
                    third_party_legal_name: 'My Example Client LLC',
                  },
                  {
                    recipient_id: '1a6ad795-2b9a-4a9f-8615-e771816c92db',
                    client_name: 'Another Example Client',
                    logo_uri: 'https://client-logos.plaid.com/logo2.png',
                    joined_date: '2023-11-12',
                    category: 'eCommerce',
                    connection_count: 209,
                    third_party_legal_name: 'Another Example Client LLC',
                  },
                ],
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fdx/consents',
    describeRoute({
      tags: ['plaid'],
      summary: 'List FDX consent grants for a customer',
      operationId: 'fdxConsentsList',
      description:
        'Returns zero or more consent grants associated with the given data provider customer, optionally filtered by status.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetConsentsResponseSchema)),
              example: {
                consent_grants: [
                  {
                    id: '9585694d-3ae5-8863-1234-567890abcdef',
                    status: 'ACTIVE',
                    createdTime: '2026-01-01T00:00:00Z',
                    updatedTime: '2026-01-01T00:00:00Z',
                    parties: [
                      {
                        name: 'My Example Client',
                        type: 'DATA_RECIPIENT',
                        homeUri: 'https://example.com',
                        registry: 'PRIVATE',
                        registeredEntityName: 'My Example Client LLC',
                        registeredEntityId: '549300A0B1C2D3E4F5G6',
                      },
                      {
                        name: 'First Platypus Bank',
                        type: 'DATA_PROVIDER',
                        homeUri: 'https://www.platypus.com',
                      },
                      { name: 'Plaid', type: 'DATA_ACCESS_PLATFORM', homeUri: 'https://plaid.com' },
                    ],
                    resources: [
                      {
                        resourceType: 'ACCOUNT',
                        resourceId: 'b14e1e714693bc00',
                        dataClusters: ['ACCOUNT_BASIC', 'ACCOUNT_DETAILED', 'STATEMENTS'],
                      },
                    ],
                  },
                  {
                    id: '1a2b3c4d-5e6f-7890-abcd-ef0123456789',
                    status: 'REVOKED',
                    createdTime: '2026-01-03T00:00:00Z',
                    updatedTime: '2026-01-04T00:00:00Z',
                    parties: [
                      {
                        name: 'Another Example Client',
                        type: 'DATA_RECIPIENT',
                        homeUri: 'https://another-example.com',
                        registry: 'PRIVATE',
                        registeredEntityName: 'Another Example Client LLC',
                        registeredEntityId: '549300Z9Y8X7W6V5U4T3',
                      },
                      {
                        name: 'First Platypus Bank',
                        type: 'DATA_PROVIDER',
                        homeUri: 'https://www.platypus.com',
                      },
                      { name: 'Plaid', type: 'DATA_ACCESS_PLATFORM', homeUri: 'https://plaid.com' },
                    ],
                    resources: [
                      {
                        resourceType: 'ACCOUNT',
                        resourceId: 'c25f2f825704cd11',
                        dataClusters: ['ACCOUNT_BASIC', 'ACCOUNT_DETAILED'],
                      },
                    ],
                  },
                ],
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FDXErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          customerId: Type.String(),
          status: Type.Optional(FDXConsentGrantStatusSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fdx/consents/:consentId/revocation',
    describeRoute({
      tags: ['plaid'],
      summary: 'Retrieve FDX consent grant revocation records',
      operationId: 'fdxConsentsRevocationGet',
      description: 'Returns the revocation history of a consent grant.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FDXConsentRevocationsSchema)),
              example: {
                revocations: [
                  {
                    status: 'REVOKED',
                    reason: 'USER_ACTION',
                    initiator: 'DATA_PROVIDER',
                    updatedTime: '2026-01-03T00:00:00Z',
                  },
                ],
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FDXErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ consentId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/fdx/consents/:consentId/revocation',
    describeRoute({
      tags: ['plaid'],
      summary: 'Revoke FDX consent grant',
      operationId: 'fdxConsentsRevoke',
      description:
        "Revokes a consent grant, ending the data recipient's ongoing access to the customer's data.",
      responses: {
        '204': { description: 'No Content' },
        default: {
          description: 'Error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FDXErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ consentId: Type.String() }))),
    validator('json', toStandardSchemaV1(FDXConsentRevocationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fdx/consents/:consentId',
    describeRoute({
      tags: ['plaid'],
      summary: 'Get FDX consent grant',
      operationId: 'fdxConsentsGet',
      description: 'Returns a consent grant by its identifier.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FDXConsentGrantSchema)),
              example: {
                id: '9585694d-3ae5-8863-1234-567890abcdef',
                status: 'ACTIVE',
                createdTime: '2026-01-01T00:00:00Z',
                updatedTime: '2026-01-01T00:00:00Z',
                parties: [
                  {
                    name: 'My Example Client',
                    type: 'DATA_RECIPIENT',
                    homeUri: 'https://example.com',
                    registry: 'PRIVATE',
                    registeredEntityName: 'My Example Client LLC',
                    registeredEntityId: '549300A0B1C2D3E4F5G6',
                  },
                  {
                    name: 'First Platypus Bank',
                    type: 'DATA_PROVIDER',
                    homeUri: 'https://www.platypus.com',
                  },
                  { name: 'Plaid', type: 'DATA_ACCESS_PLATFORM', homeUri: 'https://plaid.com' },
                ],
                resources: [
                  {
                    resourceType: 'ACCOUNT',
                    resourceId: 'b14e1e714693bc00',
                    dataClusters: [
                      'ACCOUNT_BASIC',
                      'BALANCES',
                      'TRANSACTIONS',
                      'SCHEDULED_PAYMENTS',
                    ],
                  },
                ],
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FDXErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ consentId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fdx/recipient/:recipientId',
    describeRoute({
      tags: ['plaid'],
      summary: 'Get Recipient',
      operationId: 'getRecipient',
      description:
        'Returns metadata for a single recipient (application), identified by `recipientId`.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetRecipientResponseSchema)),
              example: {
                recipient_id: '7bf0b839-861e-444e-b103-9007610ffbaf',
                client_name: 'My Example Client',
                logo_uri: 'https://client-logos.plaid.com/logo.png',
                third_party_legal_name: 'My Example Client LLC',
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ recipientId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'oauth-state-id': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
