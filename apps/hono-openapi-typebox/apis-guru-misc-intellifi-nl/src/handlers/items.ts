import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CodeHexSchema,
  IdReadOnlySchema,
  ItemSchema,
  ItemProtocolSchema,
  ItemTypeSchema,
  ItemUpdateSchema,
  LabelSchema,
  ResponseEnvelopeSchema,
  TechnologySchema,
  TimeCreatedSchema,
  TimeMovedSchema,
  TimeUpdatedSchema,
  _200OkDeleteResponse,
  _200OkPutResponse,
  OkPostResponse,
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

export const itemsHandler = new Hono()
  .get(
    '/items',
    describeRoute({
      operationId: 'getItems',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    ResponseEnvelopeSchema,
                    Type.Object({ results: Type.Optional(Type.Array(ItemSchema)) }),
                  ]),
                ),
              ),
            },
          },
          description: 'A JSON object containing a list of items',
        },
      },
      summary: 'Get all items',
      tags: ['items'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String({ format: 'date-time' })),
          after_id: Type.Optional(Type.String()),
          after_code: Type.Optional(Type.String()),
          before: Type.Optional(Type.String()),
          before_id: Type.Optional(Type.String()),
          before_code: Type.Optional(Type.String()),
          from: Type.Optional(Type.String()),
          from_id: Type.Optional(Type.String()),
          from_code: Type.Optional(Type.String()),
          id_only: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          populate: Type.Optional(Type.String()),
          results_only: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          select: Type.Optional(Type.String()),
          sort: Type.Optional(Type.String({ default: '-id' })),
          until: Type.Optional(Type.String()),
          until_id: Type.Optional(Type.String()),
          timeout_s: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          until_code: Type.Optional(Type.String()),
          id: Type.Optional(IdReadOnlySchema),
          time_created: Type.Optional(TimeCreatedSchema),
          time_updated: Type.Optional(TimeUpdatedSchema),
          code_hex: Type.Optional(CodeHexSchema),
          is_present: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          label: Type.Optional(LabelSchema),
          location: Type.Optional(IdReadOnlySchema),
          metadata: Type.Optional(Type.String()),
          move_count: Type.Optional(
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
          protocol: Type.Optional(ItemProtocolSchema),
          sets: Type.Optional(IdReadOnlySchema),
          technology: Type.Optional(TechnologySchema),
          text: Type.Optional(Type.String()),
          time_last_present: Type.Optional(Type.String()),
          time_moved: Type.Optional(TimeMovedSchema),
          type: Type.Optional(ItemTypeSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/items',
    describeRoute({
      operationId: 'addItem',
      responses: { '200': OkPostResponse },
      summary: 'Create item',
      tags: ['items'],
    }),
    validator('json', toStandardSchemaV1(ItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/items/:id',
    describeRoute({
      operationId: 'getItemById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ItemSchema)) } },
          description: 'A JSON object containing the items',
        },
      },
      summary: 'Get item',
      tags: ['items'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/items/:id',
    describeRoute({
      operationId: 'updateItem',
      responses: { '200': _200OkPutResponse },
      summary: 'Update existing item',
      tags: ['items'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(ItemUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/items/:id',
    describeRoute({
      operationId: 'deleteItem',
      responses: { '200': _200OkDeleteResponse },
      summary: 'Delete item',
      tags: ['items'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
