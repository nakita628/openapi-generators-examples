import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  DepositSwitchAltCreateRequestSchema,
  DepositSwitchCreateRequestSchema,
  DepositSwitchGetRequestSchema,
  DepositSwitchTokenCreateRequestSchema,
} from '../components'

export const depositSwitchHandler = new Hono()
  .post(
    '/deposit_switch/alt/create',
    tbValidator('json', DepositSwitchAltCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/deposit_switch/create', tbValidator('json', DepositSwitchCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/deposit_switch/get', tbValidator('json', DepositSwitchGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/deposit_switch/token/create',
    tbValidator('json', DepositSwitchTokenCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
