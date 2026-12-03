import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { InvalidNextTokenSchema, DescribeInsightRulesOutputSchema } from '../components'

export const actionDescribeInsightRulesHandler = new Hono()
  .get(
    '/#Action=DescribeInsightRules',
    describeRoute({
      operationId: 'GET_DescribeInsightRules',
      description:
        '<p>Returns a list of all the Contributor Insights rules in your account.</p> <p>For more information about Contributor Insights, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContributorInsights.html">Using Contributor Insights to Analyze High-Cardinality Data</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeInsightRulesOutputSchema) } },
        },
        '480': {
          description: 'InvalidNextToken',
          content: { 'text/xml': { schema: resolver(InvalidNextTokenSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'NextToken?': 'string',
        'MaxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        Action: "'DescribeInsightRules'",
        Version: "'2010-08-01'",
      }),
    ),
    validator(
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
    '/#Action=DescribeInsightRules',
    describeRoute({
      operationId: 'POST_DescribeInsightRules',
      description:
        '<p>Returns a list of all the Contributor Insights rules in your account.</p> <p>For more information about Contributor Insights, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContributorInsights.html">Using Contributor Insights to Analyze High-Cardinality Data</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeInsightRulesOutputSchema) } },
        },
        '480': {
          description: 'InvalidNextToken',
          content: { 'text/xml': { schema: resolver(InvalidNextTokenSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeInsightRules'",
        Version: "'2010-08-01'",
      }),
    ),
    validator(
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
