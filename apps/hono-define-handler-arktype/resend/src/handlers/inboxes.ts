import { Hono } from 'hono'
import {
  getInboxesHandler,
  postInboxesHandler,
  getInboxesInboxIdHandler,
  deleteInboxesInboxIdHandler,
  patchInboxesInboxIdHandler,
  getInboxesInboxIdAgentHandler,
  patchInboxesInboxIdAgentHandler,
  getInboxesInboxIdLabelsHandler,
  postInboxesInboxIdLabelsHandler,
  deleteInboxesInboxIdLabelsLabelIdHandler,
  patchInboxesInboxIdLabelsLabelIdHandler,
  getInboxesInboxIdThreadsHandler,
  getInboxesInboxIdThreadsSearchHandler,
  getInboxesInboxIdThreadsThreadIdHandler,
  deleteInboxesInboxIdThreadsThreadIdHandler,
  patchInboxesInboxIdThreadsThreadIdHandler,
  putInboxesInboxIdThreadsThreadIdLabelsHandler,
  postInboxesInboxIdThreadsThreadIdLabelsHandler,
  deleteInboxesInboxIdThreadsThreadIdLabelsLabelIdHandler,
  getInboxesInboxIdThreadsThreadIdEmailsHandler,
  getInboxesInboxIdThreadsThreadIdEmailsEmailIdHandler,
  postInboxesInboxIdThreadsThreadIdEmailsEmailIdReplyHandler,
  postInboxesInboxIdThreadsThreadIdEmailsEmailIdForwardHandler,
  getInboxesInboxIdDraftsHandler,
  postInboxesInboxIdDraftsHandler,
  getInboxesInboxIdDraftsDraftIdHandler,
  deleteInboxesInboxIdDraftsDraftIdHandler,
  patchInboxesInboxIdDraftsDraftIdHandler,
  postInboxesInboxIdDraftsDraftIdSendHandler,
} from '../routes'

export const inboxesHandler = new Hono()
  .get(
    '/inboxes',
    getInboxesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inboxes',
    postInboxesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/inboxes/:inbox_id',
    getInboxesInboxIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/inboxes/:inbox_id',
    deleteInboxesInboxIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/inboxes/:inbox_id',
    patchInboxesInboxIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/inboxes/:inbox_id/agent',
    getInboxesInboxIdAgentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/inboxes/:inbox_id/agent',
    patchInboxesInboxIdAgentHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/inboxes/:inbox_id/labels',
    getInboxesInboxIdLabelsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inboxes/:inbox_id/labels',
    postInboxesInboxIdLabelsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/inboxes/:inbox_id/labels/:label_id',
    deleteInboxesInboxIdLabelsLabelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/inboxes/:inbox_id/labels/:label_id',
    patchInboxesInboxIdLabelsLabelIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/inboxes/:inbox_id/threads',
    getInboxesInboxIdThreadsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/inboxes/:inbox_id/threads/search',
    getInboxesInboxIdThreadsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/inboxes/:inbox_id/threads/:thread_id',
    getInboxesInboxIdThreadsThreadIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/inboxes/:inbox_id/threads/:thread_id',
    deleteInboxesInboxIdThreadsThreadIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/inboxes/:inbox_id/threads/:thread_id',
    patchInboxesInboxIdThreadsThreadIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/inboxes/:inbox_id/threads/:thread_id/labels',
    putInboxesInboxIdThreadsThreadIdLabelsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inboxes/:inbox_id/threads/:thread_id/labels',
    postInboxesInboxIdThreadsThreadIdLabelsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/inboxes/:inbox_id/threads/:thread_id/labels/:label_id',
    deleteInboxesInboxIdThreadsThreadIdLabelsLabelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/inboxes/:inbox_id/threads/:thread_id/emails',
    getInboxesInboxIdThreadsThreadIdEmailsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/inboxes/:inbox_id/threads/:thread_id/emails/:email_id',
    getInboxesInboxIdThreadsThreadIdEmailsEmailIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inboxes/:inbox_id/threads/:thread_id/emails/:email_id/reply',
    postInboxesInboxIdThreadsThreadIdEmailsEmailIdReplyHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/inboxes/:inbox_id/threads/:thread_id/emails/:email_id/forward',
    postInboxesInboxIdThreadsThreadIdEmailsEmailIdForwardHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/inboxes/:inbox_id/drafts',
    getInboxesInboxIdDraftsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inboxes/:inbox_id/drafts',
    postInboxesInboxIdDraftsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/inboxes/:inbox_id/drafts/:draft_id',
    getInboxesInboxIdDraftsDraftIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/inboxes/:inbox_id/drafts/:draft_id',
    deleteInboxesInboxIdDraftsDraftIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/inboxes/:inbox_id/drafts/:draft_id',
    patchInboxesInboxIdDraftsDraftIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inboxes/:inbox_id/drafts/:draft_id/send',
    postInboxesInboxIdDraftsDraftIdSendHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
