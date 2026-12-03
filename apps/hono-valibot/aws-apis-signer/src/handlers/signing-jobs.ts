import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { S3SourceSchema, S3DestinationSchema } from '../components'

export const signingJobsHandler = new Hono()
  .get(
    '/signing-jobs/:jobId',
    sValidator('param', v.object({ jobId: v.string() })),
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
  .get(
    '/signing-jobs',
    sValidator(
      'query',
      v.partial(
        v.object({
          status: v.picklist(['InProgress', 'Failed', 'Succeeded']),
          platformId: v.string(),
          requestedBy: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(25),
          ),
          nextToken: v.string(),
          isRevoked: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          signatureExpiresBefore: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          signatureExpiresAfter: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          jobInvoker: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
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
  .post(
    '/signing-jobs',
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
        source: v.pipe(
          v.partial(
            v.object({
              s3: v.intersect([
                S3SourceSchema,
                v.pipe(v.any(), v.description('The <code>S3Source</code> object.')),
              ]),
            }),
          ),
          v.description(
            'An <code>S3Source</code> object that contains information about the S3 bucket where you saved your unsigned code.',
          ),
        ),
        destination: v.pipe(
          v.partial(
            v.object({
              s3: v.intersect([
                S3DestinationSchema,
                v.pipe(v.any(), v.description('The <code>S3Destination</code> object.')),
              ]),
            }),
          ),
          v.description(
            'Points to an <code>S3Destination</code> object that contains information about your S3 bucket.',
          ),
        ),
        profileName: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_]{2,}/), v.minCodePoints(2), v.maxCodePoints(64)),
          v.description('The name of the signing profile.'),
        ),
        clientRequestToken: v.pipe(
          v.string(),
          v.description(
            'String that identifies the signing request. All calls after the first that use this token return the same response as the first call.',
          ),
        ),
        profileOwner: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
            v.description('The AWS account ID of the signing profile owner.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/signing-jobs/:jobId/revoke',
    sValidator('param', v.object({ jobId: v.string() })),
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
        jobOwner: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
            v.description('AWS account ID of the job owner.'),
          ),
        ),
        reason: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
          v.description('The reason for revoking the signing job.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
