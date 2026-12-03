import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('header', v.object({ 'user-agent': v.string() })),
    validator(
      'form',
      v.intersect([
        v.object({
          model: v.pipe(
            v.optional(v.picklist(['steve', 'slim']), 'steve'),
            v.metadata({ deprecated: true }),
          ),
          name: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
          variant: v.optional(
            v.pipe(
              v.picklist(['classic', 'slim']),
              v.description(
                'Skin variant - automatically determined based on the image if not specified',
              ),
            ),
          ),
          visibility: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [0, 1] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(0), v.literal(1)]),
              ),
              '0',
            ),
            v.description('Visibility of the generated skin. 0 for public, 1 for private'),
            v.metadata({ default: 0 }),
          ),
        }),
        v.partial(v.object({ file: v.file() })),
      ]),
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
    validator('header', v.object({ 'user-agent': v.string() })),
    validator(
      'json',
      v.intersect([GenerateOptionsSchema, v.partial(v.object({ url: v.string() }))]),
    ),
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
    validator('header', v.object({ 'user-agent': v.string() })),
    validator(
      'json',
      v.intersect([
        GenerateOptionsSchema,
        v.partial(v.object({ uuid: v.pipe(v.string(), v.minCodePoints(32), v.maxCodePoints(36)) })),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
