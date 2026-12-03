import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AttributeValueSchema,
  AttributeCategorySchema,
  AttributeCommentSchema,
  EventIdSchema,
  ObjectIdSchema,
  ObjectRelationSchema,
  ObjectTemplateIdSchema,
  ObjectRestSearchFilterSchema,
  DistributionLevelIdSchema,
  ToIDSSchema,
  UUIDSchema,
  DisableCorrelationFlagSchema,
  ObjectResponseResponse,
  ExtendedObjectResponseResponse,
  DeleteObjectResponseResponse,
  ObjectsRestSearchResponseResponse,
  ApiErrorResponseResponse,
  NotFoundApiErrorResponseResponse,
  UnauthorizedApiErrorResponseResponse,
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

export const objectsHandler = new Hono()
  .post(
    '/objects/restsearch',
    describeRoute({
      summary: '[restSearch] Get a filtered and paginated list of objects',
      description: '**This is the recommended endpoint for searching objects.**\n',
      operationId: 'restSearchObjects',
      tags: ['Objects'],
      responses: {
        '200': ObjectsRestSearchResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(ObjectRestSearchFilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/objects/add/:eventId/:objectTemplateId',
    describeRoute({
      summary: 'Add an object to an event',
      operationId: 'addObject',
      tags: ['Objects'],
      responses: {
        '200': ObjectResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          eventId: Type.Union([EventIdSchema, UUIDSchema]),
          objectTemplateId: Type.Union([ObjectTemplateIdSchema, UUIDSchema]),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Attribute: Type.Optional(
            Type.Array(
              Type.Object({
                category: Type.Optional(AttributeCategorySchema),
                value: Type.Optional(AttributeValueSchema),
                to_ids: Type.Optional(ToIDSSchema),
                disable_correlation: Type.Optional(DisableCorrelationFlagSchema),
                distribution: Type.Optional(DistributionLevelIdSchema),
                comment: Type.Optional(AttributeCommentSchema),
                object_relation: Type.Optional(ObjectRelationSchema),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/objects/view/:objectId',
    describeRoute({
      summary: 'Get object by ID',
      operationId: 'getObjectById',
      tags: ['Objects'],
      responses: {
        '200': ExtendedObjectResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ objectId: Type.Union([ObjectIdSchema, UUIDSchema]) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/objects/delete/:objectId/:hardDelete',
    describeRoute({
      summary: 'Delete object',
      operationId: 'deleteObject',
      tags: ['Objects'],
      responses: {
        '200': DeleteObjectResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          objectId: Type.Union([ObjectIdSchema, UUIDSchema]),
          hardDelete: Type.Union([Type.Literal('0'), Type.Literal('1')]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
