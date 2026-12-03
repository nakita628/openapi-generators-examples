import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AddBridgeOutputRequestSchema,
  AddBridgeSourceRequestSchema,
  AddMediaStreamRequestSchema,
  AddOutputRequestSchema,
  SetSourceRequestSchema,
  VpcInterfaceRequestSchema,
  IntegerSchema,
  FailoverModeSchema,
  SourcePrioritySchema,
  StateSchema,
  GrantEntitlementRequestSchema,
  EncryptionSchema,
  StringSchema,
  ListOfMediaStreamSourceConfigurationRequestSchema,
  ProtocolSchema,
  SetGatewayBridgeSourceRequestSchema,
  MaintenanceDaySchema,
  GatewayNetworkSchema,
  VpcInterfaceAttachmentSchema,
  AlgorithmSchema,
  KeyTypeSchema,
  FmtpRequestSchema,
  MediaStreamOutputConfigurationRequestSchema,
  MediaStreamSourceConfigurationRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/bridges/:bridgeArn/outputs',
    sValidator('param', type({ bridgeArn: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({
        outputs: type(AddBridgeOutputRequestSchema)
          .array()
          .describe('The outputs that you want to add to this bridge.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/bridges/:bridgeArn/sources',
    sValidator('param', type({ bridgeArn: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({
        sources: type(AddBridgeSourceRequestSchema)
          .array()
          .describe('The sources that you want to add to this bridge.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flows/:flowArn/mediaStreams',
    sValidator('param', type({ flowArn: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({
        mediaStreams: type(AddMediaStreamRequestSchema)
          .array()
          .describe('The media streams that you want to add to the flow.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flows/:flowArn/outputs',
    sValidator('param', type({ flowArn: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({
        outputs: type(AddOutputRequestSchema)
          .array()
          .describe('A list of outputs that you want to add.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flows/:flowArn/source',
    sValidator('param', type({ flowArn: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({
        sources: type(SetSourceRequestSchema)
          .array()
          .describe('A list of sources that you want to add.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flows/:flowArn/vpcInterfaces',
    sValidator('param', type({ flowArn: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({
        vpcInterfaces: type(VpcInterfaceRequestSchema)
          .array()
          .describe('A list of VPC interfaces that you want to add.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bridges',
    sValidator(
      'query',
      type({
        'filterArn?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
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
    '/v1/bridges',
    sValidator(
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
    sValidator(
      'json',
      type({
        'egressGatewayBridge?': type({
          'MaxBitrate?': type(IntegerSchema).and(
            type('unknown').describe('The maximum expected bitrate (in bps).'),
          ),
        }).describe(
          'Create a bridge with the egress bridge type. An egress bridge is a cloud-to-ground bridge. The content comes from an existing MediaConnect flow and is delivered to your premises.',
        ),
        'ingressGatewayBridge?': type({
          'MaxBitrate?': type(IntegerSchema).and(
            type('unknown').describe('The maximum expected bitrate (in bps).'),
          ),
          'MaxOutputs?': type(IntegerSchema).and(
            type('unknown').describe('The maximum number of expected outputs.'),
          ),
        }).describe(
          'Create a bridge with the ingress bridge type. An ingress bridge is a ground-to-cloud bridge. The content originates at your premises and is delivered to the cloud.',
        ),
        name: type('string').describe(
          'The name of the bridge. This name can not be modified after the bridge is created.',
        ),
        'outputs?': type(AddBridgeOutputRequestSchema)
          .array()
          .describe('The outputs that you want to add to this bridge.'),
        placementArn: type('string').describe('The bridge placement Amazon Resource Number (ARN).'),
        'sourceFailoverConfig?': type({
          'FailoverMode?': type(FailoverModeSchema).and(
            type('unknown').describe(
              'The type of failover you choose for this flow. MERGE combines the source streams into a single stream, allowing graceful recovery from any single-source loss. FAILOVER allows switching between different streams.',
            ),
          ),
          'RecoveryWindow?': type(IntegerSchema).and(
            type('unknown').describe('Search window time to look for dash-7 packets'),
          ),
          'SourcePriority?': type(SourcePrioritySchema).and(
            type('unknown').describe(
              'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
            ),
          ),
          'State?': type(StateSchema).and('unknown'),
        }).describe('The settings for source failover.'),
        sources: type(AddBridgeSourceRequestSchema)
          .array()
          .describe('The sources that you want to add to this bridge.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows',
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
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
    '/v1/flows',
    sValidator(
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
    sValidator(
      'json',
      type({
        'availabilityZone?': type('string').describe(
          'The Availability Zone that you want to create the flow in. These options are limited to the Availability Zones within the current AWS Region.',
        ),
        'entitlements?': type(GrantEntitlementRequestSchema)
          .array()
          .describe('The entitlements that you want to grant on a flow.'),
        'mediaStreams?': type(AddMediaStreamRequestSchema)
          .array()
          .describe(
            'The media streams that you want to add to the flow. You can associate these media streams with sources and outputs on the flow.',
          ),
        name: type('string').describe('The name of the flow.'),
        'outputs?': type(AddOutputRequestSchema)
          .array()
          .describe('The outputs that you want to add to this flow.'),
        'source?': type({
          'Decryption?': type(EncryptionSchema).and(
            type('unknown').describe(
              'The type of encryption that is used on the content ingested from this source. Allowable encryption types: static-key.',
            ),
          ),
          'Description?': type(StringSchema).and(
            type('unknown').describe(
              'A description for the source. This value is not used or seen outside of the current AWS Elemental MediaConnect account.',
            ),
          ),
          'EntitlementArn?': type(StringSchema).and(
            type('unknown').describe(
              "The ARN of the entitlement that allows you to subscribe to this flow. The entitlement is set by the flow originator, and the ARN is generated as part of the originator's flow.",
            ),
          ),
          'IngestPort?': type(IntegerSchema).and(
            type('unknown').describe(
              'The port that the flow will be listening on for incoming content.',
            ),
          ),
          'MaxBitrate?': type(IntegerSchema).and(
            type('unknown').describe(
              'The smoothing max bitrate (in bps) for RIST, RTP, and RTP-FEC streams.',
            ),
          ),
          'MaxLatency?': type(IntegerSchema).and(
            type('unknown').describe(
              'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
            ),
          ),
          'MaxSyncBuffer?': type(IntegerSchema).and(
            type('unknown').describe(
              'The size of the buffer (in milliseconds) to use to sync incoming source data.',
            ),
          ),
          'MediaStreamSourceConfigurations?': type(
            ListOfMediaStreamSourceConfigurationRequestSchema,
          ).and(
            type('unknown').describe(
              'The media streams that are associated with the source, and the parameters for those associations.',
            ),
          ),
          'MinLatency?': type(IntegerSchema).and(
            type('unknown').describe(
              'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
            ),
          ),
          'Name?': type(StringSchema).and(type('unknown').describe('The name of the source.')),
          'Protocol?': type(ProtocolSchema).and(
            type('unknown').describe('The protocol that is used by the source.'),
          ),
          'SenderControlPort?': type(IntegerSchema).and(
            type('unknown').describe(
              'The port that the flow uses to send outbound requests to initiate connection with the sender.',
            ),
          ),
          'SenderIpAddress?': type(StringSchema).and(
            type('unknown').describe(
              'The IP address that the flow communicates with to initiate connection with the sender.',
            ),
          ),
          'SourceListenerAddress?': type(StringSchema).and(
            type('unknown').describe('Source IP or domain name for SRT-caller protocol.'),
          ),
          'SourceListenerPort?': type(IntegerSchema).and(
            type('unknown').describe('Source port for SRT-caller protocol.'),
          ),
          'StreamId?': type(StringSchema).and(
            type('unknown').describe(
              'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
            ),
          ),
          'VpcInterfaceName?': type(StringSchema).and(
            type('unknown').describe('The name of the VPC interface to use for this source.'),
          ),
          'WhitelistCidr?': type(StringSchema).and(
            type('unknown').describe(
              'The range of IP addresses that should be allowed to contribute content to your source. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
            ),
          ),
          'GatewayBridgeSource?': type(SetGatewayBridgeSourceRequestSchema).and(
            type('unknown').describe(
              'The source configuration for cloud flows receiving a stream from a bridge.',
            ),
          ),
        }).describe('The settings for the source of the flow.'),
        'sourceFailoverConfig?': type({
          'FailoverMode?': type(FailoverModeSchema).and(
            type('unknown').describe(
              'The type of failover you choose for this flow. MERGE combines the source streams into a single stream, allowing graceful recovery from any single-source loss. FAILOVER allows switching between different streams.',
            ),
          ),
          'RecoveryWindow?': type(IntegerSchema).and(
            type('unknown').describe('Search window time to look for dash-7 packets'),
          ),
          'SourcePriority?': type(SourcePrioritySchema).and(
            type('unknown').describe(
              'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
            ),
          ),
          'State?': type(StateSchema).and('unknown'),
        }).describe('The settings for source failover.'),
        'sources?': type(SetSourceRequestSchema).array().describe(''),
        'vpcInterfaces?': type(VpcInterfaceRequestSchema)
          .array()
          .describe('The VPC interfaces you want on the flow.'),
        'maintenance?': type({
          'MaintenanceDay?': type(MaintenanceDaySchema).and(
            type('unknown').describe(
              'A day of a week when the maintenance will happen. Use Monday/Tuesday/Wednesday/Thursday/Friday/Saturday/Sunday.',
            ),
          ),
          'MaintenanceStartHour?': type(StringSchema).and(
            type('unknown').describe(
              'UTC time when the maintenance will happen. Use 24-hour HH:MM format. Minutes must be 00. Example: 13:00. The default value is 02:00.',
            ),
          ),
        }).describe('Create maintenance setting for a flow'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/gateways',
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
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
    '/v1/gateways',
    sValidator(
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
    sValidator(
      'json',
      type({
        egressCidrBlocks: type(StringSchema)
          .array()
          .describe(
            'The range of IP addresses that are allowed to contribute content or initiate output requests for flows communicating with this gateway. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
          ),
        name: type('string').describe(
          'The name of the gateway. This name can not be modified after the gateway is created.',
        ),
        networks: type(GatewayNetworkSchema)
          .array()
          .describe('The list of networks that you want to add.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bridges/:bridgeArn',
    sValidator('param', type({ bridgeArn: 'string' })),
    sValidator(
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
  .put(
    '/v1/bridges/:bridgeArn',
    sValidator('param', type({ bridgeArn: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({
        'egressGatewayBridge?': type({
          'MaxBitrate?': type(IntegerSchema).and(
            type('unknown').describe('Update an existing egress-type bridge.'),
          ),
        }).describe(''),
        'ingressGatewayBridge?': type({
          'MaxBitrate?': type(IntegerSchema).and(
            type('unknown').describe('The maximum expected bitrate (in bps).'),
          ),
          'MaxOutputs?': type(IntegerSchema).and(
            type('unknown').describe('The maximum number of expected outputs.'),
          ),
        }).describe(''),
        'sourceFailoverConfig?': type({
          'FailoverMode?': type(FailoverModeSchema).and(
            type('unknown').describe(
              'The type of failover you choose for this flow. MERGE combines the source streams into a single stream, allowing graceful recovery from any single-source loss. FAILOVER allows switching between different streams.',
            ),
          ),
          'RecoveryWindow?': type(IntegerSchema).and(
            type('unknown').describe('Recovery window time to look for dash-7 packets'),
          ),
          'SourcePriority?': type(SourcePrioritySchema).and(
            type('unknown').describe(
              'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
            ),
          ),
          'State?': type(StateSchema).and('unknown'),
        }).describe('The settings for source failover.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/bridges/:bridgeArn',
    sValidator('param', type({ bridgeArn: 'string' })),
    sValidator(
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
  .get(
    '/v1/flows/:flowArn',
    sValidator('param', type({ flowArn: 'string' })),
    sValidator(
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
  .put(
    '/v1/flows/:flowArn',
    sValidator('param', type({ flowArn: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({
        'sourceFailoverConfig?': type({
          'FailoverMode?': type(FailoverModeSchema).and(
            type('unknown').describe(
              'The type of failover you choose for this flow. MERGE combines the source streams into a single stream, allowing graceful recovery from any single-source loss. FAILOVER allows switching between different streams.',
            ),
          ),
          'RecoveryWindow?': type(IntegerSchema).and(
            type('unknown').describe('Recovery window time to look for dash-7 packets'),
          ),
          'SourcePriority?': type(SourcePrioritySchema).and(
            type('unknown').describe(
              'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
            ),
          ),
          'State?': type(StateSchema).and('unknown'),
        }).describe('The settings for source failover.'),
        'maintenance?': type({
          'MaintenanceDay?': type(MaintenanceDaySchema).and(
            type('unknown').describe(
              'A day of a week when the maintenance will happen. use Monday/Tuesday/Wednesday/Thursday/Friday/Saturday/Sunday.',
            ),
          ),
          'MaintenanceScheduledDate?': type(StringSchema).and(
            type('unknown').describe(
              'A scheduled date in ISO UTC format when the maintenance will happen. Use YYYY-MM-DD format. Example: 2021-01-30.',
            ),
          ),
          'MaintenanceStartHour?': type(StringSchema).and(
            type('unknown').describe(
              'UTC time when the maintenance will happen. Use 24-hour HH:MM format. Minutes must be 00. Example: 13:00. The default value is 02:00.',
            ),
          ),
        }).describe('Update maintenance setting for a flow'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/flows/:flowArn',
    sValidator('param', type({ flowArn: 'string' })),
    sValidator(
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
  .get(
    '/v1/gateways/:gatewayArn',
    sValidator('param', type({ gatewayArn: 'string' })),
    sValidator(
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
  .delete(
    '/v1/gateways/:gatewayArn',
    sValidator('param', type({ gatewayArn: 'string' })),
    sValidator(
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
  .get(
    '/v1/gateway-instances/:gatewayInstanceArn',
    sValidator('param', type({ gatewayInstanceArn: 'string' })),
    sValidator(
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
  .put(
    '/v1/gateway-instances/:gatewayInstanceArn',
    sValidator('param', type({ gatewayInstanceArn: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({
        'bridgePlacement?': type("'AVAILABLE' | 'LOCKED'").describe(
          'The availability of the instance to host new bridges. The bridgePlacement property can be LOCKED or AVAILABLE. If it is LOCKED, no new bridges can be deployed to this instance. If it is AVAILABLE, new bridges can be added to this instance.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/gateway-instances/:gatewayInstanceArn',
    sValidator('param', type({ gatewayInstanceArn: 'string' })),
    sValidator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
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
  .get(
    '/v1/offerings/:offeringArn',
    sValidator('param', type({ offeringArn: 'string' })),
    sValidator(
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
    '/v1/offerings/:offeringArn',
    sValidator('param', type({ offeringArn: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({
        reservationName: type('string').describe(
          'The name that you want to use for the reservation.',
        ),
        start: type('string').describe(
          "The date and time that you want the reservation to begin, in Coordinated Universal Time (UTC). You can specify any date and time between 12:00am on the first day of the current month to the current time on today's date, inclusive. Specify the start in a 24-hour notation. Use the following format: YYYY-MM-DDTHH:mm:SSZ, where T and Z are literal characters. For example, to specify 11:30pm on March 5, 2020, enter 2020-03-05T23:30:00Z.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reservations/:reservationArn',
    sValidator('param', type({ reservationArn: 'string' })),
    sValidator(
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
    '/v1/flows/:flowArn/entitlements',
    sValidator('param', type({ flowArn: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({
        entitlements: type(GrantEntitlementRequestSchema)
          .array()
          .describe('The list of entitlements that you want to grant.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/entitlements',
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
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
  .get(
    '/v1/gateway-instances',
    sValidator(
      'query',
      type({
        'filterArn?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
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
  .get(
    '/v1/offerings',
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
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
  .get(
    '/v1/reservations',
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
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
  .put(
    '/v1/bridges/:bridgeArn/outputs/:outputName',
    sValidator('param', type({ bridgeArn: 'string', outputName: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({
        'networkOutput?': type({
          'IpAddress?': type(StringSchema).and(
            type('unknown').describe('The network output IP Address.'),
          ),
          'NetworkName?': type(StringSchema).and(
            type('unknown').describe("The network output's gateway network name."),
          ),
          'Port?': type(IntegerSchema).and(type('unknown').describe('The network output port.')),
          'Protocol?': type(ProtocolSchema).and(
            type('unknown').describe('The network output protocol.'),
          ),
          'Ttl?': type(IntegerSchema).and(type('unknown').describe('The network output TTL.')),
        }).describe('Update an existing network output.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/bridges/:bridgeArn/outputs/:outputName',
    sValidator('param', type({ bridgeArn: 'string', outputName: 'string' })),
    sValidator(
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
  .put(
    '/v1/bridges/:bridgeArn/sources/:sourceName',
    sValidator('param', type({ bridgeArn: 'string', sourceName: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({
        'flowSource?': type({
          'FlowArn?': type(StringSchema).and(
            type('unknown').describe(
              'The ARN of the cloud flow to use as a source of this bridge.',
            ),
          ),
          'FlowVpcInterfaceAttachment?': type(VpcInterfaceAttachmentSchema).and(
            type('unknown').describe(
              'The name of the VPC interface attachment to use for this source.',
            ),
          ),
        }).describe('Update the flow source of the bridge.'),
        'networkSource?': type({
          'MulticastIp?': type(StringSchema).and(
            type('unknown').describe('The network source multicast IP.'),
          ),
          'NetworkName?': type(StringSchema).and(
            type('unknown').describe("The network source's gateway network name."),
          ),
          'Port?': type(IntegerSchema).and(type('unknown').describe('The network source port.')),
          'Protocol?': type(ProtocolSchema).and(
            type('unknown').describe('The network source protocol.'),
          ),
        }).describe('Update the network source of the bridge.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/bridges/:bridgeArn/sources/:sourceName',
    sValidator('param', type({ bridgeArn: 'string', sourceName: 'string' })),
    sValidator(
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
  .put(
    '/v1/flows/:flowArn/mediaStreams/:mediaStreamName',
    sValidator('param', type({ flowArn: 'string', mediaStreamName: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({
        'attributes?': type({
          'Fmtp?': type(FmtpRequestSchema).and(
            type('unknown').describe(
              'The settings that you want to use to define the media stream.',
            ),
          ),
          'Lang?': type(StringSchema).and(
            type('unknown').describe(
              'The audio language, in a format that is recognized by the receiver.',
            ),
          ),
        }).describe('Attributes that are related to the media stream.'),
        'clockRate?': type('number.integer').describe(
          'The sample rate (in Hz) for the stream. If the media stream type is video or ancillary data, set this value to 90000. If the media stream type is audio, set this value to either 48000 or 96000.',
        ),
        'description?': type('string').describe('Description'),
        'mediaStreamType?': type("'video' | 'audio' | 'ancillary-data'").describe(
          'The type of media stream.',
        ),
        'videoFormat?': type('string').describe('The resolution of the video.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/flows/:flowArn/mediaStreams/:mediaStreamName',
    sValidator('param', type({ flowArn: 'string', mediaStreamName: 'string' })),
    sValidator(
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
  .put(
    '/v1/flows/:flowArn/outputs/:outputArn',
    sValidator('param', type({ flowArn: 'string', outputArn: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({
        'cidrAllowList?': type(StringSchema)
          .array()
          .describe(
            'The range of IP addresses that should be allowed to initiate output requests to this flow. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
          ),
        'description?': type('string').describe(
          'A description of the output. This description appears only on the AWS Elemental MediaConnect console and will not be seen by the end user.',
        ),
        'destination?': type('string').describe(
          'The IP address where you want to send the output.',
        ),
        'encryption?': type({
          'Algorithm?': type(AlgorithmSchema).and(
            type('unknown').describe(
              'The type of algorithm that is used for the encryption (such as aes128, aes192, or aes256).',
            ),
          ),
          'ConstantInitializationVector?': type(StringSchema).and(
            type('unknown').describe(
              'A 128-bit, 16-byte hex value represented by a 32-character string, to be used with the key for encrypting content. This parameter is not valid for static key encryption.',
            ),
          ),
          'DeviceId?': type(StringSchema).and(
            type('unknown').describe(
              'The value of one of the devices that you configured with your digital rights management (DRM) platform key provider. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
            ),
          ),
          'KeyType?': type(KeyTypeSchema).and(
            type('unknown').describe(
              'The type of key that is used for the encryption. If no keyType is provided, the service will use the default setting (static-key).',
            ),
          ),
          'Region?': type(StringSchema).and(
            type('unknown').describe(
              'The AWS Region that the API Gateway proxy endpoint was created in. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
            ),
          ),
          'ResourceId?': type(StringSchema).and(
            type('unknown').describe(
              'An identifier for the content. The service sends this value to the key server to identify the current endpoint. The resource ID is also known as the content ID. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
            ),
          ),
          'RoleArn?': type(StringSchema).and(
            type('unknown').describe(
              'The ARN of the role that you created during setup (when you set up AWS Elemental MediaConnect as a trusted entity).',
            ),
          ),
          'SecretArn?': type(StringSchema).and(
            type('unknown').describe(
              'The ARN of the secret that you created in AWS Secrets Manager to store the encryption key. This parameter is required for static key encryption and is not valid for SPEKE encryption.',
            ),
          ),
          'Url?': type(StringSchema).and(
            type('unknown').describe(
              'The URL from the API Gateway proxy that you set up to talk to your key server. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
            ),
          ),
        }).describe('Information about the encryption of the flow.'),
        'maxLatency?': type('number.integer').describe(
          'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
        ),
        'mediaStreamOutputConfigurations?': type(MediaStreamOutputConfigurationRequestSchema)
          .array()
          .describe(
            'The media streams that are associated with the output, and the parameters for those associations.',
          ),
        'minLatency?': type('number.integer').describe(
          'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
        ),
        'port?': type('number.integer').describe(
          'The port to use when content is distributed to this output.',
        ),
        'protocol?': type(
          "'zixi-push' | 'rtp-fec' | 'rtp' | 'zixi-pull' | 'rist' | 'st2110-jpegxs' | 'cdi' | 'srt-listener' | 'srt-caller' | 'fujitsu-qos' | 'udp'",
        ).describe('The protocol to use for the output.'),
        'remoteId?': type('string').describe('The remote ID for the Zixi-pull stream.'),
        'senderControlPort?': type('number.integer').describe(
          'The port that the flow uses to send outbound requests to initiate connection with the sender.',
        ),
        'senderIpAddress?': type('string').describe(
          'The IP address that the flow communicates with to initiate connection with the sender.',
        ),
        'smoothingLatency?': type('number.integer').describe(
          'The smoothing latency in milliseconds for RIST, RTP, and RTP-FEC streams.',
        ),
        'streamId?': type('string').describe(
          'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
        ),
        'vpcInterfaceAttachment?': type({
          'VpcInterfaceName?': type(StringSchema).and(
            type('unknown').describe('The name of the VPC interface to use for this resource.'),
          ),
        }).describe('The settings for attaching a VPC interface to an resource.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/flows/:flowArn/outputs/:outputArn',
    sValidator('param', type({ flowArn: 'string', outputArn: 'string' })),
    sValidator(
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
  .put(
    '/v1/flows/:flowArn/source/:sourceArn',
    sValidator('param', type({ flowArn: 'string', sourceArn: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({
        'decryption?': type({
          'Algorithm?': type(AlgorithmSchema).and(
            type('unknown').describe(
              'The type of algorithm that is used for the encryption (such as aes128, aes192, or aes256).',
            ),
          ),
          'ConstantInitializationVector?': type(StringSchema).and(
            type('unknown').describe(
              'A 128-bit, 16-byte hex value represented by a 32-character string, to be used with the key for encrypting content. This parameter is not valid for static key encryption.',
            ),
          ),
          'DeviceId?': type(StringSchema).and(
            type('unknown').describe(
              'The value of one of the devices that you configured with your digital rights management (DRM) platform key provider. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
            ),
          ),
          'KeyType?': type(KeyTypeSchema).and(
            type('unknown').describe(
              'The type of key that is used for the encryption. If no keyType is provided, the service will use the default setting (static-key).',
            ),
          ),
          'Region?': type(StringSchema).and(
            type('unknown').describe(
              'The AWS Region that the API Gateway proxy endpoint was created in. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
            ),
          ),
          'ResourceId?': type(StringSchema).and(
            type('unknown').describe(
              'An identifier for the content. The service sends this value to the key server to identify the current endpoint. The resource ID is also known as the content ID. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
            ),
          ),
          'RoleArn?': type(StringSchema).and(
            type('unknown').describe(
              'The ARN of the role that you created during setup (when you set up AWS Elemental MediaConnect as a trusted entity).',
            ),
          ),
          'SecretArn?': type(StringSchema).and(
            type('unknown').describe(
              'The ARN of the secret that you created in AWS Secrets Manager to store the encryption key. This parameter is required for static key encryption and is not valid for SPEKE encryption.',
            ),
          ),
          'Url?': type(StringSchema).and(
            type('unknown').describe(
              'The URL from the API Gateway proxy that you set up to talk to your key server. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
            ),
          ),
        }).describe('Information about the encryption of the flow.'),
        'description?': type('string').describe(
          'A description for the source. This value is not used or seen outside of the current AWS Elemental MediaConnect account.',
        ),
        'entitlementArn?': type('string').describe(
          "The ARN of the entitlement that allows you to subscribe to this flow. The entitlement is set by the flow originator, and the ARN is generated as part of the originator's flow.",
        ),
        'ingestPort?': type('number.integer').describe(
          'The port that the flow will be listening on for incoming content.',
        ),
        'maxBitrate?': type('number.integer').describe(
          'The smoothing max bitrate (in bps) for RIST, RTP, and RTP-FEC streams.',
        ),
        'maxLatency?': type('number.integer').describe(
          'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
        ),
        'maxSyncBuffer?': type('number.integer').describe(
          'The size of the buffer (in milliseconds) to use to sync incoming source data.',
        ),
        'mediaStreamSourceConfigurations?': type(MediaStreamSourceConfigurationRequestSchema)
          .array()
          .describe(
            'The media streams that are associated with the source, and the parameters for those associations.',
          ),
        'minLatency?': type('number.integer').describe(
          'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
        ),
        'protocol?': type(
          "'zixi-push' | 'rtp-fec' | 'rtp' | 'zixi-pull' | 'rist' | 'st2110-jpegxs' | 'cdi' | 'srt-listener' | 'srt-caller' | 'fujitsu-qos' | 'udp'",
        ).describe('The protocol that is used by the source.'),
        'senderControlPort?': type('number.integer').describe(
          'The port that the flow uses to send outbound requests to initiate connection with the sender.',
        ),
        'senderIpAddress?': type('string').describe(
          'The IP address that the flow communicates with to initiate connection with the sender.',
        ),
        'sourceListenerAddress?': type('string').describe(
          'Source IP or domain name for SRT-caller protocol.',
        ),
        'sourceListenerPort?': type('number.integer').describe(
          'Source port for SRT-caller protocol.',
        ),
        'streamId?': type('string').describe(
          'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
        ),
        'vpcInterfaceName?': type('string').describe(
          'The name of the VPC interface to use for this source.',
        ),
        'whitelistCidr?': type('string').describe(
          'The range of IP addresses that should be allowed to contribute content to your source. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
        ),
        'gatewayBridgeSource?': type({
          'BridgeArn?': type(StringSchema).and(
            type('unknown').describe('The ARN of the bridge feeding this flow.'),
          ),
          'VpcInterfaceAttachment?': type(VpcInterfaceAttachmentSchema).and(
            type('unknown').describe(
              'The name of the VPC interface attachment to use for this bridge source.',
            ),
          ),
        }).describe('The source configuration for cloud flows receiving a stream from a bridge.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/flows/:flowArn/source/:sourceArn',
    sValidator('param', type({ flowArn: 'string', sourceArn: 'string' })),
    sValidator(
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
  .delete(
    '/v1/flows/:flowArn/vpcInterfaces/:vpcInterfaceName',
    sValidator('param', type({ flowArn: 'string', vpcInterfaceName: 'string' })),
    sValidator(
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
  .put(
    '/v1/flows/:flowArn/entitlements/:entitlementArn',
    sValidator('param', type({ entitlementArn: 'string', flowArn: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({
        'description?': type('string').describe(
          'A description of the entitlement. This description appears only on the AWS Elemental MediaConnect console and will not be seen by the subscriber or end user.',
        ),
        'encryption?': type({
          'Algorithm?': type(AlgorithmSchema).and(
            type('unknown').describe(
              'The type of algorithm that is used for the encryption (such as aes128, aes192, or aes256).',
            ),
          ),
          'ConstantInitializationVector?': type(StringSchema).and(
            type('unknown').describe(
              'A 128-bit, 16-byte hex value represented by a 32-character string, to be used with the key for encrypting content. This parameter is not valid for static key encryption.',
            ),
          ),
          'DeviceId?': type(StringSchema).and(
            type('unknown').describe(
              'The value of one of the devices that you configured with your digital rights management (DRM) platform key provider. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
            ),
          ),
          'KeyType?': type(KeyTypeSchema).and(
            type('unknown').describe(
              'The type of key that is used for the encryption. If no keyType is provided, the service will use the default setting (static-key).',
            ),
          ),
          'Region?': type(StringSchema).and(
            type('unknown').describe(
              'The AWS Region that the API Gateway proxy endpoint was created in. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
            ),
          ),
          'ResourceId?': type(StringSchema).and(
            type('unknown').describe(
              'An identifier for the content. The service sends this value to the key server to identify the current endpoint. The resource ID is also known as the content ID. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
            ),
          ),
          'RoleArn?': type(StringSchema).and(
            type('unknown').describe(
              'The ARN of the role that you created during setup (when you set up AWS Elemental MediaConnect as a trusted entity).',
            ),
          ),
          'SecretArn?': type(StringSchema).and(
            type('unknown').describe(
              'The ARN of the secret that you created in AWS Secrets Manager to store the encryption key. This parameter is required for static key encryption and is not valid for SPEKE encryption.',
            ),
          ),
          'Url?': type(StringSchema).and(
            type('unknown').describe(
              'The URL from the API Gateway proxy that you set up to talk to your key server. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
            ),
          ),
        }).describe('Information about the encryption of the flow.'),
        'entitlementStatus?': type("'ENABLED' | 'DISABLED'").describe(
          'An indication of whether you want to enable the entitlement to allow access, or disable it to stop streaming content to the subscriber’s flow temporarily. If you don’t specify the entitlementStatus field in your request, MediaConnect leaves the value unchanged.',
        ),
        'subscribers?': type(StringSchema)
          .array()
          .describe(
            'The AWS account IDs that you want to share your content with. The receiving accounts (subscribers) will be allowed to create their own flow using your content as the source.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/flows/:flowArn/entitlements/:entitlementArn',
    sValidator('param', type({ entitlementArn: 'string', flowArn: 'string' })),
    sValidator(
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
    '/v1/flows/start/:flowArn',
    sValidator('param', type({ flowArn: 'string' })),
    sValidator(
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
    '/v1/flows/stop/:flowArn',
    sValidator('param', type({ flowArn: 'string' })),
    sValidator(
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
  .put(
    '/v1/bridges/:bridgeArn/state',
    sValidator('param', type({ bridgeArn: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({ desiredState: type("'ACTIVE' | 'STANDBY' | 'DELETED'").describe('') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
