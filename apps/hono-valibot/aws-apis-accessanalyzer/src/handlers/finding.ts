import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StringSchema, CriterionSchema, OrderBySchema, FindingIdSchema } from '../components'

export const findingHandler = new Hono()
  .get(
    '/finding/:id#analyzerArn',
    sValidator('param', v.object({ id: v.string() })),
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
  .put(
    '/finding',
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
            'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> that generated the findings to update.',
          ),
        ),
        status: v.pipe(
          v.picklist(['ACTIVE', 'ARCHIVED']),
          v.description(
            'The state represents the action to take to update the finding Status. Use <code>ARCHIVE</code> to change an Active finding to an Archived finding. Use <code>ACTIVE</code> to change an Archived finding to an Active finding.',
          ),
        ),
        ids: v.optional(
          v.pipe(v.array(FindingIdSchema), v.description('The IDs of the findings to update.')),
        ),
        resourceArn: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/)),
            v.description('The ARN of the resource identified in the finding.'),
          ),
        ),
        clientToken: v.optional(v.pipe(v.string(), v.description('A client token.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/finding',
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
            'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to retrieve findings from.',
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.record(v.string(), CriterionSchema),
            v.description('A filter to match for the findings to return.'),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.partial(
              v.object({
                attributeName: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('The name of the attribute to sort on.')),
                ]),
                orderBy: v.intersect([
                  OrderBySchema,
                  v.pipe(v.any(), v.description('The sort order, ascending or descending.')),
                ]),
              }),
            ),
            v.description('The criteria used to sort.'),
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
