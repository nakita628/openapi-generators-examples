import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CategoryCdSchema,
  LawNumEraSchema,
  LawNumTypeSchema,
  LawTypeSchema,
  LawsResponseSchema,
  MissionSchema,
  RepealStatusSchema,
  ResponseFormatSchema,
} from '../components'

const t = initTRPC.create()

export const lawsRouter = t.router({
  getLaws: t.procedure
    .input(
      type({
        'law_id?': 'string',
        'law_num?': 'string',
        'law_num_era?': LawNumEraSchema,
        'law_num_num?': 'string',
        'law_num_type?': LawNumTypeSchema,
        'law_num_year?': 'number.integer',
        'law_title?': 'string',
        'law_title_kana?': 'string',
        'law_type?': type(LawTypeSchema).array(),
        'amendment_law_id?': 'string',
        'asof?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'category_cd?': type(CategoryCdSchema).array(),
        'mission?': type(MissionSchema).array(),
        'omit_current_revision_info?': 'boolean',
        'promulgation_date_from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'promulgation_date_to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'repeal_status?': type(RepealStatusSchema).array(),
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'order?': 'string',
        'response_format?': type(ResponseFormatSchema).or('null'),
      }),
    )
    .output(LawsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
