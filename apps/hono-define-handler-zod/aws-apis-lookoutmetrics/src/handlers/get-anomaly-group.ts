import { Hono } from 'hono'
import { postGetAnomalyGroupHandler } from '../routes'

export const getAnomalyGroupHandler = new Hono().post(
  '/GetAnomalyGroup',
  postGetAnomalyGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
