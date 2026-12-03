import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  GenerateOptionsSchema,
  ErrorResponseResponse,
  GeneratedSkinResponse,
  RateLimitResponseResponse,
} from '../components'

export const generateHandler = new Hono()
  .post(
    '/generate/upload',
    describeRoute({
      responses: {
        '200': GeneratedSkinResponse,
        '400': ErrorResponseResponse,
        '429': RateLimitResponseResponse,
        '500': ErrorResponseResponse,
      },
      security: [{ apiKey: [], bearerAuth: [] }],
      tags: ['generate'],
    }),
    validator('header', type({ 'user-agent': 'string' })),
    validator(
      'form',
      type(
        type({
          'model?': "'steve' | 'slim'",
          'name?': type('string').narrow(
            (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
          ),
          'variant?': type("'classic' | 'slim'").describe(
            'Skin variant - automatically determined based on the image if not specified',
          ),
          'visibility?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('0 | 1')
            .describe('Visibility of the generated skin. 0 for public, 1 for private'),
        }),
      ).and(type({ 'file?': 'File' })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/generate/url',
    describeRoute({
      responses: {
        '200': GeneratedSkinResponse,
        '400': ErrorResponseResponse,
        '429': RateLimitResponseResponse,
        '500': ErrorResponseResponse,
      },
      security: [{ apiKey: [], bearerAuth: [] }],
      tags: ['generate'],
    }),
    validator('header', type({ 'user-agent': 'string' })),
    validator('json', type(GenerateOptionsSchema).and(type({ 'url?': 'string' }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/generate/user',
    describeRoute({
      responses: {
        '200': GeneratedSkinResponse,
        '400': ErrorResponseResponse,
        '429': RateLimitResponseResponse,
        '500': ErrorResponseResponse,
      },
      security: [{ apiKey: [], bearerAuth: [] }],
      tags: ['generate'],
    }),
    validator('header', type({ 'user-agent': 'string' })),
    validator(
      'json',
      type(GenerateOptionsSchema).and(
        type({
          'uuid?': type('string')
            .narrow((data, ctx) => [...data].length >= 32 || ctx.mustBe('at least 32 characters'))
            .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
