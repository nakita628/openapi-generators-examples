import { t, type UnwrapSchema } from 'elysia'
import {
  SearchableAttributesSchema,
  TagSchema,
  ThingTypeDescriptionSchema,
} from '../../components/schemas'

export const ThingTypesModel = {
  DescribeThingTypeParams: t.Object({
    thingTypeName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  DescribeThingTypeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateThingTypeParams: t.Object({
    thingTypeName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  CreateThingTypeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateThingTypeBody: t.Object({
    thingTypeProperties: t.Optional(
      t.Object(
        {
          thingTypeDescription: t.Optional(t.Intersect([ThingTypeDescriptionSchema, t.Unknown()])),
          searchableAttributes: t.Optional(t.Intersect([SearchableAttributesSchema, t.Unknown()])),
        },
        {
          description:
            'The ThingTypeProperties contains information about the thing type including: a thing type description, and a list of searchable thing attribute names.',
        },
      ),
    ),
    tags: t.Optional(
      t.Array(TagSchema, { description: 'Metadata which can be used to manage the thing type.' }),
    ),
  }),
  DeleteThingTypeParams: t.Object({
    thingTypeName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  DeleteThingTypeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeprecateThingTypeParams: t.Object({
    thingTypeName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  DeprecateThingTypeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeprecateThingTypeBody: t.Object({
    undoDeprecate: t.Optional(
      t.Boolean({
        description:
          'Whether to undeprecate a deprecated thing type. If <b>true</b>, the thing type will not be deprecated anymore and you can associate it with things.',
      }),
    ),
  }),
  ListThingTypesQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
    thingTypeName: t.Optional(
      t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
    ),
  }),
  ListThingTypesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ThingTypesModel = {
  [k in keyof typeof ThingTypesModel]: UnwrapSchema<(typeof ThingTypesModel)[k]>
}
