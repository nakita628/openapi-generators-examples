import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const pathHandler = new Hono()
  .post(
    '/:path/',
    describeRoute({
      operationId: 'postPath',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator('param', v.object({ path: v.string() })),
    validator('query', v.object({ 'jcr:primaryType': v.string(), ':name': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:path/:name',
    describeRoute({
      operationId: 'getNode',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator('param', v.object({ path: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:path/:name',
    describeRoute({
      operationId: 'postNode',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator('param', v.object({ path: v.string(), name: v.string() })),
    validator(
      'query',
      v.partial(v.object({ ':operation': v.string(), deleteAuthorizable: v.string() })),
    ),
    validator('form', v.partial(v.object({ file: v.file() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:path/:name',
    describeRoute({
      operationId: 'deleteNode',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator('param', v.object({ path: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:path/:name.rw.html',
    describeRoute({
      operationId: 'postNodeRw',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator('param', v.object({ path: v.string(), name: v.string() })),
    validator('query', v.partial(v.object({ addMembers: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
