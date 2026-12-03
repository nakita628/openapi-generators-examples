import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const infoHandler = new Hono()
  .get('/info', (c) => { throw new Error('Not implemented') })
  .get(
    '/info/details/:endpointName',
    sValidator('param', type({ endpointName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/info/:sectionId', sValidator('param', type({ sectionId: 'string' })), (c) => { throw new Error('Not implemented') })
