import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { BgpSessionSchema, ErrorSchema } from '../components'

export const bgpHandler = new Hono()
  .get(
    '/bgp/sessions/:id',
    describeRoute({
      description: 'Returns a BGP session',
      operationId: 'findBgpSessionById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BgpSessionSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve a BGP session',
      tags: ['BGP'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bgp/sessions/:id',
    describeRoute({
      description:
        'Updates the BGP session by either enabling or disabling the default route functionality.',
      operationId: 'updateBgpSession',
      responses: {
        '200': { description: 'ok' },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Update the BGP session',
      tags: ['BGP'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', type('boolean')),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bgp/sessions/:id',
    describeRoute({
      description: 'Deletes the BGP session.',
      operationId: 'deleteBgpSession',
      responses: {
        '204': { description: 'no content' },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Delete the BGP session',
      tags: ['BGP'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
