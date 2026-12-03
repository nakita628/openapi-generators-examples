import { t, type UnwrapSchema } from 'elysia'

export const ApplicationsModel = {
  LinkApplicationParams: t.Object({
    provider: t.UnionEnum(['messenger', 'viber_service_msg', 'whatsapp'], { default: undefined }),
    external_id: t.String(),
  }),
  LinkApplicationBody: t.Object({
    application: t.String({
      example: 'applicationId',
      description:
        'There is just one application allowed per an account. The application type must be type "messages". For more information please see [Application API Spec](https://developer.nexmo.com/api/application.v2)',
    }),
  }),
  LinkApplicationResponse403: t.Object({
    detail: t.Optional(
      t.String({
        example: 'Cannot link application',
        description: 'The application does not exist or the application type is not "messages"',
      }),
    ),
    title: t.Optional(t.String({ example: 'Forbidden' })),
    type: t.Optional(t.String({ example: 'https://www.nexmo.com/messages/Errors#Forbidden' })),
  }),
  LinkApplicationResponse409: t.Object({
    detail: t.Optional(
      t.String({
        example: 'Unable to link application',
        description:
          'The account reached limit of maximum number of linked applications. (The only one application is allowed per an account)',
      }),
    ),
    title: t.Optional(t.String({ example: 'Application conflict' })),
    type: t.Optional(t.String({ example: 'https://www.nexmo.com/messages/Errors#Conflict' })),
  }),
  UnliWithoutApplicationnkApplicationParams: t.Object({
    provider: t.UnionEnum(['messenger', 'viber_service_msg', 'whatsapp'], { default: undefined }),
    external_id: t.String(),
    application_id: t.String(),
  }),
  UnliWithoutApplicationnkApplicationResponse403: t.Object({
    detail: t.Optional(t.String({ example: 'Cannot unlink application' })),
    title: t.Optional(t.String({ example: 'Forbidden' })),
    type: t.Optional(t.String({ example: 'https://www.nexmo.com/messages/Errors#Forbidden' })),
  }),
  UnliWithoutApplicationnkApplicationResponse409: t.Object({
    detail: t.Optional(
      t.String({
        example: 'Unable to unlink application',
        description: "The application is not linked or doesn't exist.",
      }),
    ),
    title: t.Optional(t.String({ example: 'Application conflict' })),
    type: t.Optional(t.String({ example: 'https://www.nexmo.com/messages/Errors#Conflict' })),
  }),
} as const

export type ApplicationsModel = {
  [k in keyof typeof ApplicationsModel]: UnwrapSchema<(typeof ApplicationsModel)[k]>
}
