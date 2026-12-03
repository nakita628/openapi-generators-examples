import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { NWSOfficeIdSchema } from '../components'

export const officesHandler = new Hono()
  .get('/offices/:officeId', sValidator('param', type({ officeId: NWSOfficeIdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/offices/:officeId/briefing',
    sValidator('param', type({ officeId: NWSOfficeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/briefing/download/latest',
    sValidator('param', type({ officeId: NWSOfficeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/briefing/download/:briefingId',
    sValidator('param', type({ officeId: NWSOfficeIdSchema, briefingId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/headlines/:headlineId',
    sValidator('param', type({ officeId: NWSOfficeIdSchema, headlineId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/headlines',
    sValidator('param', type({ officeId: NWSOfficeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/weatherstories',
    sValidator('param', type({ officeId: NWSOfficeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/weatherstories/download/:imageId',
    sValidator('param', type({ officeId: NWSOfficeIdSchema, imageId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
