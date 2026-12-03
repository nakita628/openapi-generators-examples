import { Hono } from 'hono'
import { postCalculateTangentHandler } from '../routes'

export const calculateTangentHandler = new Hono().post(
  '/CalculateTangent',
  postCalculateTangentHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
