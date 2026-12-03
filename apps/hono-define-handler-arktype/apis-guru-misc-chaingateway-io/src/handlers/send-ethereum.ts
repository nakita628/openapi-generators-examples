import { Hono } from 'hono'
import { postSendEthereumHandler } from '../routes'

export const sendEthereumHandler = new Hono().post(
  '/sendEthereum',
  postSendEthereumHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
