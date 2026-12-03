import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { IblSchema } from '../components'

export const episodesHandler = new Hono()
  .get(
    '/episodes/:pid',
    describeRoute({
      description: 'Get the episode for a given episode identifier.',
      operationId: 'Get_Programme by PID_',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IblSchema) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Episode for a given pid.',
      tags: ['Episodes'],
    }),
    validator(
      'param',
      type({
        pid: type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      }),
    ),
    validator(
      'query',
      type({
        rights: "'mobile' | 'tv' | 'web'",
        availability: "'all' | 'available'",
        'mixin?': "'live' | 'promotions'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/episodes/:pid/next',
    describeRoute({
      description: 'Get Onward Journey (next programme)',
      operationId: 'Get_Onward_Journey',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IblSchema) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Get Onward Journey',
      tags: ['Episodes'],
    }),
    validator(
      'param',
      type({
        pid: type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      }),
    ),
    validator(
      'query',
      type({ rights: "'mobile' | 'tv' | 'web'", availability: "'all' | 'available'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/episodes/:pid/postrolls',
    describeRoute({
      description: 'Get Follow-ups (post-rolls)',
      operationId: 'getPostRolls',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IblSchema) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Get Follow-ups (post-rolls)',
      tags: ['Episodes'],
    }),
    validator(
      'param',
      type({
        pid: type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      }),
    ),
    validator(
      'query',
      type({ rights: "'mobile' | 'tv' | 'web'", availability: "'all' | 'available'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/episodes/:pid/prerolls',
    describeRoute({
      description: 'Get Trailers (pre-rolls)',
      operationId: 'Get_Trailers (pre-rolls)_',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IblSchema) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Get Trailers (pre-rolls)',
      tags: ['Episodes'],
    }),
    validator(
      'param',
      type({
        pid: type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      }),
    ),
    validator(
      'query',
      type({ rights: "'mobile' | 'tv' | 'web'", availability: "'all' | 'available'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/episodes/:pid/recommendations',
    describeRoute({
      description: 'Get programme recommendations',
      operationId: 'Get_Programme recommendations_',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IblSchema) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Get programme recommendations',
      tags: ['Episodes'],
    }),
    validator(
      'param',
      type({
        pid: type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      }),
    ),
    validator(
      'query',
      type({
        rights: "'mobile' | 'tv' | 'web'",
        availability: "'all' | 'available'",
        page: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        per_page: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
