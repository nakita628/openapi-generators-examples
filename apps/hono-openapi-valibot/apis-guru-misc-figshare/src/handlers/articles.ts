import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.array(ArticleSchema)) } },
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
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(5000n),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(1000n),
          ),
          '10',
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(1000n),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(5000n),
          ),
        ),
        order: v.optional(
          v.picklist(['published_date', 'modified_date', 'views', 'shares', 'downloads', 'cites']),
          'published_date',
        ),
        order_direction: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        institution: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        published_since: v.optional(v.string()),
        modified_since: v.optional(v.string()),
        group: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        resource_doi: v.optional(v.string()),
        item_type: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        doi: v.optional(v.string()),
        handle: v.optional(v.string()),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-cursor': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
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
          content: { 'application/json': { schema: resolver(v.array(ArticleWithProjectSchema)) } },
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
      v.partial(
        v.object({
          'x-cursor': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', ArticleSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/articles/:article_id',
    describeRoute({
      description: 'View an article',
      operationId: 'article_details',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ArticleCompleteSchema) } },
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
      v.object({
        article_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(v.array(PublicFileSchema)) } },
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
      v.object({
        article_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(PublicFileSchema) } },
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
      v.object({
        article_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
        file_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(v.array(ArticleVersionsSchema)) } },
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
      v.object({
        article_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(ArticleCompleteSchema) } },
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
      v.object({
        article_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
        v_number: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(ArticleConfidentialitySchema) } },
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
      v.object({
        article_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
        v_number: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(ArticleEmbargoSchema) } },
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
      v.object({
        article_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
        v_number: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
