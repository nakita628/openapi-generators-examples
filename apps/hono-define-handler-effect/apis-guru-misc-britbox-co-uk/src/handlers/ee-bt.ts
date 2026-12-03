import { Hono } from 'hono'
import { getEeBtEligibilityHandler } from '../routes'

export const eeBtHandler = new Hono().get(
  '/ee-bt/eligibility',
  getEeBtEligibilityHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
