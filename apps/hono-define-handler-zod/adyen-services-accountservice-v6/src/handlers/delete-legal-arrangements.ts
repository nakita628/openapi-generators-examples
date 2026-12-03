import { Hono } from 'hono'
import { postDeleteLegalArrangementsHandler } from '../routes'

export const deleteLegalArrangementsHandler = new Hono().post(
  '/deleteLegalArrangements',
  postDeleteLegalArrangementsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
