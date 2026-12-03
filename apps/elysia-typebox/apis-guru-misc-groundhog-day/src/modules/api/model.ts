import { t, type UnwrapSchema } from 'elysia'
import { GroundhogSchema, PredictionSchema } from '../../components/schemas'

export const ApiModel = {
  rootResponse200: t.Object({
    _links: t.Optional(
      t.Object({
        groundhog: t.Optional(t.Object({ href: t.String() })),
        groundhogs: t.Optional(t.Object({ href: t.String() })),
        predictions: t.Optional(t.Object({ href: t.String() })),
        self: t.Optional(t.Object({ href: t.String() })),
        spec: t.Optional(t.Object({ href: t.String() })),
      }),
    ),
    message: t.String(),
  }),
  groundhogsQuery: t.Object({
    country: t.Optional(t.String({ example: 'Canada or USA' })),
    isGroundhog: t.Optional(t.UnionEnum(['1', '0', 'true', 'false'], { default: undefined })),
  }),
  groundhogsResponse200: t.Object({ groundhogs: t.Optional(t.Array(GroundhogSchema)) }),
  groundhogParams: t.Object({ slug: t.String() }),
  groundhogResponse200: t.Object({ groundhog: t.Optional(GroundhogSchema) }),
  groundhogResponse400: t.Object({
    error: t.Optional(
      t.Object({
        message: t.String(),
        status: t.Integer({ maximum: 9007199254740991 }),
        timestamp: t.String(),
      }),
    ),
  }),
  predictionsQuery: t.Object({
    year: t.Optional(t.Integer({ minimum: 1886, maximum: 9007199254740991 })),
  }),
  predictionsResponse200: t.Object({ predictions: t.Optional(t.Array(PredictionSchema)) }),
  predictionsResponse400: t.Object({
    error: t.Optional(
      t.Object({
        message: t.String(),
        status: t.Integer({ maximum: 9007199254740991 }),
        timestamp: t.String(),
      }),
    ),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
