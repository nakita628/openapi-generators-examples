import { Hono } from 'hono'
import { postGetEthereumBalanceHandler } from '../routes'

export const getEthereumBalanceHandler = new Hono().post(
  '/getEthereumBalance',
  postGetEthereumBalanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
