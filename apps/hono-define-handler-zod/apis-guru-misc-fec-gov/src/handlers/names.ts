import { Hono } from 'hono'
import {
  getNamesAuditCandidatesIndexHandler,
  getNamesAuditCommitteesIndexHandler,
  getNamesCandidatesIndexHandler,
  getNamesCommitteesIndexHandler,
} from '../routes'

export const namesHandler = new Hono()
  .get(
    '/names/audit_candidates/',
    getNamesAuditCandidatesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/names/audit_committees/',
    getNamesAuditCommitteesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/names/candidates/',
    getNamesCandidatesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/names/committees/',
    getNamesCommitteesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
