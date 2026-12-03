import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { GetPciUrlRequestSchema } from '../components'

export const getPciQuestionnaireUrlHandler = new Hono().post(
  '/getPciQuestionnaireUrl',
  tbValidator('json', GetPciUrlRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
