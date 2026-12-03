import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  EnvironmentPOSTInputSchema,
  EnvironmentResourcesPOSTInputSchema,
  EnvironmentPATCHInputSchema,
} from '../components'

export const environmentsHandler = new Hono()
  .get(
    '/environments',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.Array(Type.String())),
        projectId: Type.Array(Type.String()),
        createdBefore: Type.Optional(Type.String({ format: 'date-time' })),
        createdAfter: Type.Optional(Type.String({ format: 'date-time' })),
        updatedBefore: Type.Optional(Type.String({ format: 'date-time' })),
        updatedAfter: Type.Optional(Type.String({ format: 'date-time' })),
        ownerId: Type.Optional(Type.Array(Type.String())),
        environmentId: Type.Optional(Type.Array(Type.String())),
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
  .post('/environments', tbValidator('json', EnvironmentPOSTInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/environments/:environmentId',
    tbValidator('param', Type.Object({ environmentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/environments/:environmentId',
    tbValidator('param', Type.Object({ environmentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/environments/:environmentId',
    tbValidator('param', Type.Object({ environmentId: Type.String() })),
    tbValidator('json', EnvironmentPATCHInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/environments/:environmentId/resources',
    tbValidator('param', Type.Object({ environmentId: Type.String() })),
    tbValidator('json', EnvironmentResourcesPOSTInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/environments/:environmentId/resources',
    tbValidator('param', Type.Object({ environmentId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        resourceIds: Type.Array(
          Type.String({
            description:
              'The ID of an env group, a service, a Postgres database, or a Redis instance',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
