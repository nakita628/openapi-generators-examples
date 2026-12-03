import { Hono } from 'hono'
import { getV1OutputFormatHandler } from '../routes'

export const v1OutputFormatHandler = new Hono().get(
  '/v1.:output_format',
  getV1OutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
