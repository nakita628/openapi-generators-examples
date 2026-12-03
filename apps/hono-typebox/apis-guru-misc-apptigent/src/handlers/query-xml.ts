import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputDataQuerySchema } from '../components'

export const queryXmlHandler = new Hono().post(
  '/QueryXML',
  tbValidator('json', InputDataQuerySchema),
  (c) => { throw new Error('Not implemented') },
)
