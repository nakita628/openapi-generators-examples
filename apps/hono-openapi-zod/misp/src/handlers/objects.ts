import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        eventId: z.union([EventIdSchema, UUIDSchema]),
        objectTemplateId: z.union([ObjectTemplateIdSchema, UUIDSchema]),
      }),
    ),
    validator(
      'json',
      z.object({
        Attribute: z
          .array(
            z.object({
              category: AttributeCategorySchema.exactOptional(),
              value: AttributeValueSchema.exactOptional(),
              to_ids: ToIDSSchema.exactOptional(),
              disable_correlation: DisableCorrelationFlagSchema.exactOptional(),
              distribution: DistributionLevelIdSchema.exactOptional(),
              comment: AttributeCommentSchema.exactOptional(),
              object_relation: ObjectRelationSchema.exactOptional(),
            }),
          )
          .exactOptional(),
      }),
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
    validator('param', z.object({ objectId: z.union([ObjectIdSchema, UUIDSchema]) })),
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
      z.object({ objectId: z.union([ObjectIdSchema, UUIDSchema]), hardDelete: z.enum(['0', '1']) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
