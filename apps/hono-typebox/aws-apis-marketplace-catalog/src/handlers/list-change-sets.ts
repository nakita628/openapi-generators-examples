import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { FilterSchema, SortBySchema, SortOrderSchema } from '../components'

export const listChangeSetsHandler = new Hono().post(
  '/ListChangeSets',
  tbValidator(
    'query',
    Type.Object({
      MaxResults: Type.Optional(Type.String()),
      NextToken: Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      Catalog: Type.String({
        pattern: '^[a-zA-Z]+$',
        minLength: 1,
        maxLength: 64,
        description:
          'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
      }),
      FilterList: Type.Optional(
        Type.Array(FilterSchema, {
          minItems: 1,
          maxItems: 8,
          description: 'An array of filter objects.',
        }),
      ),
      Sort: Type.Optional(
        Type.Object(
          {
            SortBy: Type.Optional(
              Type.Intersect([
                SortBySchema,
                Type.Any({
                  description:
                    '<p>For <code>ListEntities</code>, supported attributes include <code>LastModifiedDate</code> (default), <code>Visibility</code>, <code>EntityId</code>, and <code>Name</code>.</p> <p>For <code>ListChangeSets</code>, supported attributes include <code>StartTime</code> and <code>EndTime</code>.</p>',
                }),
              ]),
            ),
            SortOrder: Type.Optional(
              Type.Intersect([
                SortOrderSchema,
                Type.Any({
                  description:
                    'The sorting order. Can be <code>ASCENDING</code> or <code>DESCENDING</code>. The default value is <code>DESCENDING</code>.',
                }),
              ]),
            ),
          },
          {
            description:
              'An object that contains two attributes, <code>SortBy</code> and <code>SortOrder</code>.',
          },
        ),
      ),
      MaxResults: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 20,
          description:
            'The maximum number of results returned by a single call. This value must be provided in the next call to retrieve the next set of results. By default, this value is 20.',
        }),
      ),
      NextToken: Type.Optional(
        Type.String({
          pattern: '^[\\w+=.:@\\-\\/]$',
          minLength: 1,
          maxLength: 2048,
          description:
            'The token value retrieved from a previous call to access the next page of results.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
