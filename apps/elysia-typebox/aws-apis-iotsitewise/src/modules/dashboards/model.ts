import { t, type UnwrapSchema } from 'elysia'
import { TagValueSchema } from '../../components/schemas'

export const DashboardsModel = {
  CreateDashboardHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDashboardBody: t.Object({
    projectId: t.String({
      pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
      minLength: 36,
      maxLength: 36,
      description: 'The ID of the project in which to create the dashboard.',
    }),
    dashboardName: t.String({
      pattern: '[^\\u0000-\\u001F\\u007F]+',
      minLength: 1,
      maxLength: 256,
      description: 'A friendly name for the dashboard.',
    }),
    dashboardDescription: t.Optional(
      t.String({
        pattern: '[^\\u0000-\\u001F\\u007F]+',
        minLength: 1,
        maxLength: 2048,
        description: 'A description for the dashboard.',
      }),
    ),
    dashboardDefinition: t.String({
      pattern: '.+',
      minLength: 0,
      maxLength: 204800,
      description:
        'The dashboard definition specified in a JSON literal. For detailed information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/create-dashboards-using-aws-cli.html">Creating dashboards (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
    }),
    clientToken: t.Optional(
      t.String({
        pattern: '\\S{36,64}',
        minLength: 36,
        maxLength: 64,
        description:
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description:
          'A list of key-value pairs that contain metadata for the dashboard. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
      }),
    ),
  }),
  DescribeDashboardParams: t.Object({
    dashboardId: t.String({
      pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  DescribeDashboardHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDashboardParams: t.Object({
    dashboardId: t.String({
      pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  UpdateDashboardHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDashboardBody: t.Object({
    dashboardName: t.String({
      pattern: '[^\\u0000-\\u001F\\u007F]+',
      minLength: 1,
      maxLength: 256,
      description: 'A new friendly name for the dashboard.',
    }),
    dashboardDescription: t.Optional(
      t.String({
        pattern: '[^\\u0000-\\u001F\\u007F]+',
        minLength: 1,
        maxLength: 2048,
        description: 'A new description for the dashboard.',
      }),
    ),
    dashboardDefinition: t.String({
      pattern: '.+',
      minLength: 0,
      maxLength: 204800,
      description:
        'The new dashboard definition, as specified in a JSON literal. For detailed information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/create-dashboards-using-aws-cli.html">Creating dashboards (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
    }),
    clientToken: t.Optional(
      t.String({
        pattern: '\\S{36,64}',
        minLength: 36,
        maxLength: 64,
        description:
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
      }),
    ),
  }),
  DeleteDashboardParams: t.Object({
    dashboardId: t.String({
      pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  DeleteDashboardQuery: t.Object({
    clientToken: t.Optional(t.String({ pattern: '\\S{36,64}', minLength: 36, maxLength: 64 })),
  }),
  DeleteDashboardHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type DashboardsModel = {
  [k in keyof typeof DashboardsModel]: UnwrapSchema<(typeof DashboardsModel)[k]>
}
