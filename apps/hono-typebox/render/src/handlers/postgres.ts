import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { RegionSchema, PostgresPOSTInputSchema, PostgresPATCHInputSchema } from '../components'

export const postgresHandler = new Hono()
  .get(
    '/postgres',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.Array(Type.String())),
        region: Type.Optional(Type.Array(RegionSchema)),
        suspended: Type.Optional(
          Type.Array(Type.Union([Type.Literal('suspended'), Type.Literal('not_suspended')])),
        ),
        createdBefore: Type.Optional(Type.String({ format: 'date-time' })),
        createdAfter: Type.Optional(Type.String({ format: 'date-time' })),
        updatedBefore: Type.Optional(Type.String({ format: 'date-time' })),
        updatedAfter: Type.Optional(Type.String({ format: 'date-time' })),
        ownerId: Type.Optional(Type.Array(Type.String())),
        environmentId: Type.Optional(Type.Array(Type.String())),
        includeReplicas: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/postgres', tbValidator('json', PostgresPOSTInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/postgres/:postgresId',
    tbValidator('param', Type.Object({ postgresId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/postgres/:postgresId',
    tbValidator('param', Type.Object({ postgresId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/postgres/:postgresId',
    tbValidator('param', Type.Object({ postgresId: Type.String() })),
    tbValidator('json', PostgresPATCHInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/connection-info',
    tbValidator('param', Type.Object({ postgresId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/recovery',
    tbValidator('param', Type.Object({ postgresId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres/:postgresId/recovery',
    tbValidator('param', Type.Object({ postgresId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        restoreName: Type.Optional(Type.String({ description: 'Name of the new database.' })),
        restoreTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'The point in time to restore the database to. See `/recovery-info` for restore availability',
          }),
        ),
        datadogApiKey: Type.Optional(
          Type.String({
            description:
              'Datadog API key to use for monitoring the new database. Defaults to the API key of the original database. Use an empty string to prevent copying of the API key to the new database.',
          }),
        ),
        datadogSite: Type.Optional(
          Type.String({
            description:
              'Datadog region code to use for monitoring the new database. Defaults to the region code of the original database. Use an empty string to prevent copying of the region code to the new database.',
          }),
        ),
        plan: Type.Optional(
          Type.String({
            description:
              'The plan to use for the new database. Defaults to the same plan as the original database. Cannot be a lower tier plan than the original database.',
          }),
        ),
        environmentId: Type.Optional(
          Type.String({
            description:
              'The environment to create the new database in. Defaults to the environment of the original database.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres/:postgresId/suspend',
    tbValidator('param', Type.Object({ postgresId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres/:postgresId/resume',
    tbValidator('param', Type.Object({ postgresId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres/:postgresId/restart',
    tbValidator('param', Type.Object({ postgresId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres/:postgresId/failover',
    tbValidator('param', Type.Object({ postgresId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/export',
    tbValidator('param', Type.Object({ postgresId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres/:postgresId/export',
    tbValidator('param', Type.Object({ postgresId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/credentials',
    tbValidator('param', Type.Object({ postgresId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres/:postgresId/credentials',
    tbValidator('param', Type.Object({ postgresId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ username: Type.String({ description: 'Name of the new user.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/postgres/:postgresId/credentials/:username',
    tbValidator('param', Type.Object({ postgresId: Type.String(), username: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/query/processes',
    tbValidator('param', Type.Object({ postgresId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/query/top-queries',
    tbValidator('param', Type.Object({ postgresId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/query/sizes',
    tbValidator('param', Type.Object({ postgresId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/query/table-scans',
    tbValidator('param', Type.Object({ postgresId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
