import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const sdkDownloadHandler = new Hono().get(
  '/sdk-download/:type',
  tbValidator('param', Type.Object({ type: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
