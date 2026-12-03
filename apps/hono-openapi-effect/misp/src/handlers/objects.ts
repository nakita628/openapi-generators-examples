import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
    validator('json', Schema.toStandardSchemaV1(ObjectRestSearchFilterSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventId: Schema.Union([EventIdSchema, UUIDSchema]),
          objectTemplateId: Schema.Union([ObjectTemplateIdSchema, UUIDSchema]),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Attribute: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                category: Schema.optionalKey(AttributeCategorySchema),
                value: Schema.optionalKey(AttributeValueSchema),
                to_ids: Schema.optionalKey(ToIDSSchema),
                disable_correlation: Schema.optionalKey(DisableCorrelationFlagSchema),
                distribution: Schema.optionalKey(DistributionLevelIdSchema),
                comment: Schema.optionalKey(AttributeCommentSchema),
                object_relation: Schema.optionalKey(ObjectRelationSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectId: Schema.Union([ObjectIdSchema, UUIDSchema]) }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.Union([ObjectIdSchema, UUIDSchema]),
          hardDelete: Schema.Literals(['0', '1']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
