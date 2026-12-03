import { Hono } from 'hono'
import {
  getMarketingContactsHandler,
  putMarketingContactsHandler,
  deleteMarketingContactsHandler,
  postMarketingContactsBatchHandler,
  getMarketingContactsCountHandler,
  getMarketingContactsExportsHandler,
  postMarketingContactsExportsHandler,
  getMarketingContactsExportsIdHandler,
  putMarketingContactsImportsHandler,
  getMarketingContactsImportsIdHandler,
  postMarketingContactsSearchHandler,
  postMarketingContactsSearchEmailsHandler,
  getMarketingContactsIdHandler,
  getMarketingFieldDefinitionsHandler,
  postMarketingFieldDefinitionsHandler,
  deleteMarketingFieldDefinitionsCustomFieldIdHandler,
  patchMarketingFieldDefinitionsCustomFieldIdHandler,
  getMarketingListsHandler,
  postMarketingListsHandler,
  getMarketingListsIdHandler,
  deleteMarketingListsIdHandler,
  patchMarketingListsIdHandler,
  deleteMarketingListsIdContactsHandler,
  getMarketingListsIdContactsCountHandler,
  getMarketingSegmentsHandler,
  postMarketingSegmentsHandler,
  getMarketingSegments20Handler,
  postMarketingSegments20Handler,
  getMarketingSegments20SegmentIdHandler,
  deleteMarketingSegments20SegmentIdHandler,
  patchMarketingSegments20SegmentIdHandler,
  postMarketingSegmentsDeleteHandler,
  getMarketingSegmentsSegmentIdHandler,
  deleteMarketingSegmentsSegmentIdHandler,
  patchMarketingSegmentsSegmentIdHandler,
  postMarketingSendersHandler,
  getMarketingSinglesendsHandler,
  postMarketingSinglesendsHandler,
  deleteMarketingSinglesendsHandler,
  getMarketingSinglesendsCategoriesHandler,
  postMarketingSinglesendsSearchHandler,
  getMarketingSinglesendsIdHandler,
  postMarketingSinglesendsIdHandler,
  deleteMarketingSinglesendsIdHandler,
  patchMarketingSinglesendsIdHandler,
  putMarketingSinglesendsIdScheduleHandler,
  deleteMarketingSinglesendsIdScheduleHandler,
  getMarketingStatsAutomationsHandler,
  getMarketingStatsAutomationsExportHandler,
  getMarketingStatsAutomationsIdHandler,
  getMarketingStatsAutomationsIdLinksHandler,
  getMarketingStatsSinglesendsHandler,
  getMarketingStatsSinglesendsExportHandler,
  getMarketingStatsSinglesendsIdHandler,
  getMarketingStatsSinglesendsIdLinksHandler,
  postMarketingTestSendEmailHandler,
} from '../routes'

export const marketingHandler = new Hono()
  .get(
    '/marketing/contacts',
    getMarketingContactsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/marketing/contacts',
    putMarketingContactsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/marketing/contacts',
    deleteMarketingContactsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/contacts/batch',
    postMarketingContactsBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/contacts/count',
    getMarketingContactsCountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/contacts/exports',
    getMarketingContactsExportsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/contacts/exports',
    postMarketingContactsExportsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/contacts/exports/:id',
    getMarketingContactsExportsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/marketing/contacts/imports',
    putMarketingContactsImportsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/contacts/imports/:id',
    getMarketingContactsImportsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/contacts/search',
    postMarketingContactsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/contacts/search/emails',
    postMarketingContactsSearchEmailsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/contacts/:id',
    getMarketingContactsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/field_definitions',
    getMarketingFieldDefinitionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/field_definitions',
    postMarketingFieldDefinitionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/marketing/field_definitions/:custom_field_id',
    deleteMarketingFieldDefinitionsCustomFieldIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/marketing/field_definitions/:custom_field_id',
    patchMarketingFieldDefinitionsCustomFieldIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/lists',
    getMarketingListsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/lists',
    postMarketingListsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/lists/:id',
    getMarketingListsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/marketing/lists/:id',
    deleteMarketingListsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/marketing/lists/:id',
    patchMarketingListsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/marketing/lists/:id/contacts',
    deleteMarketingListsIdContactsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/lists/:id/contacts/count',
    getMarketingListsIdContactsCountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/segments',
    getMarketingSegmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/segments',
    postMarketingSegmentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/segments/2.0',
    getMarketingSegments20Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/segments/2.0',
    postMarketingSegments20Handler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/segments/2.0/:segment_id',
    getMarketingSegments20SegmentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/marketing/segments/2.0/:segment_id',
    deleteMarketingSegments20SegmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/marketing/segments/2.0/:segment_id',
    patchMarketingSegments20SegmentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/segments/delete',
    postMarketingSegmentsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/segments/:segment_id',
    getMarketingSegmentsSegmentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/marketing/segments/:segment_id',
    deleteMarketingSegmentsSegmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/marketing/segments/:segment_id',
    patchMarketingSegmentsSegmentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/senders',
    postMarketingSendersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/singlesends',
    getMarketingSinglesendsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/singlesends',
    postMarketingSinglesendsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/marketing/singlesends',
    deleteMarketingSinglesendsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/singlesends/categories',
    getMarketingSinglesendsCategoriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/singlesends/search',
    postMarketingSinglesendsSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/singlesends/:id',
    getMarketingSinglesendsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/singlesends/:id',
    postMarketingSinglesendsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/marketing/singlesends/:id',
    deleteMarketingSinglesendsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/marketing/singlesends/:id',
    patchMarketingSinglesendsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/marketing/singlesends/:id/schedule',
    putMarketingSinglesendsIdScheduleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/marketing/singlesends/:id/schedule',
    deleteMarketingSinglesendsIdScheduleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/stats/automations',
    getMarketingStatsAutomationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/stats/automations/export',
    getMarketingStatsAutomationsExportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/stats/automations/:id',
    getMarketingStatsAutomationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/stats/automations/:id/links',
    getMarketingStatsAutomationsIdLinksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/stats/singlesends',
    getMarketingStatsSinglesendsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/stats/singlesends/export',
    getMarketingStatsSinglesendsExportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/stats/singlesends/:id',
    getMarketingStatsSinglesendsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/stats/singlesends/:id/links',
    getMarketingStatsSinglesendsIdLinksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/test/send_email',
    postMarketingTestSendEmailHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
