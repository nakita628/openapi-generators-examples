import { t, type UnwrapSchema } from 'elysia'

export const OrganisationsModel = {
  getOrganisationByIdParams: t.Object({
    organisationId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
} as const

export type OrganisationsModel = {
  [k in keyof typeof OrganisationsModel]: UnwrapSchema<(typeof OrganisationsModel)[k]>
}
