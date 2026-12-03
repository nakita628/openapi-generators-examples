import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        accountHolderId: z.string().min(1),
        financingType: FinancingTypeSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dynamicOffers/:id/calculate',
    sValidator('param', z.object({ id: z.string().min(1) })),
    sValidator('json', CalculateGrantOfferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dynamicOffers/:id/grantOffer',
    sValidator('param', z.object({ id: z.string().min(1) })),
    sValidator('json', CreateGrantOfferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
