import { Hono } from 'hono'
import { postBetComplexHandler, postBetSingleHandler } from '../routes'

export const betHandler = new Hono()
  .post(
    '/bet/complex',
    postBetComplexHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bet/single',
    postBetSingleHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
