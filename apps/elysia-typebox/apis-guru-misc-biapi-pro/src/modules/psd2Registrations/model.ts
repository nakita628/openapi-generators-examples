import { t, type UnwrapSchema } from 'elysia'
import { Psd2RegistrationSchema, Psd2RegistrationLogSchema } from '../../components/schemas'

export const Psd2RegistrationsModel = {
  getPsd2RegistrationsQuery: t.Object({ expand: t.Optional(t.String()) }),
  getPsd2RegistrationsResponse200: t.Object({
    psd2registrations: t.Array(Psd2RegistrationSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  getPsd2RegistrationsById_psd2RegistrationParams: t.Object({
    'id_psd2-registration': t.Integer({ maximum: 9007199254740991 }),
  }),
  getPsd2RegistrationsById_psd2RegistrationQuery: t.Object({ expand: t.Optional(t.String()) }),
  getPsd2RegistrationsById_psd2registrationLogsParams: t.Object({
    id_psd2registration: t.Integer({ maximum: 9007199254740991 }),
  }),
  getPsd2RegistrationsById_psd2registrationLogsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    min_date: t.Optional(t.Date()),
    max_date: t.Optional(t.Date()),
    expand: t.Optional(t.String()),
  }),
  getPsd2RegistrationsById_psd2registrationLogsResponse200: t.Object({
    psd2registrationlogs: t.Array(Psd2RegistrationLogSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
} as const

export type Psd2RegistrationsModel = {
  [k in keyof typeof Psd2RegistrationsModel]: UnwrapSchema<(typeof Psd2RegistrationsModel)[k]>
}
