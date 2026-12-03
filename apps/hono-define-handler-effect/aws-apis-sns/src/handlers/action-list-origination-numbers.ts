import { Hono } from 'hono'
import {
  getActionListOriginationNumbersHandler,
  postActionListOriginationNumbersHandler,
} from '../routes'

export const actionListOriginationNumbersHandler = new Hono()
  .get(
    '/#Action=ListOriginationNumbers',
    getActionListOriginationNumbersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListOriginationNumbers',
    postActionListOriginationNumbersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
