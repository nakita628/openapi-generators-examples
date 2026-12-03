import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OrganizationDetailSchema } from '../components'

const t = initTRPC.create()

export const organizationDetailsRouter = t.router({
  getOrganizationDetails: t.procedure
    .input(
      type({
        'limit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ).describe('The number of resources to be returned.'),
        'offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            "Determines your position in the list for pagination. To ensure that the next page is retrieved correctly, always set 'offset' to the value of 'next_offset' obtained in the previous iteration of the API call.",
          ),
        'business_entity_id?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }).describe(
          'The unique ID of the [business entity](/docs/api?prod_cat_ver=2#mbe) of this subscription. This is always the same as the [business entity](/docs/api/subscriptions?prod_cat_ver=2#subscription_customer_id) of the customer.  \nThe ID of the business entity created for the site. For Product Catalog 1.0, all the site data is tied to this business entity.  \n**Note**\n\n[Multiple Business Entities](/docs/api?prod_cat_ver=2#mbe) is a feature available only on Product Catalog 2.0.\n',
        ),
      }),
    )
    .output(
      type({
        list: type(
          type({
            organization_detail: OrganizationDetailSchema.describe(
              'Resource object representing organization_detail',
            ),
          }),
        ).array(),
        'next_offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationDetails: t.procedure
    .output(
      type({
        organization_detail: OrganizationDetailSchema.describe(
          'Resource object representing organization_detail',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationDetailsOrganizationDetailId: t.procedure
    .input(type({ 'organization-detail-id': 'string' }))
    .output(
      type({
        organization_detail: OrganizationDetailSchema.describe(
          'Resource object representing organization_detail',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
