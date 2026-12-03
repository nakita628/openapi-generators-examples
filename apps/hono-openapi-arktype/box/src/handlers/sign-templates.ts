import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'marker?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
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
    validator('param', type({ template_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
