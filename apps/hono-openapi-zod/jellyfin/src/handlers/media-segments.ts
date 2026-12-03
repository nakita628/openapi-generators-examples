import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  MediaSegmentDtoQueryResultSchema,
  MediaSegmentTypeSchema,
  ProblemDetailsSchema,
} from '../components'

export const mediaSegmentsHandler = new Hono().get(
  '/MediaSegments/:itemId',
  describeRoute({
    tags: ['MediaSegment'],
    summary: 'Gets all media segments based on an itemId.',
    operationId: 'GetItemSegments',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': { schema: resolver(MediaSegmentDtoQueryResultSchema) },
          'application/json; profile="CamelCase"': {
            schema: resolver(MediaSegmentDtoQueryResultSchema),
          },
          'application/json; profile="PascalCase"': {
            schema: resolver(MediaSegmentDtoQueryResultSchema),
          },
        },
      },
      '401': { description: 'Unauthorized' },
      '403': { description: 'Forbidden' },
      '404': {
        description: 'Not Found',
        content: {
          'application/json': { schema: resolver(ProblemDetailsSchema) },
          'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
          'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
        },
      },
      '503': {
        description: 'The server is currently starting or is temporarily not available.',
        headers: {
          'Retry-After': {
            description: 'A hint for when to retry the operation in full seconds.',
            allowEmptyValue: true,
            schema: { type: 'integer', format: 'int32' },
          },
          Message: {
            description: 'A short plain-text reason why the server is not available.',
            allowEmptyValue: true,
            schema: { type: 'string', format: 'text' },
          },
        },
        content: { 'text/html': {} },
      },
    },
    security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
  }),
  validator('param', z.object({ itemId: z.uuid() })),
  validator(
    'query',
    z.object({
      includeSegmentTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(MediaSegmentTypeSchema),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
