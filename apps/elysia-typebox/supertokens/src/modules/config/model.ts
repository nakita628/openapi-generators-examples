import { t, type UnwrapSchema } from 'elysia'
import { StatusOKSchema } from '../../components/schemas'

export const ConfigModel = {
  getConfigQuery: t.Object({ pid: t.Optional(t.String({ example: 21307 })) }),
  getConfigHeaders: t.Object({
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  getConfigResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      path: t.Optional(t.String({ example: '/usr/lib/supertokens/config.yaml' })),
    }),
    t.Object({ status: t.Optional(t.Literal('NOT_ALLOWED')) }),
  ]),
} as const

export type ConfigModel = { [k in keyof typeof ConfigModel]: UnwrapSchema<(typeof ConfigModel)[k]> }
