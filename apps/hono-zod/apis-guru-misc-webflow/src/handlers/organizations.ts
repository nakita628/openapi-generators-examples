import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EmptySchema, PatchOrganizationIdSchema, PostOrganizationsSchema } from '../components'

export const organizationsHandler = new Hono()
  .get(
    '/organizations',
    sValidator(
      'query',
      z.object({ nextToken: z.string().exactOptional(), maxResults: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations',
    sValidator('header', z.object({ 'content-type': z.string() })),
    sValidator('json', PostOrganizationsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/organizations', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/organizations/:organizationId',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/organizations/:organizationId',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organizationId',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator('header', z.object({ 'content-type': z.string() })),
    sValidator('json', PatchOrganizationIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
