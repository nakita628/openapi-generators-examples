import { t, type UnwrapSchema } from 'elysia'
import { OCSMetaSchema } from '../../components/schemas'

export const OcsModel = {
  configSetConfigParams: t.Object({ key: t.String() }),
  configSetConfigHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  configSetConfigBody: t.Object({
    value: t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Boolean()], {
      description: 'Its new value: a number for a setting with a range, true or false for a toggle',
    }),
  }),
  configSetConfigResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        key: t.String(),
        value: t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Boolean()]),
      }),
    }),
  }),
  configSetConfigResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  configSetConfigResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
} as const

export type OcsModel = { [k in keyof typeof OcsModel]: UnwrapSchema<(typeof OcsModel)[k]> }
