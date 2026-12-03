import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { NetworkUnblockSchema } from '../components'

export const networkUnblockHandler = new Hono().post(
  '/network-unblock',
  sValidator('json', NetworkUnblockSchema),
  (c) => { throw new Error('Not implemented') },
)
