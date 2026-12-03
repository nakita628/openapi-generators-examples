import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ConfigurationSchema, CriterionSchema } from '../components'

export const accessPreviewHandler = new Hono()
  .put(
    '/access-preview',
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
        analyzerArn: v.pipe(
          v.pipe(v.string(), v.regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)),
          v.description(
            'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the account analyzer</a> used to generate the access preview. You can only create an access preview for analyzers with an <code>Account</code> type and <code>Active</code> status.',
          ),
        ),
        configurations: v.pipe(
          v.record(v.string(), ConfigurationSchema),
          v.description(
            'Access control configuration for your resource that is used to generate the access preview. The access preview includes findings for external access allowed to the resource with the proposed access control configuration. The configuration must contain exactly one element.',
          ),
        ),
        clientToken: v.optional(v.pipe(v.string(), v.description('A client token.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/access-preview/:accessPreviewId#analyzerArn',
    sValidator(
      'param',
      v.object({
        accessPreviewId: v.pipe(
          v.string(),
          v.regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        analyzerArn: v.pipe(
          v.string(),
          v.regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
        ),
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
    '/access-preview/:accessPreviewId',
    sValidator(
      'param',
      v.object({
        accessPreviewId: v.pipe(
          v.string(),
          v.regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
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
        analyzerArn: v.pipe(
          v.pipe(v.string(), v.regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)),
          v.description(
            'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> used to generate the access.',
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.record(v.string(), CriterionSchema),
            v.description('Criteria to filter the returned findings.'),
          ),
        ),
        nextToken: v.optional(
          v.pipe(v.string(), v.description('A token used for pagination of results returned.')),
        ),
        maxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The maximum number of results to return in the response.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
