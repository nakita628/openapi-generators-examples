import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CloseAccountHolderRequestSchema } from '../components'

export const closeAccountHolderHandler = new Hono().post(
  '/closeAccountHolder',
  tbValidator('json', CloseAccountHolderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
