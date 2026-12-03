import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  IdReadOnlySchema,
  ItemListSchema,
  LabelSchema,
  ListOfItemIdsSchema,
  ResponseEnvelopeSchema,
  SpotListSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
  _200OkDeleteResponse,
  _200OkDeleteListResponse,
  _200OkPutResponse,
  OkPostResponse,
  OkPostListResponse,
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

export const setsHandler = new Hono()
  .get(
    '/sets/itemlists',
    describeRoute({
      operationId: 'getItemLists',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    ResponseEnvelopeSchema,
                    Type.Object({ results: Type.Optional(Type.Array(ItemListSchema)) }),
                  ]),
                ),
              ),
            },
          },
          description: 'A JSON object containing a list of item lists',
        },
      },
      summary: 'Get all item lists',
      tags: ['sets'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String({ format: 'date-time' })),
          after_id: Type.Optional(Type.String()),
          before: Type.Optional(Type.String()),
          before_id: Type.Optional(Type.String()),
          from: Type.Optional(Type.String()),
          from_id: Type.Optional(Type.String()),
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
          id: Type.Optional(IdReadOnlySchema),
          time_created: Type.Optional(TimeCreatedSchema),
          time_updated: Type.Optional(TimeUpdatedSchema),
          label: Type.Optional(LabelSchema),
          metadata: Type.Optional(Type.String()),
          text: Type.Optional(Type.String()),
          total: Type.Optional(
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
          sha1: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sets/itemlists',
    describeRoute({
      operationId: 'addItemList',
      responses: { '201': OkPostResponse },
      summary: 'Create item list',
      tags: ['sets'],
    }),
    validator('json', toStandardSchemaV1(ItemListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sets/itemlists/:id',
    describeRoute({
      operationId: 'getItemListById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ItemListSchema)) } },
          description: 'A JSON object containing the item list',
        },
      },
      summary: 'Get item list',
      tags: ['sets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sets/itemlists/:id',
    describeRoute({
      operationId: 'updateItemList',
      responses: { '200': _200OkPutResponse },
      summary: 'Update existing item list',
      tags: ['sets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(ItemListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sets/itemlists/:id',
    describeRoute({
      operationId: 'deleteItemSet',
      responses: { '200': _200OkDeleteResponse },
      summary: 'Delete item list',
      tags: ['sets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sets/itemlists/:id/ids',
    describeRoute({
      operationId: 'getItemListIdsById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListOfItemIdsSchema)) },
          },
          description: 'An array object containing the item ids for this list',
        },
      },
      summary: 'Get item ids for this list',
      tags: ['sets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sets/itemlists/:id/ids',
    describeRoute({
      operationId: 'addItemIdsList',
      responses: { '200': OkPostListResponse },
      summary: 'Add items to an existing list',
      tags: ['sets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(ListOfItemIdsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sets/itemlists/:id/ids/:itemId',
    describeRoute({
      operationId: 'deleteItemIdFromItemList',
      responses: { '200': _200OkDeleteListResponse },
      summary: 'Delete item from list',
      tags: ['sets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), itemId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sets/spotlists',
    describeRoute({
      operationId: 'getSpotLists',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    ResponseEnvelopeSchema,
                    Type.Object({ results: Type.Optional(Type.Array(SpotListSchema)) }),
                  ]),
                ),
              ),
            },
          },
          description: 'A JSON object containing a list of spot lists',
        },
      },
      summary: 'Get all spot lists',
      tags: ['sets'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String({ format: 'date-time' })),
          after_id: Type.Optional(Type.String()),
          before: Type.Optional(Type.String()),
          before_id: Type.Optional(Type.String()),
          from: Type.Optional(Type.String()),
          from_id: Type.Optional(Type.String()),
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
          id: Type.Optional(IdReadOnlySchema),
          time_created: Type.Optional(TimeCreatedSchema),
          time_updated: Type.Optional(TimeUpdatedSchema),
          label: Type.Optional(LabelSchema),
          metadata: Type.Optional(Type.String()),
          text: Type.Optional(Type.String()),
          total: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sets/spotlists',
    describeRoute({
      operationId: 'addSpotList',
      responses: { '201': OkPostResponse },
      summary: 'Create spot list',
      tags: ['sets'],
    }),
    validator('json', toStandardSchemaV1(ItemListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sets/spotlists/:id',
    describeRoute({
      operationId: 'getSpotListById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SpotListSchema)) } },
          description: 'A JSON object containing the spot list',
        },
      },
      summary: 'Info for a specific spot list',
      tags: ['sets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sets/spotlists/:id',
    describeRoute({
      operationId: 'updateSpotList',
      responses: { '200': _200OkPutResponse },
      summary: 'Update existing spot list',
      tags: ['sets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(SpotListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sets/spotlists/:id',
    describeRoute({
      operationId: 'deleteSpotList',
      responses: { '200': _200OkDeleteResponse },
      summary: 'Delete spot list',
      tags: ['sets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sets/spotlists/:id/ids',
    describeRoute({
      operationId: 'getSpotListIdsById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListOfItemIdsSchema)) },
          },
          description: 'An array object containing the item ids for this list',
        },
      },
      summary: 'Get spot ids for this list',
      tags: ['sets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sets/spotlists/:id/ids',
    describeRoute({
      operationId: 'addItemIdsSpotList',
      responses: { '200': OkPostListResponse },
      summary: 'Add spots to an existing list',
      tags: ['sets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(ListOfItemIdsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sets/spotlists/:id/ids/:itemId',
    describeRoute({
      operationId: 'deleteItemIdFromSpotList',
      responses: { '200': _200OkDeleteListResponse },
      summary: 'Delete spot from list',
      tags: ['sets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), itemId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
