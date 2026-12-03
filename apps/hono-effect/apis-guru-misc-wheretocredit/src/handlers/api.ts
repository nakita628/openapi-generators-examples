import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ItinerarySchema } from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/1.0/calculate',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.NullOr(Schema.Array(ItinerarySchema)).annotate({
          description:
            'Collection of <code>Itinerary</code> to allow multiple frequent flyer mile or point calculations at once.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/1.0/programs', (c) => { throw new Error('Not implemented') })
