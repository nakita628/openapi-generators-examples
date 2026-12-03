import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const snapshotsHandler = new Hono()
  .put(
    '/snapshots/uploads/:session-id',
    sValidator('param', z.object({ 'session-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snapshots/uploads/:session-id',
    sValidator('param', z.object({ 'session-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snapshots/uploads/:session-id',
    sValidator('param', z.object({ 'session-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snapshots/:project-id/:language',
    sValidator(
      'param',
      z.object({ 'project-id': z.coerce.bigint().pipe(z.int64()), language: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snapshots/:project-id/:language',
    sValidator(
      'param',
      z.object({ 'project-id': z.coerce.bigint().pipe(z.int64()), language: z.string() }),
    ),
    sValidator(
      'query',
      z.object({ commit: z.string(), date: z.iso.datetime({ offset: true }).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
