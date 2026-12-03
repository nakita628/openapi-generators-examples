import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ bridgeArn: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        outputs: v.pipe(
          v.array(AddBridgeOutputRequestSchema),
          v.description('The outputs that you want to add to this bridge.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/bridges/:bridgeArn/sources',
    sValidator('param', v.object({ bridgeArn: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        sources: v.pipe(
          v.array(AddBridgeSourceRequestSchema),
          v.description('The sources that you want to add to this bridge.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flows/:flowArn/mediaStreams',
    sValidator('param', v.object({ flowArn: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        mediaStreams: v.pipe(
          v.array(AddMediaStreamRequestSchema),
          v.description('The media streams that you want to add to the flow.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flows/:flowArn/outputs',
    sValidator('param', v.object({ flowArn: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        outputs: v.pipe(
          v.array(AddOutputRequestSchema),
          v.description('A list of outputs that you want to add.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flows/:flowArn/source',
    sValidator('param', v.object({ flowArn: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        sources: v.pipe(
          v.array(SetSourceRequestSchema),
          v.description('A list of sources that you want to add.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flows/:flowArn/vpcInterfaces',
    sValidator('param', v.object({ flowArn: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        vpcInterfaces: v.pipe(
          v.array(VpcInterfaceRequestSchema),
          v.description('A list of VPC interfaces that you want to add.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bridges',
    sValidator(
      'query',
      v.partial(
        v.object({
          filterArn: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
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
    '/v1/bridges',
    sValidator(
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
    sValidator(
      'json',
      v.object({
        egressGatewayBridge: v.optional(
          v.pipe(
            v.partial(
              v.object({
                MaxBitrate: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('The maximum expected bitrate (in bps).')),
                ]),
              }),
            ),
            v.description(
              'Create a bridge with the egress bridge type. An egress bridge is a cloud-to-ground bridge. The content comes from an existing MediaConnect flow and is delivered to your premises.',
            ),
          ),
        ),
        ingressGatewayBridge: v.optional(
          v.pipe(
            v.partial(
              v.object({
                MaxBitrate: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('The maximum expected bitrate (in bps).')),
                ]),
                MaxOutputs: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('The maximum number of expected outputs.')),
                ]),
              }),
            ),
            v.description(
              'Create a bridge with the ingress bridge type. An ingress bridge is a ground-to-cloud bridge. The content originates at your premises and is delivered to the cloud.',
            ),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the bridge. This name can not be modified after the bridge is created.',
          ),
        ),
        outputs: v.optional(
          v.pipe(
            v.array(AddBridgeOutputRequestSchema),
            v.description('The outputs that you want to add to this bridge.'),
          ),
        ),
        placementArn: v.pipe(
          v.string(),
          v.description('The bridge placement Amazon Resource Number (ARN).'),
        ),
        sourceFailoverConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                FailoverMode: v.intersect([
                  FailoverModeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The type of failover you choose for this flow. MERGE combines the source streams into a single stream, allowing graceful recovery from any single-source loss. FAILOVER allows switching between different streams.',
                    ),
                  ),
                ]),
                RecoveryWindow: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('Search window time to look for dash-7 packets')),
                ]),
                SourcePriority: v.intersect([
                  SourcePrioritySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
                    ),
                  ),
                ]),
                State: v.intersect([StateSchema, v.any()]),
              }),
            ),
            v.description('The settings for source failover.'),
          ),
        ),
        sources: v.pipe(
          v.array(AddBridgeSourceRequestSchema),
          v.description('The sources that you want to add to this bridge.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows',
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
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
    '/v1/flows',
    sValidator(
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
    sValidator(
      'json',
      v.object({
        availabilityZone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Availability Zone that you want to create the flow in. These options are limited to the Availability Zones within the current AWS Region.',
            ),
          ),
        ),
        entitlements: v.optional(
          v.pipe(
            v.array(GrantEntitlementRequestSchema),
            v.description('The entitlements that you want to grant on a flow.'),
          ),
        ),
        mediaStreams: v.optional(
          v.pipe(
            v.array(AddMediaStreamRequestSchema),
            v.description(
              'The media streams that you want to add to the flow. You can associate these media streams with sources and outputs on the flow.',
            ),
          ),
        ),
        name: v.pipe(v.string(), v.description('The name of the flow.')),
        outputs: v.optional(
          v.pipe(
            v.array(AddOutputRequestSchema),
            v.description('The outputs that you want to add to this flow.'),
          ),
        ),
        source: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Decryption: v.intersect([
                  EncryptionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The type of encryption that is used on the content ingested from this source. Allowable encryption types: static-key.',
                    ),
                  ),
                ]),
                Description: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A description for the source. This value is not used or seen outside of the current AWS Elemental MediaConnect account.',
                    ),
                  ),
                ]),
                EntitlementArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "The ARN of the entitlement that allows you to subscribe to this flow. The entitlement is set by the flow originator, and the ARN is generated as part of the originator's flow.",
                    ),
                  ),
                ]),
                IngestPort: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The port that the flow will be listening on for incoming content.',
                    ),
                  ),
                ]),
                MaxBitrate: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The smoothing max bitrate (in bps) for RIST, RTP, and RTP-FEC streams.',
                    ),
                  ),
                ]),
                MaxLatency: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
                    ),
                  ),
                ]),
                MaxSyncBuffer: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The size of the buffer (in milliseconds) to use to sync incoming source data.',
                    ),
                  ),
                ]),
                MediaStreamSourceConfigurations: v.intersect([
                  ListOfMediaStreamSourceConfigurationRequestSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The media streams that are associated with the source, and the parameters for those associations.',
                    ),
                  ),
                ]),
                MinLatency: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
                    ),
                  ),
                ]),
                Name: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('The name of the source.')),
                ]),
                Protocol: v.intersect([
                  ProtocolSchema,
                  v.pipe(v.any(), v.description('The protocol that is used by the source.')),
                ]),
                SenderControlPort: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The port that the flow uses to send outbound requests to initiate connection with the sender.',
                    ),
                  ),
                ]),
                SenderIpAddress: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The IP address that the flow communicates with to initiate connection with the sender.',
                    ),
                  ),
                ]),
                SourceListenerAddress: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('Source IP or domain name for SRT-caller protocol.'),
                  ),
                ]),
                SourceListenerPort: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('Source port for SRT-caller protocol.')),
                ]),
                StreamId: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
                    ),
                  ),
                ]),
                VpcInterfaceName: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The name of the VPC interface to use for this source.'),
                  ),
                ]),
                WhitelistCidr: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The range of IP addresses that should be allowed to contribute content to your source. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
                    ),
                  ),
                ]),
                GatewayBridgeSource: v.intersect([
                  SetGatewayBridgeSourceRequestSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The source configuration for cloud flows receiving a stream from a bridge.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The settings for the source of the flow.'),
          ),
        ),
        sourceFailoverConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                FailoverMode: v.intersect([
                  FailoverModeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The type of failover you choose for this flow. MERGE combines the source streams into a single stream, allowing graceful recovery from any single-source loss. FAILOVER allows switching between different streams.',
                    ),
                  ),
                ]),
                RecoveryWindow: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('Search window time to look for dash-7 packets')),
                ]),
                SourcePriority: v.intersect([
                  SourcePrioritySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
                    ),
                  ),
                ]),
                State: v.intersect([StateSchema, v.any()]),
              }),
            ),
            v.description('The settings for source failover.'),
          ),
        ),
        sources: v.optional(v.pipe(v.array(SetSourceRequestSchema), v.description(''))),
        vpcInterfaces: v.optional(
          v.pipe(
            v.array(VpcInterfaceRequestSchema),
            v.description('The VPC interfaces you want on the flow.'),
          ),
        ),
        maintenance: v.optional(
          v.pipe(
            v.partial(
              v.object({
                MaintenanceDay: v.intersect([
                  MaintenanceDaySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A day of a week when the maintenance will happen. Use Monday/Tuesday/Wednesday/Thursday/Friday/Saturday/Sunday.',
                    ),
                  ),
                ]),
                MaintenanceStartHour: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'UTC time when the maintenance will happen. Use 24-hour HH:MM format. Minutes must be 00. Example: 13:00. The default value is 02:00.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Create maintenance setting for a flow'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/gateways',
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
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
    '/v1/gateways',
    sValidator(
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
    sValidator(
      'json',
      v.object({
        egressCidrBlocks: v.pipe(
          v.array(StringSchema),
          v.description(
            'The range of IP addresses that are allowed to contribute content or initiate output requests for flows communicating with this gateway. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the gateway. This name can not be modified after the gateway is created.',
          ),
        ),
        networks: v.pipe(
          v.array(GatewayNetworkSchema),
          v.description('The list of networks that you want to add.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bridges/:bridgeArn',
    sValidator('param', v.object({ bridgeArn: v.string() })),
    sValidator(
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
  .put(
    '/v1/bridges/:bridgeArn',
    sValidator('param', v.object({ bridgeArn: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.partial(
        v.object({
          egressGatewayBridge: v.pipe(
            v.partial(
              v.object({
                MaxBitrate: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('Update an existing egress-type bridge.')),
                ]),
              }),
            ),
            v.description(''),
          ),
          ingressGatewayBridge: v.pipe(
            v.partial(
              v.object({
                MaxBitrate: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('The maximum expected bitrate (in bps).')),
                ]),
                MaxOutputs: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('The maximum number of expected outputs.')),
                ]),
              }),
            ),
            v.description(''),
          ),
          sourceFailoverConfig: v.pipe(
            v.partial(
              v.object({
                FailoverMode: v.intersect([
                  FailoverModeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The type of failover you choose for this flow. MERGE combines the source streams into a single stream, allowing graceful recovery from any single-source loss. FAILOVER allows switching between different streams.',
                    ),
                  ),
                ]),
                RecoveryWindow: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('Recovery window time to look for dash-7 packets')),
                ]),
                SourcePriority: v.intersect([
                  SourcePrioritySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
                    ),
                  ),
                ]),
                State: v.intersect([StateSchema, v.any()]),
              }),
            ),
            v.description('The settings for source failover.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/bridges/:bridgeArn',
    sValidator('param', v.object({ bridgeArn: v.string() })),
    sValidator(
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
  .get(
    '/v1/flows/:flowArn',
    sValidator('param', v.object({ flowArn: v.string() })),
    sValidator(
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
  .put(
    '/v1/flows/:flowArn',
    sValidator('param', v.object({ flowArn: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.partial(
        v.object({
          sourceFailoverConfig: v.pipe(
            v.partial(
              v.object({
                FailoverMode: v.intersect([
                  FailoverModeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The type of failover you choose for this flow. MERGE combines the source streams into a single stream, allowing graceful recovery from any single-source loss. FAILOVER allows switching between different streams.',
                    ),
                  ),
                ]),
                RecoveryWindow: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('Recovery window time to look for dash-7 packets')),
                ]),
                SourcePriority: v.intersect([
                  SourcePrioritySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
                    ),
                  ),
                ]),
                State: v.intersect([StateSchema, v.any()]),
              }),
            ),
            v.description('The settings for source failover.'),
          ),
          maintenance: v.pipe(
            v.partial(
              v.object({
                MaintenanceDay: v.intersect([
                  MaintenanceDaySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A day of a week when the maintenance will happen. use Monday/Tuesday/Wednesday/Thursday/Friday/Saturday/Sunday.',
                    ),
                  ),
                ]),
                MaintenanceScheduledDate: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A scheduled date in ISO UTC format when the maintenance will happen. Use YYYY-MM-DD format. Example: 2021-01-30.',
                    ),
                  ),
                ]),
                MaintenanceStartHour: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'UTC time when the maintenance will happen. Use 24-hour HH:MM format. Minutes must be 00. Example: 13:00. The default value is 02:00.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Update maintenance setting for a flow'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/flows/:flowArn',
    sValidator('param', v.object({ flowArn: v.string() })),
    sValidator(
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
  .get(
    '/v1/gateways/:gatewayArn',
    sValidator('param', v.object({ gatewayArn: v.string() })),
    sValidator(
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
  .delete(
    '/v1/gateways/:gatewayArn',
    sValidator('param', v.object({ gatewayArn: v.string() })),
    sValidator(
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
  .get(
    '/v1/gateway-instances/:gatewayInstanceArn',
    sValidator('param', v.object({ gatewayInstanceArn: v.string() })),
    sValidator(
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
  .put(
    '/v1/gateway-instances/:gatewayInstanceArn',
    sValidator('param', v.object({ gatewayInstanceArn: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.partial(
        v.object({
          bridgePlacement: v.pipe(
            v.picklist(['AVAILABLE', 'LOCKED']),
            v.description(
              'The availability of the instance to host new bridges. The bridgePlacement property can be LOCKED or AVAILABLE. If it is LOCKED, no new bridges can be deployed to this instance. If it is AVAILABLE, new bridges can be added to this instance.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/gateway-instances/:gatewayInstanceArn',
    sValidator('param', v.object({ gatewayInstanceArn: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          force: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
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
  .get(
    '/v1/offerings/:offeringArn',
    sValidator('param', v.object({ offeringArn: v.string() })),
    sValidator(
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
    '/v1/offerings/:offeringArn',
    sValidator('param', v.object({ offeringArn: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        reservationName: v.pipe(
          v.string(),
          v.description('The name that you want to use for the reservation.'),
        ),
        start: v.pipe(
          v.string(),
          v.description(
            "The date and time that you want the reservation to begin, in Coordinated Universal Time (UTC). You can specify any date and time between 12:00am on the first day of the current month to the current time on today's date, inclusive. Specify the start in a 24-hour notation. Use the following format: YYYY-MM-DDTHH:mm:SSZ, where T and Z are literal characters. For example, to specify 11:30pm on March 5, 2020, enter 2020-03-05T23:30:00Z.",
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reservations/:reservationArn',
    sValidator('param', v.object({ reservationArn: v.string() })),
    sValidator(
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
    '/v1/flows/:flowArn/entitlements',
    sValidator('param', v.object({ flowArn: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        entitlements: v.pipe(
          v.array(GrantEntitlementRequestSchema),
          v.description('The list of entitlements that you want to grant.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/entitlements',
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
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
  .get(
    '/v1/gateway-instances',
    sValidator(
      'query',
      v.partial(
        v.object({
          filterArn: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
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
  .get(
    '/v1/offerings',
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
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
  .get(
    '/v1/reservations',
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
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
  .put(
    '/v1/bridges/:bridgeArn/outputs/:outputName',
    sValidator('param', v.object({ bridgeArn: v.string(), outputName: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.partial(
        v.object({
          networkOutput: v.pipe(
            v.partial(
              v.object({
                IpAddress: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('The network output IP Address.')),
                ]),
                NetworkName: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description("The network output's gateway network name.")),
                ]),
                Port: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('The network output port.')),
                ]),
                Protocol: v.intersect([
                  ProtocolSchema,
                  v.pipe(v.any(), v.description('The network output protocol.')),
                ]),
                Ttl: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('The network output TTL.')),
                ]),
              }),
            ),
            v.description('Update an existing network output.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/bridges/:bridgeArn/outputs/:outputName',
    sValidator('param', v.object({ bridgeArn: v.string(), outputName: v.string() })),
    sValidator(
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
  .put(
    '/v1/bridges/:bridgeArn/sources/:sourceName',
    sValidator('param', v.object({ bridgeArn: v.string(), sourceName: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.partial(
        v.object({
          flowSource: v.pipe(
            v.partial(
              v.object({
                FlowArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ARN of the cloud flow to use as a source of this bridge.'),
                  ),
                ]),
                FlowVpcInterfaceAttachment: v.intersect([
                  VpcInterfaceAttachmentSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The name of the VPC interface attachment to use for this source.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Update the flow source of the bridge.'),
          ),
          networkSource: v.pipe(
            v.partial(
              v.object({
                MulticastIp: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('The network source multicast IP.')),
                ]),
                NetworkName: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description("The network source's gateway network name.")),
                ]),
                Port: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('The network source port.')),
                ]),
                Protocol: v.intersect([
                  ProtocolSchema,
                  v.pipe(v.any(), v.description('The network source protocol.')),
                ]),
              }),
            ),
            v.description('Update the network source of the bridge.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/bridges/:bridgeArn/sources/:sourceName',
    sValidator('param', v.object({ bridgeArn: v.string(), sourceName: v.string() })),
    sValidator(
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
  .put(
    '/v1/flows/:flowArn/mediaStreams/:mediaStreamName',
    sValidator('param', v.object({ flowArn: v.string(), mediaStreamName: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.partial(
        v.object({
          attributes: v.pipe(
            v.partial(
              v.object({
                Fmtp: v.intersect([
                  FmtpRequestSchema,
                  v.pipe(
                    v.any(),
                    v.description('The settings that you want to use to define the media stream.'),
                  ),
                ]),
                Lang: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The audio language, in a format that is recognized by the receiver.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Attributes that are related to the media stream.'),
          ),
          clockRate: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The sample rate (in Hz) for the stream. If the media stream type is video or ancillary data, set this value to 90000. If the media stream type is audio, set this value to either 48000 or 96000.',
            ),
          ),
          description: v.pipe(v.string(), v.description('Description')),
          mediaStreamType: v.pipe(
            v.picklist(['video', 'audio', 'ancillary-data']),
            v.description('The type of media stream.'),
          ),
          videoFormat: v.pipe(v.string(), v.description('The resolution of the video.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/flows/:flowArn/mediaStreams/:mediaStreamName',
    sValidator('param', v.object({ flowArn: v.string(), mediaStreamName: v.string() })),
    sValidator(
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
  .put(
    '/v1/flows/:flowArn/outputs/:outputArn',
    sValidator('param', v.object({ flowArn: v.string(), outputArn: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.partial(
        v.object({
          cidrAllowList: v.pipe(
            v.array(StringSchema),
            v.description(
              'The range of IP addresses that should be allowed to initiate output requests to this flow. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
            ),
          ),
          description: v.pipe(
            v.string(),
            v.description(
              'A description of the output. This description appears only on the AWS Elemental MediaConnect console and will not be seen by the end user.',
            ),
          ),
          destination: v.pipe(
            v.string(),
            v.description('The IP address where you want to send the output.'),
          ),
          encryption: v.pipe(
            v.partial(
              v.object({
                Algorithm: v.intersect([
                  AlgorithmSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The type of algorithm that is used for the encryption (such as aes128, aes192, or aes256).',
                    ),
                  ),
                ]),
                ConstantInitializationVector: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A 128-bit, 16-byte hex value represented by a 32-character string, to be used with the key for encrypting content. This parameter is not valid for static key encryption.',
                    ),
                  ),
                ]),
                DeviceId: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The value of one of the devices that you configured with your digital rights management (DRM) platform key provider. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                    ),
                  ),
                ]),
                KeyType: v.intersect([
                  KeyTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The type of key that is used for the encryption. If no keyType is provided, the service will use the default setting (static-key).',
                    ),
                  ),
                ]),
                Region: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The AWS Region that the API Gateway proxy endpoint was created in. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                    ),
                  ),
                ]),
                ResourceId: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An identifier for the content. The service sends this value to the key server to identify the current endpoint. The resource ID is also known as the content ID. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                    ),
                  ),
                ]),
                RoleArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The ARN of the role that you created during setup (when you set up AWS Elemental MediaConnect as a trusted entity).',
                    ),
                  ),
                ]),
                SecretArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The ARN of the secret that you created in AWS Secrets Manager to store the encryption key. This parameter is required for static key encryption and is not valid for SPEKE encryption.',
                    ),
                  ),
                ]),
                Url: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The URL from the API Gateway proxy that you set up to talk to your key server. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Information about the encryption of the flow.'),
          ),
          maxLatency: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
            ),
          ),
          mediaStreamOutputConfigurations: v.pipe(
            v.array(MediaStreamOutputConfigurationRequestSchema),
            v.description(
              'The media streams that are associated with the output, and the parameters for those associations.',
            ),
          ),
          minLatency: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
            ),
          ),
          port: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The port to use when content is distributed to this output.'),
          ),
          protocol: v.pipe(
            v.picklist([
              'zixi-push',
              'rtp-fec',
              'rtp',
              'zixi-pull',
              'rist',
              'st2110-jpegxs',
              'cdi',
              'srt-listener',
              'srt-caller',
              'fujitsu-qos',
              'udp',
            ]),
            v.description('The protocol to use for the output.'),
          ),
          remoteId: v.pipe(v.string(), v.description('The remote ID for the Zixi-pull stream.')),
          senderControlPort: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The port that the flow uses to send outbound requests to initiate connection with the sender.',
            ),
          ),
          senderIpAddress: v.pipe(
            v.string(),
            v.description(
              'The IP address that the flow communicates with to initiate connection with the sender.',
            ),
          ),
          smoothingLatency: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The smoothing latency in milliseconds for RIST, RTP, and RTP-FEC streams.',
            ),
          ),
          streamId: v.pipe(
            v.string(),
            v.description(
              'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
            ),
          ),
          vpcInterfaceAttachment: v.pipe(
            v.partial(
              v.object({
                VpcInterfaceName: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The name of the VPC interface to use for this resource.'),
                  ),
                ]),
              }),
            ),
            v.description('The settings for attaching a VPC interface to an resource.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/flows/:flowArn/outputs/:outputArn',
    sValidator('param', v.object({ flowArn: v.string(), outputArn: v.string() })),
    sValidator(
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
  .put(
    '/v1/flows/:flowArn/source/:sourceArn',
    sValidator('param', v.object({ flowArn: v.string(), sourceArn: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.partial(
        v.object({
          decryption: v.pipe(
            v.partial(
              v.object({
                Algorithm: v.intersect([
                  AlgorithmSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The type of algorithm that is used for the encryption (such as aes128, aes192, or aes256).',
                    ),
                  ),
                ]),
                ConstantInitializationVector: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A 128-bit, 16-byte hex value represented by a 32-character string, to be used with the key for encrypting content. This parameter is not valid for static key encryption.',
                    ),
                  ),
                ]),
                DeviceId: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The value of one of the devices that you configured with your digital rights management (DRM) platform key provider. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                    ),
                  ),
                ]),
                KeyType: v.intersect([
                  KeyTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The type of key that is used for the encryption. If no keyType is provided, the service will use the default setting (static-key).',
                    ),
                  ),
                ]),
                Region: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The AWS Region that the API Gateway proxy endpoint was created in. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                    ),
                  ),
                ]),
                ResourceId: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An identifier for the content. The service sends this value to the key server to identify the current endpoint. The resource ID is also known as the content ID. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                    ),
                  ),
                ]),
                RoleArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The ARN of the role that you created during setup (when you set up AWS Elemental MediaConnect as a trusted entity).',
                    ),
                  ),
                ]),
                SecretArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The ARN of the secret that you created in AWS Secrets Manager to store the encryption key. This parameter is required for static key encryption and is not valid for SPEKE encryption.',
                    ),
                  ),
                ]),
                Url: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The URL from the API Gateway proxy that you set up to talk to your key server. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Information about the encryption of the flow.'),
          ),
          description: v.pipe(
            v.string(),
            v.description(
              'A description for the source. This value is not used or seen outside of the current AWS Elemental MediaConnect account.',
            ),
          ),
          entitlementArn: v.pipe(
            v.string(),
            v.description(
              "The ARN of the entitlement that allows you to subscribe to this flow. The entitlement is set by the flow originator, and the ARN is generated as part of the originator's flow.",
            ),
          ),
          ingestPort: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The port that the flow will be listening on for incoming content.'),
          ),
          maxBitrate: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The smoothing max bitrate (in bps) for RIST, RTP, and RTP-FEC streams.'),
          ),
          maxLatency: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
            ),
          ),
          maxSyncBuffer: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The size of the buffer (in milliseconds) to use to sync incoming source data.',
            ),
          ),
          mediaStreamSourceConfigurations: v.pipe(
            v.array(MediaStreamSourceConfigurationRequestSchema),
            v.description(
              'The media streams that are associated with the source, and the parameters for those associations.',
            ),
          ),
          minLatency: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
            ),
          ),
          protocol: v.pipe(
            v.picklist([
              'zixi-push',
              'rtp-fec',
              'rtp',
              'zixi-pull',
              'rist',
              'st2110-jpegxs',
              'cdi',
              'srt-listener',
              'srt-caller',
              'fujitsu-qos',
              'udp',
            ]),
            v.description('The protocol that is used by the source.'),
          ),
          senderControlPort: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The port that the flow uses to send outbound requests to initiate connection with the sender.',
            ),
          ),
          senderIpAddress: v.pipe(
            v.string(),
            v.description(
              'The IP address that the flow communicates with to initiate connection with the sender.',
            ),
          ),
          sourceListenerAddress: v.pipe(
            v.string(),
            v.description('Source IP or domain name for SRT-caller protocol.'),
          ),
          sourceListenerPort: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Source port for SRT-caller protocol.'),
          ),
          streamId: v.pipe(
            v.string(),
            v.description(
              'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
            ),
          ),
          vpcInterfaceName: v.pipe(
            v.string(),
            v.description('The name of the VPC interface to use for this source.'),
          ),
          whitelistCidr: v.pipe(
            v.string(),
            v.description(
              'The range of IP addresses that should be allowed to contribute content to your source. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
            ),
          ),
          gatewayBridgeSource: v.pipe(
            v.partial(
              v.object({
                BridgeArn: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('The ARN of the bridge feeding this flow.')),
                ]),
                VpcInterfaceAttachment: v.intersect([
                  VpcInterfaceAttachmentSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The name of the VPC interface attachment to use for this bridge source.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The source configuration for cloud flows receiving a stream from a bridge.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/flows/:flowArn/source/:sourceArn',
    sValidator('param', v.object({ flowArn: v.string(), sourceArn: v.string() })),
    sValidator(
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
  .delete(
    '/v1/flows/:flowArn/vpcInterfaces/:vpcInterfaceName',
    sValidator('param', v.object({ flowArn: v.string(), vpcInterfaceName: v.string() })),
    sValidator(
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
  .put(
    '/v1/flows/:flowArn/entitlements/:entitlementArn',
    sValidator('param', v.object({ entitlementArn: v.string(), flowArn: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.partial(
        v.object({
          description: v.pipe(
            v.string(),
            v.description(
              'A description of the entitlement. This description appears only on the AWS Elemental MediaConnect console and will not be seen by the subscriber or end user.',
            ),
          ),
          encryption: v.pipe(
            v.partial(
              v.object({
                Algorithm: v.intersect([
                  AlgorithmSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The type of algorithm that is used for the encryption (such as aes128, aes192, or aes256).',
                    ),
                  ),
                ]),
                ConstantInitializationVector: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A 128-bit, 16-byte hex value represented by a 32-character string, to be used with the key for encrypting content. This parameter is not valid for static key encryption.',
                    ),
                  ),
                ]),
                DeviceId: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The value of one of the devices that you configured with your digital rights management (DRM) platform key provider. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                    ),
                  ),
                ]),
                KeyType: v.intersect([
                  KeyTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The type of key that is used for the encryption. If no keyType is provided, the service will use the default setting (static-key).',
                    ),
                  ),
                ]),
                Region: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The AWS Region that the API Gateway proxy endpoint was created in. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                    ),
                  ),
                ]),
                ResourceId: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An identifier for the content. The service sends this value to the key server to identify the current endpoint. The resource ID is also known as the content ID. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                    ),
                  ),
                ]),
                RoleArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The ARN of the role that you created during setup (when you set up AWS Elemental MediaConnect as a trusted entity).',
                    ),
                  ),
                ]),
                SecretArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The ARN of the secret that you created in AWS Secrets Manager to store the encryption key. This parameter is required for static key encryption and is not valid for SPEKE encryption.',
                    ),
                  ),
                ]),
                Url: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The URL from the API Gateway proxy that you set up to talk to your key server. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Information about the encryption of the flow.'),
          ),
          entitlementStatus: v.pipe(
            v.picklist(['ENABLED', 'DISABLED']),
            v.description(
              'An indication of whether you want to enable the entitlement to allow access, or disable it to stop streaming content to the subscriber’s flow temporarily. If you don’t specify the entitlementStatus field in your request, MediaConnect leaves the value unchanged.',
            ),
          ),
          subscribers: v.pipe(
            v.array(StringSchema),
            v.description(
              'The AWS account IDs that you want to share your content with. The receiving accounts (subscribers) will be allowed to create their own flow using your content as the source.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/flows/:flowArn/entitlements/:entitlementArn',
    sValidator('param', v.object({ entitlementArn: v.string(), flowArn: v.string() })),
    sValidator(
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
    '/v1/flows/start/:flowArn',
    sValidator('param', v.object({ flowArn: v.string() })),
    sValidator(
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
    '/v1/flows/stop/:flowArn',
    sValidator('param', v.object({ flowArn: v.string() })),
    sValidator(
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
  .put(
    '/v1/bridges/:bridgeArn/state',
    sValidator('param', v.object({ bridgeArn: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        desiredState: v.pipe(v.picklist(['ACTIVE', 'STANDBY', 'DELETED']), v.description('')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
