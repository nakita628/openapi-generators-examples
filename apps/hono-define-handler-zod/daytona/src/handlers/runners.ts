import { Hono } from 'hono'
import {
  getRunnersHandler,
  postRunnersHandler,
  getRunnersMeHandler,
  getRunnersBySandboxSandboxIdHandler,
  getRunnersBySnapshotRefHandler,
  getRunnersIdHandler,
  deleteRunnersIdHandler,
  getRunnersIdFullHandler,
  patchRunnersIdSchedulingHandler,
  patchRunnersIdDrainingHandler,
  postRunnersHealthcheckHandler,
} from '../routes'

export const runnersHandler = new Hono()
  .get(
    '/runners',
    getRunnersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/runners',
    postRunnersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/runners/me',
    getRunnersMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/runners/by-sandbox/:sandboxId',
    getRunnersBySandboxSandboxIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/runners/by-snapshot-ref',
    getRunnersBySnapshotRefHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/runners/:id',
    getRunnersIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/runners/:id',
    deleteRunnersIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/runners/:id/full',
    getRunnersIdFullHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/runners/:id/scheduling',
    patchRunnersIdSchedulingHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/runners/:id/draining',
    patchRunnersIdDrainingHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/runners/healthcheck',
    postRunnersHealthcheckHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
