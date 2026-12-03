import { Elysia, t } from 'elysia'
import {
  BadRequestResponseSchema,
  CreateMySqlDatabaseSchema,
  CreateMySqlUserSchema,
  MySqlDatabaseSchema,
  MySqlUserSchema,
  UpdateUserPasswordRequestSchema,
  UpdateUserStatusRequestSchema,
  UserRightsSchema,
  ValidationErrorMessageSchema,
} from '../../components/schemas'
import { MysqldatabasesModel } from './model'

export const mysqldatabases = new Elysia()
  .model({
    BadRequestResponse: BadRequestResponseSchema,
    CreateMySqlDatabase: CreateMySqlDatabaseSchema,
    CreateMySqlUser: CreateMySqlUserSchema,
    MySqlDatabase: MySqlDatabaseSchema,
    MySqlUser: MySqlUserSchema,
    UpdateUserPasswordRequest: UpdateUserPasswordRequestSchema,
    UpdateUserStatusRequest: UpdateUserStatusRequestSchema,
    UserRights: UserRightsSchema,
    ValidationErrorMessage: ValidationErrorMessageSchema,
  })
  .get('/mysqldatabases', ({ query }) => { throw new Error('Not implemented') }, {
    query: MysqldatabasesModel.GetMySqlDatabasesQuery,
    response: { 200: MysqldatabasesModel.GetMySqlDatabasesResponse200 },
    detail: {
      tags: ['MySql databases'],
      summary: 'Overview of mysql databases',
      operationId: 'GetMySqlDatabases',
    },
  })
  .post('/mysqldatabases', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateMySqlDatabase',
    response: { 202: t.Void(), 400: 'BadRequestResponse' },
    detail: {
      tags: ['MySql databases'],
      summary: 'Create a new mysql database',
      operationId: 'CreateMySqlDatabase',
    },
  })
  .get('/mysqldatabases/:databaseName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MysqldatabasesModel.GetMySqlDatabaseParams,
    query: MysqldatabasesModel.GetMySqlDatabaseQuery,
    response: { 200: 'MySqlDatabase' },
    detail: {
      tags: ['MySql databases'],
      summary: 'Get a specific database',
      operationId: 'GetMySqlDatabase',
    },
  })
  .delete('/mysqldatabases/:databaseName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MysqldatabasesModel.DeleteDatabaseParams,
    query: MysqldatabasesModel.DeleteDatabaseQuery,
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['MySql databases'],
      summary: 'Delete a mysql database',
      operationId: 'DeleteDatabase',
    },
  })
  .get('/mysqldatabases/:databaseName/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MysqldatabasesModel.GetDatabaseUsersParams,
    query: MysqldatabasesModel.GetDatabaseUsersQuery,
    response: { 200: MysqldatabasesModel.GetDatabaseUsersResponse200 },
    detail: {
      tags: ['MySql databases'],
      summary: 'Overview of mysql users',
      operationId: 'GetDatabaseUsers',
    },
  })
  .post('/mysqldatabases/:databaseName/users', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MysqldatabasesModel.CreateMySqlUserParams,
    query: MysqldatabasesModel.CreateMySqlUserQuery,
    body: 'CreateMySqlUser',
    response: { 202: t.Void(), 400: 'BadRequestResponse' },
    detail: {
      tags: ['MySql databases'],
      summary: 'Create a new mysql user',
      description: 'The creation of a new mysql user will result in a user with read_only rights.',
      operationId: 'CreateMySqlUser',
    },
  })
  .delete('/mysqldatabases/:databaseName/users/:userName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MysqldatabasesModel.DeleteDatabaseUserParams,
    query: MysqldatabasesModel.DeleteDatabaseUserQuery,
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['MySql databases'],
      summary: 'Delete a mysql user',
      description: 'The deletion of a mysql user is allowed for users with read_only rights.',
      operationId: 'DeleteDatabaseUser',
    },
  })
  .put('/mysqldatabases/:databaseName/users/:userName/password', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MysqldatabasesModel.ChangeDatabaseUserPasswordParams,
    query: MysqldatabasesModel.ChangeDatabaseUserPasswordQuery,
    body: 'UpdateUserPasswordRequest',
    response: { 204: t.Void() },
    detail: {
      tags: ['MySql databases'],
      summary: 'Change password for mysql user',
      operationId: 'ChangeDatabaseUserPassword',
    },
  })
  .put('/mysqldatabases/:databaseName/users/:userName/status', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MysqldatabasesModel.ChangeDatabaseUserStatusParams,
    query: MysqldatabasesModel.ChangeDatabaseUserStatusQuery,
    body: 'UpdateUserStatusRequest',
    response: { 204: t.Void() },
    detail: {
      tags: ['MySql databases'],
      summary: 'Enable/disable mysql user',
      operationId: 'ChangeDatabaseUserStatus',
    },
  })
