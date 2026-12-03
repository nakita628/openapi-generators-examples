import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CustomFieldConfigSchema } from '../components'

const t = initTRPC.create()

export const customFieldConfigsRouter = t.router({
  getCustomFieldConfigsRetrieve: t.procedure
    .input(
      type({
        entity_type:
          "'customer' | 'subscription' | 'plan' | 'addon' | 'invoice' | 'credit_note' | 'item_family' | 'plan_item' | 'addon_item' | 'charge_item' | 'plan_price' | 'addon_price' | 'charge_price' | 'coupon' | 'quote'",
        api_name: type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      }),
    )
    .output(
      type({
        custom_field_config: CustomFieldConfigSchema.describe(
          'Resource object representing custom_field_config.\n',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomFieldConfigs: t.procedure
    .input(
      type({
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        'entity_type?':
          "'customer' | 'subscription' | 'plan' | 'addon' | 'invoice' | 'credit_note' | 'item_family' | 'plan_item' | 'addon_item' | 'charge_item' | 'plan_price' | 'addon_price' | 'charge_price' | 'coupon' | 'quote'",
      }),
    )
    .output(
      type({
        list: type(
          type({
            custom_field_config: CustomFieldConfigSchema.describe(
              'Resource object representing custom_field_config',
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
})
