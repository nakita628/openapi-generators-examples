import { Hono } from 'hono'
import { getAwayStatusReasonsHandler } from '../routes'

export const awayStatusReasonsHandler = new Hono().get(
  '/away_status_reasons',
  getAwayStatusReasonsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
