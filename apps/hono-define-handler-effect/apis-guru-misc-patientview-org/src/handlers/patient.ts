import { Hono } from 'hono'
import { getPatientUserIdBasicHandler } from '../routes'

export const patientHandler = new Hono().get(
  '/patient/:userId/basic',
  getPatientUserIdBasicHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
