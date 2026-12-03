import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { NotFoundErrorResponse } from '../components'

export const assetsHandler = new Hono().get(
  '/assets/:id',
  describeRoute({
    tags: ['Assets'],
    operationId: 'getAsset',
    summary: 'Get an Asset',
    description: 'Image typed files can be dynamically resized and transformed to fit any need.',
    responses: {
      '200': {
        description: 'Successful request',
        content: { 'text/plain': { schema: resolver(z.string()) } },
      },
      '404': NotFoundErrorResponse,
    },
  }),
  validator('param', z.object({ id: z.string() })),
  validator(
    'query',
    z.object({
      key: z.string().exactOptional(),
      transforms: z.string().exactOptional(),
      download: z.stringbool().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
