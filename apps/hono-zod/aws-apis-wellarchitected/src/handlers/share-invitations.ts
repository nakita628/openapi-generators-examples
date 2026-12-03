import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const shareInvitationsHandler = new Hono()
  .get(
    '/shareInvitations',
    sValidator(
      'query',
      z.object({
        WorkloadNamePrefix: z
          .string()
          .max(100)
          .meta({
            description:
              'An optional string added to the beginning of each workload name returned in the results.',
          })
          .exactOptional(),
        LensNamePrefix: z.string().max(100).exactOptional(),
        ShareResourceType: z.enum(['WORKLOAD', 'LENS']).exactOptional(),
        NextToken: z
          .string()
          .meta({ description: 'The token to use to retrieve the next set of results.' })
          .exactOptional(),
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .exactOptional(),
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/shareInvitations/:ShareInvitationId',
    sValidator('param', z.object({ ShareInvitationId: z.string().regex(/[0-9a-f]{32}/) })),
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
        ShareInvitationAction: z
          .enum(['ACCEPT', 'REJECT'])
          .meta({ description: 'Share invitation action taken by contributor.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
