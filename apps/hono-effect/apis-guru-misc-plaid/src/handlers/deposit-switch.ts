import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  DepositSwitchAltCreateRequestSchema,
  DepositSwitchCreateRequestSchema,
  DepositSwitchGetRequestSchema,
  DepositSwitchTokenCreateRequestSchema,
} from '../components'

export const depositSwitchHandler = new Hono()
  .post(
    '/deposit_switch/alt/create',
    sValidator('json', Schema.toStandardSchemaV1(DepositSwitchAltCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deposit_switch/create',
    sValidator('json', Schema.toStandardSchemaV1(DepositSwitchCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deposit_switch/get',
    sValidator('json', Schema.toStandardSchemaV1(DepositSwitchGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deposit_switch/token/create',
    sValidator('json', Schema.toStandardSchemaV1(DepositSwitchTokenCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
