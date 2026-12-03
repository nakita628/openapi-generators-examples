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

export const episodesHandler = new Hono()
  .get(
    '/episodes/:pid',
    describeRoute({
      description: 'Get the episode for a given episode identifier.',
      operationId: 'Get_Programme by PID_',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IblSchema)) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Episode for a given pid.',
      tags: ['Episodes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          pid: Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
    '/episodes/:pid/next',
    describeRoute({
      description: 'Get Onward Journey (next programme)',
      operationId: 'Get_Onward_Journey',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IblSchema)) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Get Onward Journey',
      tags: ['Episodes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          pid: Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          rights: Type.Optional(
            Type.Union([Type.Literal('mobile'), Type.Literal('tv'), Type.Literal('web')], {
              default: 'web',
            }),
          ),
          availability: Type.Optional(
            Type.Union([Type.Literal('all'), Type.Literal('available')], { default: 'available' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/episodes/:pid/postrolls',
    describeRoute({
      description: 'Get Follow-ups (post-rolls)',
      operationId: 'getPostRolls',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IblSchema)) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Get Follow-ups (post-rolls)',
      tags: ['Episodes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          pid: Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          rights: Type.Optional(
            Type.Union([Type.Literal('mobile'), Type.Literal('tv'), Type.Literal('web')], {
              default: 'web',
            }),
          ),
          availability: Type.Optional(
            Type.Union([Type.Literal('all'), Type.Literal('available')], { default: 'available' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/episodes/:pid/prerolls',
    describeRoute({
      description: 'Get Trailers (pre-rolls)',
      operationId: 'Get_Trailers (pre-rolls)_',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IblSchema)) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Get Trailers (pre-rolls)',
      tags: ['Episodes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          pid: Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          rights: Type.Optional(
            Type.Union([Type.Literal('mobile'), Type.Literal('tv'), Type.Literal('web')], {
              default: 'web',
            }),
          ),
          availability: Type.Optional(
            Type.Union([Type.Literal('all'), Type.Literal('available')], { default: 'available' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/episodes/:pid/recommendations',
    describeRoute({
      description: 'Get programme recommendations',
      operationId: 'Get_Programme recommendations_',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IblSchema)) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Get programme recommendations',
      tags: ['Episodes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          pid: Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
