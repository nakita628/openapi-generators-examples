import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DataShareSchema, InvalidDataShareFaultSchema } from '../components'

export const actionAuthorizeDataShareHandler = new Hono()
  .get(
    '/#Action=AuthorizeDataShare',
    describeRoute({
      operationId: 'GET_AuthorizeDataShare',
      description:
        'From a data producer account, authorizes the sharing of a datashare with one or more consumer accounts or managing entities. To authorize a datashare for a data consumer, the producer account must have the correct access permissions.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DataShareSchema) } },
        },
        '480': {
          description: 'InvalidDataShareFault',
          content: { 'text/xml': { schema: resolver(InvalidDataShareFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        DataShareArn: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        ConsumerIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: "'AuthorizeDataShare'",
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
    '/#Action=AuthorizeDataShare',
    describeRoute({
      operationId: 'POST_AuthorizeDataShare',
      description:
        'From a data producer account, authorizes the sharing of a datashare with one or more consumer accounts or managing entities. To authorize a datashare for a data consumer, the producer account must have the correct access permissions.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DataShareSchema) } },
        },
        '480': {
          description: 'InvalidDataShareFault',
          content: { 'text/xml': { schema: resolver(InvalidDataShareFaultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'AuthorizeDataShare'", Version: "'2012-12-01'" })),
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
