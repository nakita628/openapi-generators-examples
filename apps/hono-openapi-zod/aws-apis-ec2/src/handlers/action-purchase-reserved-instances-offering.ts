import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PurchaseReservedInstancesOfferingResultSchema,
  CurrencyCodeValuesSchema,
} from '../components'

export const actionPurchaseReservedInstancesOfferingHandler = new Hono()
  .get(
    '/#Action=PurchaseReservedInstancesOffering',
    describeRoute({
      operationId: 'GET_PurchaseReservedInstancesOffering',
      description:
        '<p>Purchases a Reserved Instance for use with your account. With Reserved Instances, you pay a lower hourly rate compared to On-Demand instance pricing.</p> <p>Use <a>DescribeReservedInstancesOfferings</a> to get a list of Reserved Instance offerings that match your specifications. After you\'ve purchased a Reserved Instance, you can check for your new Reserved Instance with <a>DescribeReservedInstances</a>.</p> <p>To queue a purchase for a future date and time, specify a purchase time. If you do not specify a purchase time, the default is the current time.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts-on-demand-reserved-instances.html">Reserved Instances</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ri-market-general.html">Reserved Instance Marketplace</a> in the <i>Amazon EC2 User Guide</i>.</p> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(PurchaseReservedInstancesOfferingResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        InstanceCount: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        ReservedInstancesOfferingId: z.string(),
        DryRun: z.stringbool().exactOptional(),
        LimitPrice: z
          .object({
            Amount: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'Used for Reserved Instance Marketplace offerings. Specifies the limit price on the total order (instanceCount * price).',
                  }),
              )
              .exactOptional(),
            CurrencyCode: z
              .intersection(
                CurrencyCodeValuesSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The currency in which the <code>limitPrice</code> amount is specified. At this time, the only supported currency is <code>USD</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes the limit price of a Reserved Instance offering.' })
          .exactOptional(),
        PurchaseTime: z.iso.datetime({ offset: true }).exactOptional(),
        Action: z.literal('PurchaseReservedInstancesOffering'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=PurchaseReservedInstancesOffering',
    describeRoute({
      operationId: 'POST_PurchaseReservedInstancesOffering',
      description:
        '<p>Purchases a Reserved Instance for use with your account. With Reserved Instances, you pay a lower hourly rate compared to On-Demand instance pricing.</p> <p>Use <a>DescribeReservedInstancesOfferings</a> to get a list of Reserved Instance offerings that match your specifications. After you\'ve purchased a Reserved Instance, you can check for your new Reserved Instance with <a>DescribeReservedInstances</a>.</p> <p>To queue a purchase for a future date and time, specify a purchase time. If you do not specify a purchase time, the default is the current time.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts-on-demand-reserved-instances.html">Reserved Instances</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ri-market-general.html">Reserved Instance Marketplace</a> in the <i>Amazon EC2 User Guide</i>.</p> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(PurchaseReservedInstancesOfferingResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('PurchaseReservedInstancesOffering'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
