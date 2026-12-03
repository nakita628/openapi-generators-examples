import { t, type UnwrapSchema } from 'elysia'

export const TermsOfServiceUserStatusesModel = {
  get_terms_of_service_user_statusesQuery: t.Object({
    tos_id: t.String(),
    user_id: t.Optional(t.String()),
  }),
  post_terms_of_service_user_statusesBody: t.Object({
    tos: t.Object(
      {
        type: t.Literal('terms_of_service', {
          example: 'terms_of_service',
          description: 'The type of object.',
        }),
        id: t.String({ example: '1232132', description: 'The ID of terms of service.' }),
      },
      { description: 'The terms of service to set the status for.' },
    ),
    user: t.Object(
      {
        type: t.Literal('user', { example: 'user', description: 'The type of object.' }),
        id: t.String({ example: '3423423', description: 'The ID of user.' }),
      },
      { description: 'The user to set the status for.' },
    ),
    is_accepted: t.Boolean({
      example: true,
      description: 'Whether the user has accepted the terms.',
    }),
  }),
  put_terms_of_service_user_statuses_idParams: t.Object({
    terms_of_service_user_status_id: t.String(),
  }),
  put_terms_of_service_user_statuses_idBody: t.Object({
    is_accepted: t.Boolean({
      example: true,
      description: 'Whether the user has accepted the terms.',
    }),
  }),
} as const

export type TermsOfServiceUserStatusesModel = {
  [k in keyof typeof TermsOfServiceUserStatusesModel]: UnwrapSchema<
    (typeof TermsOfServiceUserStatusesModel)[k]
  >
}
