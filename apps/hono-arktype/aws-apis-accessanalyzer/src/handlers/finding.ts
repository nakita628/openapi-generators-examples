import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StringSchema, CriterionSchema, OrderBySchema, FindingIdSchema } from '../components'

export const findingHandler = new Hono()
  .get(
    '/finding/:id#analyzerArn',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({ analyzerArn: type('string').and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/) }),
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
  .put(
    '/finding',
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
        analyzerArn: type('string')
          .and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
          .describe(
            'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> that generated the findings to update.',
          ),
        status: type("'ACTIVE' | 'ARCHIVED'").describe(
          'The state represents the action to take to update the finding Status. Use <code>ARCHIVE</code> to change an Active finding to an Archived finding. Use <code>ACTIVE</code> to change an Archived finding to an Active finding.',
        ),
        'ids?': type(FindingIdSchema).array().describe('The IDs of the findings to update.'),
        'resourceArn?': type('string')
          .and(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/)
          .describe('The ARN of the resource identified in the finding.'),
        'clientToken?': type('string').describe('A client token.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/finding',
    sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
        analyzerArn: type('string')
          .and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
          .describe(
            'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to retrieve findings from.',
          ),
        'filter?': type({ '[string]': CriterionSchema }).describe(
          'A filter to match for the findings to return.',
        ),
        'sort?': type({
          'attributeName?': type(StringSchema).and(
            type('unknown').describe('The name of the attribute to sort on.'),
          ),
          'orderBy?': type(OrderBySchema).and(
            type('unknown').describe('The sort order, ascending or descending.'),
          ),
        }).describe('The criteria used to sort.'),
        'nextToken?': type('string').describe('A token used for pagination of results returned.'),
        'maxResults?': type('number.integer').describe(
          'The maximum number of results to return in the response.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
