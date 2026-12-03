import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { NWSOfficeIdSchema } from '../components'

export const officesHandler = new Hono()
  .get(
    '/offices/:officeId',
    sValidator('param', v.object({ officeId: NWSOfficeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/briefing',
    sValidator('param', v.object({ officeId: NWSOfficeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/briefing/download/latest',
    sValidator('param', v.object({ officeId: NWSOfficeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/briefing/download/:briefingId',
    sValidator('param', v.object({ officeId: NWSOfficeIdSchema, briefingId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/headlines/:headlineId',
    sValidator('param', v.object({ officeId: NWSOfficeIdSchema, headlineId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/headlines',
    sValidator('param', v.object({ officeId: NWSOfficeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/weatherstories',
    sValidator('param', v.object({ officeId: NWSOfficeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/weatherstories/download/:imageId',
    sValidator('param', v.object({ officeId: NWSOfficeIdSchema, imageId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
