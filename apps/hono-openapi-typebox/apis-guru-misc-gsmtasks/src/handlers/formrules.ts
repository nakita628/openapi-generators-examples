import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { FormRuleSchema, PaginatedFormRuleListSchema, PatchedFormRuleSchema } from '../components'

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

export const formrulesHandler = new Hono()
  .get(
    '/formrules/',
    describeRoute({
      operationId: 'formrules_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PaginatedFormRuleListSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PaginatedFormRuleListSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['formrules'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          account: Type.Optional(Type.String()),
          cursor: Type.Optional(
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
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
          page_size: Type.Optional(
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
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/formrules/',
    describeRoute({
      operationId: 'formrules_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(FormRuleSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(FormRuleSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['formrules'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(FormRuleSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          account: Type.String({ format: 'uri' }),
          edit_url: Type.String({ format: 'uri', maxLength: 200 }),
          id: Type.String({ format: 'uuid', readOnly: true }),
          is_active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          name: Type.String({ maxLength: 50 }),
          pdf_url: Type.Optional(
            Type.Union([Type.String({ format: 'uri', maxLength: 200 }), Type.Null()]),
          ),
          rules: Type.Record(Type.String(), Type.Any()),
          url: Type.String({ format: 'uri', readOnly: true }),
          view_url: Type.Optional(
            Type.Union([Type.String({ format: 'uri', maxLength: 200 }), Type.Null()]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/formrules/:id/',
    describeRoute({
      operationId: 'formrules_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(FormRuleSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(FormRuleSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['formrules'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/formrules/:id/',
    describeRoute({
      operationId: 'formrules_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(FormRuleSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(FormRuleSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['formrules'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(FormRuleSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          account: Type.String({ format: 'uri' }),
          edit_url: Type.String({ format: 'uri', maxLength: 200 }),
          id: Type.String({ format: 'uuid', readOnly: true }),
          is_active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          name: Type.String({ maxLength: 50 }),
          pdf_url: Type.Optional(
            Type.Union([Type.String({ format: 'uri', maxLength: 200 }), Type.Null()]),
          ),
          rules: Type.Record(Type.String(), Type.Any()),
          url: Type.String({ format: 'uri', readOnly: true }),
          view_url: Type.Optional(
            Type.Union([Type.String({ format: 'uri', maxLength: 200 }), Type.Null()]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/formrules/:id/',
    describeRoute({
      operationId: 'formrules_destroy',
      responses: { '204': { description: 'No response body' } },
      security: [{ tokenAuth: [] }],
      tags: ['formrules'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/formrules/:id/',
    describeRoute({
      operationId: 'formrules_partial_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(FormRuleSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(FormRuleSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['formrules'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PatchedFormRuleSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          account: Type.Optional(Type.String({ format: 'uri' })),
          edit_url: Type.Optional(Type.String({ format: 'uri', maxLength: 200 })),
          id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
          is_active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          name: Type.Optional(Type.String({ maxLength: 50 })),
          pdf_url: Type.Optional(
            Type.Union([Type.String({ format: 'uri', maxLength: 200 }), Type.Null()]),
          ),
          rules: Type.Optional(Type.Record(Type.String(), Type.Any())),
          url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
          view_url: Type.Optional(
            Type.Union([Type.String({ format: 'uri', maxLength: 200 }), Type.Null()]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
