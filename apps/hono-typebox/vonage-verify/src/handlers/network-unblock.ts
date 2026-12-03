import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { NetworkUnblockSchema } from '../components'

export const networkUnblockHandler = new Hono().post(
  '/network-unblock',
  tbValidator('json', NetworkUnblockSchema),
  (c) => { throw new Error('Not implemented') },
)
