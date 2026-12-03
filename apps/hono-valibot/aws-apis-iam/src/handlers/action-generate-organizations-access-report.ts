import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionGenerateOrganizationsAccessReportHandler = new Hono()
  .get(
    '/#Action=GenerateOrganizationsAccessReport',
    sValidator(
      'query',
      v.object({
        EntityPath: v.pipe(
          v.string(),
          v.regex(/^o-[0-9a-z]{10,32}\/r-[0-9a-z]{4,32}[0-9a-z-\/]*/),
          v.minCodePoints(19),
          v.maxCodePoints(427),
        ),
        OrganizationsPolicyId: v.optional(v.pipe(v.string(), v.regex(/^p-[0-9a-zA-Z_]{8,128}$/))),
        Action: v.literal('GenerateOrganizationsAccessReport'),
        Version: v.literal('2010-05-08'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=GenerateOrganizationsAccessReport',
    sValidator(
      'query',
      v.object({
        Action: v.literal('GenerateOrganizationsAccessReport'),
        Version: v.literal('2010-05-08'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
