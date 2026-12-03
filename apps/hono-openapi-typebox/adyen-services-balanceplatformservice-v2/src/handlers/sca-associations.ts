import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApproveAssociationRequestSchema,
  ApproveAssociationResponseSchema,
  DefaultErrorResponseEntitySchema,
  ListAssociationsResponseSchema,
  RemoveAssociationRequestSchema,
  ScaEntityTypeSchema,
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

export const scaAssociationsHandler = new Hono()
  .get(
    '/scaAssociations',
    describeRoute({
      tags: ['SCA association management'],
      summary: 'Get a list of devices associated with an entity',
      description: 'Returns a paginated list of the SCA devices associated with a specific entity.',
      operationId: 'get-scaAssociations',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListAssociationsResponseSchema)),
              examples: {
                'List SCA Associations Response': {
                  summary: 'Response for listing SCA associations.',
                  description:
                    'This response provides a paginated list of Strong Customer Authentication (SCA) device information for an associated entity.',
                  value: {
                    _links: {
                      self: {
                        href: 'https://exampledomain.com/bcl/api/v2/scaAssociations?pageNumber=0&entityType=accountHolder&pageSize=10&entityId=AH3227J223222D5HHM4779X6X',
                      },
                    },
                    itemsTotal: 2,
                    pagesTotal: 1,
                    data: [
                      {
                        scaDeviceId: 'BSDR11111111111A1AAA1AAAAA1AA1',
                        scaDeviceName: 'Device 1',
                        scaDeviceType: 'ios',
                        entityType: 'accountHolder',
                        entityId: 'AH00000000000000000000001',
                        status: 'active',
                        createdAt: '2025-09-02T14:39:17.232Z',
                      },
                      {
                        scaDeviceId: 'BSDR22222222222B2BBB2BBBBB2BB2',
                        scaDeviceName: 'Device 2',
                        scaDeviceType: 'ios',
                        entityType: 'accountHolder',
                        entityId: 'AH00000000000000000000001',
                        status: 'pendingApproval',
                        createdAt: '2025-09-02T14:39:17.232Z',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad request - The request contains invalid input and fails validation.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - Authentication required.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - The server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          entityType: ScaEntityTypeSchema,
          entityId: Type.String({ minLength: 1, maxLength: 100 }),
          pageSize: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 10,
              () => 'must be <= 10',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          pageNumber: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scaAssociations',
    describeRoute({
      tags: ['SCA association management'],
      summary: 'Delete association to devices',
      description: 'Deletes one or more SCA associations for a device.',
      operationId: 'delete-scaAssociations',
      responses: {
        '204': { description: 'No Content - Successful association deletion.' },
        '401': {
          description: 'Unauthorized - Authentication required.',
          headers: {
            'WWW-Authenticate': {
              description:
                'Authentication header, a string that you must pass to the authentication SDK to continue with the deletion process.',
              style: 'simple',
              explode: false,
              schema: {},
            },
          },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - The server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'www-authenticate': Type.String({ minLength: 1, maxLength: 20000 }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(RemoveAssociationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/scaAssociations',
    describeRoute({
      tags: ['SCA association management'],
      summary: 'Approve a pending approval association',
      description: 'Approves a previously created association that is in a pending state.',
      operationId: 'patch-scaAssociations',
      responses: {
        '200': {
          description: 'OK - Successful approval',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApproveAssociationResponseSchema)),
              examples: {
                'Approve SCA Association Response': {
                  summary: 'Response for a successful SCA association approval.',
                  description:
                    'This response indicates that the SCA association has been successfully approved.',
                  value: {
                    scaAssociations: [
                      {
                        scaDeviceId: 'BSDR42XV3223223S5N6CDQDGH53M8H',
                        entityType: 'accountHolder',
                        entityId: 'AH00000000000000000000001',
                        status: 'active',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Authentication required.',
          headers: {
            'WWW-Authenticate': {
              description:
                'Authentication header, a string that you must pass to the authentication SDK to continue with the association approval process.',
              style: 'simple',
              explode: false,
              schema: {},
            },
          },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - The server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'www-authenticate': Type.String({ minLength: 1, maxLength: 20000 }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(ApproveAssociationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
