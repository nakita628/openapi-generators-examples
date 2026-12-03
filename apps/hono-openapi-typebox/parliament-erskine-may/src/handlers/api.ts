import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const apiHandler = new Hono()
  .get(
    '/api/Chapter/:chapterNumber',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErskineMayChapterOverviewSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErskineMayChapterOverviewSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErskineMayChapterOverviewSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          chapterNumber: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
                toStandardSchemaV1(ErskineMayIndexTermSearchResultErskineMaySearchSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(ErskineMayIndexTermSearchResultErskineMaySearchSchema),
              ),
            },
            'text/plain': {
              schema: resolver(
                toStandardSchemaV1(ErskineMayIndexTermSearchResultErskineMaySearchSchema),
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
      toStandardSchemaV1(
        Type.Object({
          startLetter: Type.Optional(Type.String()),
          skip: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          take: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ErskineMayIndexTermSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ErskineMayIndexTermSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErskineMayIndexTermSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          indexTermId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(Type.Array(ErskineMayPartSchema))),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(ErskineMayPartSchema))) },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Array(ErskineMayPartSchema))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ErskineMayPartSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ErskineMayPartSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErskineMayPartSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          partNumber: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
                toStandardSchemaV1(ErskineMayIndexTermSearchResultErskineMaySearchSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(ErskineMayIndexTermSearchResultErskineMaySearchSchema),
              ),
            },
            'text/plain': {
              schema: resolver(
                toStandardSchemaV1(ErskineMayIndexTermSearchResultErskineMaySearchSchema),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns a list of index terms which contain the search term.',
      tags: ['Search'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ searchTerm: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          skip: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          take: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
              schema: resolver(toStandardSchemaV1(ErskineMaySectionOverviewSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErskineMaySectionOverviewSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErskineMaySectionOverviewSchema)) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a section overview by reference.',
      tags: ['Search'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ reference: Type.String() }))),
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
                toStandardSchemaV1(ErskineMayParagraphSearchResultErskineMaySearchSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(ErskineMayParagraphSearchResultErskineMaySearchSchema),
              ),
            },
            'text/plain': {
              schema: resolver(
                toStandardSchemaV1(ErskineMayParagraphSearchResultErskineMaySearchSchema),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns a list of paragraphs which contain the search term.',
      tags: ['Search'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ searchTerm: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          skip: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          take: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
                toStandardSchemaV1(ErskineMaySectionSearchResultErskineMaySearchSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(ErskineMaySectionSearchResultErskineMaySearchSchema),
              ),
            },
            'text/plain': {
              schema: resolver(
                toStandardSchemaV1(ErskineMaySectionSearchResultErskineMaySearchSchema),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns a list of sections which contain the search term.',
      tags: ['Search'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ searchTerm: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          skip: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          take: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
              schema: resolver(toStandardSchemaV1(ErskineMaySectionDetailSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErskineMaySectionDetailSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErskineMaySectionDetailSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          sectionId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(ErskineMaySectionOverviewSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErskineMaySectionOverviewSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErskineMaySectionOverviewSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          sectionId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          step: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
