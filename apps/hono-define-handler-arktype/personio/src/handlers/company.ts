import { Hono } from 'hono'
import {
  getCompanyEmployeesHandler,
  postCompanyEmployeesHandler,
  getCompanyEmployeesEmployeeIdHandler,
  patchCompanyEmployeesEmployeeIdHandler,
  getCompanyEmployeesEmployeeIdAbsencesBalanceHandler,
  getCompanyEmployeesCustomAttributesHandler,
  getCompanyEmployeesAttributesHandler,
  getCompanyEmployeesEmployeeIdProfilePictureWidthHandler,
  getCompanyAttendancesHandler,
  postCompanyAttendancesHandler,
  deleteCompanyAttendancesIdHandler,
  patchCompanyAttendancesIdHandler,
  getCompanyAttendancesProjectsHandler,
  postCompanyAttendancesProjectsHandler,
  deleteCompanyAttendancesProjectsIdHandler,
  patchCompanyAttendancesProjectsIdHandler,
  getCompanyTimeOffTypesHandler,
  getCompanyTimeOffsHandler,
  postCompanyTimeOffsHandler,
  getCompanyTimeOffsIdHandler,
  deleteCompanyTimeOffsIdHandler,
  getCompanyAbsencePeriodsHandler,
  postCompanyAbsencePeriodsHandler,
  deleteCompanyAbsencePeriodsIdHandler,
  getCompanyDocumentCategoriesHandler,
  postCompanyDocumentsHandler,
  getCompanyCustomReportsReportsHandler,
  getCompanyCustomReportsReportsReportIdHandler,
  getCompanyCustomReportsColumnsHandler,
} from '../routes'

export const companyHandler = new Hono()
  .get(
    '/company/employees',
    getCompanyEmployeesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/company/employees',
    postCompanyEmployeesHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/company/employees/:employee_id',
    getCompanyEmployeesEmployeeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/company/employees/:employee_id',
    patchCompanyEmployeesEmployeeIdHandler(async (c, { param, header, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/company/employees/:employee_id/absences/balance',
    getCompanyEmployeesEmployeeIdAbsencesBalanceHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/company/employees/custom-attributes',
    getCompanyEmployeesCustomAttributesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/company/employees/attributes',
    getCompanyEmployeesAttributesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/company/employees/:employee_id/profile-picture/:width',
    getCompanyEmployeesEmployeeIdProfilePictureWidthHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/company/attendances',
    getCompanyAttendancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/company/attendances',
    postCompanyAttendancesHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/company/attendances/:id',
    deleteCompanyAttendancesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/company/attendances/:id',
    patchCompanyAttendancesIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/company/attendances/projects',
    getCompanyAttendancesProjectsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/company/attendances/projects',
    postCompanyAttendancesProjectsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/company/attendances/projects/:id',
    deleteCompanyAttendancesProjectsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/company/attendances/projects/:id',
    patchCompanyAttendancesProjectsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/company/time-off-types',
    getCompanyTimeOffTypesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/company/time-offs',
    getCompanyTimeOffsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/company/time-offs',
    postCompanyTimeOffsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/company/time-offs/:id',
    getCompanyTimeOffsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/company/time-offs/:id',
    deleteCompanyTimeOffsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/company/absence-periods',
    getCompanyAbsencePeriodsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/company/absence-periods',
    postCompanyAbsencePeriodsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/company/absence-periods/:id',
    deleteCompanyAbsencePeriodsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/company/document-categories',
    getCompanyDocumentCategoriesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/company/documents',
    postCompanyDocumentsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/company/custom-reports/reports',
    getCompanyCustomReportsReportsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/company/custom-reports/reports/:report_id',
    getCompanyCustomReportsReportsReportIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/company/custom-reports/columns',
    getCompanyCustomReportsColumnsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
