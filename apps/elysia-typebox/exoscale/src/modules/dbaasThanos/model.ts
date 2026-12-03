import { t, type UnwrapSchema } from 'elysia'
import { JsonSchemaThanosSchema } from '../../components/schemas'

export const DbaasThanosModel = {
  startDbaasThanosMaintenanceParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  revealDbaasThanosUserPasswordParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
    username: t.String({ minLength: 1, maxLength: 64 }),
  }),
  getDbaasServiceThanosParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  updateDbaasServiceThanosParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  updateDbaasServiceThanosBody: t.Object({
    maintenance: t.Optional(
      t.Object(
        {
          dow: t.UnionEnum(
            ['saturday', 'tuesday', 'never', 'wednesday', 'sunday', 'friday', 'monday', 'thursday'],
            { description: 'Day of week for installing updates', default: undefined },
          ),
          time: t.String({
            minLength: 8,
            maxLength: 8,
            description: 'Time for installing updates, UTC',
          }),
        },
        { description: 'Automatic maintenance settings' },
      ),
    ),
    plan: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'Subscription plan' })),
    'termination-protection': t.Optional(
      t.Boolean({ description: 'Service is protected against termination and powering off' }),
    ),
    'ip-filter': t.Optional(
      t.Array(t.String(), { description: 'Allowed CIDR address blocks for incoming connections' }),
    ),
    'thanos-settings': t.Optional(JsonSchemaThanosSchema),
  }),
  createDbaasServiceThanosParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  createDbaasServiceThanosBody: t.Object({
    maintenance: t.Optional(
      t.Object(
        {
          dow: t.UnionEnum(
            ['saturday', 'tuesday', 'never', 'wednesday', 'sunday', 'friday', 'monday', 'thursday'],
            { description: 'Day of week for installing updates', default: undefined },
          ),
          time: t.String({
            minLength: 8,
            maxLength: 8,
            description: 'Time for installing updates, UTC',
          }),
        },
        { description: 'Automatic maintenance settings' },
      ),
    ),
    plan: t.String({ minLength: 1, maxLength: 128, description: 'Subscription plan' }),
    'termination-protection': t.Optional(
      t.Boolean({ description: 'Service is protected against termination and powering off' }),
    ),
    'ip-filter': t.Optional(
      t.Array(t.String(), { description: 'Allowed CIDR address blocks for incoming connections' }),
    ),
    'thanos-settings': t.Optional(JsonSchemaThanosSchema),
  }),
  deleteDbaasServiceThanosParams: t.Object({ name: t.String() }),
} as const

export type DbaasThanosModel = {
  [k in keyof typeof DbaasThanosModel]: UnwrapSchema<(typeof DbaasThanosModel)[k]>
}
