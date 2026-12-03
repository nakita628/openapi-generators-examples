import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AddUpdateEnvVarInputSchema,
  EnvGroupPOSTInputSchema,
  EnvGroupPATCHInputSchema,
} from '../components'

export const envGroupsHandler = new Hono()
  .get(
    '/env-groups',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.Array(Type.String())),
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
  .post('/env-groups', tbValidator('json', EnvGroupPOSTInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/env-groups/:envGroupId',
    tbValidator('param', Type.Object({ envGroupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/env-groups/:envGroupId',
    tbValidator('param', Type.Object({ envGroupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/env-groups/:envGroupId',
    tbValidator('param', Type.Object({ envGroupId: Type.String() })),
    tbValidator('json', EnvGroupPATCHInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/env-groups/:envGroupId/services/:serviceId',
    tbValidator('param', Type.Object({ envGroupId: Type.String(), serviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/env-groups/:envGroupId/services/:serviceId',
    tbValidator('param', Type.Object({ envGroupId: Type.String(), serviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/env-groups/:envGroupId/env-vars/:envVarKey',
    tbValidator('param', Type.Object({ envGroupId: Type.String(), envVarKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/env-groups/:envGroupId/env-vars/:envVarKey',
    tbValidator('param', Type.Object({ envGroupId: Type.String(), envVarKey: Type.String() })),
    tbValidator('json', AddUpdateEnvVarInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/env-groups/:envGroupId/env-vars/:envVarKey',
    tbValidator('param', Type.Object({ envGroupId: Type.String(), envVarKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/env-groups/:envGroupId/secret-files/:envVarKey',
    tbValidator('param', Type.Object({ envGroupId: Type.String(), envVarKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/env-groups/:envGroupId/secret-files/:envVarKey',
    tbValidator('param', Type.Object({ envGroupId: Type.String(), envVarKey: Type.String() })),
    tbValidator('json', Type.Object({ content: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/env-groups/:envGroupId/secret-files/:envVarKey',
    tbValidator('param', Type.Object({ envGroupId: Type.String(), envVarKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
