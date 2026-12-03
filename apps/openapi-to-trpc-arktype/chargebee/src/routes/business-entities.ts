import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BusinessEntitySchema, BusinessEntityTransferSchema } from '../components'

const t = initTRPC.create()

export const businessEntitiesRouter = t.router({
  getBusinessEntitiesBusinessEntityId: t.procedure
    .input(type({ 'business-entity-id': 'string' }))
    .output(
      type({
        business_entity: BusinessEntitySchema.describe(
          'Resource object representing `business_entity`\n.\n',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessEntitiesBusinessEntityId: t.procedure
    .input(type({ 'business-entity-id': 'string' }))
    .output(
      type({
        business_entity: BusinessEntitySchema.describe(
          'Resource object representing `business_entity`\n.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessEntities: t.procedure
    .input(
      type({
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        'include_deleted?': 'boolean',
        'name?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_present?': "'true' | 'false'",
        }),
      }),
    )
    .output(
      type({
        list: type(
          type({
            business_entity: BusinessEntitySchema.describe(
              'Resource object representing business_entity',
            ),
          }),
        ).array(),
        'next_offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessEntities: t.procedure
    .output(
      type({
        business_entity: BusinessEntitySchema.describe(
          'Resource object representing `business_entity`\n.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessEntitiesTransfers: t.procedure
    .input(
      type({
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        'resource_type?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
        'resource_id?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
        'active_resource_id?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
        'created_at?': type({
          'after?': type('string').and(/^\d{10}$/),
          'before?': type('string').and(/^\d{10}$/),
          'on?': type('string').and(/^\d{10}$/),
          'between?': type('string').and(/^\[\d{10},\d{10}\]$/),
        }),
        'sort_by?': type({ 'asc?': "'created_at'", 'desc?': "'created_at'", '+': 'delete' }),
      }),
    )
    .output(
      type({
        list: type(
          type({
            business_entity_transfer: BusinessEntityTransferSchema.describe(
              'Resource object representing business_entity_transfer',
            ),
          }),
        ).array(),
        'next_offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessEntitiesTransfers: t.procedure
    .output(
      type({
        business_entity_transfer: BusinessEntityTransferSchema.describe(
          'Resource object representing `business_entity_transfer`\n.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
