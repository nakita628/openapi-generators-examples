import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PatchClaimsRequestSchema } from '../components'

export const orgHandler = new Hono()
  .get(
    '/org/:orgID/oidc-custom-claims',
    sValidator('param', type({ orgID: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/:orgID/oidc-custom-claims',
    sValidator('param', type({ orgID: 'string.uuid' })),
    sValidator('query', type({ claims: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/:orgID/oidc-custom-claims',
    sValidator('param', type({ orgID: 'string.uuid' })),
    sValidator('json', PatchClaimsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgID/project/:projectID/oidc-custom-claims',
    sValidator('param', type({ orgID: 'string.uuid', projectID: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/:orgID/project/:projectID/oidc-custom-claims',
    sValidator('param', type({ orgID: 'string.uuid', projectID: 'string.uuid' })),
    sValidator('query', type({ claims: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/:orgID/project/:projectID/oidc-custom-claims',
    sValidator('param', type({ orgID: 'string.uuid', projectID: 'string.uuid' })),
    sValidator('json', PatchClaimsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
