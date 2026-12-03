import { Hono } from 'hono'
import { postGetGasPriceHandler } from '../routes'

export const getGasPriceHandler = new Hono().post(
  '/getGasPrice',
  postGetGasPriceHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
