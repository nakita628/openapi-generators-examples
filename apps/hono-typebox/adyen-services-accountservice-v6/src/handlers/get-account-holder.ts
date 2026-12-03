import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { GetAccountHolderRequestSchema } from '../components'

export const getAccountHolderHandler = new Hono().post(
  '/getAccountHolder',
  tbValidator('json', GetAccountHolderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
