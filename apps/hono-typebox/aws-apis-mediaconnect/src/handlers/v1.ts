import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('param', Type.Object({ bridgeArn: Type.String() })),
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
    tbValidator(
      'json',
      Type.Object({
        outputs: Type.Array(AddBridgeOutputRequestSchema, {
          description: 'The outputs that you want to add to this bridge.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/bridges/:bridgeArn/sources',
    tbValidator('param', Type.Object({ bridgeArn: Type.String() })),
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
    tbValidator(
      'json',
      Type.Object({
        sources: Type.Array(AddBridgeSourceRequestSchema, {
          description: 'The sources that you want to add to this bridge.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flows/:flowArn/mediaStreams',
    tbValidator('param', Type.Object({ flowArn: Type.String() })),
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
    tbValidator(
      'json',
      Type.Object({
        mediaStreams: Type.Array(AddMediaStreamRequestSchema, {
          description: 'The media streams that you want to add to the flow.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flows/:flowArn/outputs',
    tbValidator('param', Type.Object({ flowArn: Type.String() })),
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
    tbValidator(
      'json',
      Type.Object({
        outputs: Type.Array(AddOutputRequestSchema, {
          description: 'A list of outputs that you want to add.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flows/:flowArn/source',
    tbValidator('param', Type.Object({ flowArn: Type.String() })),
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
    tbValidator(
      'json',
      Type.Object({
        sources: Type.Array(SetSourceRequestSchema, {
          description: 'A list of sources that you want to add.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flows/:flowArn/vpcInterfaces',
    tbValidator('param', Type.Object({ flowArn: Type.String() })),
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
    tbValidator(
      'json',
      Type.Object({
        vpcInterfaces: Type.Array(VpcInterfaceRequestSchema, {
          description: 'A list of VPC interfaces that you want to add.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bridges',
    tbValidator(
      'query',
      Type.Object({
        filterArn: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
    '/v1/bridges',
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
    tbValidator(
      'json',
      Type.Object({
        egressGatewayBridge: Type.Optional(
          Type.Object(
            {
              MaxBitrate: Type.Optional(
                Type.Intersect([
                  IntegerSchema,
                  Type.Any({ description: 'The maximum expected bitrate (in bps).' }),
                ]),
              ),
            },
            {
              description:
                'Create a bridge with the egress bridge type. An egress bridge is a cloud-to-ground bridge. The content comes from an existing MediaConnect flow and is delivered to your premises.',
            },
          ),
        ),
        ingressGatewayBridge: Type.Optional(
          Type.Object(
            {
              MaxBitrate: Type.Optional(
                Type.Intersect([
                  IntegerSchema,
                  Type.Any({ description: 'The maximum expected bitrate (in bps).' }),
                ]),
              ),
              MaxOutputs: Type.Optional(
                Type.Intersect([
                  IntegerSchema,
                  Type.Any({ description: 'The maximum number of expected outputs.' }),
                ]),
              ),
            },
            {
              description:
                'Create a bridge with the ingress bridge type. An ingress bridge is a ground-to-cloud bridge. The content originates at your premises and is delivered to the cloud.',
            },
          ),
        ),
        name: Type.String({
          description:
            'The name of the bridge. This name can not be modified after the bridge is created.',
        }),
        outputs: Type.Optional(
          Type.Array(AddBridgeOutputRequestSchema, {
            description: 'The outputs that you want to add to this bridge.',
          }),
        ),
        placementArn: Type.String({
          description: 'The bridge placement Amazon Resource Number (ARN).',
        }),
        sourceFailoverConfig: Type.Optional(
          Type.Object(
            {
              FailoverMode: Type.Optional(
                Type.Intersect([
                  FailoverModeSchema,
                  Type.Any({
                    description:
                      'The type of failover you choose for this flow. MERGE combines the source streams into a single stream, allowing graceful recovery from any single-source loss. FAILOVER allows switching between different streams.',
                  }),
                ]),
              ),
              RecoveryWindow: Type.Optional(
                Type.Intersect([
                  IntegerSchema,
                  Type.Any({ description: 'Search window time to look for dash-7 packets' }),
                ]),
              ),
              SourcePriority: Type.Optional(
                Type.Intersect([
                  SourcePrioritySchema,
                  Type.Any({
                    description:
                      'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
                  }),
                ]),
              ),
              State: Type.Optional(Type.Intersect([StateSchema, Type.Any()])),
            },
            { description: 'The settings for source failover.' },
          ),
        ),
        sources: Type.Array(AddBridgeSourceRequestSchema, {
          description: 'The sources that you want to add to this bridge.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows',
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
    '/v1/flows',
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
    tbValidator(
      'json',
      Type.Object({
        availabilityZone: Type.Optional(
          Type.String({
            description:
              'The Availability Zone that you want to create the flow in. These options are limited to the Availability Zones within the current AWS Region.',
          }),
        ),
        entitlements: Type.Optional(
          Type.Array(GrantEntitlementRequestSchema, {
            description: 'The entitlements that you want to grant on a flow.',
          }),
        ),
        mediaStreams: Type.Optional(
          Type.Array(AddMediaStreamRequestSchema, {
            description:
              'The media streams that you want to add to the flow. You can associate these media streams with sources and outputs on the flow.',
          }),
        ),
        name: Type.String({ description: 'The name of the flow.' }),
        outputs: Type.Optional(
          Type.Array(AddOutputRequestSchema, {
            description: 'The outputs that you want to add to this flow.',
          }),
        ),
        source: Type.Optional(
          Type.Object(
            {
              Decryption: Type.Optional(
                Type.Intersect([
                  EncryptionSchema,
                  Type.Any({
                    description:
                      'The type of encryption that is used on the content ingested from this source. Allowable encryption types: static-key.',
                  }),
                ]),
              ),
              Description: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'A description for the source. This value is not used or seen outside of the current AWS Elemental MediaConnect account.',
                  }),
                ]),
              ),
              EntitlementArn: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      "The ARN of the entitlement that allows you to subscribe to this flow. The entitlement is set by the flow originator, and the ARN is generated as part of the originator's flow.",
                  }),
                ]),
              ),
              IngestPort: Type.Optional(
                Type.Intersect([
                  IntegerSchema,
                  Type.Any({
                    description:
                      'The port that the flow will be listening on for incoming content.',
                  }),
                ]),
              ),
              MaxBitrate: Type.Optional(
                Type.Intersect([
                  IntegerSchema,
                  Type.Any({
                    description:
                      'The smoothing max bitrate (in bps) for RIST, RTP, and RTP-FEC streams.',
                  }),
                ]),
              ),
              MaxLatency: Type.Optional(
                Type.Intersect([
                  IntegerSchema,
                  Type.Any({
                    description:
                      'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
                  }),
                ]),
              ),
              MaxSyncBuffer: Type.Optional(
                Type.Intersect([
                  IntegerSchema,
                  Type.Any({
                    description:
                      'The size of the buffer (in milliseconds) to use to sync incoming source data.',
                  }),
                ]),
              ),
              MediaStreamSourceConfigurations: Type.Optional(
                Type.Intersect([
                  ListOfMediaStreamSourceConfigurationRequestSchema,
                  Type.Any({
                    description:
                      'The media streams that are associated with the source, and the parameters for those associations.',
                  }),
                ]),
              ),
              MinLatency: Type.Optional(
                Type.Intersect([
                  IntegerSchema,
                  Type.Any({
                    description:
                      'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
                  }),
                ]),
              ),
              Name: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({ description: 'The name of the source.' }),
                ]),
              ),
              Protocol: Type.Optional(
                Type.Intersect([
                  ProtocolSchema,
                  Type.Any({ description: 'The protocol that is used by the source.' }),
                ]),
              ),
              SenderControlPort: Type.Optional(
                Type.Intersect([
                  IntegerSchema,
                  Type.Any({
                    description:
                      'The port that the flow uses to send outbound requests to initiate connection with the sender.',
                  }),
                ]),
              ),
              SenderIpAddress: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The IP address that the flow communicates with to initiate connection with the sender.',
                  }),
                ]),
              ),
              SourceListenerAddress: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({ description: 'Source IP or domain name for SRT-caller protocol.' }),
                ]),
              ),
              SourceListenerPort: Type.Optional(
                Type.Intersect([
                  IntegerSchema,
                  Type.Any({ description: 'Source port for SRT-caller protocol.' }),
                ]),
              ),
              StreamId: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
                  }),
                ]),
              ),
              VpcInterfaceName: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description: 'The name of the VPC interface to use for this source.',
                  }),
                ]),
              ),
              WhitelistCidr: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The range of IP addresses that should be allowed to contribute content to your source. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
                  }),
                ]),
              ),
              GatewayBridgeSource: Type.Optional(
                Type.Intersect([
                  SetGatewayBridgeSourceRequestSchema,
                  Type.Any({
                    description:
                      'The source configuration for cloud flows receiving a stream from a bridge.',
                  }),
                ]),
              ),
            },
            { description: 'The settings for the source of the flow.' },
          ),
        ),
        sourceFailoverConfig: Type.Optional(
          Type.Object(
            {
              FailoverMode: Type.Optional(
                Type.Intersect([
                  FailoverModeSchema,
                  Type.Any({
                    description:
                      'The type of failover you choose for this flow. MERGE combines the source streams into a single stream, allowing graceful recovery from any single-source loss. FAILOVER allows switching between different streams.',
                  }),
                ]),
              ),
              RecoveryWindow: Type.Optional(
                Type.Intersect([
                  IntegerSchema,
                  Type.Any({ description: 'Search window time to look for dash-7 packets' }),
                ]),
              ),
              SourcePriority: Type.Optional(
                Type.Intersect([
                  SourcePrioritySchema,
                  Type.Any({
                    description:
                      'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
                  }),
                ]),
              ),
              State: Type.Optional(Type.Intersect([StateSchema, Type.Any()])),
            },
            { description: 'The settings for source failover.' },
          ),
        ),
        sources: Type.Optional(Type.Array(SetSourceRequestSchema, { description: '' })),
        vpcInterfaces: Type.Optional(
          Type.Array(VpcInterfaceRequestSchema, {
            description: 'The VPC interfaces you want on the flow.',
          }),
        ),
        maintenance: Type.Optional(
          Type.Object(
            {
              MaintenanceDay: Type.Optional(
                Type.Intersect([
                  MaintenanceDaySchema,
                  Type.Any({
                    description:
                      'A day of a week when the maintenance will happen. Use Monday/Tuesday/Wednesday/Thursday/Friday/Saturday/Sunday.',
                  }),
                ]),
              ),
              MaintenanceStartHour: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'UTC time when the maintenance will happen. Use 24-hour HH:MM format. Minutes must be 00. Example: 13:00. The default value is 02:00.',
                  }),
                ]),
              ),
            },
            { description: 'Create maintenance setting for a flow' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/gateways',
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
    '/v1/gateways',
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
    tbValidator(
      'json',
      Type.Object({
        egressCidrBlocks: Type.Array(StringSchema, {
          description:
            'The range of IP addresses that are allowed to contribute content or initiate output requests for flows communicating with this gateway. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
        }),
        name: Type.String({
          description:
            'The name of the gateway. This name can not be modified after the gateway is created.',
        }),
        networks: Type.Array(GatewayNetworkSchema, {
          description: 'The list of networks that you want to add.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bridges/:bridgeArn',
    tbValidator('param', Type.Object({ bridgeArn: Type.String() })),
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
  .put(
    '/v1/bridges/:bridgeArn',
    tbValidator('param', Type.Object({ bridgeArn: Type.String() })),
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
    tbValidator(
      'json',
      Type.Object({
        egressGatewayBridge: Type.Optional(
          Type.Object(
            {
              MaxBitrate: Type.Optional(
                Type.Intersect([
                  IntegerSchema,
                  Type.Any({ description: 'Update an existing egress-type bridge.' }),
                ]),
              ),
            },
            { description: '' },
          ),
        ),
        ingressGatewayBridge: Type.Optional(
          Type.Object(
            {
              MaxBitrate: Type.Optional(
                Type.Intersect([
                  IntegerSchema,
                  Type.Any({ description: 'The maximum expected bitrate (in bps).' }),
                ]),
              ),
              MaxOutputs: Type.Optional(
                Type.Intersect([
                  IntegerSchema,
                  Type.Any({ description: 'The maximum number of expected outputs.' }),
                ]),
              ),
            },
            { description: '' },
          ),
        ),
        sourceFailoverConfig: Type.Optional(
          Type.Object(
            {
              FailoverMode: Type.Optional(
                Type.Intersect([
                  FailoverModeSchema,
                  Type.Any({
                    description:
                      'The type of failover you choose for this flow. MERGE combines the source streams into a single stream, allowing graceful recovery from any single-source loss. FAILOVER allows switching between different streams.',
                  }),
                ]),
              ),
              RecoveryWindow: Type.Optional(
                Type.Intersect([
                  IntegerSchema,
                  Type.Any({ description: 'Recovery window time to look for dash-7 packets' }),
                ]),
              ),
              SourcePriority: Type.Optional(
                Type.Intersect([
                  SourcePrioritySchema,
                  Type.Any({
                    description:
                      'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
                  }),
                ]),
              ),
              State: Type.Optional(Type.Intersect([StateSchema, Type.Any()])),
            },
            { description: 'The settings for source failover.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/bridges/:bridgeArn',
    tbValidator('param', Type.Object({ bridgeArn: Type.String() })),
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
  .get(
    '/v1/flows/:flowArn',
    tbValidator('param', Type.Object({ flowArn: Type.String() })),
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
  .put(
    '/v1/flows/:flowArn',
    tbValidator('param', Type.Object({ flowArn: Type.String() })),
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
    tbValidator(
      'json',
      Type.Object({
        sourceFailoverConfig: Type.Optional(
          Type.Object(
            {
              FailoverMode: Type.Optional(
                Type.Intersect([
                  FailoverModeSchema,
                  Type.Any({
                    description:
                      'The type of failover you choose for this flow. MERGE combines the source streams into a single stream, allowing graceful recovery from any single-source loss. FAILOVER allows switching between different streams.',
                  }),
                ]),
              ),
              RecoveryWindow: Type.Optional(
                Type.Intersect([
                  IntegerSchema,
                  Type.Any({ description: 'Recovery window time to look for dash-7 packets' }),
                ]),
              ),
              SourcePriority: Type.Optional(
                Type.Intersect([
                  SourcePrioritySchema,
                  Type.Any({
                    description:
                      'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
                  }),
                ]),
              ),
              State: Type.Optional(Type.Intersect([StateSchema, Type.Any()])),
            },
            { description: 'The settings for source failover.' },
          ),
        ),
        maintenance: Type.Optional(
          Type.Object(
            {
              MaintenanceDay: Type.Optional(
                Type.Intersect([
                  MaintenanceDaySchema,
                  Type.Any({
                    description:
                      'A day of a week when the maintenance will happen. use Monday/Tuesday/Wednesday/Thursday/Friday/Saturday/Sunday.',
                  }),
                ]),
              ),
              MaintenanceScheduledDate: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'A scheduled date in ISO UTC format when the maintenance will happen. Use YYYY-MM-DD format. Example: 2021-01-30.',
                  }),
                ]),
              ),
              MaintenanceStartHour: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'UTC time when the maintenance will happen. Use 24-hour HH:MM format. Minutes must be 00. Example: 13:00. The default value is 02:00.',
                  }),
                ]),
              ),
            },
            { description: 'Update maintenance setting for a flow' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/flows/:flowArn',
    tbValidator('param', Type.Object({ flowArn: Type.String() })),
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
  .get(
    '/v1/gateways/:gatewayArn',
    tbValidator('param', Type.Object({ gatewayArn: Type.String() })),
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
  .delete(
    '/v1/gateways/:gatewayArn',
    tbValidator('param', Type.Object({ gatewayArn: Type.String() })),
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
  .get(
    '/v1/gateway-instances/:gatewayInstanceArn',
    tbValidator('param', Type.Object({ gatewayInstanceArn: Type.String() })),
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
  .put(
    '/v1/gateway-instances/:gatewayInstanceArn',
    tbValidator('param', Type.Object({ gatewayInstanceArn: Type.String() })),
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
    tbValidator(
      'json',
      Type.Object({
        bridgePlacement: Type.Optional(
          Type.Union([Type.Literal('AVAILABLE'), Type.Literal('LOCKED')], {
            description:
              'The availability of the instance to host new bridges. The bridgePlacement property can be LOCKED or AVAILABLE. If it is LOCKED, no new bridges can be deployed to this instance. If it is AVAILABLE, new bridges can be added to this instance.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/gateway-instances/:gatewayInstanceArn',
    tbValidator('param', Type.Object({ gatewayInstanceArn: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        force: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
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
  .get(
    '/v1/offerings/:offeringArn',
    tbValidator('param', Type.Object({ offeringArn: Type.String() })),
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
    '/v1/offerings/:offeringArn',
    tbValidator('param', Type.Object({ offeringArn: Type.String() })),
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
    tbValidator(
      'json',
      Type.Object({
        reservationName: Type.String({
          description: 'The name that you want to use for the reservation.',
        }),
        start: Type.String({
          description:
            "The date and time that you want the reservation to begin, in Coordinated Universal Time (UTC). You can specify any date and time between 12:00am on the first day of the current month to the current time on today's date, inclusive. Specify the start in a 24-hour notation. Use the following format: YYYY-MM-DDTHH:mm:SSZ, where T and Z are literal characters. For example, to specify 11:30pm on March 5, 2020, enter 2020-03-05T23:30:00Z.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reservations/:reservationArn',
    tbValidator('param', Type.Object({ reservationArn: Type.String() })),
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
    '/v1/flows/:flowArn/entitlements',
    tbValidator('param', Type.Object({ flowArn: Type.String() })),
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
    tbValidator(
      'json',
      Type.Object({
        entitlements: Type.Array(GrantEntitlementRequestSchema, {
          description: 'The list of entitlements that you want to grant.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/entitlements',
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
  .get(
    '/v1/gateway-instances',
    tbValidator(
      'query',
      Type.Object({
        filterArn: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
  .get(
    '/v1/offerings',
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
  .get(
    '/v1/reservations',
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
  .put(
    '/v1/bridges/:bridgeArn/outputs/:outputName',
    tbValidator('param', Type.Object({ bridgeArn: Type.String(), outputName: Type.String() })),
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
    tbValidator(
      'json',
      Type.Object({
        networkOutput: Type.Optional(
          Type.Object(
            {
              IpAddress: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({ description: 'The network output IP Address.' }),
                ]),
              ),
              NetworkName: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({ description: "The network output's gateway network name." }),
                ]),
              ),
              Port: Type.Optional(
                Type.Intersect([
                  IntegerSchema,
                  Type.Any({ description: 'The network output port.' }),
                ]),
              ),
              Protocol: Type.Optional(
                Type.Intersect([
                  ProtocolSchema,
                  Type.Any({ description: 'The network output protocol.' }),
                ]),
              ),
              Ttl: Type.Optional(
                Type.Intersect([
                  IntegerSchema,
                  Type.Any({ description: 'The network output TTL.' }),
                ]),
              ),
            },
            { description: 'Update an existing network output.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/bridges/:bridgeArn/outputs/:outputName',
    tbValidator('param', Type.Object({ bridgeArn: Type.String(), outputName: Type.String() })),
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
  .put(
    '/v1/bridges/:bridgeArn/sources/:sourceName',
    tbValidator('param', Type.Object({ bridgeArn: Type.String(), sourceName: Type.String() })),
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
    tbValidator(
      'json',
      Type.Object({
        flowSource: Type.Optional(
          Type.Object(
            {
              FlowArn: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description: 'The ARN of the cloud flow to use as a source of this bridge.',
                  }),
                ]),
              ),
              FlowVpcInterfaceAttachment: Type.Optional(
                Type.Intersect([
                  VpcInterfaceAttachmentSchema,
                  Type.Any({
                    description: 'The name of the VPC interface attachment to use for this source.',
                  }),
                ]),
              ),
            },
            { description: 'Update the flow source of the bridge.' },
          ),
        ),
        networkSource: Type.Optional(
          Type.Object(
            {
              MulticastIp: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({ description: 'The network source multicast IP.' }),
                ]),
              ),
              NetworkName: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({ description: "The network source's gateway network name." }),
                ]),
              ),
              Port: Type.Optional(
                Type.Intersect([
                  IntegerSchema,
                  Type.Any({ description: 'The network source port.' }),
                ]),
              ),
              Protocol: Type.Optional(
                Type.Intersect([
                  ProtocolSchema,
                  Type.Any({ description: 'The network source protocol.' }),
                ]),
              ),
            },
            { description: 'Update the network source of the bridge.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/bridges/:bridgeArn/sources/:sourceName',
    tbValidator('param', Type.Object({ bridgeArn: Type.String(), sourceName: Type.String() })),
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
  .put(
    '/v1/flows/:flowArn/mediaStreams/:mediaStreamName',
    tbValidator('param', Type.Object({ flowArn: Type.String(), mediaStreamName: Type.String() })),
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
    tbValidator(
      'json',
      Type.Object({
        attributes: Type.Optional(
          Type.Object(
            {
              Fmtp: Type.Optional(
                Type.Intersect([
                  FmtpRequestSchema,
                  Type.Any({
                    description: 'The settings that you want to use to define the media stream.',
                  }),
                ]),
              ),
              Lang: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The audio language, in a format that is recognized by the receiver.',
                  }),
                ]),
              ),
            },
            { description: 'Attributes that are related to the media stream.' },
          ),
        ),
        clockRate: Type.Optional(
          Type.Integer({
            description:
              'The sample rate (in Hz) for the stream. If the media stream type is video or ancillary data, set this value to 90000. If the media stream type is audio, set this value to either 48000 or 96000.',
          }),
        ),
        description: Type.Optional(Type.String({ description: 'Description' })),
        mediaStreamType: Type.Optional(
          Type.Union(
            [Type.Literal('video'), Type.Literal('audio'), Type.Literal('ancillary-data')],
            { description: 'The type of media stream.' },
          ),
        ),
        videoFormat: Type.Optional(Type.String({ description: 'The resolution of the video.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/flows/:flowArn/mediaStreams/:mediaStreamName',
    tbValidator('param', Type.Object({ flowArn: Type.String(), mediaStreamName: Type.String() })),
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
  .put(
    '/v1/flows/:flowArn/outputs/:outputArn',
    tbValidator('param', Type.Object({ flowArn: Type.String(), outputArn: Type.String() })),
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
    tbValidator(
      'json',
      Type.Object({
        cidrAllowList: Type.Optional(
          Type.Array(StringSchema, {
            description:
              'The range of IP addresses that should be allowed to initiate output requests to this flow. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
          }),
        ),
        description: Type.Optional(
          Type.String({
            description:
              'A description of the output. This description appears only on the AWS Elemental MediaConnect console and will not be seen by the end user.',
          }),
        ),
        destination: Type.Optional(
          Type.String({ description: 'The IP address where you want to send the output.' }),
        ),
        encryption: Type.Optional(
          Type.Object(
            {
              Algorithm: Type.Optional(
                Type.Intersect([
                  AlgorithmSchema,
                  Type.Any({
                    description:
                      'The type of algorithm that is used for the encryption (such as aes128, aes192, or aes256).',
                  }),
                ]),
              ),
              ConstantInitializationVector: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'A 128-bit, 16-byte hex value represented by a 32-character string, to be used with the key for encrypting content. This parameter is not valid for static key encryption.',
                  }),
                ]),
              ),
              DeviceId: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The value of one of the devices that you configured with your digital rights management (DRM) platform key provider. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                  }),
                ]),
              ),
              KeyType: Type.Optional(
                Type.Intersect([
                  KeyTypeSchema,
                  Type.Any({
                    description:
                      'The type of key that is used for the encryption. If no keyType is provided, the service will use the default setting (static-key).',
                  }),
                ]),
              ),
              Region: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The AWS Region that the API Gateway proxy endpoint was created in. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                  }),
                ]),
              ),
              ResourceId: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'An identifier for the content. The service sends this value to the key server to identify the current endpoint. The resource ID is also known as the content ID. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                  }),
                ]),
              ),
              RoleArn: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The ARN of the role that you created during setup (when you set up AWS Elemental MediaConnect as a trusted entity).',
                  }),
                ]),
              ),
              SecretArn: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The ARN of the secret that you created in AWS Secrets Manager to store the encryption key. This parameter is required for static key encryption and is not valid for SPEKE encryption.',
                  }),
                ]),
              ),
              Url: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The URL from the API Gateway proxy that you set up to talk to your key server. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                  }),
                ]),
              ),
            },
            { description: 'Information about the encryption of the flow.' },
          ),
        ),
        maxLatency: Type.Optional(
          Type.Integer({
            description:
              'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
          }),
        ),
        mediaStreamOutputConfigurations: Type.Optional(
          Type.Array(MediaStreamOutputConfigurationRequestSchema, {
            description:
              'The media streams that are associated with the output, and the parameters for those associations.',
          }),
        ),
        minLatency: Type.Optional(
          Type.Integer({
            description:
              'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
          }),
        ),
        port: Type.Optional(
          Type.Integer({
            description: 'The port to use when content is distributed to this output.',
          }),
        ),
        protocol: Type.Optional(
          Type.Union(
            [
              Type.Literal('zixi-push'),
              Type.Literal('rtp-fec'),
              Type.Literal('rtp'),
              Type.Literal('zixi-pull'),
              Type.Literal('rist'),
              Type.Literal('st2110-jpegxs'),
              Type.Literal('cdi'),
              Type.Literal('srt-listener'),
              Type.Literal('srt-caller'),
              Type.Literal('fujitsu-qos'),
              Type.Literal('udp'),
            ],
            { description: 'The protocol to use for the output.' },
          ),
        ),
        remoteId: Type.Optional(
          Type.String({ description: 'The remote ID for the Zixi-pull stream.' }),
        ),
        senderControlPort: Type.Optional(
          Type.Integer({
            description:
              'The port that the flow uses to send outbound requests to initiate connection with the sender.',
          }),
        ),
        senderIpAddress: Type.Optional(
          Type.String({
            description:
              'The IP address that the flow communicates with to initiate connection with the sender.',
          }),
        ),
        smoothingLatency: Type.Optional(
          Type.Integer({
            description:
              'The smoothing latency in milliseconds for RIST, RTP, and RTP-FEC streams.',
          }),
        ),
        streamId: Type.Optional(
          Type.String({
            description:
              'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
          }),
        ),
        vpcInterfaceAttachment: Type.Optional(
          Type.Object(
            {
              VpcInterfaceName: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description: 'The name of the VPC interface to use for this resource.',
                  }),
                ]),
              ),
            },
            { description: 'The settings for attaching a VPC interface to an resource.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/flows/:flowArn/outputs/:outputArn',
    tbValidator('param', Type.Object({ flowArn: Type.String(), outputArn: Type.String() })),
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
  .put(
    '/v1/flows/:flowArn/source/:sourceArn',
    tbValidator('param', Type.Object({ flowArn: Type.String(), sourceArn: Type.String() })),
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
    tbValidator(
      'json',
      Type.Object({
        decryption: Type.Optional(
          Type.Object(
            {
              Algorithm: Type.Optional(
                Type.Intersect([
                  AlgorithmSchema,
                  Type.Any({
                    description:
                      'The type of algorithm that is used for the encryption (such as aes128, aes192, or aes256).',
                  }),
                ]),
              ),
              ConstantInitializationVector: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'A 128-bit, 16-byte hex value represented by a 32-character string, to be used with the key for encrypting content. This parameter is not valid for static key encryption.',
                  }),
                ]),
              ),
              DeviceId: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The value of one of the devices that you configured with your digital rights management (DRM) platform key provider. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                  }),
                ]),
              ),
              KeyType: Type.Optional(
                Type.Intersect([
                  KeyTypeSchema,
                  Type.Any({
                    description:
                      'The type of key that is used for the encryption. If no keyType is provided, the service will use the default setting (static-key).',
                  }),
                ]),
              ),
              Region: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The AWS Region that the API Gateway proxy endpoint was created in. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                  }),
                ]),
              ),
              ResourceId: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'An identifier for the content. The service sends this value to the key server to identify the current endpoint. The resource ID is also known as the content ID. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                  }),
                ]),
              ),
              RoleArn: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The ARN of the role that you created during setup (when you set up AWS Elemental MediaConnect as a trusted entity).',
                  }),
                ]),
              ),
              SecretArn: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The ARN of the secret that you created in AWS Secrets Manager to store the encryption key. This parameter is required for static key encryption and is not valid for SPEKE encryption.',
                  }),
                ]),
              ),
              Url: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The URL from the API Gateway proxy that you set up to talk to your key server. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                  }),
                ]),
              ),
            },
            { description: 'Information about the encryption of the flow.' },
          ),
        ),
        description: Type.Optional(
          Type.String({
            description:
              'A description for the source. This value is not used or seen outside of the current AWS Elemental MediaConnect account.',
          }),
        ),
        entitlementArn: Type.Optional(
          Type.String({
            description:
              "The ARN of the entitlement that allows you to subscribe to this flow. The entitlement is set by the flow originator, and the ARN is generated as part of the originator's flow.",
          }),
        ),
        ingestPort: Type.Optional(
          Type.Integer({
            description: 'The port that the flow will be listening on for incoming content.',
          }),
        ),
        maxBitrate: Type.Optional(
          Type.Integer({
            description: 'The smoothing max bitrate (in bps) for RIST, RTP, and RTP-FEC streams.',
          }),
        ),
        maxLatency: Type.Optional(
          Type.Integer({
            description:
              'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
          }),
        ),
        maxSyncBuffer: Type.Optional(
          Type.Integer({
            description:
              'The size of the buffer (in milliseconds) to use to sync incoming source data.',
          }),
        ),
        mediaStreamSourceConfigurations: Type.Optional(
          Type.Array(MediaStreamSourceConfigurationRequestSchema, {
            description:
              'The media streams that are associated with the source, and the parameters for those associations.',
          }),
        ),
        minLatency: Type.Optional(
          Type.Integer({
            description:
              'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
          }),
        ),
        protocol: Type.Optional(
          Type.Union(
            [
              Type.Literal('zixi-push'),
              Type.Literal('rtp-fec'),
              Type.Literal('rtp'),
              Type.Literal('zixi-pull'),
              Type.Literal('rist'),
              Type.Literal('st2110-jpegxs'),
              Type.Literal('cdi'),
              Type.Literal('srt-listener'),
              Type.Literal('srt-caller'),
              Type.Literal('fujitsu-qos'),
              Type.Literal('udp'),
            ],
            { description: 'The protocol that is used by the source.' },
          ),
        ),
        senderControlPort: Type.Optional(
          Type.Integer({
            description:
              'The port that the flow uses to send outbound requests to initiate connection with the sender.',
          }),
        ),
        senderIpAddress: Type.Optional(
          Type.String({
            description:
              'The IP address that the flow communicates with to initiate connection with the sender.',
          }),
        ),
        sourceListenerAddress: Type.Optional(
          Type.String({ description: 'Source IP or domain name for SRT-caller protocol.' }),
        ),
        sourceListenerPort: Type.Optional(
          Type.Integer({ description: 'Source port for SRT-caller protocol.' }),
        ),
        streamId: Type.Optional(
          Type.String({
            description:
              'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
          }),
        ),
        vpcInterfaceName: Type.Optional(
          Type.String({ description: 'The name of the VPC interface to use for this source.' }),
        ),
        whitelistCidr: Type.Optional(
          Type.String({
            description:
              'The range of IP addresses that should be allowed to contribute content to your source. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
          }),
        ),
        gatewayBridgeSource: Type.Optional(
          Type.Object(
            {
              BridgeArn: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({ description: 'The ARN of the bridge feeding this flow.' }),
                ]),
              ),
              VpcInterfaceAttachment: Type.Optional(
                Type.Intersect([
                  VpcInterfaceAttachmentSchema,
                  Type.Any({
                    description:
                      'The name of the VPC interface attachment to use for this bridge source.',
                  }),
                ]),
              ),
            },
            {
              description:
                'The source configuration for cloud flows receiving a stream from a bridge.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/flows/:flowArn/source/:sourceArn',
    tbValidator('param', Type.Object({ flowArn: Type.String(), sourceArn: Type.String() })),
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
  .delete(
    '/v1/flows/:flowArn/vpcInterfaces/:vpcInterfaceName',
    tbValidator('param', Type.Object({ flowArn: Type.String(), vpcInterfaceName: Type.String() })),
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
  .put(
    '/v1/flows/:flowArn/entitlements/:entitlementArn',
    tbValidator('param', Type.Object({ entitlementArn: Type.String(), flowArn: Type.String() })),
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
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.String({
            description:
              'A description of the entitlement. This description appears only on the AWS Elemental MediaConnect console and will not be seen by the subscriber or end user.',
          }),
        ),
        encryption: Type.Optional(
          Type.Object(
            {
              Algorithm: Type.Optional(
                Type.Intersect([
                  AlgorithmSchema,
                  Type.Any({
                    description:
                      'The type of algorithm that is used for the encryption (such as aes128, aes192, or aes256).',
                  }),
                ]),
              ),
              ConstantInitializationVector: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'A 128-bit, 16-byte hex value represented by a 32-character string, to be used with the key for encrypting content. This parameter is not valid for static key encryption.',
                  }),
                ]),
              ),
              DeviceId: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The value of one of the devices that you configured with your digital rights management (DRM) platform key provider. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                  }),
                ]),
              ),
              KeyType: Type.Optional(
                Type.Intersect([
                  KeyTypeSchema,
                  Type.Any({
                    description:
                      'The type of key that is used for the encryption. If no keyType is provided, the service will use the default setting (static-key).',
                  }),
                ]),
              ),
              Region: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The AWS Region that the API Gateway proxy endpoint was created in. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                  }),
                ]),
              ),
              ResourceId: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'An identifier for the content. The service sends this value to the key server to identify the current endpoint. The resource ID is also known as the content ID. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                  }),
                ]),
              ),
              RoleArn: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The ARN of the role that you created during setup (when you set up AWS Elemental MediaConnect as a trusted entity).',
                  }),
                ]),
              ),
              SecretArn: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The ARN of the secret that you created in AWS Secrets Manager to store the encryption key. This parameter is required for static key encryption and is not valid for SPEKE encryption.',
                  }),
                ]),
              ),
              Url: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The URL from the API Gateway proxy that you set up to talk to your key server. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                  }),
                ]),
              ),
            },
            { description: 'Information about the encryption of the flow.' },
          ),
        ),
        entitlementStatus: Type.Optional(
          Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')], {
            description:
              'An indication of whether you want to enable the entitlement to allow access, or disable it to stop streaming content to the subscriber’s flow temporarily. If you don’t specify the entitlementStatus field in your request, MediaConnect leaves the value unchanged.',
          }),
        ),
        subscribers: Type.Optional(
          Type.Array(StringSchema, {
            description:
              'The AWS account IDs that you want to share your content with. The receiving accounts (subscribers) will be allowed to create their own flow using your content as the source.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/flows/:flowArn/entitlements/:entitlementArn',
    tbValidator('param', Type.Object({ entitlementArn: Type.String(), flowArn: Type.String() })),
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
    '/v1/flows/start/:flowArn',
    tbValidator('param', Type.Object({ flowArn: Type.String() })),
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
    '/v1/flows/stop/:flowArn',
    tbValidator('param', Type.Object({ flowArn: Type.String() })),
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
  .put(
    '/v1/bridges/:bridgeArn/state',
    tbValidator('param', Type.Object({ bridgeArn: Type.String() })),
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
    tbValidator(
      'json',
      Type.Object({
        desiredState: Type.Union(
          [Type.Literal('ACTIVE'), Type.Literal('STANDBY'), Type.Literal('DELETED')],
          { description: '' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
