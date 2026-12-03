import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const describeAnomalyDetectionExecutionsHandler = new Hono().post(
  '/DescribeAnomalyDetectionExecutions',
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
      AnomalyDetectorArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
      'Timestamp?': type('string')
        .and(
          /^([12]\d{3})-(1[0-2]|0[1-9])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):([0-5]\d):([0-5]\d)(Z|(\+|\-)(0\d|1[0-2]):([0-5]\d)(\[[[:alnum:]\/\_]+\])?)$/,
        )
        .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
        .describe('The timestamp of the anomaly detection job.'),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'The number of items to return in the response.',
      ),
      'NextToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
        .describe(
          "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
