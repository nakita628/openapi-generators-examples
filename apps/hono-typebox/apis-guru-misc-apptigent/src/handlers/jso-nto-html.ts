import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputJsonConversionHTMLSchema } from '../components'

export const jsoNtoHtmlHandler = new Hono().post(
  '/JSONtoHTML',
  tbValidator('json', InputJsonConversionHTMLSchema),
  (c) => { throw new Error('Not implemented') },
)
