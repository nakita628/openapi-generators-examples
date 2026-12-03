import { Hono } from 'hono'
import { postSimCardOrderPreviewHandler } from '../routes'

export const simCardOrderPreviewHandler = new Hono().post(
  '/sim_card_order_preview',
  postSimCardOrderPreviewHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
