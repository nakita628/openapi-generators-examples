import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  CalculateGrantOfferRequestSchema,
  CreateGrantOfferRequestSchema,
  FinancingTypeSchema,
} from '../components'

export const dynamicOffersHandler = new Hono()
  .get(
    '/dynamicOffers',
    tbValidator(
      'query',
      Type.Object({
        accountHolderId: Type.String({ minLength: 1 }),
        financingType: Type.Optional(FinancingTypeSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dynamicOffers/:id/calculate',
    tbValidator('param', Type.Object({ id: Type.String({ minLength: 1 }) })),
    tbValidator('json', CalculateGrantOfferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dynamicOffers/:id/grantOffer',
    tbValidator('param', Type.Object({ id: Type.String({ minLength: 1 }) })),
    tbValidator('json', CreateGrantOfferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
