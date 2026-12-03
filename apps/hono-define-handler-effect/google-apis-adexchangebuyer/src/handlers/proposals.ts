import { Hono } from 'hono'
import {
  postProposalsInsertHandler,
  getProposalsSearchHandler,
  getProposalsProposalIdHandler,
  getProposalsProposalIdDealsHandler,
  postProposalsProposalIdDealsDeleteHandler,
  postProposalsProposalIdDealsInsertHandler,
  postProposalsProposalIdDealsUpdateHandler,
  getProposalsProposalIdNotesHandler,
  postProposalsProposalIdNotesInsertHandler,
  postProposalsProposalIdSetupcompleteHandler,
  putProposalsProposalIdRevisionNumberUpdateActionHandler,
  patchProposalsProposalIdRevisionNumberUpdateActionHandler,
} from '../routes'

export const proposalsHandler = new Hono()
  .post(
    '/proposals/insert',
    postProposalsInsertHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/proposals/search',
    getProposalsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/proposals/:proposalId',
    getProposalsProposalIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/proposals/:proposalId/deals',
    getProposalsProposalIdDealsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/proposals/:proposalId/deals/delete',
    postProposalsProposalIdDealsDeleteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/proposals/:proposalId/deals/insert',
    postProposalsProposalIdDealsInsertHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/proposals/:proposalId/deals/update',
    postProposalsProposalIdDealsUpdateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/proposals/:proposalId/notes',
    getProposalsProposalIdNotesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/proposals/:proposalId/notes/insert',
    postProposalsProposalIdNotesInsertHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/proposals/:proposalId/setupcomplete',
    postProposalsProposalIdSetupcompleteHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/proposals/:proposalId/:revisionNumber/:updateAction',
    putProposalsProposalIdRevisionNumberUpdateActionHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/proposals/:proposalId/:revisionNumber/:updateAction',
    patchProposalsProposalIdRevisionNumberUpdateActionHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
