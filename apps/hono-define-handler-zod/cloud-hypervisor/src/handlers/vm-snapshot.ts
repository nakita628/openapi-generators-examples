import { Hono } from 'hono'
import { putVmSnapshotHandler } from '../routes'

export const vmSnapshotHandler = new Hono().put(
  '/vm.snapshot',
  putVmSnapshotHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
