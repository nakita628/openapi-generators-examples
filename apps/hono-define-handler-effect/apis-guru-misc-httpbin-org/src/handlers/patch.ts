import { Hono } from 'hono'
import { patchPatchHandler } from '../routes'

export const patchHandler = new Hono().patch(
  '/patch',
  patchPatchHandler(async (c) => { throw new Error('Not implemented') }),
)
