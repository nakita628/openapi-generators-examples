import { t, type UnwrapSchema } from 'elysia'

export const EmployersModel = {
  GetEmployersHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PostEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetEmployerSummariesHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetEmployersWithTagParams: t.Object({ TagId: t.String() }),
  GetEmployersWithTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetAllEmployerTagsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetEmployersByEffectiveDateParams: t.Object({ EffectiveDate: t.Date() }),
  GetEmployersByEffectiveDateHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetEmployerSummariesByEffectiveDateParams: t.Object({ EffectiveDate: t.Date() }),
  GetEmployerSummariesByEffectiveDateHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
} as const

export type EmployersModel = {
  [k in keyof typeof EmployersModel]: UnwrapSchema<(typeof EmployersModel)[k]>
}
