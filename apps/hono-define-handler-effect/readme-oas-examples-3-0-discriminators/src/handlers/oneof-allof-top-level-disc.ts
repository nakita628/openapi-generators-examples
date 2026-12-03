import { Hono } from 'hono'
import { patchOneofAllofTopLevelDiscHandler } from '../routes'

export const oneofAllofTopLevelDiscHandler = new Hono().patch(
  '/oneof-allof-top-level-disc',
  patchOneofAllofTopLevelDiscHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
