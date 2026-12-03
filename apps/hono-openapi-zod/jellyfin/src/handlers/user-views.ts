import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BaseItemDtoQueryResultSchema,
  CollectionTypeSchema,
  ProblemDetailsSchema,
  SpecialViewOptionDtoSchema,
} from '../components'

export const userViewsHandler = new Hono()
  .get(
    '/UserViews',
    describeRoute({
      tags: ['UserView'],
      summary: 'Get user views.',
      operationId: 'GetUserViews',
      responses: {
        '200': {
          description: 'User views returned.',
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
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
      'query',
      z.object({
        userId: z.uuid().exactOptional(),
        includeExternalContent: z.stringbool().exactOptional(),
        presetViews: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CollectionTypeSchema),
          )
          .exactOptional(),
        includeHidden: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/UserViews/GroupingOptions',
    describeRoute({
      tags: ['UserView'],
      summary: 'Get user view grouping options.',
      operationId: 'GetGroupingOptions',
      responses: {
        '200': {
          description: 'User view grouping options returned.',
          content: {
            'application/json': { schema: resolver(z.array(SpecialViewOptionDtoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(SpecialViewOptionDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(SpecialViewOptionDtoSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'User not found.',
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
    validator('query', z.object({ userId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
