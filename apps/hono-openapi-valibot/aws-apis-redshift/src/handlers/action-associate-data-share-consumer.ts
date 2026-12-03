import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        DataShareArn: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        AssociateEntireAccount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ConsumerArn: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        ConsumerRegion: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        Action: v.literal('AssociateDataShareConsumer'),
        Version: v.literal('2012-12-01'),
      }),
    ),
    validator(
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
    validator(
      'query',
      v.object({
        Action: v.literal('AssociateDataShareConsumer'),
        Version: v.literal('2012-12-01'),
      }),
    ),
    validator(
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
