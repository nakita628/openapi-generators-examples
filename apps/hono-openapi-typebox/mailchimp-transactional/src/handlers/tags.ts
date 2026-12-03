import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TagsAllTimeSeriesRequestSchema,
  TagsAllTimeSeriesResponseSchema,
  TagsDeleteRequestSchema,
  TagsDeleteResponseSchema,
  TagsInfoRequestSchema,
  TagsInfoResponseSchema,
  TagsListRequestSchema,
  TagsListResponseSchema,
  TagsTimeSeriesRequestSchema,
  TagsTimeSeriesResponseSchema,
  UnauthorizedResponse,
  ServerErrorResponse,
  TagInvalidNameResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const tagsHandler = new Hono()
  .post(
    '/tags/list',
    describeRoute({
      tags: ['Tags'],
      summary: 'List all user-defined tags',
      description: 'Return all of the user-defined tag information',
      operationId: 'tags/list',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TagsListResponseSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(TagsListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags/delete',
    describeRoute({
      tags: ['Tags'],
      summary: 'Delete a tag permanently',
      description:
        "Deletes a tag permanently. Deleting a tag removes the tag from any messages that have been sent, and also deletes the tag's stats. There is no way to undo this operation, so use it carefully.",
      operationId: 'tags/delete',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TagsDeleteResponseSchema)) },
          },
        },
        '400': TagInvalidNameResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(TagsDeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags/info',
    describeRoute({
      tags: ['Tags'],
      summary: 'Get detailed information about a tag',
      description:
        'Return more detailed information about a single tag, including aggregates of recent stats',
      operationId: 'tags/info',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TagsInfoResponseSchema)) },
          },
        },
        '400': TagInvalidNameResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(TagsInfoRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags/time-series',
    describeRoute({
      tags: ['Tags'],
      summary: 'Get time series data for a specific tag',
      description: 'Return the recent history (hourly stats for the last 30 days) for a tag',
      operationId: 'tags/time-series',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TagsTimeSeriesResponseSchema)),
            },
          },
        },
        '400': TagInvalidNameResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(TagsTimeSeriesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags/all-time-series',
    describeRoute({
      tags: ['Tags'],
      summary: 'Get time series data for all tags',
      description: 'Return the recent history (hourly stats for the last 30 days) for all tags',
      operationId: 'tags/all-time-series',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TagsAllTimeSeriesResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(TagsAllTimeSeriesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
