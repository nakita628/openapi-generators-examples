import { Hono } from 'hono'
import {
  getMarketingEmails202609Handler,
  postMarketingEmails202609Handler,
  postMarketingEmails202609AbTestCreateVariationHandler,
  postMarketingEmails202609CloneHandler,
  getMarketingEmails202609StatisticsHistogramHandler,
  getMarketingEmails202609StatisticsListHandler,
  getMarketingEmails202609EmailIdHandler,
  deleteMarketingEmails202609EmailIdHandler,
  patchMarketingEmails202609EmailIdHandler,
  getMarketingEmails202609EmailIdAbTestGetVariationHandler,
  getMarketingEmails202609EmailIdDraftHandler,
  patchMarketingEmails202609EmailIdDraftHandler,
  postMarketingEmails202609EmailIdDraftResetHandler,
  postMarketingEmails202609EmailIdPublishHandler,
  getMarketingEmails202609EmailIdRevisionsHandler,
  getMarketingEmails202609EmailIdRevisionsRevisionIdHandler,
  postMarketingEmails202609EmailIdRevisionsRevisionIdRestoreHandler,
  postMarketingEmails202609EmailIdRevisionsRevisionIdRestoreToDraftHandler,
  postMarketingEmails202609EmailIdUnpublishHandler,
} from '../routes'

export const marketingHandler = new Hono()
  .get(
    '/marketing/emails/2026-09',
    getMarketingEmails202609Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/emails/2026-09',
    postMarketingEmails202609Handler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/emails/2026-09/ab-test/create-variation',
    postMarketingEmails202609AbTestCreateVariationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/emails/2026-09/clone',
    postMarketingEmails202609CloneHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/emails/2026-09/statistics/histogram',
    getMarketingEmails202609StatisticsHistogramHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/emails/2026-09/statistics/list',
    getMarketingEmails202609StatisticsListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/emails/2026-09/:emailId',
    getMarketingEmails202609EmailIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/marketing/emails/2026-09/:emailId',
    deleteMarketingEmails202609EmailIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/marketing/emails/2026-09/:emailId',
    patchMarketingEmails202609EmailIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/emails/2026-09/:emailId/ab-test/get-variation',
    getMarketingEmails202609EmailIdAbTestGetVariationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/emails/2026-09/:emailId/draft',
    getMarketingEmails202609EmailIdDraftHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/marketing/emails/2026-09/:emailId/draft',
    patchMarketingEmails202609EmailIdDraftHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/emails/2026-09/:emailId/draft/reset',
    postMarketingEmails202609EmailIdDraftResetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/emails/2026-09/:emailId/publish',
    postMarketingEmails202609EmailIdPublishHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/emails/2026-09/:emailId/revisions',
    getMarketingEmails202609EmailIdRevisionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/emails/2026-09/:emailId/revisions/:revisionId',
    getMarketingEmails202609EmailIdRevisionsRevisionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/emails/2026-09/:emailId/revisions/:revisionId/restore',
    postMarketingEmails202609EmailIdRevisionsRevisionIdRestoreHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/emails/2026-09/:emailId/revisions/:revisionId/restore-to-draft',
    postMarketingEmails202609EmailIdRevisionsRevisionIdRestoreToDraftHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/marketing/emails/2026-09/:emailId/unpublish',
    postMarketingEmails202609EmailIdUnpublishHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
