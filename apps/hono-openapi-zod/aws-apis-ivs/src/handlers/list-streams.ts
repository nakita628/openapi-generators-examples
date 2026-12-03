import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccessDeniedExceptionSchema,
  ValidationExceptionSchema,
  ListStreamsResponseSchema,
  StreamHealthSchema,
} from '../components'

export const listStreamsHandler = new Hono().post(
  '/ListStreams',
  describeRoute({
    operationId: 'ListStreams',
    description:
      'Gets summary information about live streams in your account, in the Amazon Web Services region where the API request is processed.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListStreamsResponseSchema) } },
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
      filterBy: z
        .object({
          health: z
            .intersection(StreamHealthSchema, z.any().meta({ description: 'The stream’s health.' }))
            .exactOptional(),
        })
        .meta({ description: 'Object specifying the stream attribute on which to filter.' })
        .exactOptional(),
      maxResults: z
        .int()
        .min(1)
        .max(100)
        .meta({ description: 'Maximum number of streams to return. Default: 100.' })
        .exactOptional(),
      nextToken: z
        .string()
        .regex(/^[a-zA-Z0-9+\/=_-]*$/)
        .min(0)
        .max(1024)
        .meta({
          description:
            'The first stream to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
