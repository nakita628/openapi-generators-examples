import { Hono } from 'hono'
import {
  getStatutoryLeavesSummaryEmployeeIDHandler,
  postStatutoryLeavesSickHandler,
  getStatutoryLeavesSickStatutorySickLeaveIDHandler,
} from '../routes'

export const statutoryLeavesHandler = new Hono()
  .get(
    '/StatutoryLeaves/Summary/:EmployeeID',
    getStatutoryLeavesSummaryEmployeeIDHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/StatutoryLeaves/Sick',
    postStatutoryLeavesSickHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/StatutoryLeaves/Sick/:StatutorySickLeaveID',
    getStatutoryLeavesSickStatutorySickLeaveIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
