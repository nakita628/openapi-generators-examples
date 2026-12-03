import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  DBRPSchema,
  DBRPsSchema,
  DBRPUpdateSchema,
  DBRPCreateSchema,
  DBRPGetSchema,
  AuthorizationErrorResponse,
  InternalServerErrorResponse,
  ResourceNotFoundErrorResponse,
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

export const dbrpsHandler = new Hono()
  .get(
    '/dbrps',
    describeRoute({
      operationId: 'GetDBRPs',
      tags: ['DBRPs'],
      summary: 'List database retention policy mappings',
      description:
        'Lists database retention policy (DBRP) mappings.\n\n#### Related guide\n\n- [Database and retention policy mapping](https://docs.influxdata.com/influxdb/latest/reference/api/influxdb-1x/dbrp/)\n',
      responses: {
        '200': {
          description:
            'Success. The response body contains a list of database retention policy mappings.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DBRPsSchema)),
              examples: {
                successResponse: {
                  value: {
                    content: [
                      {
                        id: '0a3cbb5dd526a000',
                        database: 'example_database_1',
                        retention_policy: 'autogen',
                        default: true,
                        orgID: 'bea7ea952287f70d',
                        bucketID: '4d4d9d5b61dee751',
                      },
                      {
                        id: '0a3cbcde20e38000',
                        database: 'example_database_2',
                        retention_policy: 'example_retention_policy',
                        default: false,
                        orgID: 'bea7ea952287f70d',
                        bucketID: '4d4d9d5b61dee751',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad request. The request has one or more invalid parameters.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalidRequest: {
                  description: 'The query parameters contain invalid values.\n',
                  value: { code: 'invalid', message: 'invalid ID' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '500': InternalServerErrorResponse,
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          orgID: Type.Optional(Type.String()),
          org: Type.Optional(Type.String()),
          id: Type.Optional(Type.String()),
          bucketID: Type.Optional(Type.String()),
          default: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          db: Type.Optional(Type.String()),
          rp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbrps',
    describeRoute({
      operationId: 'PostDBRP',
      tags: ['DBRPs'],
      summary: 'Add a database retention policy mapping',
      description:
        'Creates a database retention policy (DBRP) mapping and returns the mapping.\n\nUse this endpoint to add InfluxDB 1.x API compatibility to your\nInfluxDB Cloud or InfluxDB OSS 2.x buckets. Your buckets must contain a\nDBRP mapping in order to query and write using the InfluxDB 1.x API.\nobject.\n\n#### Related guide\n\n- [Database and retention policy mapping](https://docs.influxdata.com/influxdb/latest/reference/api/influxdb-1x/dbrp/)\n',
      responses: {
        '201': {
          description: 'Created. The response body contains the database retention policy mapping.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DBRPSchema)),
              examples: {
                successResponse: {
                  value: {
                    id: '0a3cbb5dd526a000',
                    database: 'example_database',
                    retention_policy: 'autogen',
                    default: true,
                    orgID: 'bea7ea952287f70d',
                    bucketID: '4d4d9d5b61dee751',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad request. The mapping in the request has one or more invalid IDs.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalidRequest: {
                  description: 'The query parameters contain invalid values.\n',
                  value: { code: 'invalid', message: 'invalid ID' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(DBRPCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbrps/:dbrpID',
    describeRoute({
      operationId: 'GetDBRPsID',
      tags: ['DBRPs'],
      summary: 'Retrieve a database retention policy mapping',
      description:
        'Retrieves the specified retention policy (DBRP) mapping.\n\n#### Related guide\n\n- [Database and retention policy mapping](https://docs.influxdata.com/influxdb/latest/reference/api/influxdb-1x/dbrp/)\n',
      responses: {
        '200': {
          description: 'Success. The response body contains the DBRP mapping.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DBRPGetSchema)),
              examples: {
                successResponse: {
                  value: {
                    content: {
                      id: '0a3cbb5dd526a000',
                      database: 'example_database_1',
                      retention_policy: 'autogen',
                      default: true,
                      orgID: 'bea7ea952287f70d',
                      bucketID: '4d4d9d5b61dee751',
                    },
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request. Query parameters contain invalid values.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalidRequest: {
                  description: 'The query parameters contain invalid values.\n',
                  value: { code: 'invalid', message: 'invalid ID' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dbrpID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ orgID: Type.Optional(Type.String()), org: Type.Optional(Type.String()) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbrps/:dbrpID',
    describeRoute({
      operationId: 'DeleteDBRPID',
      tags: ['DBRPs'],
      summary: 'Delete a database retention policy',
      description:
        'Deletes the specified database retention policy (DBRP) mapping.\n\n#### Related guide\n\n- [Database and retention policy mapping](https://docs.influxdata.com/influxdb/latest/reference/api/influxdb-1x/dbrp/)\n',
      responses: {
        '204': { description: 'Success. The delete is accepted.' },
        '400': {
          description: 'Bad Request. Query parameters contain invalid values.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalidRequest: {
                  description: 'The query parameters contain invalid values.\n',
                  value: { code: 'invalid', message: 'invalid ID' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dbrpID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ orgID: Type.Optional(Type.String()), org: Type.Optional(Type.String()) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dbrps/:dbrpID',
    describeRoute({
      operationId: 'PatchDBRPID',
      tags: ['DBRPs'],
      summary: 'Update a database retention policy mapping',
      responses: {
        '200': {
          description: 'An updated mapping',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DBRPGetSchema)),
              examples: {
                successResponse: {
                  value: {
                    content: {
                      id: '0a3cbb5dd526a000',
                      database: 'example_database',
                      retention_policy: 'example_retention_policy',
                      default: false,
                      orgID: 'bea7ea952287f70d',
                      bucketID: '4d4d9d5b61dee751',
                    },
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request. Query parameters contain invalid values.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalidRequest: {
                  description: 'The query parameters contain invalid values.\n',
                  value: { code: 'invalid', message: 'invalid ID' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dbrpID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ orgID: Type.Optional(Type.String()), org: Type.Optional(Type.String()) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(DBRPUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
