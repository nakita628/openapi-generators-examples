import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const pathHandler = new Hono()
  .post(
    '/:path/',
    describeRoute({
      operationId: 'postPath',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator('param', z.object({ path: z.string() })),
    validator('query', z.object({ 'jcr:primaryType': z.string(), ':name': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:path/:name',
    describeRoute({
      operationId: 'getNode',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator('param', z.object({ path: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:path/:name',
    describeRoute({
      operationId: 'postNode',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator('param', z.object({ path: z.string(), name: z.string() })),
    validator(
      'query',
      z.object({
        ':operation': z.string().exactOptional(),
        deleteAuthorizable: z.string().exactOptional(),
      }),
    ),
    validator('form', z.object({ file: z.file().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:path/:name',
    describeRoute({
      operationId: 'deleteNode',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator('param', z.object({ path: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:path/:name.rw.html',
    describeRoute({
      operationId: 'postNodeRw',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator('param', z.object({ path: z.string(), name: z.string() })),
    validator('query', z.object({ addMembers: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
