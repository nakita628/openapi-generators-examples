import { Hono } from 'hono'
import {
  postContractHandler,
  optionsContractHandler,
  getContractIdHandler,
  postContractIdHandler,
  optionsContractIdHandler,
} from '../routes'

export const contractHandler = new Hono()
  .post(
    '/contract',
    postContractHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .options(
    '/contract',
    optionsContractHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contract/:id',
    getContractIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contract/:id',
    postContractIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/contract/:id',
    optionsContractIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
