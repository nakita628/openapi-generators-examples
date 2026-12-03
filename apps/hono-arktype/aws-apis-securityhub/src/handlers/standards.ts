import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { NonEmptyStringSchema, StandardsSubscriptionRequestSchema } from '../components'

export const standardsHandler = new Hono()
  .post(
    '/standards/deregister',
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
    sValidator(
      'json',
      type({
        StandardsSubscriptionArns: type(type(NonEmptyStringSchema).array())
          .and(type('1 <= unknown[] <= 25'))
          .describe('The ARNs of the standards subscriptions to disable.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/standards/register',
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
    sValidator(
      'json',
      type({
        StandardsSubscriptionRequests: type(type(StandardsSubscriptionRequestSchema).array())
          .and(type('1 <= unknown[] <= 25'))
          .describe('The list of standards checks to enable.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/standards',
    sValidator(
      'query',
      type({
        'NextToken?': 'string',
        'MaxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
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
  .get(
    '/standards/controls/:StandardsSubscriptionArn',
    sValidator('param', type({ StandardsSubscriptionArn: type('string').and(/.*\S.*/) })),
    sValidator(
      'query',
      type({
        'NextToken?': 'string',
        'MaxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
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
    '/standards/get',
    sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
    sValidator(
      'json',
      type({
        'StandardsSubscriptionArns?': type(type(NonEmptyStringSchema).array())
          .and(type('1 <= unknown[] <= 25'))
          .describe('The list of the standards subscription ARNs for the standards to retrieve.'),
        'NextToken?': type('string').describe(
          '<p>The token that is required for pagination. On your first call to the <code>GetEnabledStandards</code> operation, set the value of this parameter to <code>NULL</code>.</p> <p>For subsequent calls to the operation, to continue listing data, set the value of this parameter to the value returned from the previous response.</p>',
        ),
        'MaxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
          'The maximum number of results to return in the response.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/standards/control/:StandardsControlArn',
    sValidator('param', type({ StandardsControlArn: type('string').and(/.*\S.*/) })),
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
    sValidator(
      'json',
      type({
        'ControlStatus?': type("'ENABLED' | 'DISABLED'").describe(
          'The updated status of the security standard control.',
        ),
        'DisabledReason?': type('string')
          .and(/.*\S.*/)
          .describe(
            'A description of the reason why you are disabling a security standard control. If you are disabling a control, then this is required.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
