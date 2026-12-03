import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { NonEmptyStringSchema } from '../components'

export const actionTargetsHandler = new Hono()
  .post(
    '/actionTargets',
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
        Name: type('string')
          .and(/.*\S.*/)
          .describe('The name of the custom action target. Can contain up to 20 characters.'),
        Description: type('string')
          .and(/.*\S.*/)
          .describe('The description for the custom action target.'),
        Id: type('string')
          .and(/.*\S.*/)
          .describe(
            'The ID for the custom action target. Can contain up to 20 alphanumeric characters.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actionTargets/:ActionTargetArn',
    sValidator('param', type({ ActionTargetArn: type('string').and(/.*\S.*/) })),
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
  .patch(
    '/actionTargets/:ActionTargetArn',
    sValidator('param', type({ ActionTargetArn: type('string').and(/.*\S.*/) })),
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
        'Name?': type('string')
          .and(/.*\S.*/)
          .describe('The updated name of the custom action target.'),
        'Description?': type('string')
          .and(/.*\S.*/)
          .describe('The updated description for the custom action target.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/actionTargets/get',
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
        'ActionTargetArns?': type(NonEmptyStringSchema)
          .array()
          .describe(
            'A list of custom action target ARNs for the custom action targets to retrieve.',
          ),
        'NextToken?': type('string').describe(
          '<p>The token that is required for pagination. On your first call to the <code>DescribeActionTargets</code> operation, set the value of this parameter to <code>NULL</code>.</p> <p>For subsequent calls to the operation, to continue listing data, set the value of this parameter to the value returned from the previous response.</p>',
        ),
        'MaxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
          'The maximum number of results to return.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
