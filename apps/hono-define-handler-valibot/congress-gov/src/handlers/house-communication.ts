import { Hono } from 'hono'
import {
  getHouseCommunicationHandler,
  getHouseCommunicationCongressHandler,
  getHouseCommunicationCongressCommunicationTypeHandler,
  getHouseCommunicationCongressCommunicationTypeCommunicationNumberHandler,
} from '../routes'

export const houseCommunicationHandler = new Hono()
  .get(
    '/house-communication',
    getHouseCommunicationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/house-communication/:congress',
    getHouseCommunicationCongressHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/house-communication/:congress/:communicationType',
    getHouseCommunicationCongressCommunicationTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/house-communication/:congress/:communicationType/:communicationNumber',
    getHouseCommunicationCongressCommunicationTypeCommunicationNumberHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
