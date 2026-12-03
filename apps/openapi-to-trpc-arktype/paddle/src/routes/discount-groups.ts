import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DiscountGroupCreateSchema,
  DiscountGroupSchema,
  MetaSchema,
  PaginatedMetaSchema,
  StatusSchema,
} from '../components'

const t = initTRPC.create()

export const discountGroupsRouter = t.router({
  getDiscountGroups: t.procedure
    .input(
      type({
        'id?': 'string[]',
        'after?': 'string',
        'per_page?': 'number.integer <= 200',
        'order_by?': 'string',
      }),
    )
    .output(type({ data: type(DiscountGroupSchema).array(), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDiscountGroups: t.procedure
    .input(DiscountGroupCreateSchema)
    .output(type({ data: DiscountGroupSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscountGroupsDiscountGroupId: t.procedure
    .input(type({ discount_group_id: type('string').and(/^dsg_[a-z\d]{26}$/) }))
    .output(type({ data: DiscountGroupSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDiscountGroupsDiscountGroupId: t.procedure
    .input(
      type({
        discount_group_id: type('string').and(/^dsg_[a-z\d]{26}$/),
        'status?': StatusSchema,
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe(
            'Name of this discount group, typically something short and memorable for categorization. Not shown to customers.',
          ),
      }),
    )
    .output(type({ data: DiscountGroupSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
