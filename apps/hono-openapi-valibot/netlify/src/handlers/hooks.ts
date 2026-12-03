import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { HookTypeSchema, HookSchema, ErrorResponse } from '../components'

export const hooksHandler = new Hono()
  .get(
    '/hooks',
    describeRoute({
      operationId: 'listHooksBySiteId',
      summary: "List a site's outgoing hooks",
      description:
        'Returns the outgoing hooks for a site. Pass `form_id` or `event` to filter the results.',
      tags: ['hook'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(HookSchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'query',
      v.object({
        site_id: v.string(),
        form_id: v.optional(v.string()),
        event: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hooks',
    describeRoute({
      operationId: 'createHookBySiteId',
      summary: 'Create an outgoing hook',
      tags: ['hook'],
      responses: {
        '201': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(HookSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('query', v.object({ site_id: v.string() })),
    validator('json', HookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hooks/:hook_id',
    describeRoute({
      operationId: 'getHook',
      summary: 'Get an outgoing hook',
      tags: ['hook'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(HookSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', v.object({ hook_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/hooks/:hook_id',
    describeRoute({
      operationId: 'updateHook',
      summary: 'Update an outgoing hook',
      tags: ['hook'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(HookSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', v.object({ hook_id: v.string() })),
    validator('json', HookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/hooks/:hook_id',
    describeRoute({
      operationId: 'deleteHook',
      summary: 'Delete an outgoing hook',
      tags: ['hook'],
      responses: { '204': { description: 'No content' } },
    }),
    validator('param', v.object({ hook_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hooks/:hook_id/enable',
    describeRoute({
      operationId: 'enableHook',
      summary: 'Re-enable an outgoing hook',
      description: 'Re-enables an outgoing hook that was disabled after repeated delivery errors.',
      tags: ['hook'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(HookSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', v.object({ hook_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hooks/types',
    describeRoute({
      operationId: 'listHookTypes',
      summary: 'List outgoing hook types',
      description:
        'Returns the available outgoing hook types. When `site_id` is given, returns only the types available to that site.',
      tags: ['hookType'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(HookTypeSchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('query', v.partial(v.object({ site_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
