import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { IblSchema } from '../components'

export const userHandler = new Hono()
  .get(
    '/user/purchases',
    describeRoute({
      description: 'Get user store purchases',
      operationId: 'Get_User store purchases_',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IblSchema) } },
          description: 'Default response',
        },
      },
      security: [{ basic: [] }],
      summary: 'Get user store purchases',
      tags: ['User'],
    }),
    validator(
      'query',
      type({
        identity_cookie: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/recommendations',
    describeRoute({
      description: 'Get user store recommendations',
      operationId: 'Get_User store recommendations_',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IblSchema) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Get user store recommendations',
      tags: ['User'],
    }),
    validator(
      'query',
      type({
        identity_cookie: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/watching',
    describeRoute({
      description: 'Get user watching',
      operationId: 'Get_User watching_',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IblSchema) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Get user watching',
      tags: ['User'],
    }),
    validator(
      'query',
      type({
        identity_cookie: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
