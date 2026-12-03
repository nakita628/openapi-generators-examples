import { t, type UnwrapSchema } from 'elysia'
import {
  AttributePayloadSchema,
  TagSchema,
  ThingGroupDescriptionSchema,
  ThingGroupNameSchema,
} from '../../components/schemas'

export const ThingGroupsModel = {
  AddThingToThingGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AddThingToThingGroupBody: t.Object({
    thingGroupName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9:_-]+',
        minLength: 1,
        maxLength: 128,
        description: 'The name of the group to which you are adding a thing.',
      }),
    ),
    thingGroupArn: t.Optional(
      t.String({ description: 'The ARN of the group to which you are adding a thing.' }),
    ),
    thingName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9:_-]+',
        minLength: 1,
        maxLength: 128,
        description: 'The name of the thing to add to a group.',
      }),
    ),
    thingArn: t.Optional(t.String({ description: 'The ARN of the thing to add to a group.' })),
    overrideDynamicGroups: t.Optional(
      t.Boolean({
        description:
          'Override dynamic thing groups with static thing groups when 10-group limit is reached. If a thing belongs to 10 thing groups, and one or more of those groups are dynamic thing groups, adding a thing to a static group removes the thing from the last dynamic group.',
      }),
    ),
  }),
  DescribeThingGroupParams: t.Object({
    thingGroupName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  DescribeThingGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateThingGroupParams: t.Object({
    thingGroupName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  CreateThingGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateThingGroupBody: t.Object({
    parentGroupName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9:_-]+',
        minLength: 1,
        maxLength: 128,
        description: 'The name of the parent thing group.',
      }),
    ),
    thingGroupProperties: t.Optional(
      t.Object(
        {
          thingGroupDescription: t.Optional(
            t.Intersect([ThingGroupDescriptionSchema, t.Unknown()]),
          ),
          attributePayload: t.Optional(t.Intersect([AttributePayloadSchema, t.Unknown()])),
        },
        { description: 'Thing group properties.' },
      ),
    ),
    tags: t.Optional(
      t.Array(TagSchema, { description: 'Metadata which can be used to manage the thing group.' }),
    ),
  }),
  DeleteThingGroupParams: t.Object({
    thingGroupName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  DeleteThingGroupQuery: t.Object({
    expectedVersion: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  DeleteThingGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateThingGroupParams: t.Object({
    thingGroupName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  UpdateThingGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateThingGroupBody: t.Object({
    thingGroupProperties: t.Object(
      {
        thingGroupDescription: t.Optional(t.Intersect([ThingGroupDescriptionSchema, t.Unknown()])),
        attributePayload: t.Optional(t.Intersect([AttributePayloadSchema, t.Unknown()])),
      },
      { description: 'Thing group properties.' },
    ),
    expectedVersion: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The expected version of the thing group. If this does not match the version of the thing group being updated, the update will fail.',
      }),
    ),
  }),
  ListThingGroupsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
    parentGroup: t.Optional(t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 })),
    namePrefixFilter: t.Optional(
      t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
    ),
    recursive: t.Optional(t.Boolean()),
  }),
  ListThingGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListThingsInThingGroupParams: t.Object({
    thingGroupName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  ListThingsInThingGroupQuery: t.Object({
    recursive: t.Optional(t.Boolean()),
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
  }),
  ListThingsInThingGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RemoveThingFromThingGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RemoveThingFromThingGroupBody: t.Object({
    thingGroupName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9:_-]+',
        minLength: 1,
        maxLength: 128,
        description: 'The group name.',
      }),
    ),
    thingGroupArn: t.Optional(t.String({ description: 'The group ARN.' })),
    thingName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9:_-]+',
        minLength: 1,
        maxLength: 128,
        description: 'The name of the thing to remove from the group.',
      }),
    ),
    thingArn: t.Optional(
      t.String({ description: 'The ARN of the thing to remove from the group.' }),
    ),
  }),
  UpdateThingGroupsForThingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateThingGroupsForThingBody: t.Object({
    thingName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9:_-]+',
        minLength: 1,
        maxLength: 128,
        description: 'The thing whose group memberships will be updated.',
      }),
    ),
    thingGroupsToAdd: t.Optional(
      t.Array(ThingGroupNameSchema, {
        description: 'The groups to which the thing will be added.',
      }),
    ),
    thingGroupsToRemove: t.Optional(
      t.Array(ThingGroupNameSchema, {
        description: 'The groups from which the thing will be removed.',
      }),
    ),
    overrideDynamicGroups: t.Optional(
      t.Boolean({
        description:
          'Override dynamic thing groups with static thing groups when 10-group limit is reached. If a thing belongs to 10 thing groups, and one or more of those groups are dynamic thing groups, adding a thing to a static group removes the thing from the last dynamic group.',
      }),
    ),
  }),
} as const

export type ThingGroupsModel = {
  [k in keyof typeof ThingGroupsModel]: UnwrapSchema<(typeof ThingGroupsModel)[k]>
}
