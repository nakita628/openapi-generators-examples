import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        Attachment: z
          .object({
            AttachmentId: z
              .intersection(
                NetworkInterfaceAttachmentIdSchema,
                z.any().meta({ description: 'The ID of the network interface attachment.' }),
              )
              .exactOptional(),
            DeleteOnTermination: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'Indicates whether the network interface is deleted when the instance is terminated.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes an attachment change.' })
          .exactOptional(),
        Description: z
          .object({
            Value: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The attribute value. The value is case-sensitive.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a value for a resource attribute that is a String.' })
          .exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        SecurityGroupId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(SecurityGroupIdSchema, z.any())),
          )
          .exactOptional(),
        NetworkInterfaceId: z.string(),
        SourceDestCheck: z
          .object({
            Value: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Describes a value for a resource attribute that is a Boolean value.',
          })
          .exactOptional(),
        EnaSrdSpecification: z
          .object({
            EnaSrdEnabled: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'Indicates whether ENA Express is enabled for the network interface.',
                  }),
              )
              .exactOptional(),
            EnaSrdUdpSpecification: z
              .intersection(
                z
                  .object({
                    EnaSrdUdpEnabled: z
                      .intersection(
                        z.stringbool(),
                        z
                          .any()
                          .meta({
                            description:
                              'Indicates whether UDP traffic uses ENA Express. To specify this setting, you must first enable ENA Express.',
                          }),
                      )
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'ENA Express is compatible with both TCP and UDP transport protocols. When it’s enabled, TCP traffic automatically uses it. However, some UDP-based applications are designed to handle network packets that are out of order, without a need for retransmission, such as live video broadcasting or other near-real-time applications. For UDP traffic, you can specify whether to use ENA Express, based on your application environment needs.',
                  }),
                z.any().meta({ description: 'Configures ENA Express for UDP network traffic.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>ENA Express uses Amazon Web Services Scalable Reliable Datagram (SRD) technology to increase the maximum bandwidth used per stream and minimize tail latency of network traffic between EC2 instances. With ENA Express, you can communicate between two EC2 instances in the same subnet within the same account, or in different accounts. Both sending and receiving instances must have ENA Express enabled.</p> <p>To improve the reliability of network packet delivery, ENA Express reorders network packets on the receiving end by default. However, some UDP-based applications are designed to handle network packets that are out of order to reduce the overhead for packet delivery at the network layer. When ENA Express is enabled, you can specify whether UDP network traffic uses it.</p>',
          })
          .exactOptional(),
        Action: z.literal('ModifyNetworkInterfaceAttribute'),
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
    '/#Action=ModifyNetworkInterfaceAttribute',
    describeRoute({
      operationId: 'POST_ModifyNetworkInterfaceAttribute',
      description:
        'Modifies the specified network interface attribute. You can specify only one attribute at a time. You can use this action to attach and detach security groups from an existing EC2 instance.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('ModifyNetworkInterfaceAttribute'),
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
