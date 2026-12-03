import { Hono } from 'hono'
import {
  postEeMsisdnHandler,
  postEeOffersHandler,
  putEePinHandler,
  postEePinHandler,
  getEePlansHandler,
  getEePlansIdHandler,
  getEeTokenCreateHandler,
} from '../routes'

export const eeHandler = new Hono()
  .post(
    '/ee/msisdn',
    postEeMsisdnHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ee/offers',
    postEeOffersHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ee/pin',
    putEePinHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ee/pin',
    postEePinHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ee/plans',
    getEePlansHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ee/plans/:id',
    getEePlansIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ee/token/create',
    getEeTokenCreateHandler(async (c) => { throw new Error('Not implemented') }),
  )
