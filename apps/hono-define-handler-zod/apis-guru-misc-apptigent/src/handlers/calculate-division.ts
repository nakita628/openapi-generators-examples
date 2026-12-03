import { Hono } from 'hono'
import { postCalculateDivisionHandler } from '../routes'

export const calculateDivisionHandler = new Hono().post(
  '/CalculateDivision',
  postCalculateDivisionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
