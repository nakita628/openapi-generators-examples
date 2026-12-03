import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ExportAddressRequestSchema } from '../components'

export const exportAddressHandler = new Hono().post(
  '/exportAddress',
  sValidator('header', type({ authorization: 'string' })),
  sValidator('json', ExportAddressRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
