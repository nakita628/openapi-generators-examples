import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { GetEnrollmentStatusesForOrganizationRequestSchema } from '../components'

export const xAmzTargetComputeOptimizerServiceGetEnrollmentStatusesForOrganizationHandler =
  new Hono().post(
    '/#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatusesForOrganization',
    sValidator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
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
        'x-amz-target': z.literal('ComputeOptimizerService.GetEnrollmentStatusesForOrganization'),
      }),
    ),
    sValidator('json', GetEnrollmentStatusesForOrganizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
