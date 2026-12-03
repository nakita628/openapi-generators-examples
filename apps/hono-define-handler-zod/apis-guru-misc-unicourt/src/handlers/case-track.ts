import { Hono } from 'hono'
import {
  putCaseTrackHandler,
  getCaseTrackCaseIdHandler,
  deleteCaseTrackCaseIdHandler,
} from '../routes'

export const caseTrackHandler = new Hono()
  .put(
    '/caseTrack',
    putCaseTrackHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/caseTrack/:caseId',
    getCaseTrackCaseIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/caseTrack/:caseId',
    deleteCaseTrackCaseIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
