import { Hono } from 'hono'
import {
  getAutomationSequences202609Handler,
  postAutomationSequences202609EnrollmentsHandler,
  getAutomationSequences202609EnrollmentsContactContactIdHandler,
  postAutomationSequences202609ServiceaccountsEnrollmentsHandler,
  getAutomationSequences202609ServiceaccountsSequencesHandler,
  postAutomationSequences202609ServiceaccountsSequencesHandler,
  getAutomationSequences202609ServiceaccountsSequencesSequenceIdHandler,
  putAutomationSequences202609ServiceaccountsSequencesSequenceIdHandler,
  deleteAutomationSequences202609ServiceaccountsSequencesSequenceIdHandler,
  getAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformanceHandler,
  getAutomationSequences202609SequenceIdHandler,
} from '../routes'

export const automationHandler = new Hono()
  .get(
    '/automation/sequences/2026-09',
    getAutomationSequences202609Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/automation/sequences/2026-09/enrollments',
    postAutomationSequences202609EnrollmentsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automation/sequences/2026-09/enrollments/contact/:contactId',
    getAutomationSequences202609EnrollmentsContactContactIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/automation/sequences/2026-09/serviceaccounts/enrollments',
    postAutomationSequences202609ServiceaccountsEnrollmentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automation/sequences/2026-09/serviceaccounts/sequences',
    getAutomationSequences202609ServiceaccountsSequencesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/automation/sequences/2026-09/serviceaccounts/sequences',
    postAutomationSequences202609ServiceaccountsSequencesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automation/sequences/2026-09/serviceaccounts/sequences/:sequenceId',
    getAutomationSequences202609ServiceaccountsSequencesSequenceIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/automation/sequences/2026-09/serviceaccounts/sequences/:sequenceId',
    putAutomationSequences202609ServiceaccountsSequencesSequenceIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/automation/sequences/2026-09/serviceaccounts/sequences/:sequenceId',
    deleteAutomationSequences202609ServiceaccountsSequencesSequenceIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/automation/sequences/2026-09/serviceaccounts/sequences/:sequenceId/performance',
    getAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformanceHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/automation/sequences/2026-09/:sequenceId',
    getAutomationSequences202609SequenceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
