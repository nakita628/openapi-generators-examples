import { t, type UnwrapSchema } from 'elysia'
import { FeaturesTypesFeatureSchema } from '../../components/schemas'

export const FeaturesModel = {
  featuresGetFeaturesQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  featuresGetFeaturesResponse200: t.Object({ features: t.Array(FeaturesTypesFeatureSchema) }),
  featuresResetFeaturesQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  featuresResetFeaturesResponse200: t.Object({ features: t.Array(FeaturesTypesFeatureSchema) }),
} as const

export type FeaturesModel = {
  [k in keyof typeof FeaturesModel]: UnwrapSchema<(typeof FeaturesModel)[k]>
}
