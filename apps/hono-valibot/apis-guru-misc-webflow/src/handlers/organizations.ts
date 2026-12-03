import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EmptySchema, PatchOrganizationIdSchema, PostOrganizationsSchema } from '../components'

export const organizationsHandler = new Hono()
  .get(
    '/organizations',
    sValidator('query', v.partial(v.object({ nextToken: v.string(), maxResults: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations',
    sValidator('header', v.object({ 'content-type': v.string() })),
    sValidator('json', PostOrganizationsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/organizations', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/organizations/:organizationId',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/organizations/:organizationId',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organizationId',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator('header', v.object({ 'content-type': v.string() })),
    sValidator('json', PatchOrganizationIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
