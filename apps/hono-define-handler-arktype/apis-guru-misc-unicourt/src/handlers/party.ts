import { Hono } from 'hono'
import { getPartyPartyIdHandler, getPartyPartyIdAssociatedAttorneysHandler } from '../routes'

export const partyHandler = new Hono()
  .get(
    '/party/:partyId',
    getPartyPartyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/party/:partyId/associatedAttorneys',
    getPartyPartyIdAssociatedAttorneysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
