import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CloseAccountHolderRequestSchema } from '../components'

export const closeAccountHolderHandler = new Hono().post(
  '/closeAccountHolder',
  sValidator('json', CloseAccountHolderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
