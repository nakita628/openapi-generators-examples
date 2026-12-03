import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  RemoteConnectionCreationRequestSchema,
  RemoteConnectionUpdateRequestSchema,
} from '../components'

export const remotesHandler = new Hono()
  .get(
    '/remotes',
    sValidator(
      'query',
      v.object({
        orgID: v.string(),
        name: v.optional(v.string()),
        remoteURL: v.optional(v.pipe(v.string(), v.url())),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/remotes', sValidator('json', RemoteConnectionCreationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/remotes/:remoteID',
    sValidator('param', v.object({ remoteID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/remotes/:remoteID',
    sValidator('param', v.object({ remoteID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/remotes/:remoteID',
    sValidator('param', v.object({ remoteID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', RemoteConnectionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
