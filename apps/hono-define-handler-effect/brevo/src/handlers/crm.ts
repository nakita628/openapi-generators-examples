import { Hono } from 'hono'
import {
  postCrmAttributesHandler,
  deleteCrmAttributesIdHandler,
  patchCrmAttributesIdHandler,
  getCrmAttributesCompaniesHandler,
  getCrmAttributesDealsHandler,
  getCrmDealsHandler,
  postCrmDealsHandler,
  postCrmDealsImportHandler,
  patchCrmDealsLinkUnlinkIdHandler,
  getCrmDealsIdHandler,
  deleteCrmDealsIdHandler,
  patchCrmDealsIdHandler,
  getCrmFilesHandler,
  postCrmFilesHandler,
  getCrmFilesIdHandler,
  deleteCrmFilesIdHandler,
  getCrmFilesIdDataHandler,
  getCrmNotesHandler,
  postCrmNotesHandler,
  getCrmNotesIdHandler,
  deleteCrmNotesIdHandler,
  patchCrmNotesIdHandler,
  getCrmPipelineDetailsHandler,
  getCrmPipelineDetailsAllHandler,
  getCrmPipelineDetailsPipelineIDHandler,
  getCrmTasksHandler,
  postCrmTasksHandler,
  getCrmTasksIdHandler,
  deleteCrmTasksIdHandler,
  patchCrmTasksIdHandler,
  getCrmTasktypesHandler,
} from '../routes'

export const crmHandler = new Hono()
  .post(
    '/crm/attributes',
    postCrmAttributesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/attributes/:id',
    deleteCrmAttributesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/attributes/:id',
    patchCrmAttributesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/attributes/companies',
    getCrmAttributesCompaniesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/attributes/deals',
    getCrmAttributesDealsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/deals',
    getCrmDealsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/deals',
    postCrmDealsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/deals/import',
    postCrmDealsImportHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/deals/link-unlink/:id',
    patchCrmDealsLinkUnlinkIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/deals/:id',
    getCrmDealsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/deals/:id',
    deleteCrmDealsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/deals/:id',
    patchCrmDealsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/files',
    getCrmFilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/files',
    postCrmFilesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/files/:id',
    getCrmFilesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/files/:id',
    deleteCrmFilesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/files/:id/data',
    getCrmFilesIdDataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/notes',
    getCrmNotesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/notes',
    postCrmNotesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/notes/:id',
    getCrmNotesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/notes/:id',
    deleteCrmNotesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/notes/:id',
    patchCrmNotesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/pipeline/details',
    getCrmPipelineDetailsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/pipeline/details/all',
    getCrmPipelineDetailsAllHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/pipeline/details/:pipelineID',
    getCrmPipelineDetailsPipelineIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/tasks',
    getCrmTasksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/tasks',
    postCrmTasksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/tasks/:id',
    getCrmTasksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/tasks/:id',
    deleteCrmTasksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/tasks/:id',
    patchCrmTasksIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/tasktypes',
    getCrmTasktypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
