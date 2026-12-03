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

export const channelsHandler = new Hono()
  .get(
    '/channels',
    describeRoute({
      description: 'Get the list of all the channels TV & iPlayer.',
      operationId: 'Get_Channels_',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IblSchema)) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'List all the channels.',
      tags: ['Channels'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region: Type.Optional(Type.String()),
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
    '/channels/:channel/broadcasts',
    describeRoute({
      description: 'Get broadcasts by channel',
      operationId: 'Get_Broadcasts by channel_',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IblSchema)) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Get broadcasts by channel',
      tags: ['Programmes (TLEOs)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ channel: Type.String() }))),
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
          per_page: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          from: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel/highlights',
    describeRoute({
      description: 'Get the editorial highlights of a given channel in TV & iPlayer.',
      operationId: 'Get_Highlights by channel_',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IblSchema)) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'List the highlights for a channel.',
      tags: ['Channels'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ channel: Type.String() }))),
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
          live: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          mixin: Type.Optional(Type.Union([Type.Literal('live'), Type.Literal('promotions')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel/programmes',
    describeRoute({
      description: 'Get programmes by channel',
      operationId: 'Get_Programmes by channel_',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IblSchema)) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Get programmes by channel',
      tags: ['Programmes (TLEOs)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ channel: Type.String() }))),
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
  .get(
    '/channels/:channel/schedule/:date',
    describeRoute({
      description: 'Get schedule by channel',
      operationId: 'Get_Schedule by channel_',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IblSchema)) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Get schedule by channel',
      tags: ['Channels'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ channel: Type.String(), date: Type.String() })),
    ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
