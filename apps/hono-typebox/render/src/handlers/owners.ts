import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TeamMemberRoleSchema } from '../components'

export const ownersHandler = new Hono()
  .delete(
    '/owners/:ownerId/members/:userId',
    tbValidator(
      'param',
      Type.Object({
        ownerId: Type.String(),
        userId: Type.String({
          pattern: '^usr-[0-9a-v]{20}$',
          examples: ['usr-5k6m7n8p9q0r1s2t3u4v'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/owners/:ownerId/members/:userId',
    tbValidator(
      'param',
      Type.Object({
        ownerId: Type.String(),
        userId: Type.String({
          pattern: '^usr-[0-9a-v]{20}$',
          examples: ['usr-5k6m7n8p9q0r1s2t3u4v'],
        }),
      }),
    ),
    tbValidator('json', Type.Object({ role: TeamMemberRoleSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/owners',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.Array(Type.String())),
        email: Type.Optional(Type.Array(Type.String())),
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
  .get('/owners/:ownerId', tbValidator('param', Type.Object({ ownerId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/owners/:ownerId/members',
    tbValidator('param', Type.Object({ ownerId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/owners/:ownerId/audit-logs',
    tbValidator('param', Type.Object({ ownerId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        startTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2023-01-01T00:00:00Z'] }),
        ),
        endTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2023-12-31T23:59:59Z'] }),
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
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
