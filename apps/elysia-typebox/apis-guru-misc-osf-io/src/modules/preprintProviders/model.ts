import { t, type UnwrapSchema } from 'elysia'

export const PreprintProvidersModel = {
  preprint_provider_detailParams: t.Object({ preprint_provider_id: t.String() }),
  preprint_provider_licenses_listParams: t.Object({ preprint_provider_id: t.String() }),
  preprint_providers_preprints_listParams: t.Object({ preprint_provider_id: t.String() }),
  preprint_provider_taxonomies_listParams: t.Object({ preprint_provider_id: t.String() }),
} as const

export type PreprintProvidersModel = {
  [k in keyof typeof PreprintProvidersModel]: UnwrapSchema<(typeof PreprintProvidersModel)[k]>
}
