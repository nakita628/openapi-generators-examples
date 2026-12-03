import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddThingToThingGroupResponseSchema,
  AttributePayloadSchema,
  CreateThingGroupResponseSchema,
  DeleteThingGroupResponseSchema,
  DescribeThingGroupResponseSchema,
  ListThingGroupsResponseSchema,
  ListThingsInThingGroupResponseSchema,
  RemoveThingFromThingGroupResponseSchema,
  TagSchema,
  ThingGroupDescriptionSchema,
  ThingGroupNameSchema,
  UpdateThingGroupResponseSchema,
  UpdateThingGroupsForThingResponseSchema,
} from '../components'

const t = initTRPC.create()

export const thingGroupsRouter = t.router({
  putThingGroupsAddThingToThingGroup: t.procedure
    .input(
      type({
        'thingGroupName?': type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The name of the group to which you are adding a thing.'),
        'thingGroupArn?': type('string').describe(
          'The ARN of the group to which you are adding a thing.',
        ),
        'thingName?': type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The name of the thing to add to a group.'),
        'thingArn?': type('string').describe('The ARN of the thing to add to a group.'),
        'overrideDynamicGroups?': type('boolean').describe(
          'Override dynamic thing groups with static thing groups when 10-group limit is reached. If a thing belongs to 10 thing groups, and one or more of those groups are dynamic thing groups, adding a thing to a static group removes the thing from the last dynamic group.',
        ),
      }),
    )
    .output(AddThingToThingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThingGroupsThingGroupName: t.procedure
    .input(
      type({
        thingGroupName: type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(DescribeThingGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postThingGroupsThingGroupName: t.procedure
    .input(
      type({
        thingGroupName: type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'parentGroupName?': type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The name of the parent thing group.'),
        'thingGroupProperties?': type({
          'thingGroupDescription?': type(ThingGroupDescriptionSchema).and(
            type('unknown').describe('The thing group description.'),
          ),
          'attributePayload?': type(AttributePayloadSchema).and(
            type('unknown').describe('The thing group attributes in JSON format.'),
          ),
        }).describe('Thing group properties.'),
        'tags?': type(TagSchema)
          .array()
          .describe('Metadata which can be used to manage the thing group.'),
      }),
    )
    .output(CreateThingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteThingGroupsThingGroupName: t.procedure
    .input(
      type({
        thingGroupName: type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'expectedVersion?': 'number.integer',
      }),
    )
    .output(DeleteThingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchThingGroupsThingGroupName: t.procedure
    .input(
      type({
        thingGroupName: type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        thingGroupProperties: type({
          'thingGroupDescription?': type(ThingGroupDescriptionSchema).and(
            type('unknown').describe('The thing group description.'),
          ),
          'attributePayload?': type(AttributePayloadSchema).and(
            type('unknown').describe('The thing group attributes in JSON format.'),
          ),
        }).describe('Thing group properties.'),
        'expectedVersion?': type('number.integer').describe(
          'The expected version of the thing group. If this does not match the version of the thing group being updated, the update will fail.',
        ),
      }),
    )
    .output(UpdateThingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThingGroups: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 250',
        'parentGroup?': type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'namePrefixFilter?': type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'recursive?': 'boolean',
      }),
    )
    .output(ListThingGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThingGroupsThingGroupNameThings: t.procedure
    .input(
      type({
        thingGroupName: type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'recursive?': 'boolean',
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(ListThingsInThingGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putThingGroupsRemoveThingFromThingGroup: t.procedure
    .input(
      type({
        'thingGroupName?': type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The group name.'),
        'thingGroupArn?': type('string').describe('The group ARN.'),
        'thingName?': type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The name of the thing to remove from the group.'),
        'thingArn?': type('string').describe('The ARN of the thing to remove from the group.'),
      }),
    )
    .output(RemoveThingFromThingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putThingGroupsUpdateThingGroupsForThing: t.procedure
    .input(
      type({
        'thingName?': type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The thing whose group memberships will be updated.'),
        'thingGroupsToAdd?': type(ThingGroupNameSchema)
          .array()
          .describe('The groups to which the thing will be added.'),
        'thingGroupsToRemove?': type(ThingGroupNameSchema)
          .array()
          .describe('The groups from which the thing will be removed.'),
        'overrideDynamicGroups?': type('boolean').describe(
          'Override dynamic thing groups with static thing groups when 10-group limit is reached. If a thing belongs to 10 thing groups, and one or more of those groups are dynamic thing groups, adding a thing to a static group removes the thing from the last dynamic group.',
        ),
      }),
    )
    .output(UpdateThingGroupsForThingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
