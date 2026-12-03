import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AddonReferenceSchema, AddonSchema, PaginationSchema } from '../components'

const t = initTRPC.create()

export const addonsRouter = t.router({
  getAddons: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'boolean',
        'include[]?': "'services'",
        'service_ids[]?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'filter?': "'full_page_addon' | 'incident_show_addon'",
      }),
    )
    .output(type(PaginationSchema).and(type({ addons: type(AddonReferenceSchema).array() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAddons: t.procedure
    .input(type({ addon: AddonSchema }))
    .output(type({ addon: AddonReferenceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAddonsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ addon: AddonSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAddonsId: t.procedure
    .input(type({ id: 'string', addon: AddonSchema }))
    .output(type({ addon: AddonSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAddonsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
