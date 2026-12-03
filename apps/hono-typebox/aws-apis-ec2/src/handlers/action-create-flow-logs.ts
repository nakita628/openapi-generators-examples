import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TagSpecificationSchema,
  FlowLogResourceIdSchema,
  DestinationFileFormatSchema,
} from '../components'

export const actionCreateFlowLogsHandler = new Hono()
  .get(
    '/#Action=CreateFlowLogs',
    tbValidator(
      'query',
      Type.Object({
        DryRun: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        ClientToken: Type.Optional(Type.String()),
        DeliverLogsPermissionArn: Type.Optional(Type.String()),
        DeliverCrossAccountRole: Type.Optional(Type.String()),
        LogGroupName: Type.Optional(Type.String()),
        ResourceId: Type.Array(Type.Intersect([FlowLogResourceIdSchema, Type.Any()])),
        ResourceType: Type.Union([
          Type.Literal('VPC'),
          Type.Literal('Subnet'),
          Type.Literal('NetworkInterface'),
          Type.Literal('TransitGateway'),
          Type.Literal('TransitGatewayAttachment'),
        ]),
        TrafficType: Type.Optional(
          Type.Union([Type.Literal('ACCEPT'), Type.Literal('REJECT'), Type.Literal('ALL')]),
        ),
        LogDestinationType: Type.Optional(
          Type.Union([
            Type.Literal('cloud-watch-logs'),
            Type.Literal('s3'),
            Type.Literal('kinesis-data-firehose'),
          ]),
        ),
        LogDestination: Type.Optional(Type.String()),
        LogFormat: Type.Optional(Type.String()),
        TagSpecification: Type.Optional(
          Type.Array(Type.Intersect([TagSpecificationSchema, Type.Any()])),
        ),
        MaxAggregationInterval: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        DestinationOptions: Type.Optional(
          Type.Object(
            {
              FileFormat: Type.Optional(
                Type.Intersect([
                  DestinationFileFormatSchema,
                  Type.Any({
                    description:
                      'The format for the flow log. The default is <code>plain-text</code>.',
                  }),
                ]),
              ),
              HiveCompatiblePartitions: Type.Optional(
                Type.Intersect([
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                  Type.Any({
                    description:
                      'Indicates whether to use Hive-compatible prefixes for flow logs stored in Amazon S3. The default is <code>false</code>.',
                  }),
                ]),
              ),
              PerHourPartition: Type.Optional(
                Type.Intersect([
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                  Type.Any({
                    description:
                      'Indicates whether to partition the flow log per hour. This reduces the cost and response time for queries. The default is <code>false</code>.',
                  }),
                ]),
              ),
            },
            { description: 'Describes the destination options for a flow log.' },
          ),
        ),
        Action: Type.Literal('CreateFlowLogs'),
        Version: Type.Literal('2016-11-15'),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateFlowLogs',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('CreateFlowLogs'), Version: Type.Literal('2016-11-15') }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
