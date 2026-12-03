import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErskineMayChapterOverviewSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErskineMayChapterOverviewSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErskineMayChapterOverviewSchema)),
            },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(ErskineMayIndexTermSearchResultErskineMaySearchSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ErskineMayIndexTermSearchResultErskineMaySearchSchema),
              ),
            },
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(ErskineMayIndexTermSearchResultErskineMaySearchSchema),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startLetter: Schema.optionalKey(Schema.String),
          skip: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          take: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/IndexTerm/:indexTermId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErskineMayIndexTermSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ErskineMayIndexTermSchema)) },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErskineMayIndexTermSchema)),
            },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexTermId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Part',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErskineMayPartSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErskineMayPartSchema))),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErskineMayPartSchema))),
            },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErskineMayPartSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ErskineMayPartSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ErskineMayPartSchema)) },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          partNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(ErskineMayIndexTermSearchResultErskineMaySearchSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ErskineMayIndexTermSearchResultErskineMaySearchSchema),
              ),
            },
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(ErskineMayIndexTermSearchResultErskineMaySearchSchema),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns a list of index terms which contain the search term.',
      tags: ['Search'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ searchTerm: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skip: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          take: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Search/Paragraph/:reference',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErskineMaySectionOverviewSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErskineMaySectionOverviewSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErskineMaySectionOverviewSchema)),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a section overview by reference.',
      tags: ['Search'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ reference: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Search/ParagraphSearchResults/:searchTerm',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ErskineMayParagraphSearchResultErskineMaySearchSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ErskineMayParagraphSearchResultErskineMaySearchSchema),
              ),
            },
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(ErskineMayParagraphSearchResultErskineMaySearchSchema),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns a list of paragraphs which contain the search term.',
      tags: ['Search'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ searchTerm: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skip: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          take: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(ErskineMaySectionSearchResultErskineMaySearchSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ErskineMaySectionSearchResultErskineMaySearchSchema),
              ),
            },
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(ErskineMaySectionSearchResultErskineMaySearchSchema),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns a list of sections which contain the search term.',
      tags: ['Search'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ searchTerm: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skip: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          take: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Section/:sectionId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErskineMaySectionDetailSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErskineMaySectionDetailSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErskineMaySectionDetailSchema)),
            },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Section/:sectionId,:step',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErskineMaySectionOverviewSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErskineMaySectionOverviewSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErskineMaySectionOverviewSchema)),
            },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          step: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
