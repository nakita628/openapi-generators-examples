import { t, type UnwrapSchema } from 'elysia'

export const DbaasSettingsKafkaModel = {
  getDbaasSettingsKafkaResponse200: t.Object({
    settings: t.Optional(
      t.Object({
        kafka: t.Optional(
          t.Object(
            {
              properties: t.Optional(t.Object({})),
              additionalProperties: t.Optional(t.Boolean()),
              type: t.Optional(t.String()),
              title: t.Optional(t.String()),
            },
            { description: 'Kafka broker configuration values' },
          ),
        ),
        'kafka-connect': t.Optional(
          t.Object(
            {
              properties: t.Optional(t.Object({})),
              additionalProperties: t.Optional(t.Boolean()),
              type: t.Optional(t.String()),
              title: t.Optional(t.String()),
            },
            { description: 'Kafka Connect configuration values' },
          ),
        ),
        'kafka-rest': t.Optional(
          t.Object(
            {
              properties: t.Optional(t.Object({})),
              additionalProperties: t.Optional(t.Boolean()),
              type: t.Optional(t.String()),
              title: t.Optional(t.String()),
            },
            { description: 'Kafka REST configuration' },
          ),
        ),
        'schema-registry': t.Optional(
          t.Object(
            {
              properties: t.Optional(t.Object({})),
              additionalProperties: t.Optional(t.Boolean()),
              type: t.Optional(t.String()),
              title: t.Optional(t.String()),
            },
            { description: 'Schema Registry configuration' },
          ),
        ),
      }),
    ),
  }),
} as const

export type DbaasSettingsKafkaModel = {
  [k in keyof typeof DbaasSettingsKafkaModel]: UnwrapSchema<(typeof DbaasSettingsKafkaModel)[k]>
}
