import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ErskineMayChapterOverviewSchema,
  ErskineMayIndexTermSchema,
  ErskineMayIndexTermSearchResultErskineMaySearchSchema,
  ErskineMayParagraphSearchResultErskineMaySearchSchema,
  ErskineMayPartSchema,
  ErskineMaySectionDetailSchema,
  ErskineMaySectionOverviewSchema,
  ErskineMaySectionSearchResultErskineMaySearchSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/Chapter/:chapterNumber',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ErskineMayChapterOverviewSchema) },
            'text/json': { schema: resolver(ErskineMayChapterOverviewSchema) },
            'text/plain': { schema: resolver(ErskineMayChapterOverviewSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a single chapter overview by chapter number.',
      tags: ['Chapter'],
    }),
    validator(
      'param',
      v.object({
        chapterNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/IndexTerm/browse',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(ErskineMayIndexTermSearchResultErskineMaySearchSchema),
            },
            'text/json': {
              schema: resolver(ErskineMayIndexTermSearchResultErskineMaySearchSchema),
            },
            'text/plain': {
              schema: resolver(ErskineMayIndexTermSearchResultErskineMaySearchSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns a list of index terms by start letter.',
      tags: ['IndexTerm'],
    }),
    validator(
      'query',
      v.object({
        startLetter: v.optional(v.string()),
        skip: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        take: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/IndexTerm/:indexTermId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ErskineMayIndexTermSchema) },
            'text/json': { schema: resolver(ErskineMayIndexTermSchema) },
            'text/plain': { schema: resolver(ErskineMayIndexTermSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns an index term by id.',
      tags: ['IndexTerm'],
    }),
    validator(
      'param',
      v.object({
        indexTermId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Part',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(ErskineMayPartSchema)) },
            'text/json': { schema: resolver(v.array(ErskineMayPartSchema)) },
            'text/plain': { schema: resolver(v.array(ErskineMayPartSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Returns a list of all parts.',
      tags: ['Part'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Part/:partNumber',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ErskineMayPartSchema) },
            'text/json': { schema: resolver(ErskineMayPartSchema) },
            'text/plain': { schema: resolver(ErskineMayPartSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a part by part number.',
      tags: ['Part'],
    }),
    validator(
      'param',
      v.object({
        partNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Search/IndexTermSearchResults/:searchTerm',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(ErskineMayIndexTermSearchResultErskineMaySearchSchema),
            },
            'text/json': {
              schema: resolver(ErskineMayIndexTermSearchResultErskineMaySearchSchema),
            },
            'text/plain': {
              schema: resolver(ErskineMayIndexTermSearchResultErskineMaySearchSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns a list of index terms which contain the search term.',
      tags: ['Search'],
    }),
    validator('param', v.object({ searchTerm: v.string() })),
    validator(
      'query',
      v.object({
        skip: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        take: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Search/Paragraph/:reference',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ErskineMaySectionOverviewSchema) },
            'text/json': { schema: resolver(ErskineMaySectionOverviewSchema) },
            'text/plain': { schema: resolver(ErskineMaySectionOverviewSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a section overview by reference.',
      tags: ['Search'],
    }),
    validator('param', v.object({ reference: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Search/ParagraphSearchResults/:searchTerm',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(ErskineMayParagraphSearchResultErskineMaySearchSchema),
            },
            'text/json': {
              schema: resolver(ErskineMayParagraphSearchResultErskineMaySearchSchema),
            },
            'text/plain': {
              schema: resolver(ErskineMayParagraphSearchResultErskineMaySearchSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns a list of paragraphs which contain the search term.',
      tags: ['Search'],
    }),
    validator('param', v.object({ searchTerm: v.string() })),
    validator(
      'query',
      v.object({
        skip: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        take: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Search/SectionSearchResults/:searchTerm',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(ErskineMaySectionSearchResultErskineMaySearchSchema),
            },
            'text/json': { schema: resolver(ErskineMaySectionSearchResultErskineMaySearchSchema) },
            'text/plain': { schema: resolver(ErskineMaySectionSearchResultErskineMaySearchSchema) },
          },
          description: 'Success',
        },
      },
      summary: 'Returns a list of sections which contain the search term.',
      tags: ['Search'],
    }),
    validator('param', v.object({ searchTerm: v.string() })),
    validator(
      'query',
      v.object({
        skip: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        take: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Section/:sectionId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ErskineMaySectionDetailSchema) },
            'text/json': { schema: resolver(ErskineMaySectionDetailSchema) },
            'text/plain': { schema: resolver(ErskineMaySectionDetailSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a section by section id.',
      tags: ['Section'],
    }),
    validator(
      'param',
      v.object({
        sectionId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Section/:sectionId,:step',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ErskineMaySectionOverviewSchema) },
            'text/json': { schema: resolver(ErskineMaySectionOverviewSchema) },
            'text/plain': { schema: resolver(ErskineMaySectionOverviewSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a section overview by section id and step.',
      tags: ['Section'],
    }),
    validator(
      'param',
      v.object({
        sectionId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        step: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
