import { Hono } from 'hono'
import {
  getActionCancelConversionTaskHandler,
  postActionCancelConversionTaskHandler,
} from '../routes'

export const actionCancelConversionTaskHandler = new Hono()
  .get(
    '/#Action=CancelConversionTask',
    getActionCancelConversionTaskHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CancelConversionTask',
    postActionCancelConversionTaskHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
