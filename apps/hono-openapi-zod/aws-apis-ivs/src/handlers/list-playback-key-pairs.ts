import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccessDeniedExceptionSchema,
  ValidationExceptionSchema,
  ListPlaybackKeyPairsResponseSchema,
} from '../components'

export const listPlaybackKeyPairsHandler = new Hono().post(
  '/ListPlaybackKeyPairs',
  describeRoute({
    operationId: 'ListPlaybackKeyPairs',
    description:
      'Gets summary information about playback key pairs. For more information, see <a href="https://docs.aws.amazon.com/ivs/latest/userguide/private-channels.html">Setting Up Private Channels</a> in the <i>Amazon IVS User Guide</i>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListPlaybackKeyPairsResponseSchema) } },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  ),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      maxResults: z
        .int()
        .min(1)
        .max(100)
        .meta({
          description:
            'Maximum number of key pairs to return. Default: your service quota or 100, whichever is smaller.',
        })
        .exactOptional(),
      nextToken: z
        .string()
        .regex(/^[a-zA-Z0-9+\/=_-]*$/)
        .min(0)
        .max(1024)
        .meta({
          description:
            'The first key pair to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
