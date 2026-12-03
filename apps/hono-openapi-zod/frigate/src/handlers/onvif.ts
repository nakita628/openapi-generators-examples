import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { HTTPValidationErrorSchema } from '../components'

export const onvifHandler = new Hono().get(
  '/onvif/probe',
  describeRoute({
    tags: ['Camera'],
    summary: 'Probe ONVIF device',
    description:
      '**Access:** Admin role required.\n\nProbe an ONVIF device to determine capabilities and optionally test available stream URIs. Query params: host (required), port (default 80), username, password, test (boolean), auth_type (basic or digest, default basic).',
    operationId: 'onvif_probe_onvif_probe_get',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: {} } },
      },
      '422': {
        description: 'Validation Error',
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
      },
    },
    security: [{ frigateAdminAuth: [] }],
  }),
  validator(
    'query',
    z.object({
      host: z.string().exactOptional(),
      port: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(80)
        .exactOptional(),
      username: z.string().default('').exactOptional(),
      password: z.string().default('').exactOptional(),
      test: z.stringbool().default(false).exactOptional(),
      auth_type: z.string().default('basic').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
