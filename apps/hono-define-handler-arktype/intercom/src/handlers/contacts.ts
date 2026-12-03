import { Hono } from 'hono'
import {
  getContactsContactIdCompaniesHandler,
  postContactsContactIdCompaniesHandler,
  deleteContactsContactIdCompaniesCompanyIdHandler,
  getContactsContactIdNotesHandler,
  postContactsContactIdNotesHandler,
  getContactsContactIdSegmentsHandler,
  getContactsContactIdSubscriptionsHandler,
  postContactsContactIdSubscriptionsHandler,
  deleteContactsContactIdSubscriptionsSubscriptionIdHandler,
  getContactsContactIdTagsHandler,
  postContactsContactIdTagsHandler,
  deleteContactsContactIdTagsTagIdHandler,
  getContactsDeletedHandler,
  getContactsContactIdHandler,
  putContactsContactIdHandler,
  deleteContactsContactIdHandler,
  postContactsMergeHandler,
  postContactsMergePreviewHandler,
  postContactsSearchHandler,
  getContactsActivitiesHandler,
  getContactsHandler,
  postContactsHandler,
  getContactsFindByExternalIdExternalIdHandler,
  postContactsContactIdArchiveHandler,
  postContactsContactIdUnarchiveHandler,
  getContactsIdBannersHandler,
  postContactsIdBannersViewIdDismissHandler,
  postContactsContactIdBlockHandler,
  getContactsIdMergeHistoriesHandler,
  putContactsBulkHandler,
  postContactsBulkHandler,
  postContactsBulkDeleteHandler,
  getContactsBulkIdHandler,
} from '../routes'

export const contactsHandler = new Hono()
  .get(
    '/contacts/:contact_id/companies',
    getContactsContactIdCompaniesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contacts/:contact_id/companies',
    postContactsContactIdCompaniesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/contacts/:contact_id/companies/:company_id',
    deleteContactsContactIdCompaniesCompanyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contacts/:contact_id/notes',
    getContactsContactIdNotesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contacts/:contact_id/notes',
    postContactsContactIdNotesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contacts/:contact_id/segments',
    getContactsContactIdSegmentsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contacts/:contact_id/subscriptions',
    getContactsContactIdSubscriptionsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contacts/:contact_id/subscriptions',
    postContactsContactIdSubscriptionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/contacts/:contact_id/subscriptions/:subscription_id',
    deleteContactsContactIdSubscriptionsSubscriptionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contacts/:contact_id/tags',
    getContactsContactIdTagsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contacts/:contact_id/tags',
    postContactsContactIdTagsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/contacts/:contact_id/tags/:tag_id',
    deleteContactsContactIdTagsTagIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contacts/deleted',
    getContactsDeletedHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contacts/:contact_id',
    getContactsContactIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/contacts/:contact_id',
    putContactsContactIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/contacts/:contact_id',
    deleteContactsContactIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contacts/merge',
    postContactsMergeHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contacts/merge/preview',
    postContactsMergePreviewHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contacts/search',
    postContactsSearchHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contacts/activities',
    getContactsActivitiesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contacts',
    getContactsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contacts',
    postContactsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contacts/find_by_external_id/:external_id',
    getContactsFindByExternalIdExternalIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contacts/:contact_id/archive',
    postContactsContactIdArchiveHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contacts/:contact_id/unarchive',
    postContactsContactIdUnarchiveHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contacts/:id/banners',
    getContactsIdBannersHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contacts/:id/banners/:view_id/dismiss',
    postContactsIdBannersViewIdDismissHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contacts/:contact_id/block',
    postContactsContactIdBlockHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contacts/:id/merge_histories',
    getContactsIdMergeHistoriesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/contacts/bulk',
    putContactsBulkHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contacts/bulk',
    postContactsBulkHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contacts/bulk/delete',
    postContactsBulkDeleteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contacts/bulk/:id',
    getContactsBulkIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
