import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  DepositSwitchAltCreateRequestSchema,
  DepositSwitchCreateRequestSchema,
  DepositSwitchGetRequestSchema,
  DepositSwitchTokenCreateRequestSchema,
} from '../components'

export const depositSwitchHandler = new Hono()
  .post(
    '/deposit_switch/alt/create',
    sValidator('json', DepositSwitchAltCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/deposit_switch/create', sValidator('json', DepositSwitchCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/deposit_switch/get', sValidator('json', DepositSwitchGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/deposit_switch/token/create',
    sValidator('json', DepositSwitchTokenCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
