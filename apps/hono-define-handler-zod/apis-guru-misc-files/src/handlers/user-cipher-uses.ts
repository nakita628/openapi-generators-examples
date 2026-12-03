import { Hono } from 'hono'
import { getUserCipherUsesHandler } from '../routes'

export const userCipherUsesHandler = new Hono().get(
  '/user_cipher_uses',
  getUserCipherUsesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
