import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const emergencyCallingHandler = new Hono().post(
  '/emergency-calling/address',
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
      AwsAccountId: z
        .string()
        .regex(/.*\S.*/)
        .meta({ description: 'The AWS account ID.' }),
      StreetNumber: z
        .string()
        .regex(/.*\S.*/)
        .meta({
          description: 'The address street number, such as <code>200</code> or <code>2121</code>.',
        }),
      StreetInfo: z
        .string()
        .regex(/.*\S.*/)
        .meta({ description: 'The address street information, such as <code>8th Avenue</code>.' }),
      City: z
        .string()
        .regex(/.*\S.*/)
        .meta({ description: 'The address city, such as <code>Portland</code>.' }),
      State: z
        .string()
        .regex(/.*\S.*/)
        .meta({ description: 'The address state, such as <code>ME</code>.' }),
      Country: z
        .string()
        .regex(/.*\S.*/)
        .meta({ description: 'The address country, such as <code>US</code>. ' }),
      PostalCode: z
        .string()
        .regex(/.*\S.*/)
        .meta({ description: 'The address postal code, such as <code>04352</code>.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
