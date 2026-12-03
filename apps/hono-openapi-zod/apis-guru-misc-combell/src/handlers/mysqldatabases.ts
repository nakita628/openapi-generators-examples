import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BadRequestResponseSchema,
  CreateMySqlDatabaseSchema,
  CreateMySqlUserSchema,
  MySqlDatabaseSchema,
  MySqlUserSchema,
  UpdateUserPasswordRequestSchema,
  UpdateUserStatusRequestSchema,
} from '../components'

export const mysqldatabasesHandler = new Hono()
  .get(
    '/mysqldatabases',
    describeRoute({
      operationId: 'GetMySqlDatabases',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(MySqlDatabaseSchema)) } },
          description: 'Success',
          headers: {
            'X-Paging-Skipped': {
              description: 'The number of results that have been skipped.',
              schema: { type: 'integer' },
            },
            'X-Paging-Take': {
              description:
                'The number of items in the current take. The number might differ from the requested take. It represents the actual number of items returned in the response.',
              schema: { type: 'integer' },
            },
            'X-Paging-TotalResults': {
              description: 'The total number of results regardless of paging.',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Overview of mysql databases',
      tags: ['MySql databases'],
    }),
    validator(
      'query',
      z.object({
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The number of items to skip in the resultset.' })
          .exactOptional(),
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mysqldatabases',
    describeRoute({
      operationId: 'CreateMySqlDatabase',
      responses: {
        '202': { description: 'Success' },
        '400': {
          content: { 'application/json': { schema: resolver(BadRequestResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Create a new mysql database',
      tags: ['MySql databases'],
    }),
    validator('json', CreateMySqlDatabaseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mysqldatabases/:databaseName',
    describeRoute({
      operationId: 'GetMySqlDatabase',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MySqlDatabaseSchema) } },
          description: 'Success',
        },
      },
      summary: 'Get a specific database',
      tags: ['MySql databases'],
    }),
    validator('param', z.object({ databaseName: z.string() })),
    validator('query', z.object({ database_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mysqldatabases/:databaseName',
    describeRoute({
      operationId: 'DeleteDatabase',
      responses: { '204': { description: 'Success' }, '400': { description: 'Bad Request' } },
      summary: 'Delete a mysql database',
      tags: ['MySql databases'],
    }),
    validator('param', z.object({ databaseName: z.string() })),
    validator(
      'query',
      z.object({ database_name: z.string().meta({ description: 'Name of the database.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mysqldatabases/:databaseName/users',
    describeRoute({
      operationId: 'GetDatabaseUsers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(MySqlUserSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Overview of mysql users',
      tags: ['MySql databases'],
    }),
    validator('param', z.object({ databaseName: z.string() })),
    validator(
      'query',
      z.object({ database_name: z.string().meta({ description: 'Name of the database.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mysqldatabases/:databaseName/users',
    describeRoute({
      description: 'The creation of a new mysql user will result in a user with read_only rights.',
      operationId: 'CreateMySqlUser',
      responses: {
        '202': { description: 'Success' },
        '400': {
          content: { 'application/json': { schema: resolver(BadRequestResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Create a new mysql user',
      tags: ['MySql databases'],
    }),
    validator('param', z.object({ databaseName: z.string() })),
    validator(
      'query',
      z.object({ database_name: z.string().meta({ description: 'Name of the database.' }) }),
    ),
    validator('json', CreateMySqlUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mysqldatabases/:databaseName/users/:userName',
    describeRoute({
      description: 'The deletion of a mysql user is allowed for users with read_only rights.',
      operationId: 'DeleteDatabaseUser',
      responses: { '204': { description: 'Success' }, '400': { description: 'Bad Request' } },
      summary: 'Delete a mysql user',
      tags: ['MySql databases'],
    }),
    validator('param', z.object({ databaseName: z.string(), userName: z.string() })),
    validator(
      'query',
      z.object({
        database_name: z.string().meta({ description: 'Name of the database.' }),
        user_name: z.string().meta({ description: 'Name of the user.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mysqldatabases/:databaseName/users/:userName/password',
    describeRoute({
      operationId: 'ChangeDatabaseUserPassword',
      responses: { '204': { description: 'Success' } },
      summary: 'Change password for mysql user',
      tags: ['MySql databases'],
    }),
    validator('param', z.object({ databaseName: z.string(), userName: z.string() })),
    validator(
      'query',
      z.object({
        database_name: z.string().meta({ description: 'Name of the database.' }),
        user_name: z.string().meta({ description: 'Name of the user.' }),
      }),
    ),
    validator('json', UpdateUserPasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mysqldatabases/:databaseName/users/:userName/status',
    describeRoute({
      operationId: 'ChangeDatabaseUserStatus',
      responses: { '204': { description: 'Success' } },
      summary: 'Enable/disable mysql user',
      tags: ['MySql databases'],
    }),
    validator('param', z.object({ databaseName: z.string(), userName: z.string() })),
    validator(
      'query',
      z.object({
        database_name: z.string().meta({ description: 'Name of the database.' }),
        user_name: z.string().meta({ description: 'Name of the user.' }),
      }),
    ),
    validator('json', UpdateUserStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
