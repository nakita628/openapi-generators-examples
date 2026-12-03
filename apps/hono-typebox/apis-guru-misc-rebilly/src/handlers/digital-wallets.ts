import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DigitalWalletValidationSchema } from '../components'

export const digitalWalletsHandler = new Hono().post(
  '/digital-wallets/validation',
  tbValidator('json', DigitalWalletValidationSchema),
  (c) => { throw new Error('Not implemented') },
)
