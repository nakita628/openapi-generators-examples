import { Hono } from 'hono'
import { postOcrHandler } from '../routes'

export const ocrHandler = new Hono().post(
  '/ocr',
  postOcrHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
