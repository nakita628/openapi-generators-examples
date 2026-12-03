import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { BusinessGroupResponse, OneBusinessGroupResponse, SpaceResponse } from '../components'

export const businessGroupsHandler = new Hono()
  .get(
    '/business-groups',
    describeRoute({
      description: 'Returns a list of groups custom ordered by name',
      responses: { '200': BusinessGroupResponse },
      security: [{ gma_auth: ['collaborator'] }],
    }),
    validator('query', type({ 'Name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business-groups',
    describeRoute({
      description: 'Adds a group (only for managers and ADN collaborators)',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of group created',
          headers: {
            Location: {
              schema: {
                description: 'path of the group created',
                example: '/business-groups/P64684',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator'] }],
    }),
    validator('json', type({ 'Name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/business-groups',
    describeRoute({
      description: 'Modifies an object',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator'] }],
    }),
    validator('json', type({ 'Name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business-groups/all',
    describeRoute({
      description: 'Returns list of groups custom for managers',
      responses: { '200': BusinessGroupResponse },
      security: [{ gma_auth: ['collaborator'] }],
    }),
    validator('query', type({ 'Name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business-groups/:id',
    describeRoute({
      description: 'Returns a group',
      responses: { '200': OneBusinessGroupResponse },
      security: [{ gma_auth: ['collaborator'] }],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business-groups/:id/spaces',
    describeRoute({
      description: 'Returns spaces of the business group with id',
      responses: { '200': SpaceResponse },
      security: [{ gma_auth: ['collaborator'] }],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      description: 'Remove a customer space from partner',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business-groups/:id/spaces/:spaceId/legal-entities/:personId/customers/:folderId/guest-in-space',
    describeRoute({
      description: 'send an invitation to manager the private space of personId',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of space created',
          headers: {
            Location: {
              schema: {
                description: 'path of the space created',
                example: '/business-groups/P468486/spaces/P64684',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator'] }],
    }),
    validator(
      'param',
      type({ id: 'string', spaceId: 'string', personId: 'string', folderId: 'string' }),
    ),
    validator(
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
    describeRoute({
      description: 'Add a Space in a group',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of space created',
          headers: {
            Location: {
              schema: {
                description: 'path of the space created',
                example: '/business-groups/P468486/spaces/P64684',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator'] }],
    }),
    validator(
      'param',
      type({ id: 'string', spaceId: 'string', personId: 'string', folderId: 'string' }),
    ),
    validator(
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
