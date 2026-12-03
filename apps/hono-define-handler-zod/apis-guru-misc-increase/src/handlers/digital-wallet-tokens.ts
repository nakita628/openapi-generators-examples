import { Hono } from 'hono'
import {
  getDigitalWalletTokensHandler,
  getDigitalWalletTokensDigitalWalletTokenIdHandler,
} from '../routes'

export const digitalWalletTokensHandler = new Hono()
  .get(
    '/digital_wallet_tokens',
    getDigitalWalletTokensHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/digital_wallet_tokens/:digital_wallet_token_id',
    getDigitalWalletTokensDigitalWalletTokenIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
