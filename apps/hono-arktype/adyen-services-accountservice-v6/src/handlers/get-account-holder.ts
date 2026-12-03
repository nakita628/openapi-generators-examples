import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { GetAccountHolderRequestSchema } from '../components'

export const getAccountHolderHandler = new Hono().post(
  '/getAccountHolder',
  sValidator('json', GetAccountHolderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
