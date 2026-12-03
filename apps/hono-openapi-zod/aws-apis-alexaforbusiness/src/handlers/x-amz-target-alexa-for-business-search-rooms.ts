import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { SearchRoomsResponseSchema, SearchRoomsRequestSchema } from '../components'

export const xAmzTargetAlexaForBusinessSearchRoomsHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.SearchRooms',
  describeRoute({
    operationId: 'SearchRooms',
    description: 'Searches rooms and lists the ones that meet a set of filter and sort criteria.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(SearchRoomsResponseSchema) } },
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
      'x-amz-target': z.literal('AlexaForBusiness.SearchRooms'),
    }),
  ),
  validator('json', SearchRoomsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
