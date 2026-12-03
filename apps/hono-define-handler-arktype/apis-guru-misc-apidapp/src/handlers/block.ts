import { Hono } from 'hono'
import {
  getBlockHandler,
  optionsBlockHandler,
  getBlockIdHandler,
  optionsBlockIdHandler,
  getBlockIdTransactionHandler,
  optionsBlockIdTransactionHandler,
  getBlockIdTransactionIndexHandler,
  optionsBlockIdTransactionIndexHandler,
} from '../routes'

export const blockHandler = new Hono()
  .get(
    '/block',
    getBlockHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .options(
    '/block',
    optionsBlockHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/block/:id',
    getBlockIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/block/:id',
    optionsBlockIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/block/:id/transaction',
    getBlockIdTransactionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/block/:id/transaction',
    optionsBlockIdTransactionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/block/:id/transaction/:index',
    getBlockIdTransactionIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/block/:id/transaction/:index',
    optionsBlockIdTransactionIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
