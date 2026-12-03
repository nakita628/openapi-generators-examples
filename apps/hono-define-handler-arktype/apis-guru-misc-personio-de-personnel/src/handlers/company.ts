import { Hono } from 'hono'
import {
  getCompanyAttendancesHandler,
  postCompanyAttendancesHandler,
  deleteCompanyAttendancesIdHandler,
  patchCompanyAttendancesIdHandler,
  getCompanyEmployeesHandler,
  postCompanyEmployeesHandler,
  getCompanyEmployeesEmployeeIdHandler,
  getCompanyEmployeesEmployeeIdProfilePictureWidthHandler,
  getCompanyTimeOffTypesHandler,
  getCompanyTimeOffsHandler,
  postCompanyTimeOffsHandler,
  getCompanyTimeOffsIdHandler,
  deleteCompanyTimeOffsIdHandler,
} from '../routes'

export const companyHandler = new Hono()
  .get(
    '/company/attendances',
    getCompanyAttendancesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/company/attendances',
    postCompanyAttendancesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/company/attendances/:id',
    deleteCompanyAttendancesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/company/attendances/:id',
    patchCompanyAttendancesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/company/employees',
    getCompanyEmployeesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/company/employees',
    postCompanyEmployeesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/company/employees/:employee_id',
    getCompanyEmployeesEmployeeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/company/employees/:employee_id/profile-picture/:width',
    getCompanyEmployeesEmployeeIdProfilePictureWidthHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/company/time-off-types',
    getCompanyTimeOffTypesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/company/time-offs',
    getCompanyTimeOffsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/company/time-offs',
    postCompanyTimeOffsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/company/time-offs/:id',
    getCompanyTimeOffsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/company/time-offs/:id',
    deleteCompanyTimeOffsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
