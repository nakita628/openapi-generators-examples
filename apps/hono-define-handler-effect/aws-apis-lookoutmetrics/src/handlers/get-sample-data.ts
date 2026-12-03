import { Hono } from 'hono'
import { postGetSampleDataHandler } from '../routes'

export const getSampleDataHandler = new Hono().post(
  '/GetSampleData',
  postGetSampleDataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
