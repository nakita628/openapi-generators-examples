import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const CallsParticipantsRemoveModel = {
  calls_participants_removeHeaders: t.Object({ token: t.String() }),
  calls_participants_removeBody: t.Object({
    id: t.String({ description: '`id` returned by the [`calls.add`](/methods/calls.add) method.' }),
    users: t.String({
      description:
        'The list of users to remove as participants in the Call. [Read more on how to specify users here](/apis/calls#users).',
    }),
  }),
  calls_participants_removeResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  calls_participants_removeResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type CallsParticipantsRemoveModel = {
  [k in keyof typeof CallsParticipantsRemoveModel]: UnwrapSchema<
    (typeof CallsParticipantsRemoveModel)[k]
  >
}
