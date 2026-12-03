import { t, type UnwrapSchema } from 'elysia'
import { PaginationSchema, UserReferenceSchema } from '../../components/schemas'

export const LicenseAllocationsModel = {
  listLicenseAllocationsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listLicenseAllocationsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listLicenseAllocationsResponse200: t.Intersect([
    t.Object({
      license_allocations: t.Optional(
        t.Array(
          t.Object({
            user: UserReferenceSchema,
            license: t.Unknown(),
            allocated_at: t.Date({
              description: 'Indicates the date and time the License was allocated to the User',
            }),
          }),
        ),
      ),
    }),
    PaginationSchema,
  ]),
  listLicenseAllocationsResponse401: t.Unknown(),
  listLicenseAllocationsResponse403: t.Unknown(),
  listLicenseAllocationsResponse404: t.Unknown(),
} as const

export type LicenseAllocationsModel = {
  [k in keyof typeof LicenseAllocationsModel]: UnwrapSchema<(typeof LicenseAllocationsModel)[k]>
}
