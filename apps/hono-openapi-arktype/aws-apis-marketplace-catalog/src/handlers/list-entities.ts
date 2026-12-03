import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  validator(
    'json',
    type({
      Catalog: type('string')
        .and(/^[a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The catalog related to the request. Fixed value: <code>AWSMarketplace</code> '),
      EntityType: type('string')
        .and(/^[a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The type of entities to retrieve.'),
      'FilterList?': type(type(FilterSchema).array())
        .and(type('1 <= unknown[] <= 8'))
        .describe(
          'An array of filter objects. Each filter object contains two attributes, <code>filterName</code> and <code>filterValues</code>.',
        ),
      'Sort?': type({
        'SortBy?': type(SortBySchema).and(
          type('unknown').describe(
            '<p>For <code>ListEntities</code>, supported attributes include <code>LastModifiedDate</code> (default), <code>Visibility</code>, <code>EntityId</code>, and <code>Name</code>.</p> <p>For <code>ListChangeSets</code>, supported attributes include <code>StartTime</code> and <code>EndTime</code>.</p>',
          ),
        ),
        'SortOrder?': type(SortOrderSchema).and(
          type('unknown').describe(
            'The sorting order. Can be <code>ASCENDING</code> or <code>DESCENDING</code>. The default value is <code>DESCENDING</code>.',
          ),
        ),
      }).describe(
        'An object that contains two attributes, <code>SortBy</code> and <code>SortOrder</code>.',
      ),
      'NextToken?': type('string')
        .and(/^[\w+=.:@\-\/]$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The value of the next token, if it exists. Null if there are no more results.'),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 50').describe(
        "Specifies the upper limit of the elements on a single page. If a value isn't provided, the default value is 20.",
      ),
      'OwnershipType?': type("'SELF' | 'SHARED'").describe(''),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
