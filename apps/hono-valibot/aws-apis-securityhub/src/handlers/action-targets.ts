import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { NonEmptyStringSchema } from '../components'

export const actionTargetsHandler = new Hono()
  .post(
    '/actionTargets',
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
    sValidator(
      'json',
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/)),
          v.description('The name of the custom action target. Can contain up to 20 characters.'),
        ),
        Description: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/)),
          v.description('The description for the custom action target.'),
        ),
        Id: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/)),
          v.description(
            'The ID for the custom action target. Can contain up to 20 alphanumeric characters.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actionTargets/:ActionTargetArn',
    sValidator('param', v.object({ ActionTargetArn: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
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
  .patch(
    '/actionTargets/:ActionTargetArn',
    sValidator('param', v.object({ ActionTargetArn: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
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
    sValidator(
      'json',
      v.partial(
        v.object({
          Name: v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/)),
            v.description('The updated name of the custom action target.'),
          ),
          Description: v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/)),
            v.description('The updated description for the custom action target.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/actionTargets/get',
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
    sValidator(
      'json',
      v.partial(
        v.object({
          ActionTargetArns: v.pipe(
            v.array(NonEmptyStringSchema),
            v.description(
              'A list of custom action target ARNs for the custom action targets to retrieve.',
            ),
          ),
          NextToken: v.pipe(
            v.string(),
            v.description(
              '<p>The token that is required for pagination. On your first call to the <code>DescribeActionTargets</code> operation, set the value of this parameter to <code>NULL</code>.</p> <p>For subsequent calls to the operation, to continue listing data, set the value of this parameter to the value returned from the previous response.</p>',
            ),
          ),
          MaxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.description('The maximum number of results to return.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
