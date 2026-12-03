import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator(
    'param',
    v.object({
      itemId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  validator(
    'query',
    v.partial(
      v.object({
        includeSegmentTypes: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(MediaSegmentTypeSchema),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
