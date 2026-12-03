import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetBlockRequestSchema } from '../components'

export const getBlockHandler = new Hono().post(
  '/getBlock',
  sValidator('header', type({ authorization: 'string' })),
  sValidator('json', GetBlockRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
