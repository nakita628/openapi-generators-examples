import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
  .post('/mysqldatabases', sValidator('json', CreateMySqlDatabaseSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/mysqldatabases/:databaseName',
    sValidator('param', z.object({ databaseName: z.string() })),
    sValidator('query', z.object({ database_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mysqldatabases/:databaseName',
    sValidator('param', z.object({ databaseName: z.string() })),
    sValidator(
      'query',
      z.object({ database_name: z.string().meta({ description: 'Name of the database.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mysqldatabases/:databaseName/users',
    sValidator('param', z.object({ databaseName: z.string() })),
    sValidator(
      'query',
      z.object({ database_name: z.string().meta({ description: 'Name of the database.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mysqldatabases/:databaseName/users',
    sValidator('param', z.object({ databaseName: z.string() })),
    sValidator(
      'query',
      z.object({ database_name: z.string().meta({ description: 'Name of the database.' }) }),
    ),
    sValidator('json', CreateMySqlUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mysqldatabases/:databaseName/users/:userName',
    sValidator('param', z.object({ databaseName: z.string(), userName: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ databaseName: z.string(), userName: z.string() })),
    sValidator(
      'query',
      z.object({
        database_name: z.string().meta({ description: 'Name of the database.' }),
        user_name: z.string().meta({ description: 'Name of the user.' }),
      }),
    ),
    sValidator('json', UpdateUserPasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mysqldatabases/:databaseName/users/:userName/status',
    sValidator('param', z.object({ databaseName: z.string(), userName: z.string() })),
    sValidator(
      'query',
      z.object({
        database_name: z.string().meta({ description: 'Name of the database.' }),
        user_name: z.string().meta({ description: 'Name of the user.' }),
      }),
    ),
    sValidator('json', UpdateUserStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
