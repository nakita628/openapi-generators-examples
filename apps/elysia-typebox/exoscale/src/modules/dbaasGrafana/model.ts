import { t, type UnwrapSchema } from 'elysia'
import {
  DbaasServiceNameSchema,
  DbaasUserPasswordSchema,
  JsonSchemaGrafanaSchema,
} from '../../components/schemas'

export const DbaasGrafanaModel = {
  startDbaasGrafanaMaintenanceParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  revealDbaasGrafanaUserPasswordParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
    username: t.String({ minLength: 1, maxLength: 64 }),
  }),
  resetDbaasGrafanaUserPasswordParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
    username: t.String({ minLength: 1, maxLength: 64 }),
  }),
  resetDbaasGrafanaUserPasswordBody: t.Object({ password: t.Optional(DbaasUserPasswordSchema) }),
  getDbaasServiceGrafanaParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  updateDbaasServiceGrafanaParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  updateDbaasServiceGrafanaBody: t.Object({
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
    'grafana-settings': t.Optional(JsonSchemaGrafanaSchema),
    'ip-filter': t.Optional(
      t.Array(t.String(), { description: 'Allowed CIDR address blocks for incoming connections' }),
    ),
  }),
  createDbaasServiceGrafanaParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  createDbaasServiceGrafanaBody: t.Object({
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
    'fork-from-service': t.Optional(DbaasServiceNameSchema),
    'grafana-settings': t.Optional(JsonSchemaGrafanaSchema),
    'ip-filter': t.Optional(
      t.Array(t.String(), { description: 'Allowed CIDR address blocks for incoming connections' }),
    ),
  }),
  deleteDbaasServiceGrafanaParams: t.Object({ name: t.String() }),
} as const

export type DbaasGrafanaModel = {
  [k in keyof typeof DbaasGrafanaModel]: UnwrapSchema<(typeof DbaasGrafanaModel)[k]>
}
