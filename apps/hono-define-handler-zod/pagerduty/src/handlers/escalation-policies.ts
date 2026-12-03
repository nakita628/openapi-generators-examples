import { Hono } from 'hono'
import {
  getEscalationPoliciesHandler,
  postEscalationPoliciesHandler,
  getEscalationPoliciesIdHandler,
  putEscalationPoliciesIdHandler,
  deleteEscalationPoliciesIdHandler,
  getEscalationPoliciesIdAuditRecordsHandler,
} from '../routes'

export const escalationPoliciesHandler = new Hono()
  .get(
    '/escalation_policies',
    getEscalationPoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/escalation_policies',
    postEscalationPoliciesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/escalation_policies/:id',
    getEscalationPoliciesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/escalation_policies/:id',
    putEscalationPoliciesIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/escalation_policies/:id',
    deleteEscalationPoliciesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/escalation_policies/:id/audit/records',
    getEscalationPoliciesIdAuditRecordsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
