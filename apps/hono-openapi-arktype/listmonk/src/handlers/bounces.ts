import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { BounceSchema } from '../components'

export const bouncesHandler = new Hono()
  .get(
    '/bounces',
    describeRoute({
      description: 'handles retrieval of bounce records.',
      operationId: 'getBounces',
      tags: ['Bounces'],
      responses: {
        '200': {
          description: 'list of bounce records',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'data?': type({
                    'results?': type(BounceSchema).array(),
                    'query?': 'string',
                    'total?': 'number.integer',
                    'per_page?': 'number.integer',
                    'page?': 'number.integer',
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'campaign_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Number of items to return per page'),
            type("'all'").describe('Return all results without pagination'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'source?': 'string',
        'order_by?': "'email' | 'campaign_name' | 'source' | 'created_at'",
        'order?': "'asc' | 'desc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bounces',
    describeRoute({
      description: 'handles deletion of bounce records.',
      operationId: 'deleteBounces',
      tags: ['Bounces'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type({ 'data?': 'boolean' })) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bounces/:id',
    describeRoute({
      description: 'handles retrieval of bounce record by id',
      operationId: 'getBounceById',
      tags: ['Bounces'],
      responses: {
        '200': {
          description: 'bounce object',
          content: { 'application/json': { schema: resolver(type({ 'data?': BounceSchema })) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bounces/:id',
    describeRoute({
      description: 'handles bounce deletion, either a single one (ID in the URI), or a list.',
      operationId: 'deleteBounceById',
      tags: ['Bounces'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type({ 'data?': 'boolean' })) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
