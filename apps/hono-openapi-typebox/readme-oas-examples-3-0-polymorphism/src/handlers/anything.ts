import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DogSchema,
  CatSchema,
  Object1Schema,
  Object2Schema,
  String1Schema,
  String2Schema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const anythingHandler = new Hono()
  .post(
    '/anything/all-of-object',
    describeRoute({
      summary: 'allOf with listed objects',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Intersect([
          Type.Object({ a: Type.Optional(Type.String()), b: Type.Optional(Type.String()) }),
          Type.Object({ c: Type.Optional(Type.String()), d: Type.Optional(Type.String()) }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/any-of-object',
    describeRoute({ summary: 'anyOf object', responses: { '200': { description: 'OK' } } }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object({ a: Type.Optional(Type.String()), b: Type.Optional(Type.String()) }),
          Type.Object({ c: Type.Optional(Type.String()), d: Type.Optional(Type.String()) }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/any-of-primitive',
    describeRoute({ summary: 'anyOf primitive', responses: { '200': { description: 'OK' } } }),
    validator('json', toStandardSchemaV1(Type.Union([Type.String(), Type.Integer()]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/one-of-object',
    describeRoute({ summary: 'oneOf object', responses: { '200': { description: 'OK' } } }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object({ a: Type.Optional(Type.String()), b: Type.Optional(Type.String()) }),
          Type.Object({ c: Type.Optional(Type.String()), d: Type.Optional(Type.String()) }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/one-of-primitive',
    describeRoute({ summary: 'oneOf primitive', responses: { '200': { description: 'OK' } } }),
    validator('json', toStandardSchemaV1(Type.Union([Type.String(), Type.Integer()]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/one-of-object-ref',
    describeRoute({
      summary: 'oneOf object with $ref pointers',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', toStandardSchemaV1(Type.Union([Object1Schema, Object2Schema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/nested-one-of-object-ref',
    describeRoute({
      summary: 'nested oneOf object with $ref pointers',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          { config: Type.Optional(Type.Union([Object1Schema, Object2Schema])) },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/nested-one-of-ref',
    describeRoute({ responses: { '200': { description: 'OK' } } }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          { config: Type.Optional(Type.Union([String1Schema, String2Schema])) },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/nested-one-of-object-with-nested-one-of',
    describeRoute({ responses: { '200': { description: 'OK' } } }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            config: Type.Optional(
              Type.Union([
                Object1Schema,
                Object2Schema,
                Type.Union([
                  Type.Intersect([CatSchema, Type.Object({ pet_type: Type.Literal('Cat') })]),
                  Type.Intersect([DogSchema, Type.Object({ pet_type: Type.Literal('Dog') })]),
                ]),
              ]),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
