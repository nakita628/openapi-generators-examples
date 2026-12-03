import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  ArticleSchema,
  ProjectSchema,
  ProjectCompleteSchema,
  ProjectsSearchSchema,
} from '../components'

export const projectsHandler = new Hono()
  .get(
    '/projects',
    describeRoute({
      description: 'Returns a list of public projects',
      operationId: 'projects_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ProjectSchema))),
            },
          },
          description: 'OK. An array of projects',
          headers: {
            'X-Cursor': {
              description:
                'Unique hash used for bypassing the item retrieval limit of 9,000 entities.',
              schema: { type: 'string' },
            },
          },
        },
        '400': { description: 'Bad Request' },
        '422': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
      },
      security: [],
      summary: 'Public Projects',
      tags: ['projects'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(5000n),
            ),
          ),
          page_size: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(1000n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
              Schema.isLessThanOrEqualToBigInt(5000n),
            ),
          ),
          order: Schema.Literals(['published_date', 'modified_date', 'views']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('published_date')),
          ),
          order_direction: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          institution: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          published_since: Schema.optionalKey(Schema.String),
          group: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-cursor': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/search',
    describeRoute({
      description: 'Returns a list of public articles',
      operationId: 'projects_search',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ProjectSchema))),
            },
          },
          description: 'OK. An array of projects',
          headers: {
            'X-Cursor': {
              description:
                'Unique hash used for bypassing the item retrieval limit of 9,000 entities.',
              schema: { type: 'string' },
            },
          },
        },
        '400': { description: 'Bad Request' },
        '422': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
      },
      security: [],
      summary: 'Public Projects Search',
      tags: ['projects'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-cursor': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ProjectsSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id',
    describeRoute({
      description: 'View a project',
      operationId: 'project_details',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectCompleteSchema)),
            },
          },
          description: 'OK. Project representation',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [],
      summary: 'Public Project',
      tags: ['projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/articles',
    describeRoute({
      description: 'List articles in project',
      operationId: 'project_articles',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ArticleSchema))),
            },
          },
          description: 'OK. Project articles list',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [],
      summary: 'Public Project Articles',
      tags: ['projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
