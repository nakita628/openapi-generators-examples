import { t, type UnwrapSchema } from 'elysia'

export const OrganizationModel = {
  getOrganizationQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getOrganizationSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postOrganizationSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postOrganizationSearchBody: t.Object({
    name: t.Optional(t.String({ description: 'Organization name' })),
    government: t.Optional(t.BooleanString({ description: 'Whether it should be a government' })),
    intergovernmentalOrganization: t.Optional(
      t.BooleanString({ description: 'Whether it should be an intergovernmental organization' }),
    ),
    researchOrganization: t.Optional(
      t.BooleanString({ description: 'Whether it should be a research organization' }),
    ),
    sportOrganization: t.Optional(
      t.BooleanString({ description: 'Whether it should be a sport organization' }),
    ),
    medicalOrganization: t.Optional(
      t.BooleanString({ description: 'Whether it should be a medical organization' }),
    ),
    militaryOrganization: t.Optional(
      t.BooleanString({ description: 'Whether it should be a military organization' }),
    ),
    militaryUnit: t.Optional(
      t.BooleanString({ description: 'Whether it should be a military unit' }),
    ),
    governmentAgency: t.Optional(
      t.BooleanString({ description: 'Whether it should be a government agency' }),
    ),
    lawEnforcementAgency: t.Optional(
      t.BooleanString({ description: 'Whether it should be a law enforcement agency' }),
    ),
    prisonOrPenalColony: t.Optional(
      t.BooleanString({ description: 'Whether it should be a prison or penal colony' }),
    ),
    mirror: t.Optional(
      t.BooleanString({ description: 'Whether this organization should be from mirror universe' }),
    ),
    alternateReality: t.Optional(
      t.BooleanString({
        description: 'Whether this organization should be from alternate reality',
      }),
    ),
  }),
} as const

export type OrganizationModel = {
  [k in keyof typeof OrganizationModel]: UnwrapSchema<(typeof OrganizationModel)[k]>
}
