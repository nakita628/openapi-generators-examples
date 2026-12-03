import { t, type UnwrapSchema } from 'elysia'

export const RegistrationModel = {
  getRegistrationQuery: t.Object({ Code: t.String({ example: 'HFIHA' }) }),
  getRegistrationResponse200: t.Union([
    t.Object({ Message: t.Optional(t.String({ example: 'Contacter Antoine Dupond' })) }),
    t.Object({ url: t.Optional(t.String({ example: 'https://www.google.com' })) }),
  ]),
  postRegistrationBody: t.Object({
    Code: t.Optional(t.String({ example: 'OJFOA' })),
    Secret: t.Optional(t.String({ example: 123456 })),
  }),
  postRegistrationResponse201: t.Object({
    Private: t.Optional(
      t.Object({
        FolderId: t.Optional(t.String({ example: 'POJFA987EA' })),
        SpaceId: t.Optional(t.String({ example: 'P1234' })),
      }),
    ),
  }),
} as const

export type RegistrationModel = {
  [k in keyof typeof RegistrationModel]: UnwrapSchema<(typeof RegistrationModel)[k]>
}
