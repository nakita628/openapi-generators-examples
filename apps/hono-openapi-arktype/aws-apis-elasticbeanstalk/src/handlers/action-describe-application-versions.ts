import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { VersionLabelSchema, ApplicationVersionDescriptionsMessageSchema } from '../components'

export const actionDescribeApplicationVersionsHandler = new Hono()
  .get(
    '/#Action=DescribeApplicationVersions',
    describeRoute({
      operationId: 'GET_DescribeApplicationVersions',
      description: 'Retrieve a list of application versions.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ApplicationVersionDescriptionsMessageSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'ApplicationName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'VersionLabels?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(VersionLabelSchema).array(),
        ),
        'MaxRecords?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'NextToken?': 'string',
        Action: "'DescribeApplicationVersions'",
        Version: "'2010-12-01'",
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
    '/#Action=DescribeApplicationVersions',
    describeRoute({
      operationId: 'POST_DescribeApplicationVersions',
      description: 'Retrieve a list of application versions.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ApplicationVersionDescriptionsMessageSchema) },
          },
        },
      },
    }),
    validator('query', type({ Action: "'DescribeApplicationVersions'", Version: "'2010-12-01'" })),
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
