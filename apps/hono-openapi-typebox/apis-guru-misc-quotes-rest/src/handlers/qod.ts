import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { QuoteResponseSchema } from '../components'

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

export const qodHandler = new Hono()
  .get(
    '/qod',
    describeRoute({
      description:
        'Gets `Quote of the Day`. Optional `category` param determines the category of returned quote of the day\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "success": {\n        "total": 1\n    },\n    "contents": {\n        "quotes": [\n            {\n                "quote": "Do not worry if you have built your castles in the air. They are where they should be. Now put the foundations under them.",\n                "length": "122",\n                "author": "Henry David Thoreau",\n                "tags": [\n                    "dreams",\n                    "inspire",\n                    "worry"\n                ],\n                "category": "inspire",\n                "date": "2016-11-21",\n                "title": "Inspiring Quote of the day",\n                "background": "https://theysaidso.com/img/bgs/man_on_the_mountain.jpg",\n                "id": "mYpH8syTM8rf8KFORoAJmQeF"\n            }\n        ]\n    }\n}',
                },
              },
              schema: resolver(toStandardSchemaV1(QuoteResponseSchema)),
            },
            'application/xml': {
              examples: {
                response: {
                  value:
                    '<?xml version="1.0"?> <response>\n  <success>\n    <total>1</total>\n  </success>\n  <contents>\n    <quotes>\n      <quote>Sometimes you climb out of bed in the morning and you think, I\'m not going to make it, but you laugh inside &#x2014; remembering all the times you\'ve felt that way.</quote>\n      <length>164</length>\n      <author>Charles Bukowski</author>\n      <tags>depression</tags>\n      <tags>inspire</tags>\n      <tags>tso-life</tags>\n      <category>inspire</category>\n      <date>2016-11-23</date>\n      <title>Inspiring Quote of the day</title>\n      <background>https://theysaidso.com/img/bgs/man_on_the_mountain.jpg</background>\n      <id>k7rTMtmveYHUN2ImwxNhhAeF</id>\n    </quotes>\n  </contents>\n</response>',
                },
              },
            },
          },
          description: '200  response',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "error": {\n    "code": 400,\n    "message": "Bad Request: QOD category not supported for this category and language combination"\n  }\n}               ',
                },
              },
            },
          },
          description: '400  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Quote of the day'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          category: Type.Optional(Type.String()),
          language: Type.Optional(Type.String({ default: 'en' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/qod/categories',
    describeRoute({
      description: 'Gets a list of `Quote of the Day` Categories.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "success": {\n        "total": 8\n    },\n    "contents": {\n        "categories": {\n            "inspire": "Inspiring Quote of the day",\n            "management": "Management Quote of the day",\n            "sports": "Sports Quote of the day",\n            "life": "Quote of the day about life",\n            "funny": "Funny Quote of the day",\n            "love": "Quote of the day about Love",\n            "art": "Art quote of the day ",\n            "students": "Quote of the day for students"\n        },\n        "copyright": "2013-15 http://theysaidso.com"\n    }\n}   ',
                },
              },
            },
          },
          description: '200  response',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "error": {\n    "code": 400,\n    "message": "No QOD categories defined for this language."\n  }\n}                            ',
                },
              },
            },
          },
          description: '400  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Quote of the day'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          language: Type.Optional(Type.String({ default: 'en' })),
          detailed: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/qod/languages',
    describeRoute({
      description: 'Gets a list of supported languages for `Quote of the Day`. \n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 2\n  },\n  "contents": {\n    "languages": [\n      "en",\n      "fr",\n      "ta"\n    ]\n  },\n  "baseurl": "https://theysaidso.com",\n  "copyright": "2019-22 https://theysaidso.com"\n}',
                },
              },
            },
          },
          description: '200  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Quote of the day'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
