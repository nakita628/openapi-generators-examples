import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { EntityAnnotationResultSchema } from '../components'

export const nlpHandler = new Hono()
  .get(
    '/nlp/annotate/',
    describeRoute({
      operationId: 'get_annotate',
      responses: { '200': { description: 'Success' } },
      summary: 'Annotate a given text using SciGraph annotator',
      tags: ['nlp/annotate'],
    }),
    validator(
      'query',
      z.object({
        content: z.string().exactOptional(),
        include_category: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude_category: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        min_length: z.string().default('4').exactOptional(),
        longest_only: z.stringbool().default(false).exactOptional(),
        include_abbreviation: z.stringbool().default(false).exactOptional(),
        include_acronym: z.stringbool().default(false).exactOptional(),
        include_numbers: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nlp/annotate/',
    describeRoute({
      operationId: 'post_annotate',
      responses: { '200': { description: 'Success' } },
      summary: 'Annotate a given text using SciGraph annotator',
      tags: ['nlp/annotate'],
    }),
    validator(
      'query',
      z.object({
        content: z.string().exactOptional(),
        include_category: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude_category: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        min_length: z.string().default('4').exactOptional(),
        longest_only: z.stringbool().default(false).exactOptional(),
        include_abbreviation: z.stringbool().default(false).exactOptional(),
        include_acronym: z.stringbool().default(false).exactOptional(),
        include_numbers: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nlp/annotate/entities',
    describeRoute({
      operationId: 'get_annotate_entities',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EntityAnnotationResultSchema) } },
          description: 'Success',
        },
      },
      summary:
        'Annotate a given content using SciGraph annotator and get all entities from content',
      tags: ['nlp/annotate'],
    }),
    validator(
      'query',
      z.object({
        content: z.string().exactOptional(),
        include_category: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude_category: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        min_length: z.string().default('4').exactOptional(),
        longest_only: z.stringbool().default(false).exactOptional(),
        include_abbreviation: z.stringbool().default(false).exactOptional(),
        include_acronym: z.stringbool().default(false).exactOptional(),
        include_numbers: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nlp/annotate/entities',
    describeRoute({
      operationId: 'post_annotate_entities',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EntityAnnotationResultSchema) } },
          description: 'Success',
        },
      },
      summary:
        'Annotate a given content using SciGraph annotator and get all entities from content',
      tags: ['nlp/annotate'],
    }),
    validator(
      'query',
      z.object({
        content: z.string().exactOptional(),
        include_category: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude_category: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        min_length: z.string().default('4').exactOptional(),
        longest_only: z.stringbool().default(false).exactOptional(),
        include_abbreviation: z.stringbool().default(false).exactOptional(),
        include_acronym: z.stringbool().default(false).exactOptional(),
        include_numbers: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
