import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ItinerarySchema } from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/1.0/calculate',
    tbValidator(
      'json',
      Type.Union([
        Type.Array(ItinerarySchema, {
          description:
            'Collection of <code>Itinerary</code> to allow multiple frequent flyer mile or point calculations at once.',
        }),
        Type.Null(),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/1.0/programs', (c) => { throw new Error('Not implemented') })
