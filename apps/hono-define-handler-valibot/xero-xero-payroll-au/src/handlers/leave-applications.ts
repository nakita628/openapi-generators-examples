import { Hono } from 'hono'
import {
  getLeaveApplicationsHandler,
  postLeaveApplicationsHandler,
  getLeaveApplicationsV2Handler,
  getLeaveApplicationsLeaveApplicationIDHandler,
  postLeaveApplicationsLeaveApplicationIDHandler,
  postLeaveApplicationsLeaveApplicationIDApproveHandler,
  postLeaveApplicationsLeaveApplicationIDRejectHandler,
} from '../routes'

export const leaveApplicationsHandler = new Hono()
  .get(
    '/LeaveApplications',
    getLeaveApplicationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/LeaveApplications',
    postLeaveApplicationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/LeaveApplications/v2',
    getLeaveApplicationsV2Handler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/LeaveApplications/:LeaveApplicationID',
    getLeaveApplicationsLeaveApplicationIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/LeaveApplications/:LeaveApplicationID',
    postLeaveApplicationsLeaveApplicationIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/LeaveApplications/:LeaveApplicationID/approve',
    postLeaveApplicationsLeaveApplicationIDApproveHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/LeaveApplications/:LeaveApplicationID/reject',
    postLeaveApplicationsLeaveApplicationIDRejectHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
