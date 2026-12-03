import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputJsonConversionHTMLSchema } from '../components'

export const jsoNtoHtmlHandler = new Hono().post(
  '/JSONtoHTML',
  sValidator('json', InputJsonConversionHTMLSchema),
  (c) => { throw new Error('Not implemented') },
)
