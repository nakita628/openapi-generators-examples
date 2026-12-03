import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateMySqlDatabaseSchema,
  CreateMySqlUserSchema,
  UpdateUserPasswordRequestSchema,
  UpdateUserStatusRequestSchema,
} from '../components'

export const mysqldatabasesHandler = new Hono()
  .get(
    '/mysqldatabases',
    sValidator(
      'query',
      type({
        'skip?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The number of items to skip in the resultset.'),
        'take?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/mysqldatabases', sValidator('json', CreateMySqlDatabaseSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/mysqldatabases/:databaseName',
    sValidator('param', type({ databaseName: 'string' })),
    sValidator('query', type({ database_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mysqldatabases/:databaseName',
    sValidator('param', type({ databaseName: 'string' })),
    sValidator('query', type({ database_name: type('string').describe('Name of the database.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mysqldatabases/:databaseName/users',
    sValidator('param', type({ databaseName: 'string' })),
    sValidator('query', type({ database_name: type('string').describe('Name of the database.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mysqldatabases/:databaseName/users',
    sValidator('param', type({ databaseName: 'string' })),
    sValidator('query', type({ database_name: type('string').describe('Name of the database.') })),
    sValidator('json', CreateMySqlUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mysqldatabases/:databaseName/users/:userName',
    sValidator('param', type({ databaseName: 'string', userName: 'string' })),
    sValidator(
      'query',
      type({
        database_name: type('string').describe('Name of the database.'),
        user_name: type('string').describe('Name of the user.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mysqldatabases/:databaseName/users/:userName/password',
    sValidator('param', type({ databaseName: 'string', userName: 'string' })),
    sValidator(
      'query',
      type({
        database_name: type('string').describe('Name of the database.'),
        user_name: type('string').describe('Name of the user.'),
      }),
    ),
    sValidator('json', UpdateUserPasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mysqldatabases/:databaseName/users/:userName/status',
    sValidator('param', type({ databaseName: 'string', userName: 'string' })),
    sValidator(
      'query',
      type({
        database_name: type('string').describe('Name of the database.'),
        user_name: type('string').describe('Name of the user.'),
      }),
    ),
    sValidator('json', UpdateUserStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
