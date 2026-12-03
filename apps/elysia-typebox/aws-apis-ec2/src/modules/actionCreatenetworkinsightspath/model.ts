import { t, type UnwrapSchema } from 'elysia'
import {
  IpAddressSchema,
  RequestFilterPortRangeSchema,
  TagSpecificationSchema,
} from '../../components/schemas'

export const ActionCreatenetworkinsightspathModel = {
  GET_CreateNetworkInsightsPathQuery: t.Object({
    SourceIp: t.Optional(
      t.String({ pattern: '^([0-9]{1,3}.){3}[0-9]{1,3}$', minLength: 0, maxLength: 15 }),
    ),
    DestinationIp: t.Optional(
      t.String({ pattern: '^([0-9]{1,3}.){3}[0-9]{1,3}$', minLength: 0, maxLength: 15 }),
    ),
    Source: t.String(),
    Destination: t.Optional(t.String()),
    Protocol: t.UnionEnum(['tcp', 'udp'], { default: undefined }),
    DestinationPort: t.Optional(t.Integer({ minimum: 0, maximum: 65535 })),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    ClientToken: t.String(),
    FilterAtSource: t.Optional(
      t.ObjectString(
        {
          SourceAddress: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
          SourcePortRange: t.Optional(t.Intersect([RequestFilterPortRangeSchema, t.Unknown()])),
          DestinationAddress: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
          DestinationPortRange: t.Optional(
            t.Intersect([RequestFilterPortRangeSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'Describes a set of filters for a path analysis. Use path filters to scope the analysis when there can be multiple resulting paths.',
        },
      ),
    ),
    FilterAtDestination: t.Optional(
      t.ObjectString(
        {
          SourceAddress: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
          SourcePortRange: t.Optional(t.Intersect([RequestFilterPortRangeSchema, t.Unknown()])),
          DestinationAddress: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
          DestinationPortRange: t.Optional(
            t.Intersect([RequestFilterPortRangeSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'Describes a set of filters for a path analysis. Use path filters to scope the analysis when there can be multiple resulting paths.',
        },
      ),
    ),
    Action: t.Literal('CreateNetworkInsightsPath'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateNetworkInsightsPathHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateNetworkInsightsPathQuery: t.Object({
    Action: t.Literal('CreateNetworkInsightsPath'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateNetworkInsightsPathHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatenetworkinsightspathModel = {
  [k in keyof typeof ActionCreatenetworkinsightspathModel]: UnwrapSchema<
    (typeof ActionCreatenetworkinsightspathModel)[k]
  >
}
