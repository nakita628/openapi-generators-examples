import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('header', z.object({ 'user-agent': z.string() })),
    validator(
      'form',
      z.intersection(
        z.object({
          model: z
            .enum(['steve', 'slim'])
            .default('steve')
            .meta({ deprecated: true })
            .exactOptional(),
          name: z.string().max(20).exactOptional(),
          variant: z
            .enum(['classic', 'slim'])
            .meta({
              description:
                'Skin variant - automatically determined based on the image if not specified',
            })
            .exactOptional(),
          visibility: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.union([z.literal(0), z.literal(1)]),
            )
            .default(0)
            .meta({ description: 'Visibility of the generated skin. 0 for public, 1 for private' })
            .exactOptional(),
        }),
        z.object({ file: z.file().exactOptional() }),
      ),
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
    validator('header', z.object({ 'user-agent': z.string() })),
    validator(
      'json',
      z.intersection(GenerateOptionsSchema, z.object({ url: z.string().exactOptional() })),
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
    validator('header', z.object({ 'user-agent': z.string() })),
    validator(
      'json',
      z.intersection(
        GenerateOptionsSchema,
        z.object({ uuid: z.string().min(32).max(36).exactOptional() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
