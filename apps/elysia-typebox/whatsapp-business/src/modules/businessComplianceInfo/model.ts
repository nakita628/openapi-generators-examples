import { t, type UnwrapSchema } from 'elysia'
import { BusinessComplianceInfoSchema } from '../../components/schemas'

export const BusinessComplianceInfoModel = {
  getBusinessComplianceInfoParams: t.Object({
    Version: t.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
    'Phone-Number-ID': t.String({ pattern: '^[0-9]+$' }),
  }),
  getBusinessComplianceInfoQuery: t.Object({ fields: t.Optional(t.String()) }),
  getBusinessComplianceInfoHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
  }),
  getBusinessComplianceInfoResponse200: t.Object({
    data: t.Optional(t.Array(BusinessComplianceInfoSchema)),
  }),
  updateBusinessComplianceInfoParams: t.Object({
    Version: t.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
    'Phone-Number-ID': t.String({ pattern: '^[0-9]+$' }),
  }),
  updateBusinessComplianceInfoHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
  }),
  updateBusinessComplianceInfoResponse200: t.Object({
    success: t.Boolean({
      example: true,
      description: 'Indicates whether the compliance information was successfully updated',
    }),
  }),
} as const

export type BusinessComplianceInfoModel = {
  [k in keyof typeof BusinessComplianceInfoModel]: UnwrapSchema<
    (typeof BusinessComplianceInfoModel)[k]
  >
}
