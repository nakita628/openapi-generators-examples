import { Hono } from 'hono'
import { getActionCancelResizeHandler, postActionCancelResizeHandler } from '../routes'

export const actionCancelResizeHandler = new Hono()
  .get(
    '/#Action=CancelResize',
    getActionCancelResizeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CancelResize',
    postActionCancelResizeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
