import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ElasticBeanstalkServiceExceptionSchema,
  DescribeEnvironmentHealthResultSchema,
  EnvironmentHealthAttributeSchema,
  InvalidRequestExceptionSchema,
} from '../components'

export const actionDescribeEnvironmentHealthHandler = new Hono()
  .get(
    '/#Action=DescribeEnvironmentHealth',
    describeRoute({
      operationId: 'GET_DescribeEnvironmentHealth',
      description:
        'Returns information about the overall health of the specified environment. The <b>DescribeEnvironmentHealth</b> operation is only available with AWS Elastic Beanstalk Enhanced Health.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeEnvironmentHealthResultSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'text/xml': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ElasticBeanstalkServiceException',
          content: { 'text/xml': { schema: resolver(ElasticBeanstalkServiceExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'EnvironmentName?': type('string')
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
        'EnvironmentId?': 'string',
        'AttributeNames?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(EnvironmentHealthAttributeSchema).array(),
        ),
        Action: "'DescribeEnvironmentHealth'",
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
    '/#Action=DescribeEnvironmentHealth',
    describeRoute({
      operationId: 'POST_DescribeEnvironmentHealth',
      description:
        'Returns information about the overall health of the specified environment. The <b>DescribeEnvironmentHealth</b> operation is only available with AWS Elastic Beanstalk Enhanced Health.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeEnvironmentHealthResultSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'text/xml': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ElasticBeanstalkServiceException',
          content: { 'text/xml': { schema: resolver(ElasticBeanstalkServiceExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'DescribeEnvironmentHealth'", Version: "'2010-12-01'" })),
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
