import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LinksSchema, PersonSchema, ResourceLinkSchema } from '../components'

const t = initTRPC.create()

export const peopleRouter = t.router({
  getPeople: t.procedure
    .input(
      type({
        'ids[]?': type('string.uuid[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 100',
        'q?': 'string',
        'sort?': type("'created_at' | 'first_name' | 'last_name' | 'updated_at'").array(),
      }),
    )
    .output(type({ 'data?': type(PersonSchema).array(), 'links?': LinksSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeopleId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': PersonSchema, 'links?': ResourceLinkSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
