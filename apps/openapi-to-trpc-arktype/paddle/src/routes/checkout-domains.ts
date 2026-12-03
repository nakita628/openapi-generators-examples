import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CheckoutDomainApprovalStatusQuerySchema,
  CheckoutDomainPaymentMethodSchema,
  CheckoutDomainSchema,
  MetaSchema,
  PaginatedMetaSchema,
} from '../components'

const t = initTRPC.create()

export const checkoutDomainsRouter = t.router({
  getCheckoutDomains: t.procedure
    .input(
      type({
        'id?': 'string[]',
        'after?': 'string',
        'per_page?': 'number.integer <= 200',
        'domain?': 'string',
        'order_by?': 'string',
        'status?': type(CheckoutDomainApprovalStatusQuerySchema).array(),
      }),
    )
    .output(type({ data: type(CheckoutDomainSchema).array(), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCheckoutDomainsDomainId: t.procedure
    .input(type({ domain_id: 'string' }))
    .output(type({ data: CheckoutDomainSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCheckoutDomainsDomainId: t.procedure.input(type({ domain_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCheckoutDomainsDomainIdVerifyPaymentMethod: t.procedure
    .input(type({ domain_id: 'string', payment_method: CheckoutDomainPaymentMethodSchema }))
    .output(type({ data: CheckoutDomainSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
