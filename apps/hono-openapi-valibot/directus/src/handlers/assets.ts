import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'text/plain': { schema: resolver(v.string()) } },
      },
      '404': NotFoundErrorResponse,
    },
  }),
  validator('param', v.object({ id: v.string() })),
  validator(
    'query',
    v.partial(
      v.object({
        key: v.string(),
        transforms: v.string(),
        download: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
