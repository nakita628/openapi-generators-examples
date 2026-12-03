import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SearchResultsSchema, UpdateModelSchema } from '../components'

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

export const domainsHandler = new Hono()
  .get(
    '/domains/search',
    describeRoute({
      operationId: 'get_search_domain_item',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SearchResultsSchema)) },
          },
          description: 'Success',
        },
        '403': { description: 'api_key is not valid' },
        '404': { description: 'Results not found' },
      },
      summary: 'Domains Database Search',
      tags: ['domains/'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String()),
          date: Type.Optional(Type.String()),
          page: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          domain: Type.Optional(Type.String()),
          zone: Type.Optional(Type.String()),
          country: Type.Optional(Type.String()),
          isDead: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          A: Type.Optional(Type.String()),
          NS: Type.Optional(Type.String()),
          CNAME: Type.Optional(Type.String()),
          MX: Type.Optional(Type.String()),
          TXT: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/tld/:zone_id',
    describeRoute({
      operationId: 'get_tld_domain_item',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SearchResultsSchema)) },
          },
          description: 'Success',
        },
        '403': { description: "No api_key or it's not valid" },
        '404': { description: 'Results not found' },
      },
      summary: 'Get TLD records',
      tags: ['domains/'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ zone_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String()),
          date: Type.Optional(Type.String()),
          page: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          domain: Type.Optional(Type.String()),
          country: Type.Optional(Type.String()),
          isDead: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          A: Type.Optional(Type.String()),
          NS: Type.Optional(Type.String()),
          CNAME: Type.Optional(Type.String()),
          MX: Type.Optional(Type.String()),
          TXT: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/tld/:zone_id/download',
    describeRoute({
      responses: {
        '403': { description: "No api_key or it's not valid" },
        '404': { description: 'Results not found' },
      },
      summary: 'Download Whole Dataset for TLD',
      tags: ['domains/'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ zone_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ api_key: Type.Optional(Type.String()), date: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/tld/:zone_id/search',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SearchResultsSchema)) },
          },
          description: 'Success',
        },
        '403': { description: "No api_key or it's not valid" },
        '404': { description: 'Results not found' },
      },
      summary: 'Domains Search for TLD',
      tags: ['domains/'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ zone_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String()),
          date: Type.Optional(Type.String()),
          page: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          domain: Type.Optional(Type.String()),
          country: Type.Optional(Type.String()),
          isDead: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          A: Type.Optional(Type.String()),
          NS: Type.Optional(Type.String()),
          CNAME: Type.Optional(Type.String()),
          MX: Type.Optional(Type.String()),
          TXT: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/updates/added',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SearchResultsSchema)) },
          },
          description: 'Success',
        },
        '403': { description: "No api_key or it's not valid" },
        '404': { description: 'Results not found' },
      },
      summary: 'Get added domains, latest if date not specified',
      tags: ['domains/'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String()),
          date: Type.Optional(Type.String()),
          page: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/updates/added/download',
    describeRoute({
      responses: {
        '403': { description: "No api_key or it's not valid" },
        '404': { description: 'Results not found' },
      },
      summary: 'Download added domains, latest if date not specified',
      tags: ['domains/'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ api_key: Type.Optional(Type.String()), date: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/updates/deleted',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SearchResultsSchema)) },
          },
          description: 'Success',
        },
        '403': { description: "No api_key or it's not valid" },
        '404': { description: 'Results not found' },
      },
      summary: 'Get deleted domains, latest if date not specified',
      tags: ['domains/'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String()),
          date: Type.Optional(Type.String()),
          page: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/updates/deleted/download',
    describeRoute({
      responses: {
        '403': { description: "No api_key or it's not valid" },
        '404': { description: 'Results not found' },
      },
      summary: 'Download deleted domains, latest if date not specified',
      tags: ['domains/'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ api_key: Type.Optional(Type.String()), date: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/updates/list',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UpdateModelSchema)) },
          },
          description: 'Success',
        },
        '403': { description: "No api_key or it's not valid" },
        '404': { description: 'Results not found' },
      },
      summary: 'List of updates',
      tags: ['domains/'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ api_key: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
