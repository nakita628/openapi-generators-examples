import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ClientErrorSchema, SignTemplateSchema, SignTemplatesSchema } from '../components'

export const signTemplatesHandler = new Hono()
  .get(
    '/sign_templates',
    describeRoute({
      operationId: 'get_sign_templates',
      summary: 'List Box Sign templates',
      description: 'Gets Box Sign templates created by a user.',
      responses: {
        '200': {
          description: 'Returns a collection of templates.',
          content: { 'application/json': { schema: resolver(SignTemplatesSchema) } },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Box Sign templates'],
    }),
    validator(
      'query',
      z.object({
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sign_templates/:template_id',
    describeRoute({
      operationId: 'get_sign_templates_id',
      summary: 'Get Box Sign template by ID',
      description: 'Fetches details of a specific Box Sign template.',
      responses: {
        '200': {
          description: 'Returns details of a template.',
          content: { 'application/json': { schema: resolver(SignTemplateSchema) } },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description:
            'Returned if the template is not found or the user does not\nhave access to the associated template.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Box Sign templates'],
    }),
    validator('param', z.object({ template_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
