import { Hono } from 'hono'
import {
  getBlockchainHandler,
  optionsBlockchainHandler,
  getBlockchainIdHandler,
  optionsBlockchainIdHandler,
} from '../routes'

export const blockchainHandler = new Hono()
  .get(
    '/blockchain',
    getBlockchainHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .options(
    '/blockchain',
    optionsBlockchainHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/blockchain/:id',
    getBlockchainIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/blockchain/:id',
    optionsBlockchainIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
