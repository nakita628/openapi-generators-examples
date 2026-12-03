import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  FlowLogResourceIdSchema,
  DestinationFileFormatSchema,
  TagSchema,
  ResourceTypeSchema,
} from '../components'

export const actionCreateFlowLogsHandler = new Hono()
  .get(
    '/#Action=CreateFlowLogs',
    sValidator(
      'query',
      z.object({
        DryRun: z.stringbool().exactOptional(),
        ClientToken: z.string().exactOptional(),
        DeliverLogsPermissionArn: z.string().exactOptional(),
        DeliverCrossAccountRole: z.string().exactOptional(),
        LogGroupName: z.string().exactOptional(),
        ResourceId: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FlowLogResourceIdSchema, z.any())),
        ),
        ResourceType: z.enum([
          'VPC',
          'Subnet',
          'NetworkInterface',
          'TransitGateway',
          'TransitGatewayAttachment',
        ]),
        TrafficType: z.enum(['ACCEPT', 'REJECT', 'ALL']).exactOptional(),
        LogDestinationType: z
          .enum(['cloud-watch-logs', 's3', 'kinesis-data-firehose'])
          .exactOptional(),
        LogDestination: z.string().exactOptional(),
        LogFormat: z.string().exactOptional(),
        TagSpecification: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.intersection(
                z
                  .object({
                    ResourceType: z
                      .intersection(
                        ResourceTypeSchema,
                        z.any().meta({ description: 'The type of resource to tag on creation.' }),
                      )
                      .exactOptional(),
                    Tags: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.intersection(TagSchema, z.any())),
                        ),
                        z.any().meta({ description: 'The tags to apply to the resource.' }),
                      )
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      "<p>The tags to apply to a resource when the resource is being created. When you specify a tag, you must specify the resource type to tag, otherwise the request will fail.</p> <note> <p>The <code>Valid Values</code> lists all the resource types that can be tagged. However, the action you're using might not support tagging all of these resource types. If you try to tag a resource type that is unsupported for the action you're using, you'll get an error.</p> </note>",
                  }),
                z.any(),
              ),
            ),
          )
          .exactOptional(),
        MaxAggregationInterval: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        DestinationOptions: z
          .object({
            FileFormat: z
              .intersection(
                DestinationFileFormatSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The format for the flow log. The default is <code>plain-text</code>.',
                  }),
              )
              .exactOptional(),
            HiveCompatiblePartitions: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'Indicates whether to use Hive-compatible prefixes for flow logs stored in Amazon S3. The default is <code>false</code>.',
                  }),
              )
              .exactOptional(),
            PerHourPartition: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'Indicates whether to partition the flow log per hour. This reduces the cost and response time for queries. The default is <code>false</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes the destination options for a flow log.' })
          .exactOptional(),
        Action: z.literal('CreateFlowLogs'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    sValidator(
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
    '/#Action=CreateFlowLogs',
    sValidator(
      'query',
      z.object({ Action: z.literal('CreateFlowLogs'), Version: z.literal('2016-11-15') }),
    ),
    sValidator(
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
