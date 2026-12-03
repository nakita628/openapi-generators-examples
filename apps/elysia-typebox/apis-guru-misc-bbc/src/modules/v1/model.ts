import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  Get_Raw_brandParams: t.Object({ pid: t.String() }),
  GetRawBrandFranchisesParams: t.Object({ pid: t.String() }),
  Get_Raw_episodeParams: t.Object({ pid: t.String() }),
  Get_Raw_ancestorsParams: t.Object({ pid: t.String() }),
  Get_Raw_formatsParams: t.Object({ pid: t.String() }),
  Get_Raw_genre_groupsParams: t.Object({ pid: t.String() }),
  Get_Raw_imageParams: t.Object({ pid: t.String() }),
  Get_Raw_masterbrandParams: t.Object({ mbid: t.String() }),
  Get_Raw_promotionParams: t.Object({ pid: t.String() }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
