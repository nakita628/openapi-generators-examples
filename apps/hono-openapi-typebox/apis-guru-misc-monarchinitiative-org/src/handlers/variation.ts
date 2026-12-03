import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AssociationSchema, PageOfVariantSetsSchema, VariantSetSchema } from '../components'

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

export const variationHandler = new Hono()
  .get(
    '/variation/set/',
    describeRoute({
      operationId: 'get_variant_sets_collection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PageOfVariantSetsSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Returns list of variant sets',
      tags: ['variation/set'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Type.Union(
              [
                Type.Literal(2),
                Type.Literal(10),
                Type.Literal(20),
                Type.Literal(30),
                Type.Literal(40),
                Type.Literal(50),
              ],
              { default: 10 },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/variation/set/',
    describeRoute({
      operationId: 'post_variant_sets_collection',
      responses: { '200': { description: 'Success' } },
      summary: 'Creates a new variant set',
      tags: ['variation/set'],
    }),
    validator('json', toStandardSchemaV1(VariantSetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/variation/set/analyze/:id',
    describeRoute({
      operationId: 'get_variant_analyze',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AssociationSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns list of matches',
      tags: ['variation/set'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/variation/set/archive/:year/:month/:day',
    describeRoute({
      operationId: 'get_variant_sets_archive_collection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PageOfVariantSetsSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Returns list of variant sets from a specified time period',
      tags: ['variation/set'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          year: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          month: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          day: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Type.Union(
              [
                Type.Literal(2),
                Type.Literal(10),
                Type.Literal(20),
                Type.Literal(30),
                Type.Literal(40),
                Type.Literal(50),
              ],
              { default: 10 },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/variation/set/:id',
    describeRoute({
      operationId: 'get_variant_set_item',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VariantSetSchema)) },
          },
          description: 'Success',
        },
        '404': { description: 'VariantSet not found.' },
      },
      summary: 'Returns a variant set',
      tags: ['variation/set'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/variation/set/:id',
    describeRoute({
      operationId: 'put_variant_set_item',
      responses: {
        '204': { description: 'VariantSet successfully updated.' },
        '404': { description: 'VariantSet not found.' },
      },
      summary: 'Updates a variant set',
      tags: ['variation/set'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(VariantSetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/variation/set/:id',
    describeRoute({
      operationId: 'delete_variant_set_item',
      responses: {
        '204': { description: 'VariantSet successfully deleted.' },
        '404': { description: 'VariantSet not found.' },
      },
      summary: 'Deletes variant set',
      tags: ['variation/set'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
