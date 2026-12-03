import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      Catalog: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description(
          'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
        ),
      ),
      EntityType: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The type of entities to retrieve.'),
      ),
      FilterList: v.optional(
        v.pipe(
          v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(8)),
          v.description(
            'An array of filter objects. Each filter object contains two attributes, <code>filterName</code> and <code>filterValues</code>.',
          ),
        ),
      ),
      Sort: v.optional(
        v.pipe(
          v.partial(
            v.object({
              SortBy: v.intersect([
                SortBySchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>For <code>ListEntities</code>, supported attributes include <code>LastModifiedDate</code> (default), <code>Visibility</code>, <code>EntityId</code>, and <code>Name</code>.</p> <p>For <code>ListChangeSets</code>, supported attributes include <code>StartTime</code> and <code>EndTime</code>.</p>',
                  ),
                ),
              ]),
              SortOrder: v.intersect([
                SortOrderSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The sorting order. Can be <code>ASCENDING</code> or <code>DESCENDING</code>. The default value is <code>DESCENDING</code>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'An object that contains two attributes, <code>SortBy</code> and <code>SortOrder</code>.',
          ),
        ),
      ),
      NextToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\w+=.:@\-\/]$/), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description(
            'The value of the next token, if it exists. Null if there are no more results.',
          ),
        ),
      ),
      MaxResults: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
          v.description(
            "Specifies the upper limit of the elements on a single page. If a value isn't provided, the default value is 20.",
          ),
        ),
      ),
      OwnershipType: v.optional(v.pipe(v.picklist(['SELF', 'SHARED']), v.description(''))),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
