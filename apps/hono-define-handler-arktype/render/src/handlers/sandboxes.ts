import { Hono } from 'hono'
import {
  getSandboxesHandler,
  postSandboxesHandler,
  getSandboxesSandboxIdHandler,
  getSandboxesSandboxIdExecsHandler,
  getSandboxesSandboxIdExecsExecIdHandler,
  postSandboxesSandboxIdTerminateHandler,
  postSandboxesSandboxIdSuspendHandler,
  postSandboxesSandboxIdSnapshotsHandler,
  postSandboxesSandboxIdRunsOperationTokenHandler,
  postSandboxesSandboxIdFilesOperationTokenHandler,
} from '../routes'

export const sandboxesHandler = new Hono()
  .get(
    '/sandboxes',
    getSandboxesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandboxes',
    postSandboxesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sandboxes/:sandboxId',
    getSandboxesSandboxIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sandboxes/:sandboxId/execs',
    getSandboxesSandboxIdExecsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sandboxes/:sandboxId/execs/:execId',
    getSandboxesSandboxIdExecsExecIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandboxes/:sandboxId/terminate',
    postSandboxesSandboxIdTerminateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandboxes/:sandboxId/suspend',
    postSandboxesSandboxIdSuspendHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandboxes/:sandboxId/snapshots',
    postSandboxesSandboxIdSnapshotsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandboxes/:sandboxId/runs/:operation/token',
    postSandboxesSandboxIdRunsOperationTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandboxes/:sandboxId/files/:operation/token',
    postSandboxesSandboxIdFilesOperationTokenHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
