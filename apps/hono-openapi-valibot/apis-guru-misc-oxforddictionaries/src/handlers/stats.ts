import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { NgramsResultSchema, StatsWordResultSchema, StatsWordResultListSchema } from '../components'

export const statsHandler = new Hono()
  .get(
    '/stats/frequency/ngrams/:source_lang/:corpus/:ngram-size/',
    describeRoute({
      description:
        'This endpoint returns frequencies of ngrams of size 1-4. That is the number of times a word (ngram size = 1) or words (ngram size > 1) appear in the corpus. Ngrams are case sensitive ("I AM" and "I am" will have different frequency) and frequencies are calculated per word (true case) so "the book" and "the books" are two different ngrams. The results can be filtered based on query parameters. <br> <br> Parameters can be provided in PATH, GET or POST (form or json). The parameters in PATH are overridden by parameters in GET, POST and json (in that order). In PATH, individual options are separated by semicolon and values are separated by commas (where multiple values can be used). <br> <br> Example for bigrams (ngram of size 2):\n* PATH: /tokens=a word,another word\n* GET: /?tokens=a word&tokens=another word\n* POST (json):\n\n  ```javascript\n    {\n        "tokens": ["a word", "another word"]\n    }\n  ```\n\nEither "tokens" or "contains" has to be provided. <br> <br> Some queries with "contains" or "sort" can exceed the 30s timeout, in which case the API will return an error message with status code 503. You mitigate this by providing additional restrictions such as "minFrequency" and "maxFrequency". <br> <br> You can use the parameters "offset" and "limit" to paginate through large result sets. For convenience, the HTTP header "Link" is set on the response to provide links to "first", "self", "next", "prev" and "last" pages of results (depending on the context). For example, if the result set contains 50 results and the parameter "limit" is set to 25, the Links header will contain an URL for the first 25 results and the next 25 results. <br> <br> Some libraries such as python\'s `requests` can parse the header automatically and offer a convenient way of iterating through the results. For example:\n```python def get_all_results(url):\n    while url:\n        r = requests.get(url)\n        r.raise_for_status()\n        for item in r.json()[\'results\']:\n          yield item\n        url = r.links.get(\'next\', {}).get(\'url\')\n```\n',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(NgramsResultSchema) },
            'text/csv': { schema: resolver(NgramsResultSchema) },
          },
          description: 'Successful response.',
        },
        '400': { description: 'Invalid option name...\n' },
        '404': { description: 'language is not in...\n' },
        '500': { description: 'Internal Error. An error occurred while processing the data.\n' },
      },
      summary: 'Retrieve the frequency of ngrams (1-4) derived from a corpus',
      tags: ['LexiStats'],
    }),
    validator(
      'param',
      v.object({
        source_lang: v.optional(v.string(), 'en'),
        corpus: v.optional(v.string(), 'nmc'),
        'ngram-size': v.optional(v.string(), '2'),
      }),
    ),
    validator(
      'query',
      v.object({
        tokens: v.optional(v.string(), 'a word'),
        contains: v.optional(v.string()),
        punctuation: v.optional(v.string()),
        format: v.optional(v.string(), 'oup'),
        minFrequency: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        maxFrequency: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        minDocumentFrequency: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        maxDocumentFrequency: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        collate: v.optional(v.string()),
        sort: v.optional(v.string()),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '100',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        app_id: v.optional(v.string(), '5037d509'),
        app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/frequency/word/:source_lang/',
    describeRoute({
      description:
        'This endpoint provides the frequency of a given word. When multiple database records match the query parameters, the returned frequency is the sum of the individual frequencies. For example, if the query parameters are lemma=test, the returned frequency will include the verb "test", the noun "test" and the adjective "test" in all forms (Test, tested, testing, etc.) <br> <br> If you are interested in the frequency of the word "test" but want to exclude other forms (e.g., tested) use the option trueCase=test. Normally, the word "test" will be spelt with a capital letter at the beginning of a sentence. The option trueCase will ignore this and it will count "Test" and "test" as the same token. If you are interested in frequencies of "Test" and "test", use the option wordform=test or wordform=Test. Note that trueCase is not just a lower case of the word as some words are genuinely spelt with a capital letter such as the word "press" in Oxford University Press. <br> <br> Parameters can be provided in PATH, GET or POST (form or json). The parameters in PATH are overriden by parameters in GET, POST and json (in that order). In PATH, individual options are separated by semicolon and values are separated by commas (where multiple values can be used). Examples:\n* PATH: /lemma=test;lexicalCategory=noun\n* GET: /?lemma=test&lexicalCategory=noun\n* POST (json):\n\n  ```javascript\n    {\n      "lemma": "test",\n      "lexicalCategory": "noun"\n    }\n  ```\n\n<br> One of the options wordform/trueCase/lemma/lexicalCategory has to be provided.\n',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(StatsWordResultSchema) },
            'text/csv': { schema: resolver(StatsWordResultSchema) },
          },
          description: 'Successful response.',
        },
        '400': {
          description:
            "You need to specify at least one option. Try one of 'wordform, lemma, trueCase, lexicalCategory'.\n",
        },
        '404': { description: 'language is not in...\n' },
        '500': { description: 'Internal Error. An error occurred while processing the data.\n' },
      },
      summary: 'Retrieve the frequency of a word derived from a corpus.',
      tags: ['LexiStats'],
    }),
    validator('param', v.object({ source_lang: v.optional(v.string(), 'en') })),
    validator(
      'query',
      v.object({
        corpus: v.optional(v.string(), 'nmc'),
        wordform: v.optional(v.string()),
        trueCase: v.optional(v.string()),
        lemma: v.optional(v.string(), 'test'),
        lexicalCategory: v.optional(v.string()),
      }),
    ),
    validator(
      'header',
      v.object({
        app_id: v.optional(v.string(), '5037d509'),
        app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/frequency/words/:source_lang/',
    describeRoute({
      description:
        'This endpoint provides a list of frequencies for a given word or words. Unlike the /word/ endpoint, the results are split into the smallest units. <br> <br> To exclude a specific value, prepend it with the minus sign (\'-\'). For example, to get frequencies of the lemma \'happy\' but exclude superlative forms (i.e., happiest) you could use options \'lemma=happy;grammaticalFeatures=-degreeType:superlative\'. <br> <br> Parameters can be provided in PATH, GET or POST (form or json). The parameters in PATH are overridden by parameters in GET, POST and json (in that order). In PATH, individual options are separated by semicolon and values are separated by commas (where multiple values can be used). <br> <br> The parameters wordform/trueCase/lemma/lexicalCategory also exist in a plural form, taking a lists of items. Examples:\n* PATH: /wordforms=happy,happier,happiest\n* GET: /?wordforms=happy&wordforms=happier&wordforms=happiest\n* POST (json):\n```javascript\n  {\n    "wordforms": ["happy", "happier", "happiest"]\n  }\n```\nA mor complex example of retrieving frequencies of multiple lemmas:\n```\n  {\n      "lemmas": ["happy", "content", "cheerful", "cheery", "merry", "joyful", "ecstatic"],\n      "grammaticalFeatures": {\n          "adjectiveFunctionType": "predicative"\n      },\n      "lexicalCategory": "adjective",\n      "sort": ["lemma", "-frequency"]\n  }\n```\nSome queries with "collate" or "sort" can exceed the 30s timeout, in which case the API will return an error message with status code 503. You mitigate this by providing additional restrictions such as "minFrequency" and "maxFrequency". <br> <br> You can use the parameters "offset" and "limit" to paginate through large result sets. For convenience, the HTTP header "Link" is set on the response to provide links to "first", "self", "next", "prev" and "last" pages of results (depending on the context). For example, if the result set contains 50 results and the parameter "limit" is set to 25, the Links header will contain an URL for the first 25 results and the next 25 results. <br> <br> Some libraries such as python\'s `requests` can parse the header automatically and offer a convenient way of iterating through the results. For example:\n```python def get_all_results(url):\n    while url:\n        r = requests.get(url)\n        r.raise_for_status()\n        for item in r.json()[\'results\']:\n          yield item\n        url = r.links.get(\'next\', {}).get(\'url\')\n```\n',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(StatsWordResultListSchema) },
            'text/csv': { schema: resolver(StatsWordResultListSchema) },
          },
          description: 'Successful response.',
        },
        '400': {
          description:
            "Invalid option name...; Option ... must have a value.; The option 'minFrequency' has to have an non-negative integer parameter.; The option 'maxFrequency' has to have an non-negative integer parameter.; The option 'limit' has to have an non-negative integer parameter.; The option 'offset' has to have an non-negative integer parameter.",
        },
        '404': { description: 'language is not in...\n' },
        '500': { description: 'Internal Error. An error occurred while processing the data.\n' },
      },
      summary: 'Retrieve a list of frequencies of a word/words derived from a corpus.',
      tags: ['LexiStats'],
    }),
    validator('param', v.object({ source_lang: v.optional(v.string(), 'en') })),
    validator(
      'query',
      v.object({
        corpus: v.optional(v.string(), 'nmc'),
        wordform: v.optional(v.string()),
        trueCase: v.optional(v.string()),
        lemma: v.optional(v.string(), 'test'),
        lexicalCategory: v.optional(v.string()),
        grammaticalFeatures: v.optional(v.string()),
        sort: v.optional(v.string()),
        collate: v.optional(v.string()),
        minFrequency: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        maxFrequency: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        minNormalizedFrequency: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        maxNormalizedFrequency: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '100',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        app_id: v.optional(v.string(), '5037d509'),
        app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
