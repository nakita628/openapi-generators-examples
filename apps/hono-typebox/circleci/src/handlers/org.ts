import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PatchClaimsRequestSchema } from '../components'

export const orgHandler = new Hono()
  .get(
    '/org/:orgID/oidc-custom-claims',
    tbValidator('param', Type.Object({ orgID: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/:orgID/oidc-custom-claims',
    tbValidator('param', Type.Object({ orgID: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ claims: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/:orgID/oidc-custom-claims',
    tbValidator('param', Type.Object({ orgID: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PatchClaimsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgID/project/:projectID/oidc-custom-claims',
    tbValidator(
      'param',
      Type.Object({
        orgID: Type.String({ format: 'uuid' }),
        projectID: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/:orgID/project/:projectID/oidc-custom-claims',
    tbValidator(
      'param',
      Type.Object({
        orgID: Type.String({ format: 'uuid' }),
        projectID: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('query', Type.Object({ claims: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/:orgID/project/:projectID/oidc-custom-claims',
    tbValidator(
      'param',
      Type.Object({
        orgID: Type.String({ format: 'uuid' }),
        projectID: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', PatchClaimsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
