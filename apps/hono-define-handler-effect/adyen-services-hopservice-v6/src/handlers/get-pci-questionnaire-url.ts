import { Hono } from 'hono'
import { postGetPciQuestionnaireUrlHandler } from '../routes'

export const getPciQuestionnaireUrlHandler = new Hono().post(
  '/getPciQuestionnaireUrl',
  postGetPciQuestionnaireUrlHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
