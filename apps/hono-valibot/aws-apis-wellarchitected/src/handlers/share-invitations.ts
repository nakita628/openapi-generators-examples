import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const shareInvitationsHandler = new Hono()
  .get(
    '/shareInvitations',
    sValidator(
      'query',
      v.partial(
        v.object({
          WorkloadNamePrefix: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description(
              'An optional string added to the beginning of each workload name returned in the results.',
            ),
          ),
          LensNamePrefix: v.pipe(v.string(), v.maxCodePoints(100)),
          ShareResourceType: v.picklist(['WORKLOAD', 'LENS']),
          NextToken: v.pipe(
            v.string(),
            v.description('The token to use to retrieve the next set of results.'),
          ),
          MaxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        }),
      ),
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
  .patch(
    '/shareInvitations/:ShareInvitationId',
    sValidator(
      'param',
      v.object({ ShareInvitationId: v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)) }),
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
    sValidator(
      'json',
      v.object({
        ShareInvitationAction: v.pipe(
          v.picklist(['ACCEPT', 'REJECT']),
          v.description('Share invitation action taken by contributor.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
