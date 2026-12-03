import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { FilterNameSchema, FilterValuesSchema } from '../components'

export const listImageScanFindingAggregationsHandler = new Hono().post(
  '/ListImageScanFindingAggregations',
  tbValidator('query', Type.Object({ nextToken: Type.Optional(Type.String()) })),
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
      filter: Type.Optional(
        Type.Object(
          {
            name: Type.Optional(
              Type.Intersect([
                FilterNameSchema,
                Type.Any({
                  description: 'The name of the filter. Filter names are case-sensitive.',
                }),
              ]),
            ),
            values: Type.Optional(
              Type.Intersect([
                FilterValuesSchema,
                Type.Any({ description: 'The filter values. Filter values are case-sensitive.' }),
              ]),
            ),
          },
          {
            description:
              'A filter name and value pair that is used to return a more specific list of results from a list operation. Filters can be used to match a set of resources by specific criteria, such as tags, attributes, or IDs.',
          },
        ),
      ),
      nextToken: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 65535,
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
