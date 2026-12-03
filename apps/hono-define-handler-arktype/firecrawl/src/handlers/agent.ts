import { Hono } from 'hono'
import {
  getAgentHandler,
  postAgentHandler,
  getAgentJobIdHandler,
  deleteAgentJobIdHandler,
  getAgentJobIdTraceHandler,
  getAgentJobIdSnapshotsSnapshotIdHandler,
} from '../routes'

export const agentHandler = new Hono()
  .get(
    '/agent',
    getAgentHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/agent',
    postAgentHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/agent/:jobId',
    getAgentJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/agent/:jobId',
    deleteAgentJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/agent/:jobId/trace',
    getAgentJobIdTraceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/agent/:jobId/snapshots/:snapshotId',
    getAgentJobIdSnapshotsSnapshotIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
