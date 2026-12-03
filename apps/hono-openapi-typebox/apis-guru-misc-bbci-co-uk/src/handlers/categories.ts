import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { IblSchema } from '../components'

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

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    describeRoute({
      description: 'Get the list of all the categories in TV & iPlayer.',
      operationId: 'Get_Categories_',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IblSchema)) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Get categories',
      tags: ['Categories'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          lang: Type.Union([
            Type.Literal('en'),
            Type.Literal('cy'),
            Type.Literal('ga'),
            Type.Literal('gd'),
            Type.Literal('pi'),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category',
    describeRoute({
      description: 'Get sub-categories',
      operationId: 'Get_Sub-categories_',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IblSchema)) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Get sub-categories',
      tags: ['Categories'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ category: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          lang: Type.Union([
            Type.Literal('en'),
            Type.Literal('cy'),
            Type.Literal('ga'),
            Type.Literal('gd'),
            Type.Literal('pi'),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category/episodes',
    describeRoute({
      description: 'Get the list of all the episodes for a given category in TV & iPlayer.',
      operationId: 'Get_Episodes by category_',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IblSchema)) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'List all the episodes for a category.',
      tags: ['Episodes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ category: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          lang: Type.Union([
            Type.Literal('en'),
            Type.Literal('cy'),
            Type.Literal('ga'),
            Type.Literal('gd'),
            Type.Literal('pi'),
          ]),
          rights: Type.Optional(
            Type.Union([Type.Literal('mobile'), Type.Literal('tv'), Type.Literal('web')], {
              default: 'web',
            }),
          ),
          availability: Type.Optional(
            Type.Union([Type.Literal('all'), Type.Literal('available')], { default: 'available' }),
          ),
          page: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          per_page: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          sort: Type.Optional(Type.Union([Type.Literal('recent'), Type.Literal('popular')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category/highlights',
    describeRoute({
      description: 'Get the editorial highlights of a given category in TV & iPlayer.',
      operationId: 'Get_Highlights by category_',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IblSchema)) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'List the highlights for a category.',
      tags: ['Programmes (TLEOs)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ category: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          lang: Type.Union([
            Type.Literal('en'),
            Type.Literal('cy'),
            Type.Literal('ga'),
            Type.Literal('gd'),
            Type.Literal('pi'),
          ]),
          rights: Type.Optional(
            Type.Union([Type.Literal('mobile'), Type.Literal('tv'), Type.Literal('web')], {
              default: 'web',
            }),
          ),
          availability: Type.Optional(
            Type.Union([Type.Literal('all'), Type.Literal('available')], { default: 'available' }),
          ),
          mixin: Type.Optional(Type.Union([Type.Literal('live'), Type.Literal('promotions')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category/programmes',
    describeRoute({
      description:
        'Get the list of all the Programmes (TLEOs) for a given category in TV & iPlayer.',
      operationId: 'Get_Programmes by category_',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IblSchema)) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'List all the programmes for a category.',
      tags: ['Programmes (TLEOs)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ category: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          lang: Type.Union([
            Type.Literal('en'),
            Type.Literal('cy'),
            Type.Literal('ga'),
            Type.Literal('gd'),
            Type.Literal('pi'),
          ]),
          rights: Type.Optional(
            Type.Union([Type.Literal('mobile'), Type.Literal('tv'), Type.Literal('web')], {
              default: 'web',
            }),
          ),
          availability: Type.Optional(
            Type.Union([Type.Literal('all'), Type.Literal('available')], { default: 'available' }),
          ),
          page: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          per_page: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
