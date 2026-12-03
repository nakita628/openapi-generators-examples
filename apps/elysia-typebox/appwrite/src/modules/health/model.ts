import { t, type UnwrapSchema } from 'elysia'

export const HealthModel = {
  healthGetCertificateQuery: t.Object({ domain: t.Optional(t.String()) }),
  healthGetQueueBuildsQuery: t.Object({
    threshold: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 5000 }),
    ),
  }),
  healthGetQueueCertificatesQuery: t.Object({
    threshold: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 5000 }),
    ),
  }),
  healthGetQueueDatabasesQuery: t.Object({
    name: t.Optional(t.String({ default: 'database_db_main' })),
    threshold: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 5000 }),
    ),
  }),
  healthGetQueueDeletesQuery: t.Object({
    threshold: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 5000 }),
    ),
  }),
  healthGetFailedJobsParams: t.Object({
    name: t.UnionEnum(
      [
        'v1-database',
        'v1-deletes',
        'v1-audits',
        'v1-mails',
        'v1-functions',
        'v1-stats-resources',
        'v1-stats-usage',
        'v1-webhooks',
        'v1-certificates',
        'v1-builds',
        'v1-messaging',
        'v1-migrations',
      ],
      { default: undefined },
    ),
  }),
  healthGetFailedJobsQuery: t.Object({
    threshold: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 5000 }),
    ),
  }),
  healthGetQueueFunctionsQuery: t.Object({
    threshold: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 5000 }),
    ),
  }),
  healthGetQueueLogsQuery: t.Object({
    threshold: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 5000 }),
    ),
  }),
  healthGetQueueMailsQuery: t.Object({
    threshold: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 5000 }),
    ),
  }),
  healthGetQueueMessagingQuery: t.Object({
    threshold: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 5000 }),
    ),
  }),
  healthGetQueueMigrationsQuery: t.Object({
    threshold: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 5000 }),
    ),
  }),
  healthGetQueueStatsResourcesQuery: t.Object({
    threshold: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 5000 }),
    ),
  }),
  healthGetQueueUsageQuery: t.Object({
    threshold: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 5000 }),
    ),
  }),
  healthGetQueueWebhooksQuery: t.Object({
    threshold: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 5000 }),
    ),
  }),
} as const

export type HealthModel = { [k in keyof typeof HealthModel]: UnwrapSchema<(typeof HealthModel)[k]> }
