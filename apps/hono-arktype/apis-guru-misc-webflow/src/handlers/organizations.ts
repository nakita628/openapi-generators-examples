import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EmptySchema, PatchOrganizationIdSchema, PostOrganizationsSchema } from '../components'

export const organizationsHandler = new Hono()
  .get(
    '/organizations',
    sValidator('query', type({ 'nextToken?': 'string', 'maxResults?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations',
    sValidator('header', type({ 'content-type': 'string' })),
    sValidator('json', PostOrganizationsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/organizations', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/organizations/:organizationId',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/organizations/:organizationId',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organizationId',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator('header', type({ 'content-type': 'string' })),
    sValidator('json', PatchOrganizationIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
