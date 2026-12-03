import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DigitalWalletValidationSchema } from '../components'

export const digitalWalletsHandler = new Hono().post(
  '/digital-wallets/validation',
  sValidator('json', Schema.toStandardSchemaV1(DigitalWalletValidationSchema)),
  (c) => { throw new Error('Not implemented') },
)
