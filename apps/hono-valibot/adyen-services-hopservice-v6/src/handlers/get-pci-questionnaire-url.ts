import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { GetPciUrlRequestSchema } from '../components'

export const getPciQuestionnaireUrlHandler = new Hono().post(
  '/getPciQuestionnaireUrl',
  sValidator('json', GetPciUrlRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
