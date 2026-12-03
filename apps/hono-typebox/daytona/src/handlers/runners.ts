import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreateRunnerSchema, RunnerHealthcheckSchema } from '../components'

export const runnersHandler = new Hono()
  .get(
    '/runners',
    tbValidator('query', Type.Object({ regionId: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/runners',
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', CreateRunnerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/runners/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/runners/by-sandbox/:sandboxId',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/runners/by-snapshot-ref',
    tbValidator('query', Type.Object({ ref: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/runners/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/runners/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/runners/:id/full', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/runners/:id/scheduling',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/runners/:id/draining',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/runners/healthcheck', tbValidator('json', RunnerHealthcheckSchema), (c) => { throw new Error('Not implemented') })
