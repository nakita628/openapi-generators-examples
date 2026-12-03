import { Hono } from 'hono'
import { getEmployeesIdHandler } from '../routes'

export const employeesHandler = new Hono().get(
  '/employees/:id',
  getEmployeesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
