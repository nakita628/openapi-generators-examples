import { Hono } from 'hono'
import { getNrlmsise00Handler } from '../routes'

export const nrlmsise00Handler = new Hono().get(
  '/nrlmsise00',
  getNrlmsise00Handler(async (c, { query }) => { throw new Error('Not implemented') }),
)
