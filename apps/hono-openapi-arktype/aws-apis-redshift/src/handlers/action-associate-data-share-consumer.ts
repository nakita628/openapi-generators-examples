import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DataShareSchema,
  InvalidDataShareFaultSchema,
  InvalidNamespaceFaultSchema,
} from '../components'

export const actionAssociateDataShareConsumerHandler = new Hono()
  .get(
    '/#Action=AssociateDataShareConsumer',
    describeRoute({
      operationId: 'GET_AssociateDataShareConsumer',
      description:
        'From a datashare consumer account, associates a datashare with the account (AssociateEntireAccount) or the specified namespace (ConsumerArn). If you make this association, the consumer can consume the datashare.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DataShareSchema) } },
        },
        '480': {
          description: 'InvalidDataShareFault',
          content: { 'text/xml': { schema: resolver(InvalidDataShareFaultSchema) } },
        },
        '481': {
          description: 'InvalidNamespaceFault',
          content: { 'text/xml': { schema: resolver(InvalidNamespaceFaultSchema) } },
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
        'AssociateEntireAccount?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'ConsumerArn?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ConsumerRegion?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: "'AssociateDataShareConsumer'",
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
    '/#Action=AssociateDataShareConsumer',
    describeRoute({
      operationId: 'POST_AssociateDataShareConsumer',
      description:
        'From a datashare consumer account, associates a datashare with the account (AssociateEntireAccount) or the specified namespace (ConsumerArn). If you make this association, the consumer can consume the datashare.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DataShareSchema) } },
        },
        '480': {
          description: 'InvalidDataShareFault',
          content: { 'text/xml': { schema: resolver(InvalidDataShareFaultSchema) } },
        },
        '481': {
          description: 'InvalidNamespaceFault',
          content: { 'text/xml': { schema: resolver(InvalidNamespaceFaultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'AssociateDataShareConsumer'", Version: "'2012-12-01'" })),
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
