import { Hono } from 'hono'
import { getTransferReasonsHandler } from '../routes'

export const transferReasonsHandler = new Hono().get(
  '/transfer-reasons',
  getTransferReasonsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
