import { t, type UnwrapSchema } from 'elysia'
import {
  AttributePayloadSchema,
  TagSchema,
  ThingGroupDescriptionSchema,
} from '../../components/schemas'

export const DynamicThingGroupsModel = {
  CreateDynamicThingGroupParams: t.Object({
    thingGroupName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  CreateDynamicThingGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDynamicThingGroupBody: t.Object({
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
    indexName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9:_-]+',
        minLength: 1,
        maxLength: 128,
        description:
          '<p>The dynamic thing group index name.</p> <note> <p>Currently one index is supported: <code>AWS_Things</code>.</p> </note>',
      }),
    ),
    queryString: t.String({
      minLength: 1,
      description:
        '<p>The dynamic thing group search query string.</p> <p>See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/query-syntax.html">Query Syntax</a> for information about query string syntax.</p>',
    }),
    queryVersion: t.Optional(
      t.String({
        description:
          '<p>The dynamic thing group query version.</p> <note> <p>Currently one query version is supported: "2017-09-30". If not specified, the query version defaults to this value.</p> </note>',
      }),
    ),
    tags: t.Optional(
      t.Array(TagSchema, {
        description: 'Metadata which can be used to manage the dynamic thing group.',
      }),
    ),
  }),
  DeleteDynamicThingGroupParams: t.Object({
    thingGroupName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  DeleteDynamicThingGroupQuery: t.Object({
    expectedVersion: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  DeleteDynamicThingGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDynamicThingGroupParams: t.Object({
    thingGroupName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  UpdateDynamicThingGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDynamicThingGroupBody: t.Object({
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
        description: 'The expected version of the dynamic thing group to update.',
      }),
    ),
    indexName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9:_-]+',
        minLength: 1,
        maxLength: 128,
        description:
          '<p>The dynamic thing group index to update.</p> <note> <p>Currently one index is supported: <code>AWS_Things</code>.</p> </note>',
      }),
    ),
    queryString: t.Optional(
      t.String({
        minLength: 1,
        description: 'The dynamic thing group search query string to update.',
      }),
    ),
    queryVersion: t.Optional(
      t.String({
        description:
          '<p>The dynamic thing group query version to update.</p> <note> <p>Currently one query version is supported: "2017-09-30". If not specified, the query version defaults to this value.</p> </note>',
      }),
    ),
  }),
} as const

export type DynamicThingGroupsModel = {
  [k in keyof typeof DynamicThingGroupsModel]: UnwrapSchema<(typeof DynamicThingGroupsModel)[k]>
}
