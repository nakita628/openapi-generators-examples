import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ApproveAssociationRequestSchema,
  ApproveAssociationResponseSchema,
  DefaultErrorResponseEntitySchema,
  ListAssociationsResponseSchema,
  RemoveAssociationRequestSchema,
  ScaEntityTypeSchema,
} from '../components'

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
              schema: resolver(Schema.toStandardSchemaV1(ListAssociationsResponseSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - Authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - The server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entityType: ScaEntityTypeSchema,
          entityId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(10),
            ),
          pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - The server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'www-authenticate': Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20000, {
              expected: 'a string of at most 20000 characters',
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RemoveAssociationRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(ApproveAssociationResponseSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - The server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'www-authenticate': Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20000, {
              expected: 'a string of at most 20000 characters',
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApproveAssociationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
