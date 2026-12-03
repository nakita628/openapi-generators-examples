import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const packagesHandler = new Hono()
  .get('/Packages', (c) => { throw new Error('Not implemented') })
  .get(
    '/Packages/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('query', type({ 'assemblyGuid?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Packages/Installed/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({ 'assemblyGuid?': 'string.uuid', 'version?': 'string', 'repositoryUrl?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Packages/Installing/:packageId',
    sValidator('param', type({ packageId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
