import { Hono } from 'hono'
import { postStartIncidentHandler } from '../routes'

export const startIncidentHandler = new Hono().post(
  '/startIncident',
  postStartIncidentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
