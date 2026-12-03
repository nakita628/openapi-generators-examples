import { Hono } from 'hono'
import {
  postDocumentSubmissionsHandler,
  getDocumentSubmissionsGuidEvidenceEvidenceTypeHandler,
} from '../routes'

export const documentSubmissionsHandler = new Hono()
  .post(
    '/document_submissions',
    postDocumentSubmissionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/document_submissions/:guid/evidence/:evidence_type',
    getDocumentSubmissionsGuidEvidenceEvidenceTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
