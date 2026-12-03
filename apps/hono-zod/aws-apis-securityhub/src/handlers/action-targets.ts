import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { NonEmptyStringSchema } from '../components'

export const actionTargetsHandler = new Hono()
  .post(
    '/actionTargets',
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
        Name: z
          .string()
          .regex(/.*\S.*/)
          .meta({
            description: 'The name of the custom action target. Can contain up to 20 characters.',
          }),
        Description: z
          .string()
          .regex(/.*\S.*/)
          .meta({ description: 'The description for the custom action target.' }),
        Id: z
          .string()
          .regex(/.*\S.*/)
          .meta({
            description:
              'The ID for the custom action target. Can contain up to 20 alphanumeric characters.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actionTargets/:ActionTargetArn',
    sValidator('param', z.object({ ActionTargetArn: z.string().regex(/.*\S.*/) })),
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
    '/actionTargets/:ActionTargetArn',
    sValidator('param', z.object({ ActionTargetArn: z.string().regex(/.*\S.*/) })),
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
        Name: z
          .string()
          .regex(/.*\S.*/)
          .meta({ description: 'The updated name of the custom action target.' })
          .exactOptional(),
        Description: z
          .string()
          .regex(/.*\S.*/)
          .meta({ description: 'The updated description for the custom action target.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/actionTargets/get',
    sValidator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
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
        ActionTargetArns: z
          .array(NonEmptyStringSchema)
          .meta({
            description:
              'A list of custom action target ARNs for the custom action targets to retrieve.',
          })
          .exactOptional(),
        NextToken: z
          .string()
          .meta({
            description:
              '<p>The token that is required for pagination. On your first call to the <code>DescribeActionTargets</code> operation, set the value of this parameter to <code>NULL</code>.</p> <p>For subsequent calls to the operation, to continue listing data, set the value of this parameter to the value returned from the previous response.</p>',
          })
          .exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .max(100)
          .meta({ description: 'The maximum number of results to return.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
