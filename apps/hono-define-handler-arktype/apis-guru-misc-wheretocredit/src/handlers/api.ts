import { Hono } from 'hono'
import { postApi10CalculateHandler, getApi10ProgramsHandler } from '../routes'

export const apiHandler = new Hono()
  .post(
    '/api/1.0/calculate',
    postApi10CalculateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1.0/programs',
    getApi10ProgramsHandler(async (c) => { throw new Error('Not implemented') }),
  )
