import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServiceExceptionSchema,
  AccessDeniedExceptionSchema,
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  FilterSchema,
  SortBySchema,
  SortOrderSchema,
  ListEntitiesResponseSchema,
} from '../components'

export const listEntitiesHandler = new Hono().post(
  '/ListEntities',
  describeRoute({
    operationId: 'ListEntities',
    description: 'Provides the list of entities of a given type.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListEntitiesResponseSchema) } },
      },
      '480': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '481': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '482': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '483': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '484': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      Catalog: z
        .string()
        .regex(/^[a-zA-Z]+$/)
        .min(1)
        .max(64)
        .meta({
          description:
            'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
        }),
      EntityType: z
        .string()
        .regex(/^[a-zA-Z]+$/)
        .min(1)
        .max(255)
        .meta({ description: 'The type of entities to retrieve.' }),
      FilterList: z
        .array(FilterSchema)
        .min(1)
        .max(8)
        .meta({
          description:
            'An array of filter objects. Each filter object contains two attributes, <code>filterName</code> and <code>filterValues</code>.',
        })
        .exactOptional(),
      Sort: z
        .object({
          SortBy: z
            .intersection(
              SortBySchema,
              z
                .any()
                .meta({
                  description:
                    '<p>For <code>ListEntities</code>, supported attributes include <code>LastModifiedDate</code> (default), <code>Visibility</code>, <code>EntityId</code>, and <code>Name</code>.</p> <p>For <code>ListChangeSets</code>, supported attributes include <code>StartTime</code> and <code>EndTime</code>.</p>',
                }),
            )
            .exactOptional(),
          SortOrder: z
            .intersection(
              SortOrderSchema,
              z
                .any()
                .meta({
                  description:
                    'The sorting order. Can be <code>ASCENDING</code> or <code>DESCENDING</code>. The default value is <code>DESCENDING</code>.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'An object that contains two attributes, <code>SortBy</code> and <code>SortOrder</code>.',
        })
        .exactOptional(),
      NextToken: z
        .string()
        .regex(/^[\w+=.:@\-\/]$/)
        .min(1)
        .max(2048)
        .meta({
          description:
            'The value of the next token, if it exists. Null if there are no more results.',
        })
        .exactOptional(),
      MaxResults: z
        .int()
        .min(1)
        .max(50)
        .meta({
          description:
            "Specifies the upper limit of the elements on a single page. If a value isn't provided, the default value is 20.",
        })
        .exactOptional(),
      OwnershipType: z.enum(['SELF', 'SHARED']).meta({ description: '' }).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
