import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  RemoteConnectionCreationRequestSchema,
  RemoteConnectionUpdateRequestSchema,
} from '../components'

export const remotesHandler = new Hono()
  .get(
    '/remotes',
    sValidator(
      'query',
      z.object({
        orgID: z.string(),
        name: z.string().exactOptional(),
        remoteURL: z.url().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/remotes', sValidator('json', RemoteConnectionCreationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/remotes/:remoteID',
    sValidator('param', z.object({ remoteID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/remotes/:remoteID',
    sValidator('param', z.object({ remoteID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/remotes/:remoteID',
    sValidator('param', z.object({ remoteID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', RemoteConnectionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
