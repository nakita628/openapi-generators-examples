import { t, type UnwrapSchema } from 'elysia'
import { SosBucketUsageSchema } from '../../components/schemas'

export const SosBucketsUsageModel = {
  listSosBucketsUsageResponse200: t.Object({
    'sos-buckets-usage': t.Optional(t.Array(SosBucketUsageSchema)),
  }),
} as const

export type SosBucketsUsageModel = {
  [k in keyof typeof SosBucketsUsageModel]: UnwrapSchema<(typeof SosBucketsUsageModel)[k]>
}
