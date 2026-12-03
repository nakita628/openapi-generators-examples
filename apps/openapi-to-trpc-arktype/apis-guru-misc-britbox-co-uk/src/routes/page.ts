import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PageSchema } from '../components'

const t = initTRPC.create()

export const pageRouter = t.router({
  getPage: t.procedure
    .input(
      type({
        path: 'string',
        'list_page_size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'list_page_size_large?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'max_list_prefetch?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 15',
        'item_detail_expand?': "'all' | 'children' | 'ancestors'",
        'item_detail_select_season?': "'first' | 'latest'",
        'text_entry_format?': "'markdown' | 'html'",
        'max_rating?': 'string',
        'device?': 'string',
        'sub?': 'string',
        'segments?': 'string[]',
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .output(PageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
