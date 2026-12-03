import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NitroSchema } from '../components'

const t = initTRPC.create()

export const itemsRouter = t.router({
  getItems: t.procedure
    .input(
      type({
        'sort?': "'pid'",
        'sort_direction?': "'descending'",
        'mixin?': type("'contributions' | 'images' | 'offset' | 'play_event'").array(),
        'authority?': 'string',
        'id?': 'string[]',
        'id_type?': 'string',
        'item_type?': type("'chapter' | 'highlight' | 'music' | 'speech' | 'other'").array(),
        'page?': 'number.integer >= 1',
        'page_size?': 'number.integer <= 300',
        'partner_id?': type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
        'partner_pid?': type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
        'people?': 'string',
        'pid?': type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
        'programme?': type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        'q?': 'string',
        'segment_event?': 'string',
      }),
    )
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
