import { Hono } from 'hono'
import { postCalculateNthRootHandler } from '../routes'

export const calculateNthRootHandler = new Hono().post(
  '/CalculateNthRoot',
  postCalculateNthRootHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
