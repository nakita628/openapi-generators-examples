import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UUIDSchema,
  CollectionIdSchema,
  BaseCollectionSchema,
  ApiErrorResponseResponse,
  NotFoundApiErrorResponseResponse,
  UnauthorizedApiErrorResponseResponse,
  AddCollectionResponseResponse,
  EditCollectionResponseResponse,
  ViewCollectionResponseResponse,
  CollectionListResponseResponse,
  DeleteCollectionResponseResponse,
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

export const collectionsHandler = new Hono()
  .post(
    '/collections/add',
    describeRoute({
      summary: 'Add a collection',
      operationId: 'addCollection',
      tags: ['Collections'],
      responses: {
        '200': AddCollectionResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Intersect([Type.Object({ uuid: Type.Optional(UUIDSchema) }), BaseCollectionSchema]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/edit/:collectionId',
    describeRoute({
      summary: 'Edit a collection',
      operationId: 'editCollection',
      tags: ['Collections'],
      responses: {
        '200': EditCollectionResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ collectionId: Type.Union([CollectionIdSchema, UUIDSchema]) }),
      ),
    ),
    validator('json', toStandardSchemaV1(BaseCollectionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/delete/:collectionId',
    describeRoute({
      summary: 'Delete a collection',
      operationId: 'deleteCollection',
      tags: ['Collections'],
      responses: {
        '200': DeleteCollectionResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ collectionId: Type.Union([CollectionIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/view/:collectionId',
    describeRoute({
      summary: 'View a collection by ID',
      operationId: 'getCollectionById',
      tags: ['Collections'],
      responses: {
        '200': ViewCollectionResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ collectionId: Type.Union([CollectionIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/index/:filter',
    describeRoute({
      summary: 'Get a list of collections with optional filtering',
      operationId: 'getCollections',
      tags: ['Collections'],
      responses: {
        '200': CollectionListResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Union([Type.Literal('my_collections'), Type.Literal('org_collections')]),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          'Collection.uuid': Type.Optional(
            Type.String({ maxLength: 36, examples: ['c99506a6-%'] }),
          ),
          'Collection.type': Type.Optional(Type.String({ examples: ['campaign%'] })),
          'Collection.name': Type.Optional(
            Type.String({ maxLength: 191, examples: ['APT Campaign%'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
