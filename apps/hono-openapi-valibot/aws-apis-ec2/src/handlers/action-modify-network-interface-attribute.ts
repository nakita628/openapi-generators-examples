import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  StringSchema,
  SecurityGroupIdSchema,
  NetworkInterfaceAttachmentIdSchema,
} from '../components'

export const actionModifyNetworkInterfaceAttributeHandler = new Hono()
  .get(
    '/#Action=ModifyNetworkInterfaceAttribute',
    describeRoute({
      operationId: 'GET_ModifyNetworkInterfaceAttribute',
      description:
        'Modifies the specified network interface attribute. You can specify only one attribute at a time. You can use this action to attach and detach security groups from an existing EC2 instance.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      v.object({
        Attachment: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AttachmentId: v.intersect([
                  NetworkInterfaceAttachmentIdSchema,
                  v.pipe(v.any(), v.description('The ID of the network interface attachment.')),
                ]),
                DeleteOnTermination: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'Indicates whether the network interface is deleted when the instance is terminated.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Describes an attachment change.'),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Value: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The attribute value. The value is case-sensitive.'),
                  ),
                ]),
              }),
            ),
            v.description('Describes a value for a resource attribute that is a String.'),
          ),
        ),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        SecurityGroupId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([SecurityGroupIdSchema, v.any()])),
          ),
        ),
        NetworkInterfaceId: v.string(),
        SourceDestCheck: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Value: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Describes a value for a resource attribute that is a Boolean value.'),
          ),
        ),
        EnaSrdSpecification: v.optional(
          v.pipe(
            v.partial(
              v.object({
                EnaSrdEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'Indicates whether ENA Express is enabled for the network interface.',
                    ),
                  ),
                ]),
                EnaSrdUdpSpecification: v.intersect([
                  v.pipe(
                    v.partial(
                      v.object({
                        EnaSrdUdpEnabled: v.intersect([
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              'Indicates whether UDP traffic uses ENA Express. To specify this setting, you must first enable ENA Express.',
                            ),
                          ),
                        ]),
                      }),
                    ),
                    v.description(
                      'ENA Express is compatible with both TCP and UDP transport protocols. When it’s enabled, TCP traffic automatically uses it. However, some UDP-based applications are designed to handle network packets that are out of order, without a need for retransmission, such as live video broadcasting or other near-real-time applications. For UDP traffic, you can specify whether to use ENA Express, based on your application environment needs.',
                    ),
                  ),
                  v.pipe(v.any(), v.description('Configures ENA Express for UDP network traffic.')),
                ]),
              }),
            ),
            v.description(
              '<p>ENA Express uses Amazon Web Services Scalable Reliable Datagram (SRD) technology to increase the maximum bandwidth used per stream and minimize tail latency of network traffic between EC2 instances. With ENA Express, you can communicate between two EC2 instances in the same subnet within the same account, or in different accounts. Both sending and receiving instances must have ENA Express enabled.</p> <p>To improve the reliability of network packet delivery, ENA Express reorders network packets on the receiving end by default. However, some UDP-based applications are designed to handle network packets that are out of order to reduce the overhead for packet delivery at the network layer. When ENA Express is enabled, you can specify whether UDP network traffic uses it.</p>',
            ),
          ),
        ),
        Action: v.literal('ModifyNetworkInterfaceAttribute'),
        Version: v.literal('2016-11-15'),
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
    '/#Action=ModifyNetworkInterfaceAttribute',
    describeRoute({
      operationId: 'POST_ModifyNetworkInterfaceAttribute',
      description:
        'Modifies the specified network interface attribute. You can specify only one attribute at a time. You can use this action to attach and detach security groups from an existing EC2 instance.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('ModifyNetworkInterfaceAttribute'),
        Version: v.literal('2016-11-15'),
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
