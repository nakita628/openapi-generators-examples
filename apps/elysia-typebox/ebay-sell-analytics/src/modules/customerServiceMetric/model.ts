import { t, type UnwrapSchema } from 'elysia'

export const CustomerServiceMetricModel = {
  getCustomerServiceMetricParams: t.Object({
    customer_service_metric_type: t.String(),
    evaluation_type: t.String(),
  }),
  getCustomerServiceMetricQuery: t.Object({ evaluation_marketplace_id: t.String() }),
} as const

export type CustomerServiceMetricModel = {
  [k in keyof typeof CustomerServiceMetricModel]: UnwrapSchema<
    (typeof CustomerServiceMetricModel)[k]
  >
}
