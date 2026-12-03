import { Hono } from 'hono'
import {
  postProjectsHandler,
  getProjectsFilesFileIdDownloadHandler,
  getProjectsIdsHandler,
  getProjectsProjectIdHandler,
  deleteProjectsProjectIdHandler,
  getProjectsProjectIdContactsHandler,
  putProjectsProjectIdContactsHandler,
  getProjectsProjectIdCustomFieldsHandler,
  putProjectsProjectIdCustomFieldsHandler,
  getProjectsProjectIdDatesHandler,
  putProjectsProjectIdDatesHandler,
  getProjectsProjectIdFinanceHandler,
  postProjectsProjectIdFinancePayablesHandler,
  putProjectsProjectIdFinancePayablesPayableIdHandler,
  deleteProjectsProjectIdFinancePayablesPayableIdHandler,
  postProjectsProjectIdFinanceReceivablesHandler,
  putProjectsProjectIdFinanceReceivablesReceivableIdHandler,
  deleteProjectsProjectIdFinanceReceivablesReceivableIdHandler,
  getProjectsProjectIdInstructionsHandler,
  putProjectsProjectIdInstructionsHandler,
  postProjectsProjectIdLanguageCombinationsHandler,
  postProjectsProjectIdTasksHandler,
} from '../routes'

export const projectsHandler = new Hono()
  .post(
    '/projects',
    postProjectsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/files/:fileId/download',
    getProjectsFilesFileIdDownloadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/ids',
    getProjectsIdsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId',
    getProjectsProjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:projectId',
    deleteProjectsProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/contacts',
    getProjectsProjectIdContactsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/projects/:projectId/contacts',
    putProjectsProjectIdContactsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/customFields',
    getProjectsProjectIdCustomFieldsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/projects/:projectId/customFields',
    putProjectsProjectIdCustomFieldsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/dates',
    getProjectsProjectIdDatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/projects/:projectId/dates',
    putProjectsProjectIdDatesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/finance',
    getProjectsProjectIdFinanceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectId/finance/payables',
    postProjectsProjectIdFinancePayablesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/projects/:projectId/finance/payables/:payableId',
    putProjectsProjectIdFinancePayablesPayableIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:projectId/finance/payables/:payableId',
    deleteProjectsProjectIdFinancePayablesPayableIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectId/finance/receivables',
    postProjectsProjectIdFinanceReceivablesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/projects/:projectId/finance/receivables/:receivableId',
    putProjectsProjectIdFinanceReceivablesReceivableIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:projectId/finance/receivables/:receivableId',
    deleteProjectsProjectIdFinanceReceivablesReceivableIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/instructions',
    getProjectsProjectIdInstructionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/projects/:projectId/instructions',
    putProjectsProjectIdInstructionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectId/languageCombinations',
    postProjectsProjectIdLanguageCombinationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectId/tasks',
    postProjectsProjectIdTasksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
