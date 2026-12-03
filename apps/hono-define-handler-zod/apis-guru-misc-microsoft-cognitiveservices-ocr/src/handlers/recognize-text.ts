import { Hono } from 'hono'
import { postRecognizeTextHandler } from '../routes'

export const recognizeTextHandler = new Hono().post(
  '/recognizeText',
  postRecognizeTextHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
