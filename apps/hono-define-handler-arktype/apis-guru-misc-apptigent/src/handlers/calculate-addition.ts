import { Hono } from 'hono'
import { postCalculateAdditionHandler } from '../routes'

export const calculateAdditionHandler = new Hono().post(
  '/CalculateAddition',
  postCalculateAdditionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
