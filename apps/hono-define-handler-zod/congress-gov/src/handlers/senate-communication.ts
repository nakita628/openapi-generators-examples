import { Hono } from 'hono'
import {
  getSenateCommunicationHandler,
  getSenateCommunicationCongressHandler,
  getSenateCommunicationCongressCommunicationTypeHandler,
  getSenateCommunicationCongressCommunicationTypeCommunicationNumberHandler,
} from '../routes'

export const senateCommunicationHandler = new Hono()
  .get(
    '/senate-communication',
    getSenateCommunicationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/senate-communication/:congress',
    getSenateCommunicationCongressHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/senate-communication/:congress/:communicationType',
    getSenateCommunicationCongressCommunicationTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/senate-communication/:congress/:communicationType/:communicationNumber',
    getSenateCommunicationCongressCommunicationTypeCommunicationNumberHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
