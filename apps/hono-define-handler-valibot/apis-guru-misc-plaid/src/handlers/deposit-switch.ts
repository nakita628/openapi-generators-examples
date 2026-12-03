import { Hono } from 'hono'
import {
  postDepositSwitchAltCreateHandler,
  postDepositSwitchCreateHandler,
  postDepositSwitchGetHandler,
  postDepositSwitchTokenCreateHandler,
} from '../routes'

export const depositSwitchHandler = new Hono()
  .post(
    '/deposit_switch/alt/create',
    postDepositSwitchAltCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/deposit_switch/create',
    postDepositSwitchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/deposit_switch/get',
    postDepositSwitchGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/deposit_switch/token/create',
    postDepositSwitchTokenCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
