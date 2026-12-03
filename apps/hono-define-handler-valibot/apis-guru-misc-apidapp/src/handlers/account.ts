import { Hono } from 'hono'
import {
  postAccountHandler,
  optionsAccountHandler,
  getAccountIdHandler,
  optionsAccountIdHandler,
} from '../routes'

export const accountHandler = new Hono()
  .post(
    '/account',
    postAccountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .options(
    '/account',
    optionsAccountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/:id',
    getAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/account/:id',
    optionsAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
