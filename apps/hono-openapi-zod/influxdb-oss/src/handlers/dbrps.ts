import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              schema: resolver(DBRPsSchema),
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
              schema: resolver(ErrorSchema),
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
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        orgID: z.string().exactOptional(),
        org: z.string().exactOptional(),
        id: z.string().exactOptional(),
        bucketID: z.string().exactOptional(),
        default: z.stringbool().exactOptional(),
        db: z.string().exactOptional(),
        rp: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
              schema: resolver(DBRPSchema),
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
              schema: resolver(ErrorSchema),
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
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', DBRPCreateSchema),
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
              schema: resolver(DBRPGetSchema),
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
              schema: resolver(ErrorSchema),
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
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ dbrpID: z.string() })),
    validator(
      'query',
      z.object({ orgID: z.string().exactOptional(), org: z.string().exactOptional() }),
    ),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
              schema: resolver(ErrorSchema),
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
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ dbrpID: z.string() })),
    validator(
      'query',
      z.object({ orgID: z.string().exactOptional(), org: z.string().exactOptional() }),
    ),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
              schema: resolver(DBRPGetSchema),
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
              schema: resolver(ErrorSchema),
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
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ dbrpID: z.string() })),
    validator(
      'query',
      z.object({ orgID: z.string().exactOptional(), org: z.string().exactOptional() }),
    ),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', DBRPUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
