import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const pathHandler = new Hono()
  .post(
    '/:path/',
    describeRoute({
      operationId: 'postPath',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator('param', type({ path: 'string' })),
    validator('query', type({ 'jcr:primaryType': 'string', ':name': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:path/:name',
    describeRoute({
      operationId: 'getNode',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator('param', type({ path: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:path/:name',
    describeRoute({
      operationId: 'postNode',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator('param', type({ path: 'string', name: 'string' })),
    validator('query', type({ ':operation?': 'string', 'deleteAuthorizable?': 'string' })),
    validator('form', type({ 'file?': 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:path/:name',
    describeRoute({
      operationId: 'deleteNode',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator('param', type({ path: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:path/:name.rw.html',
    describeRoute({
      operationId: 'postNodeRw',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator('param', type({ path: 'string', name: 'string' })),
    validator('query', type({ 'addMembers?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
