import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'Attachment?': type({
          'AttachmentId?': type(NetworkInterfaceAttachmentIdSchema).and(
            type('unknown').describe('The ID of the network interface attachment.'),
          ),
          'DeleteOnTermination?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe(
              'Indicates whether the network interface is deleted when the instance is terminated.',
            ),
          ),
        }).describe('Describes an attachment change.'),
        'Description?': type({
          'Value?': type(StringSchema).and(
            type('unknown').describe('The attribute value. The value is case-sensitive.'),
          ),
        }).describe('Describes a value for a resource attribute that is a String.'),
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'SecurityGroupId?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(SecurityGroupIdSchema).and('unknown')).array(),
        ),
        NetworkInterfaceId: 'string',
        'SourceDestCheck?': type({
          'Value?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe(
              'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
            ),
          ),
        }).describe('Describes a value for a resource attribute that is a Boolean value.'),
        'EnaSrdSpecification?': type({
          'EnaSrdEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe(
              'Indicates whether ENA Express is enabled for the network interface.',
            ),
          ),
          'EnaSrdUdpSpecification?': type(
            type({
              'EnaSrdUdpEnabled?': type(
                type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                  /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
              ).and(
                type('unknown').describe(
                  'Indicates whether UDP traffic uses ENA Express. To specify this setting, you must first enable ENA Express.',
                ),
              ),
            }).describe(
              'ENA Express is compatible with both TCP and UDP transport protocols. When it’s enabled, TCP traffic automatically uses it. However, some UDP-based applications are designed to handle network packets that are out of order, without a need for retransmission, such as live video broadcasting or other near-real-time applications. For UDP traffic, you can specify whether to use ENA Express, based on your application environment needs.',
            ),
          ).and(type('unknown').describe('Configures ENA Express for UDP network traffic.')),
        }).describe(
          '<p>ENA Express uses Amazon Web Services Scalable Reliable Datagram (SRD) technology to increase the maximum bandwidth used per stream and minimize tail latency of network traffic between EC2 instances. With ENA Express, you can communicate between two EC2 instances in the same subnet within the same account, or in different accounts. Both sending and receiving instances must have ENA Express enabled.</p> <p>To improve the reliability of network packet delivery, ENA Express reorders network packets on the receiving end by default. However, some UDP-based applications are designed to handle network packets that are out of order to reduce the overhead for packet delivery at the network layer. When ENA Express is enabled, you can specify whether UDP network traffic uses it.</p>',
        ),
        Action: "'ModifyNetworkInterfaceAttribute'",
        Version: "'2016-11-15'",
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
    '/#Action=ModifyNetworkInterfaceAttribute',
    describeRoute({
      operationId: 'POST_ModifyNetworkInterfaceAttribute',
      description:
        'Modifies the specified network interface attribute. You can specify only one attribute at a time. You can use this action to attach and detach security groups from an existing EC2 instance.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      type({ Action: "'ModifyNetworkInterfaceAttribute'", Version: "'2016-11-15'" }),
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
