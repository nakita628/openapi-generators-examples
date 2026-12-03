import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CalculateGrantOfferRequestSchema,
  CreateGrantOfferRequestSchema,
  FinancingTypeSchema,
} from '../components'

export const dynamicOffersHandler = new Hono()
  .get(
    '/dynamicOffers',
    sValidator(
      'query',
      v.object({
        accountHolderId: v.pipe(v.string(), v.minCodePoints(1)),
        financingType: v.optional(FinancingTypeSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dynamicOffers/:id/calculate',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.minCodePoints(1)) })),
    sValidator('json', CalculateGrantOfferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dynamicOffers/:id/grantOffer',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.minCodePoints(1)) })),
    sValidator('json', CreateGrantOfferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
