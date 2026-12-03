import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { NWSOfficeIdSchema } from '../components'

export const officesHandler = new Hono()
  .get(
    '/offices/:officeId',
    tbValidator('param', Type.Object({ officeId: NWSOfficeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/briefing',
    tbValidator('param', Type.Object({ officeId: NWSOfficeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/briefing/download/latest',
    tbValidator('param', Type.Object({ officeId: NWSOfficeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/briefing/download/:briefingId',
    tbValidator('param', Type.Object({ officeId: NWSOfficeIdSchema, briefingId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/headlines/:headlineId',
    tbValidator('param', Type.Object({ officeId: NWSOfficeIdSchema, headlineId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/headlines',
    tbValidator('param', Type.Object({ officeId: NWSOfficeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/weatherstories',
    tbValidator('param', Type.Object({ officeId: NWSOfficeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/weatherstories/download/:imageId',
    tbValidator('param', Type.Object({ officeId: NWSOfficeIdSchema, imageId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
