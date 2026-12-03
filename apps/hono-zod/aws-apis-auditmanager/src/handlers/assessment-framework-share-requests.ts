import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const assessmentFrameworkShareRequestsHandler = new Hono()
  .delete(
    '/assessmentFrameworkShareRequests/:requestId#requestType',
    sValidator(
      'param',
      z.object({
        requestId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
      }),
    ),
    sValidator('query', z.object({ requestType: z.enum(['SENT', 'RECEIVED']) })),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/assessmentFrameworkShareRequests/:requestId',
    sValidator(
      'param',
      z.object({
        requestId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
      }),
    ),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        requestType: z
          .enum(['SENT', 'RECEIVED'])
          .meta({
            description:
              'Specifies whether the share request is a sent request or a received request.',
          }),
        action: z
          .enum(['ACCEPT', 'DECLINE', 'REVOKE'])
          .meta({ description: 'Specifies the update action for the share request.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
