import { Hono } from 'hono'
import {
  getCrmActivitiesHandler,
  postCrmActivitiesHandler,
  getCrmActivitiesIdHandler,
  deleteCrmActivitiesIdHandler,
  patchCrmActivitiesIdHandler,
  getCrmCompaniesHandler,
  postCrmCompaniesHandler,
  getCrmCompaniesIdHandler,
  deleteCrmCompaniesIdHandler,
  patchCrmCompaniesIdHandler,
  getCrmContactsHandler,
  postCrmContactsHandler,
  getCrmContactsIdHandler,
  deleteCrmContactsIdHandler,
  patchCrmContactsIdHandler,
  getCrmLeadsHandler,
  postCrmLeadsHandler,
  getCrmLeadsIdHandler,
  deleteCrmLeadsIdHandler,
  patchCrmLeadsIdHandler,
  getCrmNotesHandler,
  postCrmNotesHandler,
  getCrmNotesIdHandler,
  deleteCrmNotesIdHandler,
  patchCrmNotesIdHandler,
  getCrmOpportunitiesHandler,
  postCrmOpportunitiesHandler,
  getCrmOpportunitiesIdHandler,
  deleteCrmOpportunitiesIdHandler,
  patchCrmOpportunitiesIdHandler,
  getCrmPipelinesHandler,
  postCrmPipelinesHandler,
  getCrmPipelinesIdHandler,
  deleteCrmPipelinesIdHandler,
  patchCrmPipelinesIdHandler,
  getCrmUsersHandler,
  postCrmUsersHandler,
  getCrmUsersIdHandler,
  deleteCrmUsersIdHandler,
  patchCrmUsersIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/activities',
    getCrmActivitiesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/activities',
    postCrmActivitiesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/activities/:id',
    getCrmActivitiesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/activities/:id',
    deleteCrmActivitiesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/activities/:id',
    patchCrmActivitiesIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/companies',
    getCrmCompaniesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/companies',
    postCrmCompaniesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/companies/:id',
    getCrmCompaniesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/companies/:id',
    deleteCrmCompaniesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/companies/:id',
    patchCrmCompaniesIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/contacts',
    getCrmContactsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/contacts',
    postCrmContactsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/contacts/:id',
    getCrmContactsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/contacts/:id',
    deleteCrmContactsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/contacts/:id',
    patchCrmContactsIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/leads',
    getCrmLeadsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/leads',
    postCrmLeadsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/leads/:id',
    getCrmLeadsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/leads/:id',
    deleteCrmLeadsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/leads/:id',
    patchCrmLeadsIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/notes',
    getCrmNotesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/notes',
    postCrmNotesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/notes/:id',
    getCrmNotesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/notes/:id',
    deleteCrmNotesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/notes/:id',
    patchCrmNotesIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/opportunities',
    getCrmOpportunitiesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/opportunities',
    postCrmOpportunitiesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/opportunities/:id',
    getCrmOpportunitiesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/opportunities/:id',
    deleteCrmOpportunitiesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/opportunities/:id',
    patchCrmOpportunitiesIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/pipelines',
    getCrmPipelinesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/pipelines',
    postCrmPipelinesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/pipelines/:id',
    getCrmPipelinesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/pipelines/:id',
    deleteCrmPipelinesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/pipelines/:id',
    patchCrmPipelinesIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/users',
    getCrmUsersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/users',
    postCrmUsersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/users/:id',
    getCrmUsersIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/users/:id',
    deleteCrmUsersIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/users/:id',
    patchCrmUsersIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
