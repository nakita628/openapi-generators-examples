import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { HTTPValidationErrorSchema } from '../components'

export const reolinkHandler = new Hono().get(
  '/reolink/detect',
  describeRoute({
    tags: ['Camera'],
    summary: 'Reolink Detect',
    description:
      "**Access:** Admin role required.\n\nDetect Reolink camera capabilities and recommend optimal protocol.\n\nQueries the Reolink camera API to determine the camera's resolution\nand recommends either http-flv (for 5MP and below) or rtsp (for higher resolutions).",
    operationId: 'reolink_detect_reolink_detect_get',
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
      host: z.string().default('').exactOptional(),
      username: z.string().default('').exactOptional(),
      password: z.string().default('').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
