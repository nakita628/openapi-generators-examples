import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const businessGroupsHandler = new Hono()
  .get('/business-groups', sValidator('query', type({ 'Name?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/business-groups', sValidator('json', type({ 'Name?': 'string' })), (c) => { throw new Error('Not implemented') })
  .patch('/business-groups', sValidator('json', type({ 'Name?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/business-groups/all', sValidator('query', type({ 'Name?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/business-groups/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/business-groups/:id/spaces',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'Name?': 'string',
        'Type?': "'private' | 'enterprise' | 'company' | 'association'",
        'RegistrationNumber?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/business-groups/:id/spaces/:spaceId',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business-groups/:id/spaces/:spaceId/legal-entities/:personId/customers/:folderId/guest-in-space',
    sValidator(
      'param',
      type({ id: 'string', spaceId: 'string', personId: 'string', folderId: 'string' }),
    ),
    sValidator(
      'json',
      type({
        'Groups?': "'tax' | 'wealth management' | 'legal'",
        'Role?': "'collaborator' | 'manager'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business-groups/:id/spaces/:spaceId/legal-entities/:personId/customers/:folderId/spaces',
    sValidator(
      'param',
      type({ id: 'string', spaceId: 'string', personId: 'string', folderId: 'string' }),
    ),
    sValidator(
      'json',
      type({
        'Logo?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        'Name?': 'string',
        'TemplateSpaceId?': 'string',
        'Type?': "'enterprise' | 'company' | 'association'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
