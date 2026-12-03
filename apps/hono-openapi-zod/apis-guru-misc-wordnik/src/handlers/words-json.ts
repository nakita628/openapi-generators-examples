import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DefinitionSearchResultsSchema,
  WordObjectSchema,
  WordOfTheDaySchema,
  WordSearchResultsSchema,
} from '../components'

export const wordsJsonHandler = new Hono()
  .get(
    '/words.json/randomWord',
    describeRoute({
      operationId: 'getRandomWord',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(WordObjectSchema) } },
          description: 'No response was specified',
        },
      },
      summary: 'Returns a single random WordObject',
      tags: ['words'],
    }),
    validator(
      'query',
      z.object({
        hasDictionaryDef: z.string().default('true').exactOptional(),
        includePartOfSpeech: z.string().exactOptional(),
        excludePartOfSpeech: z.string().exactOptional(),
        minCorpusCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        maxCorpusCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .exactOptional(),
        minDictionaryCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        maxDictionaryCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .exactOptional(),
        minLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .exactOptional(),
        maxLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/words.json/randomWords',
    describeRoute({
      operationId: 'getRandomWords',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.array(WordObjectSchema)) } },
          description: 'No response was specified',
        },
      },
      summary: 'Returns an array of random WordObjects',
      tags: ['words'],
    }),
    validator(
      'query',
      z.object({
        hasDictionaryDef: z.string().default('true').exactOptional(),
        includePartOfSpeech: z.string().exactOptional(),
        excludePartOfSpeech: z.string().exactOptional(),
        minCorpusCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        maxCorpusCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .exactOptional(),
        minDictionaryCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        maxDictionaryCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .exactOptional(),
        minLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .exactOptional(),
        maxLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .exactOptional(),
        sortBy: z.enum(['alpha', 'count']).exactOptional(),
        sortOrder: z.enum(['asc', 'desc']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/words.json/reverseDictionary',
    describeRoute({
      operationId: 'reverseDictionary',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(DefinitionSearchResultsSchema) } },
          description: 'No response was specified',
        },
      },
      summary: 'Reverse dictionary search',
      tags: ['words'],
    }),
    validator(
      'query',
      z.object({
        query: z.string(),
        findSenseForWord: z.string().exactOptional(),
        includeSourceDictionaries: z
          .enum(['ahd-5', 'century', 'cmu', 'macmillan', 'wiktionary', 'webster', 'wordnet'])
          .exactOptional(),
        excludeSourceDictionaries: z
          .enum(['ahd-5', 'century', 'cmu', 'macmillan', 'wiktionary', 'webster', 'wordnet'])
          .exactOptional(),
        includePartOfSpeech: z.string().exactOptional(),
        excludePartOfSpeech: z.string().exactOptional(),
        minCorpusCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .exactOptional(),
        maxCorpusCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .exactOptional(),
        minLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        maxLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .exactOptional(),
        expandTerms: z.string().exactOptional(),
        includeTags: z.enum(['false', 'true']).default('false').exactOptional(),
        sortBy: z.enum(['alpha', 'count']).exactOptional(),
        sortOrder: z.enum(['asc', 'desc']).exactOptional(),
        skip: z.string().default('0').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/words.json/search/:query',
    describeRoute({
      operationId: 'searchWords',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(WordSearchResultsSchema) } },
          description: 'No response was specified',
        },
      },
      summary: 'Searches words',
      tags: ['words'],
    }),
    validator('param', z.object({ query: z.string() })),
    validator(
      'query',
      z.object({
        allowRegex: z.string().default('false').exactOptional(),
        caseSensitive: z.string().default('true').exactOptional(),
        includePartOfSpeech: z.string().exactOptional(),
        excludePartOfSpeech: z.string().exactOptional(),
        minCorpusCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .exactOptional(),
        maxCorpusCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .exactOptional(),
        minDictionaryCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        maxDictionaryCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .exactOptional(),
        minLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        maxLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/words.json/wordOfTheDay',
    describeRoute({
      operationId: 'getWordOfTheDay',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(WordOfTheDaySchema) } },
          description: 'No response was specified',
        },
      },
      summary: 'Returns a specific WordOfTheDay',
      tags: ['words'],
    }),
    validator('query', z.object({ date: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
