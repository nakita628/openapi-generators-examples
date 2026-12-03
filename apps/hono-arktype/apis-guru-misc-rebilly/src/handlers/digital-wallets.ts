import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DigitalWalletValidationSchema } from '../components'

export const digitalWalletsHandler = new Hono().post(
  '/digital-wallets/validation',
  sValidator('json', DigitalWalletValidationSchema),
  (c) => { throw new Error('Not implemented') },
)
