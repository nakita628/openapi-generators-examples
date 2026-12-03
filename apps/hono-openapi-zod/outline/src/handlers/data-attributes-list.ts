import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PaginationSchema,
  SortingSchema,
  DataAttributeSchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const dataAttributesListHandler = new Hono().post(
  '/dataAttributes.list',
  describeRoute({
    tags: ['DataAttributes'],
    summary: 'List all data attributes',
    description: 'List all data attributes.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                data: z.array(DataAttributeSchema).exactOptional(),
                pagination: PaginationSchema.exactOptional(),
              }),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'dataAttributesList',
  }),
  validator('json', z.intersection(PaginationSchema, SortingSchema)),
  (c) => { throw new Error('Not implemented') },
)
