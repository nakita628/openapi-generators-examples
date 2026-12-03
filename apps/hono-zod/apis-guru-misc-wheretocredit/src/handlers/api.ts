import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ItinerarySchema } from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/1.0/calculate',
    sValidator(
      'json',
      z
        .array(ItinerarySchema)
        .nullable()
        .meta({
          description:
            'Collection of <code>Itinerary</code> to allow multiple frequent flyer mile or point calculations at once.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/1.0/programs', (c) => { throw new Error('Not implemented') })
