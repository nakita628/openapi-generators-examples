import { Hono } from 'hono'
import {
  getApiStatusHandler,
  postApiFleetAgentsEnrollHandler,
  postApiFleetAgentsIdCheckinHandler,
  postApiFleetAgentsIdAcksHandler,
  getApiFleetArtifactsIdSha2Handler,
  postApiFleetUploadsHandler,
  putApiFleetUploadsIdChunkNumHandler,
  postApiFleetUploadsIdHandler,
  getApiFleetFileIdHandler,
  getApiAgentsUpgradesMajorMinorPatchPgpPublicKeyHandler,
  postApiFleetAgentsIdAuditUnenrollHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/status',
    getApiStatusHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/fleet/agents/enroll',
    postApiFleetAgentsEnrollHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/fleet/agents/:id/checkin',
    postApiFleetAgentsIdCheckinHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/fleet/agents/:id/acks',
    postApiFleetAgentsIdAcksHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/fleet/artifacts/:id/:sha2',
    getApiFleetArtifactsIdSha2Handler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/fleet/uploads',
    postApiFleetUploadsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/fleet/uploads/:id/:chunkNum',
    putApiFleetUploadsIdChunkNumHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/fleet/uploads/:id',
    postApiFleetUploadsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/fleet/file/:id',
    getApiFleetFileIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/agents/upgrades/:major.:minor.:patch/pgp-public-key',
    getApiAgentsUpgradesMajorMinorPatchPgpPublicKeyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/fleet/agents/:id/audit/unenroll',
    postApiFleetAgentsIdAuditUnenrollHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
