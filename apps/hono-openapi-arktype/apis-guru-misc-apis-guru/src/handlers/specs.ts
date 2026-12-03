import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { APISchema } from '../components'

export const specsHandler = new Hono()
  .get(
    '/specs/:provider/:api.json',
    describeRoute({
      description:
        'Returns the API entry for one specific version of an API where there is no serviceName.',
      operationId: 'getAPI',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(APISchema) } },
          description: 'OK',
        },
      },
      summary: 'Retrieve one version of a particular API',
      tags: ['APIs'],
    }),
    validator(
      'param',
      type({
        provider: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        api: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/specs/:provider/:service/:api.json',
    describeRoute({
      description:
        'Returns the API entry for one specific version of an API where there is a serviceName.',
      operationId: 'getServiceAPI',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(APISchema) } },
          description: 'OK',
        },
      },
      summary: 'Retrieve one version of a particular API with a serviceName.',
      tags: ['APIs'],
    }),
    validator(
      'param',
      type({
        provider: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        service: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        api: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
