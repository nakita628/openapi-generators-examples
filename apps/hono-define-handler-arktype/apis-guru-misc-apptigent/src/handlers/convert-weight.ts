import { Hono } from 'hono'
import { postConvertWeightHandler } from '../routes'

export const convertWeightHandler = new Hono().post(
  '/ConvertWeight',
  postConvertWeightHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
