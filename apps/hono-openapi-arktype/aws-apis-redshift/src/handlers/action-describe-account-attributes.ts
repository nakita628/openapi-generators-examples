import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { StringSchema, AccountAttributeListSchema } from '../components'

export const actionDescribeAccountAttributesHandler = new Hono()
  .get(
    '/#Action=DescribeAccountAttributes',
    describeRoute({
      operationId: 'GET_DescribeAccountAttributes',
      description: 'Returns a list of attributes attached to an account',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(AccountAttributeListSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'AttributeNames?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        Action: "'DescribeAccountAttributes'",
        Version: "'2012-12-01'",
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
    '/#Action=DescribeAccountAttributes',
    describeRoute({
      operationId: 'POST_DescribeAccountAttributes',
      description: 'Returns a list of attributes attached to an account',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(AccountAttributeListSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'DescribeAccountAttributes'", Version: "'2012-12-01'" })),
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
