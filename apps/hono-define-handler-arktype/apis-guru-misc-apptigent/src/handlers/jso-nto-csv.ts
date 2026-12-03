import { Hono } from 'hono'
import { postJSONtoCSVHandler } from '../routes'

export const jsoNtoCsvHandler = new Hono().post(
  '/JSONtoCSV',
  postJSONtoCSVHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
