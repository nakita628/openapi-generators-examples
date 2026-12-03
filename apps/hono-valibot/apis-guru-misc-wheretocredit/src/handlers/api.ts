import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ItinerarySchema } from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/1.0/calculate',
    sValidator(
      'json',
      v.pipe(
        v.nullable(v.array(ItinerarySchema)),
        v.description(
          'Collection of <code>Itinerary</code> to allow multiple frequent flyer mile or point calculations at once.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/1.0/programs', (c) => { throw new Error('Not implemented') })
