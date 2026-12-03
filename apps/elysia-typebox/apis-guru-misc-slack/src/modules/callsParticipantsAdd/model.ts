import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const CallsParticipantsAddModel = {
  calls_participants_addHeaders: t.Object({ token: t.String() }),
  calls_participants_addBody: t.Object({
    id: t.String({ description: '`id` returned by the [`calls.add`](/methods/calls.add) method.' }),
    users: t.String({
      description:
        'The list of users to add as participants in the Call. [Read more on how to specify users here](/apis/calls#users).',
    }),
  }),
  calls_participants_addResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  calls_participants_addResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type CallsParticipantsAddModel = {
  [k in keyof typeof CallsParticipantsAddModel]: UnwrapSchema<(typeof CallsParticipantsAddModel)[k]>
}
