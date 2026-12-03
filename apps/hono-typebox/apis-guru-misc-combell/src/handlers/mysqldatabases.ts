import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreateMySqlDatabaseSchema,
  CreateMySqlUserSchema,
  UpdateUserPasswordRequestSchema,
  UpdateUserStatusRequestSchema,
} from '../components'

export const mysqldatabasesHandler = new Hono()
  .get(
    '/mysqldatabases',
    tbValidator(
      'query',
      Type.Object({
        skip: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        take: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/mysqldatabases', tbValidator('json', CreateMySqlDatabaseSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/mysqldatabases/:databaseName',
    tbValidator('param', Type.Object({ databaseName: Type.String() })),
    tbValidator('query', Type.Object({ database_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mysqldatabases/:databaseName',
    tbValidator('param', Type.Object({ databaseName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ database_name: Type.String({ description: 'Name of the database.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mysqldatabases/:databaseName/users',
    tbValidator('param', Type.Object({ databaseName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ database_name: Type.String({ description: 'Name of the database.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mysqldatabases/:databaseName/users',
    tbValidator('param', Type.Object({ databaseName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ database_name: Type.String({ description: 'Name of the database.' }) }),
    ),
    tbValidator('json', CreateMySqlUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mysqldatabases/:databaseName/users/:userName',
    tbValidator('param', Type.Object({ databaseName: Type.String(), userName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        database_name: Type.String({ description: 'Name of the database.' }),
        user_name: Type.String({ description: 'Name of the user.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mysqldatabases/:databaseName/users/:userName/password',
    tbValidator('param', Type.Object({ databaseName: Type.String(), userName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        database_name: Type.String({ description: 'Name of the database.' }),
        user_name: Type.String({ description: 'Name of the user.' }),
      }),
    ),
    tbValidator('json', UpdateUserPasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mysqldatabases/:databaseName/users/:userName/status',
    tbValidator('param', Type.Object({ databaseName: Type.String(), userName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        database_name: Type.String({ description: 'Name of the database.' }),
        user_name: Type.String({ description: 'Name of the user.' }),
      }),
    ),
    tbValidator('json', UpdateUserStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
