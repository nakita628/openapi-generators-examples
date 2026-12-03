import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { WordlistSchema } from '../components'

export const wordlistHandler = new Hono()
  .get(
    '/wordlist/:source_lang/:filters_advanced',
    describeRoute({
      description:
        'Use this to apply more complex filters to the [list of words](documentation/glossary?term=wordlist). For example, you may only want to filter out words for which all [senses](documentation/glossary?term=sense) match the filter, or only its \'prime sense\'. You can also filter by word length or match by substring (prefix). \n\n  <div id="wordlist_advanced"></div>\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WordlistSchema) } },
          description: 'Successful response.',
        },
        '400': {
          description:
            'disjoint sets of word_length values (eg <3>10); filter has no values; total number of filters > 20; filters and excludes values can not be the same; source_lang and translations can not be same; word_length conflicts with prefix length.',
        },
        '404': {
          description:
            'No entries is found matching supplied filters or lang or filters is not recognized.\n',
        },
        '500': { description: 'Internal Error. An error occurred while processing the data.\n' },
      },
      summary: 'Retrieve list of words for category with advanced options',
      tags: ['Wordlist'],
    }),
    validator(
      'param',
      z.object({
        source_lang: z.enum(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']),
        filters_advanced: z.string().default('lexicalCategory=Noun;domains=sport'),
      }),
    ),
    validator(
      'query',
      z.object({
        exclude: z.string().exactOptional(),
        exclude_senses: z.string().exactOptional(),
        exclude_prime_senses: z.string().exactOptional(),
        word_length: z.string().default('>5,<10').exactOptional(),
        prefix: z.string().default('goal').exactOptional(),
        exact: z
          .union([z.literal('false'), z.literal('true')])
          .default('false')
          .exactOptional(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        app_id: z.string().default('5037d509'),
        app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wordlist/:source_lang/:filters_basic',
    describeRoute({
      description:
        '\nUse this to retrieve a [list of words](documentation/glossary?term=wordlist) for particular [domain](documentation/glossary?term=domain), [lexical category](documentation/glossary?term=lexicalcategory), [register](documentation/glossary?term=registers) and/or [region](documentation/glossary?term=regions). View the full list of possible filters using the filters Utility endpoint.  The response only includes [headwords](documentation/glossary?term=headword), not all their possible [inflections](documentation/glossary?term=inflection). If you require a full [wordlist](documentation/glossary?term=wordlist) including [inflected forms](documentation/glossary?term=inflection), contact us and we can help.\n\n  <div id="wordlist"></div>\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WordlistSchema) } },
          description: 'Successful response.',
        },
        '400': { description: 'filter has no values; total number of filters > 20.' },
        '404': {
          description:
            'No entries is found matching supplied filters or lang or filters is not recognized.\n',
        },
        '500': { description: 'Internal Error. An error occurred while processing the data.\n' },
      },
      summary: 'Retrieve a list of words in a category',
      tags: ['Wordlist'],
    }),
    validator(
      'param',
      z.object({
        source_lang: z.enum(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']),
        filters_basic: z.string().default('registers=Rare;domains=Art'),
      }),
    ),
    validator(
      'query',
      z.object({ limit: z.string().exactOptional(), offset: z.string().exactOptional() }),
    ),
    validator(
      'header',
      z.object({
        app_id: z.string().default('5037d509'),
        app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
