import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PatchClaimsRequestSchema } from '../components'

export const orgHandler = new Hono()
  .get(
    '/org/:orgID/oidc-custom-claims',
    sValidator('param', z.object({ orgID: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/:orgID/oidc-custom-claims',
    sValidator('param', z.object({ orgID: z.uuid() })),
    sValidator('query', z.object({ claims: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/:orgID/oidc-custom-claims',
    sValidator('param', z.object({ orgID: z.uuid() })),
    sValidator('json', PatchClaimsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgID/project/:projectID/oidc-custom-claims',
    sValidator('param', z.object({ orgID: z.uuid(), projectID: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/:orgID/project/:projectID/oidc-custom-claims',
    sValidator('param', z.object({ orgID: z.uuid(), projectID: z.uuid() })),
    sValidator('query', z.object({ claims: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/:orgID/project/:projectID/oidc-custom-claims',
    sValidator('param', z.object({ orgID: z.uuid(), projectID: z.uuid() })),
    sValidator('json', PatchClaimsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
