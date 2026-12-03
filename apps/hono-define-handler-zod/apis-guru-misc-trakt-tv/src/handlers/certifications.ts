import { Hono } from 'hono'
import { getCertificationsTypeHandler } from '../routes'

export const certificationsHandler = new Hono().get(
  '/certifications/:type',
  getCertificationsTypeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
