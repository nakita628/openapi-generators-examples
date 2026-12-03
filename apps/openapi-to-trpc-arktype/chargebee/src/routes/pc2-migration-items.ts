import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { Pc2MigrationApplicableItemSchema, Pc2MigrationItemSchema } from '../components'

const t = initTRPC.create()

export const pc2MigrationItemsRouter = t.router({
  getPc2MigrationItemsPc2MigrationItemId: t.procedure
    .input(type({ 'pc2-migration-item-id': 'string' }))
    .output(
      type({
        pc2_migration_item: Pc2MigrationItemSchema.describe(
          'Resource object representing pc2_migration_item',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPc2MigrationItemsPc2MigrationItemId: t.procedure
    .input(type({ 'pc2-migration-item-id': 'string' }))
    .output(
      type({
        pc2_migration_item: Pc2MigrationItemSchema.describe(
          'Resource object representing pc2_migration_item',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPc2MigrationItemsPc2MigrationItemIdDelete: t.procedure
    .input(type({ 'pc2-migration-item-id': 'string' }))
    .output(type({ is_deleted: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPc2MigrationItems: t.procedure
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
        pc2_migration_item_family: type({
          'pc2_migration_id?': type({
            'is?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'is_not?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'starts_with?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }).describe('pc2_migration reference key'),
        }).describe('Parameters for pc2_migration_item_family'),
      }),
    )
    .output(
      type({
        list: type(
          type({
            pc2_migration_item: Pc2MigrationItemSchema.describe(
              'Resource object representing pc2_migration_item',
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
  postPc2MigrationItems: t.procedure
    .output(
      type({
        pc2_migration_item: Pc2MigrationItemSchema.describe(
          'Resource object representing pc2_migration_item',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPc2MigrationItemsApplicableItems: t.procedure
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
        is_recurring: type({ 'is?': "'true' | 'false'" }),
      }),
    )
    .output(
      type({
        list: type(
          type({
            pc2_migration_applicable_item: Pc2MigrationApplicableItemSchema.describe(
              'Resource object representing pc2_migration_applicable_item',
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
