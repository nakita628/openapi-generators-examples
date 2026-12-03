import { Hono } from 'hono'
import {
  getHrisCompaniesHandler,
  postHrisCompaniesHandler,
  getHrisCompaniesIdHandler,
  deleteHrisCompaniesIdHandler,
  patchHrisCompaniesIdHandler,
  getHrisDepartmentsHandler,
  postHrisDepartmentsHandler,
  getHrisDepartmentsIdHandler,
  deleteHrisDepartmentsIdHandler,
  patchHrisDepartmentsIdHandler,
  getHrisEmployeesHandler,
  postHrisEmployeesHandler,
  getHrisEmployeesIdHandler,
  deleteHrisEmployeesIdHandler,
  patchHrisEmployeesIdHandler,
  getHrisJobsEmployeesEmployeeIdHandler,
  getHrisJobsEmployeesEmployeeIdJobsJobIdHandler,
  getHrisPayrollsHandler,
  getHrisPayrollsEmployeesEmployeeIdHandler,
  getHrisPayrollsEmployeesEmployeeIdPayrollsPayrollIdHandler,
  getHrisPayrollsPayrollIdHandler,
  getHrisSchedulesEmployeesEmployeeIdHandler,
  getHrisTimeOffRequestsHandler,
  postHrisTimeOffRequestsHandler,
  getHrisTimeOffRequestsIdHandler,
  deleteHrisTimeOffRequestsIdHandler,
  patchHrisTimeOffRequestsIdHandler,
} from '../routes'

export const hrisHandler = new Hono()
  .get(
    '/hris/companies',
    getHrisCompaniesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hris/companies',
    postHrisCompaniesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hris/companies/:id',
    getHrisCompaniesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/hris/companies/:id',
    deleteHrisCompaniesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/hris/companies/:id',
    patchHrisCompaniesIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hris/departments',
    getHrisDepartmentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hris/departments',
    postHrisDepartmentsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hris/departments/:id',
    getHrisDepartmentsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/hris/departments/:id',
    deleteHrisDepartmentsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/hris/departments/:id',
    patchHrisDepartmentsIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hris/employees',
    getHrisEmployeesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hris/employees',
    postHrisEmployeesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hris/employees/:id',
    getHrisEmployeesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/hris/employees/:id',
    deleteHrisEmployeesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/hris/employees/:id',
    patchHrisEmployeesIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hris/jobs/employees/:employee_id',
    getHrisJobsEmployeesEmployeeIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hris/jobs/employees/:employee_id/jobs/:job_id',
    getHrisJobsEmployeesEmployeeIdJobsJobIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hris/payrolls',
    getHrisPayrollsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hris/payrolls/employees/:employee_id',
    getHrisPayrollsEmployeesEmployeeIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hris/payrolls/employees/:employee_id/payrolls/:payroll_id',
    getHrisPayrollsEmployeesEmployeeIdPayrollsPayrollIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/hris/payrolls/:payroll_id',
    getHrisPayrollsPayrollIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hris/schedules/employees/:employee_id',
    getHrisSchedulesEmployeesEmployeeIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hris/time-off-requests',
    getHrisTimeOffRequestsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hris/time-off-requests',
    postHrisTimeOffRequestsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hris/time-off-requests/:id',
    getHrisTimeOffRequestsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/hris/time-off-requests/:id',
    deleteHrisTimeOffRequestsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/hris/time-off-requests/:id',
    patchHrisTimeOffRequestsIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
