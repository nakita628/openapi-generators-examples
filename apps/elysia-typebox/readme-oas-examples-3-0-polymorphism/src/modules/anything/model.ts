import { t, type UnwrapSchema } from 'elysia'
import {
  CatSchema,
  DogSchema,
  Object1Schema,
  Object2Schema,
  String1Schema,
  String2Schema,
} from '../../components/schemas'

export const AnythingModel = {
  postAnythingAllOfObjectBody: t.Intersect([
    t.Object(
      { a: t.Optional(t.String()), b: t.Optional(t.String()) },
      { title: 'First type of object' },
    ),
    t.Object(
      { c: t.Optional(t.String()), d: t.Optional(t.String()) },
      { title: 'Second type of object' },
    ),
  ]),
  postAnythingAnyOfObjectBody: t.Union([
    t.Object(
      { a: t.Optional(t.String()), b: t.Optional(t.String()) },
      { title: 'First type of object' },
    ),
    t.Object(
      { c: t.Optional(t.String()), d: t.Optional(t.String()) },
      { title: 'Second type of object' },
    ),
  ]),
  postAnythingAnyOfPrimitiveBody: t.Union([
    t.String({ title: 'First type of primitive' }),
    t.Integer({ maximum: 9007199254740991, title: 'Second type of primitive' }),
  ]),
  postAnythingOneOfObjectBody: t.Union([
    t.Object(
      { a: t.Optional(t.String()), b: t.Optional(t.String()) },
      { title: 'First type of object' },
    ),
    t.Object(
      { c: t.Optional(t.String()), d: t.Optional(t.String()) },
      { title: 'Second type of object' },
    ),
  ]),
  postAnythingOneOfPrimitiveBody: t.Union([
    t.String({ title: 'First type of primitive' }),
    t.Integer({ maximum: 9007199254740991, title: 'Second type of primitive' }),
  ]),
  postAnythingOneOfObjectRefBody: t.Union([Object1Schema, Object2Schema]),
  postAnythingNestedOneOfObjectRefBody: t.Object(
    { config: t.Optional(t.Union([Object1Schema, Object2Schema])) },
    { additionalProperties: false },
  ),
  postAnythingNestedOneOfRefBody: t.Object(
    { config: t.Optional(t.Union([String1Schema, String2Schema])) },
    { additionalProperties: false },
  ),
  postAnythingNestedOneOfObjectWithNestedOneOfBody: t.Object(
    {
      config: t.Optional(t.Union([Object1Schema, Object2Schema, t.Union([CatSchema, DogSchema])])),
    },
    { additionalProperties: false },
  ),
} as const

export type AnythingModel = {
  [k in keyof typeof AnythingModel]: UnwrapSchema<(typeof AnythingModel)[k]>
}
