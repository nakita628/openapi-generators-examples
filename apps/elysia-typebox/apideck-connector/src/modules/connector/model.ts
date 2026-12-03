import { t, type UnwrapSchema } from 'elysia'
import { ApisFilterSchema, ConnectorsFilterSchema } from '../../components/schemas'

export const ConnectorModel = {
  apisAllQuery: t.Object({
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 20 })),
    filter: t.Optional(ApisFilterSchema),
  }),
  apisAllHeaders: t.Object({ 'x-apideck-app-id': t.String() }),
  apisOneParams: t.Object({ id: t.String() }),
  apisOneHeaders: t.Object({ 'x-apideck-app-id': t.String() }),
  apiResourcesOneParams: t.Object({ id: t.String(), resource_id: t.String() }),
  apiResourcesOneHeaders: t.Object({ 'x-apideck-app-id': t.String() }),
  apiResourceCoverageOneParams: t.Object({ id: t.String(), resource_id: t.String() }),
  apiResourceCoverageOneHeaders: t.Object({ 'x-apideck-app-id': t.String() }),
  connectorsAllQuery: t.Object({
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 20 })),
    filter: t.Optional(ConnectorsFilterSchema),
  }),
  connectorsAllHeaders: t.Object({ 'x-apideck-app-id': t.String() }),
  connectorsOneParams: t.Object({ id: t.String() }),
  connectorsOneHeaders: t.Object({ 'x-apideck-app-id': t.String() }),
  connectorDocsOneParams: t.Object({ id: t.String(), doc_id: t.String() }),
  connectorDocsOneHeaders: t.Object({ 'x-apideck-app-id': t.String() }),
  connectorResourcesOneParams: t.Object({ id: t.String(), resource_id: t.String() }),
  connectorResourcesOneQuery: t.Object({
    unified_api: t.Optional(
      t.UnionEnum(
        [
          'accounting',
          'ats',
          'calendar',
          'crm',
          'csp',
          'customer-support',
          'ecommerce',
          'email',
          'email-marketing',
          'expense-management',
          'file-storage',
          'form',
          'hris',
          'lead',
          'payroll',
          'pos',
          'procurement',
          'project-management',
          'script',
          'sms',
          'spreadsheet',
          'team-messaging',
          'issue-tracking',
          'time-registration',
          'transactional-email',
          'vault',
        ],
        { example: 'crm', description: 'Name of Apideck Unified API', default: undefined },
      ),
    ),
  }),
  connectorResourcesOneHeaders: t.Object({ 'x-apideck-app-id': t.String() }),
} as const

export type ConnectorModel = {
  [k in keyof typeof ConnectorModel]: UnwrapSchema<(typeof ConnectorModel)[k]>
}
