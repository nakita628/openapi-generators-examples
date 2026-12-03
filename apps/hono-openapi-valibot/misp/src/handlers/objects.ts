import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('json', ObjectRestSearchFilterSchema),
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
      v.object({
        eventId: v.union([EventIdSchema, UUIDSchema]),
        objectTemplateId: v.union([ObjectTemplateIdSchema, UUIDSchema]),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          Attribute: v.array(
            v.partial(
              v.object({
                category: AttributeCategorySchema,
                value: AttributeValueSchema,
                to_ids: ToIDSSchema,
                disable_correlation: DisableCorrelationFlagSchema,
                distribution: DistributionLevelIdSchema,
                comment: AttributeCommentSchema,
                object_relation: ObjectRelationSchema,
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
    validator('param', v.object({ objectId: v.union([ObjectIdSchema, UUIDSchema]) })),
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
      v.object({
        objectId: v.union([ObjectIdSchema, UUIDSchema]),
        hardDelete: v.picklist(['0', '1']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
