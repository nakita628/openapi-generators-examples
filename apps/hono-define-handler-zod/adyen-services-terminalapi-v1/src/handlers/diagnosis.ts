import { Hono } from 'hono'
import { postDiagnosisHandler } from '../routes'

export const diagnosisHandler = new Hono().post(
  '/diagnosis',
  postDiagnosisHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
