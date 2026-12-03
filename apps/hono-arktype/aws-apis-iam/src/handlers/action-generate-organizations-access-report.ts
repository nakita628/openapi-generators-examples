import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const actionGenerateOrganizationsAccessReportHandler = new Hono()
  .get(
    '/#Action=GenerateOrganizationsAccessReport',
    sValidator(
      'query',
      type({
        EntityPath: type('string')
          .and(/^o-[0-9a-z]{10,32}\/r-[0-9a-z]{4,32}[0-9a-z-\/]*/)
          .narrow((data, ctx) => [...data].length >= 19 || ctx.mustBe('at least 19 characters'))
          .narrow((data, ctx) => [...data].length <= 427 || ctx.mustBe('at most 427 characters')),
        'OrganizationsPolicyId?': type('string').and(/^p-[0-9a-zA-Z_]{8,128}$/),
        Action: "'GenerateOrganizationsAccessReport'",
        Version: "'2010-05-08'",
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=GenerateOrganizationsAccessReport',
    sValidator(
      'query',
      type({ Action: "'GenerateOrganizationsAccessReport'", Version: "'2010-05-08'" }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
