import { Hono } from 'hono'
import { postDowngradeProofreaderHandler } from '../routes'

export const downgradeProofreaderHandler = new Hono().post(
  '/downgrade-proofreader',
  postDowngradeProofreaderHandler(async (c) => { throw new Error('Not implemented') }),
)
