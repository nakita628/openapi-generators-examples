import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TagSchema,
  ThingGroupDescriptionSchema,
  AttributePayloadSchema,
  ThingGroupNameSchema,
} from '../components'

export const thingGroupsHandler = new Hono()
  .put(
    '/thing-groups/addThingToThingGroup',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        thingGroupName: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z0-9:_-]+',
            minLength: 1,
            maxLength: 128,
            description: 'The name of the group to which you are adding a thing.',
          }),
        ),
        thingGroupArn: Type.Optional(
          Type.String({ description: 'The ARN of the group to which you are adding a thing.' }),
        ),
        thingName: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z0-9:_-]+',
            minLength: 1,
            maxLength: 128,
            description: 'The name of the thing to add to a group.',
          }),
        ),
        thingArn: Type.Optional(
          Type.String({ description: 'The ARN of the thing to add to a group.' }),
        ),
        overrideDynamicGroups: Type.Optional(
          Type.Boolean({
            description:
              'Override dynamic thing groups with static thing groups when 10-group limit is reached. If a thing belongs to 10 thing groups, and one or more of those groups are dynamic thing groups, adding a thing to a static group removes the thing from the last dynamic group.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/thing-groups/:thingGroupName',
    tbValidator(
      'param',
      Type.Object({
        thingGroupName: Type.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/thing-groups/:thingGroupName',
    tbValidator(
      'param',
      Type.Object({
        thingGroupName: Type.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        parentGroupName: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z0-9:_-]+',
            minLength: 1,
            maxLength: 128,
            description: 'The name of the parent thing group.',
          }),
        ),
        thingGroupProperties: Type.Optional(
          Type.Object(
            {
              thingGroupDescription: Type.Optional(
                Type.Intersect([
                  ThingGroupDescriptionSchema,
                  Type.Any({ description: 'The thing group description.' }),
                ]),
              ),
              attributePayload: Type.Optional(
                Type.Intersect([
                  AttributePayloadSchema,
                  Type.Any({ description: 'The thing group attributes in JSON format.' }),
                ]),
              ),
            },
            { description: 'Thing group properties.' },
          ),
        ),
        tags: Type.Optional(
          Type.Array(TagSchema, {
            description: 'Metadata which can be used to manage the thing group.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/thing-groups/:thingGroupName',
    tbValidator(
      'param',
      Type.Object({
        thingGroupName: Type.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expectedVersion: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/thing-groups/:thingGroupName',
    tbValidator(
      'param',
      Type.Object({
        thingGroupName: Type.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        thingGroupProperties: Type.Object(
          {
            thingGroupDescription: Type.Optional(
              Type.Intersect([
                ThingGroupDescriptionSchema,
                Type.Any({ description: 'The thing group description.' }),
              ]),
            ),
            attributePayload: Type.Optional(
              Type.Intersect([
                AttributePayloadSchema,
                Type.Any({ description: 'The thing group attributes in JSON format.' }),
              ]),
            ),
          },
          { description: 'Thing group properties.' },
        ),
        expectedVersion: Type.Optional(
          Type.Integer({
            description:
              'The expected version of the thing group. If this does not match the version of the thing group being updated, the update will fail.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/thing-groups',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        parentGroup: Type.Optional(
          Type.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
        ),
        namePrefixFilter: Type.Optional(
          Type.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
        ),
        recursive: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/thing-groups/:thingGroupName/things',
    tbValidator(
      'param',
      Type.Object({
        thingGroupName: Type.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        recursive: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/thing-groups/removeThingFromThingGroup',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        thingGroupName: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z0-9:_-]+',
            minLength: 1,
            maxLength: 128,
            description: 'The group name.',
          }),
        ),
        thingGroupArn: Type.Optional(Type.String({ description: 'The group ARN.' })),
        thingName: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z0-9:_-]+',
            minLength: 1,
            maxLength: 128,
            description: 'The name of the thing to remove from the group.',
          }),
        ),
        thingArn: Type.Optional(
          Type.String({ description: 'The ARN of the thing to remove from the group.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/thing-groups/updateThingGroupsForThing',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        thingName: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z0-9:_-]+',
            minLength: 1,
            maxLength: 128,
            description: 'The thing whose group memberships will be updated.',
          }),
        ),
        thingGroupsToAdd: Type.Optional(
          Type.Array(ThingGroupNameSchema, {
            description: 'The groups to which the thing will be added.',
          }),
        ),
        thingGroupsToRemove: Type.Optional(
          Type.Array(ThingGroupNameSchema, {
            description: 'The groups from which the thing will be removed.',
          }),
        ),
        overrideDynamicGroups: Type.Optional(
          Type.Boolean({
            description:
              'Override dynamic thing groups with static thing groups when 10-group limit is reached. If a thing belongs to 10 thing groups, and one or more of those groups are dynamic thing groups, adding a thing to a static group removes the thing from the last dynamic group.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
