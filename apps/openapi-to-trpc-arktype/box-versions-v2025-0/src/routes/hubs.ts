import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  HubCreateRequestSchema,
  HubItemOperationSchema,
  HubItemsManageResponseSchema,
  HubSchema,
  HubsSchema,
} from '../components'

const t = initTRPC.create()

export const hubsRouter = t.router({
  getHubs: t.procedure
    .input(
      type({
        'query?': 'string',
        'scope?': 'string',
        'sort?': 'string',
        'direction?': "'ASC' | 'DESC'",
        'marker?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    )
    .output(HubsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHubs: t.procedure
    .input(HubCreateRequestSchema)
    .output(HubSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHubsHubId: t.procedure
    .input(type({ hub_id: 'string' }))
    .output(HubSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putHubsHubId: t.procedure
    .input(
      type({
        hub_id: 'string',
        'title?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Title of the Box Hub. It cannot be empty and should be less than 50 characters.',
          ),
        'description?': type('string').describe('Description of the Box Hub.'),
        'is_ai_enabled?': type('boolean').describe(
          'Indicates if AI features are enabled for the Box Hub.',
        ),
        'is_collaboration_restricted_to_enterprise?': type('boolean').describe(
          'Indicates if collaboration is restricted to the enterprise.',
        ),
        'can_non_owners_invite?': type('boolean').describe(
          'Indicates if non-owners can invite others to the Box Hub.',
        ),
        'can_shared_link_be_created?': type('boolean').describe(
          'Indicates if a shared link can be created for the Box Hub.',
        ),
        'can_public_shared_link_be_created?': type('boolean').describe(
          'Indicates if a public shared link can be created for the Box Hub.',
        ),
        'copy_hub_access?': type("'all' | 'company' | 'none'").describe(
          'Specifies who is allowed to copy the Box Hub.\n\n* `all` - Any user with access to the Hub can copy it.\n* `company` - Only users within the same enterprise as the Hub can copy it.\n* `none` - No one can copy the Hub.',
        ),
      }),
    )
    .output(HubSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHubsHubId: t.procedure.input(type({ hub_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postHubsHubIdCopy: t.procedure
    .input(
      type({
        hub_id: 'string',
        'title?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Title of the Box Hub. It cannot be empty and should be less than 50 characters.',
          ),
        'description?': type('string').describe('Description of the Box Hub.'),
        'include_items?': type('boolean').describe(
          'If true, the items which the user has Editor or Owner access to in the original Box Hub will be copied to the new Box Hub.\nDefaults to false.',
        ),
      }),
    )
    .output(HubSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHubsHubIdManageItems: t.procedure
    .input(
      type({
        hub_id: 'string',
        'operations?': type(HubItemOperationSchema)
          .array()
          .describe('List of operations to perform on Box Hub items.'),
      }),
    )
    .output(HubItemsManageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
