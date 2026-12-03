import { Hono } from 'hono'
import {
  getEmployeesHandler,
  postEmployeesHandler,
  getEmployeesEmployeeIDHandler,
  postEmployeesEmployeeIDHandler,
} from '../routes'

export const employeesHandler = new Hono()
  .get(
    '/Employees',
    getEmployeesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Employees',
    postEmployeesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employees/:EmployeeID',
    getEmployeesEmployeeIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Employees/:EmployeeID',
    postEmployeesEmployeeIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
