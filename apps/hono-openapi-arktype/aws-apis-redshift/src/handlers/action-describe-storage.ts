import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CustomerStorageMessageSchema } from '../components'

export const actionDescribeStorageHandler = new Hono()
  .get(
    '/#Action=DescribeStorage',
    describeRoute({
      operationId: 'GET_DescribeStorage',
      description: 'Returns account level backups storage size and provisional storage.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CustomerStorageMessageSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'DescribeStorage'", Version: "'2012-12-01'" })),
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
    '/#Action=DescribeStorage',
    describeRoute({
      operationId: 'POST_DescribeStorage',
      description: 'Returns account level backups storage size and provisional storage.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CustomerStorageMessageSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'DescribeStorage'", Version: "'2012-12-01'" })),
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
