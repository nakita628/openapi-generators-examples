import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CorporateActionsRespSchema,
  DataQualitySchema,
  RegionSchema,
  SortSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1CorporateActions: t.procedure
    .input(
      type({
        'symbols?': 'string',
        'cusips?': 'string',
        'types?': 'string',
        'region?': RegionSchema,
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'ids?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'data_quality?': DataQualitySchema,
        'page_token?': 'string',
        'sort?': type(SortSchema).and('string'),
      }),
    )
    .output(CorporateActionsRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
