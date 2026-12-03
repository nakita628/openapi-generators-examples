import { t, type UnwrapSchema } from 'elysia'
import { StatSchema } from '../../components/schemas'

export const RestMethodFlickrPhotosLicensesGetinfoModel = {
  getLicenseByIDQuery: t.Object({ api_key: t.String() }),
  getLicenseByIDResponse200: t.Object({
    licenses: t.Optional(
      t.Object({
        license: t.Optional(
          t.Array(
            t.Object({
              id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              name: t.Optional(t.String()),
              url: t.Optional(t.String()),
            }),
          ),
        ),
      }),
    ),
    stat: t.Optional(StatSchema),
  }),
} as const

export type RestMethodFlickrPhotosLicensesGetinfoModel = {
  [k in keyof typeof RestMethodFlickrPhotosLicensesGetinfoModel]: UnwrapSchema<
    (typeof RestMethodFlickrPhotosLicensesGetinfoModel)[k]
  >
}
