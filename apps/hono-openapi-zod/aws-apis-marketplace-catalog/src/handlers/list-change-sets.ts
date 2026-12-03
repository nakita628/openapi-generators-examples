import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServiceExceptionSchema,
  AccessDeniedExceptionSchema,
  ValidationExceptionSchema,
  ThrottlingExceptionSchema,
  ListChangeSetsResponseSchema,
  FilterSchema,
  SortBySchema,
  SortOrderSchema,
} from '../components'

export const listChangeSetsHandler = new Hono().post(
  '/ListChangeSets',
  describeRoute({
    operationId: 'ListChangeSets',
    description:
      '<p>Returns the list of change sets owned by the account being used to make the call. You can filter this list by providing any combination of <code>entityId</code>, <code>ChangeSetName</code>, and status. If you provide more than one filter, the API operation applies a logical AND between the filters.</p> <p>You can describe a change during the 60-day request history retention period for API calls.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListChangeSetsResponseSchema) } },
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
      FilterList: z
        .array(FilterSchema)
        .min(1)
        .max(8)
        .meta({ description: 'An array of filter objects.' })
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
      MaxResults: z
        .int()
        .min(1)
        .max(20)
        .meta({
          description:
            'The maximum number of results returned by a single call. This value must be provided in the next call to retrieve the next set of results. By default, this value is 20.',
        })
        .exactOptional(),
      NextToken: z
        .string()
        .regex(/^[\w+=.:@\-\/]$/)
        .min(1)
        .max(2048)
        .meta({
          description:
            'The token value retrieved from a previous call to access the next page of results.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
