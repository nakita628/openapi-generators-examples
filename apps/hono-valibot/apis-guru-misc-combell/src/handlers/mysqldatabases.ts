import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          skip: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('The number of items to skip in the resultset.'),
          ),
          take: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/mysqldatabases', sValidator('json', CreateMySqlDatabaseSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/mysqldatabases/:databaseName',
    sValidator('param', v.object({ databaseName: v.string() })),
    sValidator('query', v.object({ database_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mysqldatabases/:databaseName',
    sValidator('param', v.object({ databaseName: v.string() })),
    sValidator(
      'query',
      v.object({ database_name: v.pipe(v.string(), v.description('Name of the database.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mysqldatabases/:databaseName/users',
    sValidator('param', v.object({ databaseName: v.string() })),
    sValidator(
      'query',
      v.object({ database_name: v.pipe(v.string(), v.description('Name of the database.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mysqldatabases/:databaseName/users',
    sValidator('param', v.object({ databaseName: v.string() })),
    sValidator(
      'query',
      v.object({ database_name: v.pipe(v.string(), v.description('Name of the database.')) }),
    ),
    sValidator('json', CreateMySqlUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mysqldatabases/:databaseName/users/:userName',
    sValidator('param', v.object({ databaseName: v.string(), userName: v.string() })),
    sValidator(
      'query',
      v.object({
        database_name: v.pipe(v.string(), v.description('Name of the database.')),
        user_name: v.pipe(v.string(), v.description('Name of the user.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mysqldatabases/:databaseName/users/:userName/password',
    sValidator('param', v.object({ databaseName: v.string(), userName: v.string() })),
    sValidator(
      'query',
      v.object({
        database_name: v.pipe(v.string(), v.description('Name of the database.')),
        user_name: v.pipe(v.string(), v.description('Name of the user.')),
      }),
    ),
    sValidator('json', UpdateUserPasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mysqldatabases/:databaseName/users/:userName/status',
    sValidator('param', v.object({ databaseName: v.string(), userName: v.string() })),
    sValidator(
      'query',
      v.object({
        database_name: v.pipe(v.string(), v.description('Name of the database.')),
        user_name: v.pipe(v.string(), v.description('Name of the user.')),
      }),
    ),
    sValidator('json', UpdateUserStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
