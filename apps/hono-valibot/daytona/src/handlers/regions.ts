import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateRegionSchema, UpdateRegionSchema } from '../components'

export const regionsHandler = new Hono()
  .get(
    '/regions',
    sValidator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/regions',
    sValidator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    sValidator('json', CreateRegionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/regions/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/regions/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/regions/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    sValidator('json', UpdateRegionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/regions/:id/regenerate-proxy-api-key',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/regions/:id/regenerate-ssh-gateway-api-key',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/regions/:id/regenerate-snapshot-manager-credentials',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
