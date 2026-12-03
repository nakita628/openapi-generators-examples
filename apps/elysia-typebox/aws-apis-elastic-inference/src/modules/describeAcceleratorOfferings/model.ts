import { t, type UnwrapSchema } from 'elysia'
import { AcceleratorTypeNameSchema } from '../../components/schemas'

export const DescribeAcceleratorOfferingsModel = {
  DescribeAcceleratorOfferingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeAcceleratorOfferingsBody: t.Object({
    locationType: t.UnionEnum(['region', 'availability-zone', 'availability-zone-id'], {
      description:
        ' The location type that you want to describe accelerator type offerings for. It can assume the following values: region: will return the accelerator type offering at the regional level. availability-zone: will return the accelerator type offering at the availability zone level. availability-zone-id: will return the accelerator type offering at the availability zone level returning the availability zone id. ',
      default: undefined,
    }),
    acceleratorTypes: t.Optional(
      t.Array(AcceleratorTypeNameSchema, {
        minItems: 0,
        maxItems: 100,
        description: ' The list of accelerator types to describe. ',
      }),
    ),
  }),
} as const

export type DescribeAcceleratorOfferingsModel = {
  [k in keyof typeof DescribeAcceleratorOfferingsModel]: UnwrapSchema<
    (typeof DescribeAcceleratorOfferingsModel)[k]
  >
}
