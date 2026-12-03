import { Hono } from 'hono'
import {
  getLeaveTypesHandler,
  postLeaveTypesHandler,
  getLeaveTypesLeaveTypeIDHandler,
} from '../routes'

export const leaveTypesHandler = new Hono()
  .get(
    '/LeaveTypes',
    getLeaveTypesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/LeaveTypes',
    postLeaveTypesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/LeaveTypes/:LeaveTypeID',
    getLeaveTypesLeaveTypeIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
