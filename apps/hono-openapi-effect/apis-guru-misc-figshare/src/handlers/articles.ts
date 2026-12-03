import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  ArticleSchema,
  ArticleCompleteSchema,
  ArticleConfidentialitySchema,
  ArticleEmbargoSchema,
  ArticleSearchSchema,
  ArticleVersionsSchema,
  ArticleWithProjectSchema,
  PublicFileSchema,
} from '../components'

export const articlesHandler = new Hono()
  .get(
    '/articles',
    describeRoute({
      description: 'Returns a list of public articles',
      operationId: 'articles_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ArticleSchema))),
            },
          },
          description: 'OK. An array of articles',
          headers: {
            'X-Cursor': {
              description:
                'Unique hash used for bypassing the item retrieval limit of 9,000 entities.',
              schema: { type: 'string' },
            },
          },
        },
        '400': { description: 'Bad Request' },
        '422': {
          description:
            "Unprocessable Entity. Syntax is correct but one of the parameters isn't correctly processed",
        },
        '500': { description: 'Internal Server Error' },
      },
      security: [],
      summary: 'Public Articles',
      tags: ['articles'],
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
          order: Schema.Literals([
            'published_date',
            'modified_date',
            'views',
            'shares',
            'downloads',
            'cites',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('published_date'))),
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
          modified_since: Schema.optionalKey(Schema.String),
          group: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          resource_doi: Schema.optionalKey(Schema.String),
          item_type: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          doi: Schema.optionalKey(Schema.String),
          handle: Schema.optionalKey(Schema.String),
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
    '/articles/search',
    describeRoute({
      description: 'Returns a list of public articles, filtered by the search parameters',
      operationId: 'articles_search',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ArticleWithProjectSchema))),
            },
          },
          description: 'OK. An array of articles',
          headers: {
            'X-Cursor': {
              description:
                'Unique hash used for bypassing the item retrieval limit of 9,000 entities.',
              schema: { type: 'string' },
            },
          },
        },
        '400': { description: 'Bad Request' },
        '422': {
          description:
            "Unprocessable Entity. Syntax is correct but one of the parameters isn't correctly processed",
        },
        '500': { description: 'Internal Server Error' },
      },
      security: [],
      summary: 'Public Articles Search',
      tags: ['articles'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-cursor': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ArticleSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/articles/:article_id',
    describeRoute({
      description: 'View an article',
      operationId: 'article_details',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ArticleCompleteSchema)),
            },
          },
          description: 'OK. Article representation',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [],
      summary: 'View article details',
      tags: ['articles'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.BigIntFromString.check(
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
    '/articles/:article_id/files',
    describeRoute({
      description: 'Files list for article',
      operationId: 'article_files',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PublicFileSchema))),
            },
          },
          description: 'OK. List of article files',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [],
      summary: 'List article files',
      tags: ['articles'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.BigIntFromString.check(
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
    '/articles/:article_id/files/:file_id',
    describeRoute({
      description: 'File by id',
      operationId: 'article_file_details',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PublicFileSchema)) },
          },
          description: 'OK. File representation',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [],
      summary: 'Article file details',
      tags: ['articles'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ),
          file_id: Schema.BigIntFromString.check(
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
    '/articles/:article_id/versions',
    describeRoute({
      description: 'List public article versions',
      operationId: 'article_versions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ArticleVersionsSchema))),
            },
          },
          description: 'OK. Article version representations',
        },
        '400': { description: 'Bad Request. Article ID must be an integer and bigger than 0.' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [],
      summary: 'List article versions',
      tags: ['articles'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.BigIntFromString.check(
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
    '/articles/:article_id/versions/:v_number',
    describeRoute({
      description: 'Article with specified version',
      operationId: 'article_version_details',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ArticleCompleteSchema)),
            },
          },
          description: 'OK. Article representation',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [],
      summary: 'Article details for version',
      tags: ['articles'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ),
          v_number: Schema.BigIntFromString.check(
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
    '/articles/:article_id/versions/:v_number/confidentiality',
    describeRoute({
      description:
        'Confidentiality for article version. The confidentiality feature is now deprecated. This has been replaced by the new extended embargo functionality and all items that used to be confidential have now been migrated to items with a permanent embargo on files. All API endpoints related to this functionality will remain for backwards compatibility, but will now be attached to the new extended embargo workflows.',
      operationId: 'article_version_confidentiality',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ArticleConfidentialitySchema)),
            },
          },
          description: 'OK. Confidentiality representation',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [],
      summary: 'Public Article Confidentiality for article version',
      tags: ['articles'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ),
          v_number: Schema.BigIntFromString.check(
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
    '/articles/:article_id/versions/:v_number/embargo',
    describeRoute({
      description: 'Embargo for article version',
      operationId: 'article_version_embargo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ArticleEmbargoSchema)),
            },
          },
          description: 'OK. Embargo representation',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [],
      summary: 'Public Article Embargo for article version',
      tags: ['articles'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ),
          v_number: Schema.BigIntFromString.check(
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
