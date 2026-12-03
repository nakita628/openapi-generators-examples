import { Hono } from 'hono'
import {
  getErc20Handler,
  postErc20Handler,
  optionsErc20Handler,
  getErc20AddressHandler,
  postErc20AddressHandler,
  optionsErc20AddressHandler,
} from '../routes'

export const erc20Handler = new Hono()
  .get(
    '/erc20',
    getErc20Handler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/erc20',
    postErc20Handler(async (c) => { throw new Error('Not implemented') }),
  )
  .options(
    '/erc20',
    optionsErc20Handler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/erc20/:address',
    getErc20AddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/erc20/:address',
    postErc20AddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/erc20/:address',
    optionsErc20AddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
