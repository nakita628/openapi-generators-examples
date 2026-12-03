import { t, type UnwrapSchema } from 'elysia'
import {
  BooleanSchema,
  EnaSrdUdpSpecificationSchema,
  NetworkInterfaceAttachmentIdSchema,
  StringSchema,
} from '../../components/schemas'

export const ActionModifynetworkinterfaceattributeModel = {
  GET_ModifyNetworkInterfaceAttributeQuery: t.Object({
    Attachment: t.Optional(
      t.ObjectString(
        {
          AttachmentId: t.Optional(t.Intersect([NetworkInterfaceAttachmentIdSchema, t.Unknown()])),
          DeleteOnTermination: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        },
        { description: 'Describes an attachment change.' },
      ),
    ),
    Description: t.Optional(
      t.ObjectString(
        { Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
        { description: 'Describes a value for a resource attribute that is a String.' },
      ),
    ),
    DryRun: t.Optional(t.Boolean()),
    SecurityGroupId: t.Optional(t.Array(t.String())),
    NetworkInterfaceId: t.String(),
    SourceDestCheck: t.Optional(
      t.ObjectString(
        { Value: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
        { description: 'Describes a value for a resource attribute that is a Boolean value.' },
      ),
    ),
    EnaSrdSpecification: t.Optional(
      t.ObjectString(
        {
          EnaSrdEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          EnaSrdUdpSpecification: t.Optional(
            t.Intersect([EnaSrdUdpSpecificationSchema, t.Unknown()]),
          ),
        },
        {
          description:
            '<p>ENA Express uses Amazon Web Services Scalable Reliable Datagram (SRD) technology to increase the maximum bandwidth used per stream and minimize tail latency of network traffic between EC2 instances. With ENA Express, you can communicate between two EC2 instances in the same subnet within the same account, or in different accounts. Both sending and receiving instances must have ENA Express enabled.</p> <p>To improve the reliability of network packet delivery, ENA Express reorders network packets on the receiving end by default. However, some UDP-based applications are designed to handle network packets that are out of order to reduce the overhead for packet delivery at the network layer. When ENA Express is enabled, you can specify whether UDP network traffic uses it.</p>',
        },
      ),
    ),
    Action: t.Literal('ModifyNetworkInterfaceAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyNetworkInterfaceAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyNetworkInterfaceAttributeQuery: t.Object({
    Action: t.Literal('ModifyNetworkInterfaceAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyNetworkInterfaceAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifynetworkinterfaceattributeModel = {
  [k in keyof typeof ActionModifynetworkinterfaceattributeModel]: UnwrapSchema<
    (typeof ActionModifynetworkinterfaceattributeModel)[k]
  >
}
