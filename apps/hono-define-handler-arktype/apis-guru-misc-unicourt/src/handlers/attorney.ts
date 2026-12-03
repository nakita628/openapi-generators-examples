import { Hono } from 'hono'
import {
  getAttorneyAttorneyIdHandler,
  getAttorneyAttorneyIdAssociatedPartiesHandler,
} from '../routes'

export const attorneyHandler = new Hono()
  .get(
    '/attorney/:attorneyId',
    getAttorneyAttorneyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/attorney/:attorneyId/associatedParties',
    getAttorneyAttorneyIdAssociatedPartiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
