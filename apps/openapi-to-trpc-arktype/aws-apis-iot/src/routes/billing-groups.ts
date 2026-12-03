import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddThingToBillingGroupResponseSchema,
  BillingGroupDescriptionSchema,
  CreateBillingGroupResponseSchema,
  DeleteBillingGroupResponseSchema,
  DescribeBillingGroupResponseSchema,
  ListBillingGroupsResponseSchema,
  ListThingsInBillingGroupResponseSchema,
  RemoveThingFromBillingGroupResponseSchema,
  TagSchema,
  UpdateBillingGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const billingGroupsRouter = t.router({
  putBillingGroupsAddThingToBillingGroup: t.procedure
    .input(
      type({
        'billingGroupName?': type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            '<p>The name of the billing group.</p> <note> <p>This call is asynchronous. It might take several seconds for the detachment to propagate.</p> </note>',
          ),
        'billingGroupArn?': type('string').describe('The ARN of the billing group.'),
        'thingName?': type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The name of the thing to be added to the billing group.'),
        'thingArn?': type('string').describe(
          'The ARN of the thing to be added to the billing group.',
        ),
      }),
    )
    .output(AddThingToBillingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupsBillingGroupName: t.procedure
    .input(
      type({
        billingGroupName: type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(DescribeBillingGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingGroupsBillingGroupName: t.procedure
    .input(
      type({
        billingGroupName: type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'billingGroupProperties?': type({
          'billingGroupDescription?': type(BillingGroupDescriptionSchema).and(
            type('unknown').describe('The description of the billing group.'),
          ),
        }).describe('The properties of a billing group.'),
        'tags?': type(TagSchema)
          .array()
          .describe('Metadata which can be used to manage the billing group.'),
      }),
    )
    .output(CreateBillingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBillingGroupsBillingGroupName: t.procedure
    .input(
      type({
        billingGroupName: type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'expectedVersion?': 'number.integer',
      }),
    )
    .output(DeleteBillingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBillingGroupsBillingGroupName: t.procedure
    .input(
      type({
        billingGroupName: type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        billingGroupProperties: type({
          'billingGroupDescription?': type(BillingGroupDescriptionSchema).and(
            type('unknown').describe('The description of the billing group.'),
          ),
        }).describe('The properties of a billing group.'),
        'expectedVersion?': type('number.integer').describe(
          'The expected version of the billing group. If the version of the billing group does not match the expected version specified in the request, the <code>UpdateBillingGroup</code> request is rejected with a <code>VersionConflictException</code>.',
        ),
      }),
    )
    .output(UpdateBillingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroups: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 250',
        'namePrefixFilter?': type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(ListBillingGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupsBillingGroupNameThings: t.procedure
    .input(
      type({
        billingGroupName: type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(ListThingsInBillingGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBillingGroupsRemoveThingFromBillingGroup: t.procedure
    .input(
      type({
        'billingGroupName?': type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The name of the billing group.'),
        'billingGroupArn?': type('string').describe('The ARN of the billing group.'),
        'thingName?': type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The name of the thing to be removed from the billing group.'),
        'thingArn?': type('string').describe(
          'The ARN of the thing to be removed from the billing group.',
        ),
      }),
    )
    .output(RemoveThingFromBillingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
