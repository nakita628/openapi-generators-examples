import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CategoryCdSchema,
  KeywordResponseSchema,
  LawNumEraSchema,
  LawNumTypeSchema,
  LawTypeSchema,
  ResponseFormatSchema,
} from '../components'

const t = initTRPC.create()

export const keywordRouter = t.router({
  getKeyword: t.procedure
    .input(
      type({
        keyword: 'string',
        'law_num?': 'string',
        'law_num_era?': LawNumEraSchema,
        'law_num_num?': 'string',
        'law_num_type?': LawNumTypeSchema,
        'law_num_year?': 'number.integer',
        'law_type?': type(LawTypeSchema).array(),
        'asof?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'category_cd?': type(CategoryCdSchema).array(),
        'promulgation_date_from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'promulgation_date_to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'order?': 'string',
        'response_format?': type(ResponseFormatSchema).or('null'),
        'sentences_limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sentence_text_size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'highlight_tag?': 'string',
      }),
    )
    .output(KeywordResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
