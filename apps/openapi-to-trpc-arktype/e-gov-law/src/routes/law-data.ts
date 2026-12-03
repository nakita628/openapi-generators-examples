import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ElmSchema, LawDataResponseSchema, ResponseFormatSchema } from '../components'

const t = initTRPC.create()

export const lawDataRouter = t.router({
  getLawDataLawIdOrNumOrRevisionId: t.procedure
    .input(
      type({
        law_id_or_num_or_revision_id: 'string',
        'law_full_text_format?': type(ResponseFormatSchema).or('null'),
        'asof?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'elm?': ElmSchema,
        'json_format?': "'full' | 'light' | null",
        'omit_amendment_suppl_provision?': 'boolean',
        'include_attached_file_content?': 'boolean',
        'response_format?': type(ResponseFormatSchema).or('null'),
      }),
    )
    .output(LawDataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
