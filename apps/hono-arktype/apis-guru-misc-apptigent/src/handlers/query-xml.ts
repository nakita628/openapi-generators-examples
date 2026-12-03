import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputDataQuerySchema } from '../components'

export const queryXmlHandler = new Hono().post(
  '/QueryXML',
  sValidator('json', InputDataQuerySchema),
  (c) => { throw new Error('Not implemented') },
)
