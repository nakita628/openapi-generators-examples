import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const CallsEndModel = {
  calls_endHeaders: t.Object({ token: t.String() }),
  calls_endBody: t.Object({
    duration: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Call duration in seconds' }),
    ),
    id: t.String({
      description:
        '`id` returned when registering the call using the [`calls.add`](/methods/calls.add) method.',
    }),
  }),
  calls_endResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  calls_endResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type CallsEndModel = {
  [k in keyof typeof CallsEndModel]: UnwrapSchema<(typeof CallsEndModel)[k]>
}
