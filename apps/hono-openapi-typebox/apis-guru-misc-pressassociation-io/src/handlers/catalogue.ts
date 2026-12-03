import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const catalogueHandler = new Hono()
  .get(
    '/catalogue',
    describeRoute({
      description: 'Return a collection of Catalogues.',
      operationId: 'listCatalogues',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "hasNext": false,\n    "total": 3,\n    "items": [{\n      "id": "f55530eb-d12f-40aa-8b20-e2fa4361cc24",\n      "name": "Amazon Prime",\n      "namespace": "catalogue:amazon-prime"\n    }, {\n      "id": "a2815ecc-dae1-521d-930a-43333e266c86",\n      "name": "BBC iPlayer",\n      "namespace": "catalogue:iplayer"\n    }, {\n      "id": "3e8bf6a5-5910-56f1-8070-ecea9143e89e",\n      "name": "Netflix",\n      "namespace": "catalogue:netflix"\n    }]\n}',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: '',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Catalogue Collection',
      tags: ['Catalogue'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogue/:catalogueId',
    describeRoute({
      description: 'Return the content of the selected catalogue.',
      operationId: 'getCatalogue',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "id": "f55530eb-d12f-40aa-8b20-e2fa4361cc24",\n  "name": "Amazon Prime",\n  "namespace": "catalogue:amazon-prime"\n}',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: '',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Catalogue Detail',
      tags: ['Catalogue'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ catalogueId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogue/:catalogueId/asset',
    describeRoute({
      description: 'Return the content of the selected catalogue.',
      operationId: 'getCatalogueAsset',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "hasNext": false,\n  "total": 93,\n  "item": [\n    {\n      "id": "f55530eb-d12f-40aa-8b20-e2fa4361cc24",\n      "title": "The Hole",\n      "availibility": {\n        "start": "2020-12-22T14:15:00Z",\n        "end": "2021-03-22T14:15:00Z"\n      },\n      "link": [\n        {\n          "rel": "bbc-iplayer-playback",\n          "href": "https://www.live.bbctvapps.co.uk/tap/iplayer/tv/playback/b0872vmq"\n        },\n        {\n          "rel": "bbc-iplayer",\n          "href": "https://www.live.bbctvapps.co.uk/tap/iplayer"\n        },\n        {\n          "rel": "bbc-iplayer-ait",\n          "href": "https://www.live.bbctvapps.co.uk/tap/iplayer/ait/launch/iplayer.aitx"\n        }\n      ],\n      "asset": {\n        "id": "04ae6b98-6e5f-5f76-a879-16b04d8ade0b",\n        "type": "movie",\n        "title": "The Hole",\n        "runtime": 91,\n        "productionYear": 2009,\n        "certification": {\n          "bbfc": "12"\n        },\n        "meta": {},\n        "category": [\n          {\n            "code": "movie-drama",\n            "name": "Movie/Drama",\n            "dvb": "1000"\n          },\n          {\n            "code": "movie-drama:horror",\n            "name": "Horror",\n            "dvb": "1F03"\n          }\n        ],\n        "attribute": [],\n        "summary": {\n          "short": "Horror, starring Chris Massoglia",\n          "medium": "Three kids discover a mysterious hole in a basement that leads to a strange world where they must face their worst fears. Horror, starring Chris Massoglia and Haley Bennett",\n          "long": "Two brothers left alone in their new house discover a mysterious hole in the basement. Aided by a girl living next door, they explore the dark depths in search of treasure, only to end up in a strange world where they must each face their own worst fears. Joe Dante\'s horror, starring Chris Massoglia, Haley Bennett, Nathan Gamble, Teri Polo and Bruce Dern"\n        },\n        "contributor": [\n          {\n            "id": "a740ab1c-69b5-5e46-ae6c-ea2894940bec",\n            "name": "Chris Massoglia",\n            "meta": {},\n            "media": [],\n            "character": [\n              {\n                "type": "actor",\n                "name": "Dane"\n              }\n            ],\n            "role": [\n                "actor"\n            ]\n          },\n          {\n            "id": "e8c1460b-7348-5620-8641-40172762d925",\n            "name": "Haley Bennett",\n            "meta": {},\n            "media": [],\n            "character": [\n              {\n                "type": "actor",\n                "name": "Julie"\n              }\n            ],\n            "role": [\n                "actor"\n            ]\n          },\n          {\n            "id": "d8abeab7-efc3-57cf-b3f1-c7b4f0347c4a",\n            "name": "Nathan Gamble",\n            "meta": {},\n            "media": [],\n            "character": [\n              {\n                "type": "actor",\n                "name": "Lucas"\n              }\n            ],\n            "role": [\n                "actor"\n            ]\n          },\n          {\n            "id": "070c70d5-af59-5a3e-8715-943281b72c96",\n            "name": "Teri Polo",\n            "meta": {},\n            "media": [],\n            "character": [\n              {\n                "type": "actor",\n                "name": "Susan"\n              }\n            ],\n            "role": [\n                "actor"\n            ]\n          },\n          {\n            "id": "e325fc7a-a985-5bbe-8d89-99003960bfbc",\n            "name": "Bruce Dern",\n            "meta": {},\n            "media": [],\n            "character": [\n              {\n                "type": "actor",\n                "name": "Creepy Carl"\n              }\n            ],\n            "role": [\n                "actor"\n            ]\n          },\n          {\n            "id": "418fe6d6-7df1-5012-a367-56abdc3e3c44",\n            "name": "Quinn Lord",\n            "meta": {},\n            "media": [],\n            "character": [\n              {\n                "type": "actor",\n                "name": "Annie Smith"\n              }\n            ],\n            "role": [\n                "actor"\n            ]\n          },\n          {\n            "id": "bf1dc78e-73bf-58c7-aa17-e820e20d32ed",\n            "name": "Mark Pawson",\n            "meta": {},\n            "media": [],\n            "character": [\n              {\n                "type": "actor",\n                "name": "Travis"\n              }\n            ],\n            "role": [\n                "actor"\n            ]\n          },\n          {\n            "id": "d8221daf-c1c5-54ff-b7a3-b2b696edf6e1",\n            "name": "Merritt Patterson",\n            "meta": {},\n            "media": [],\n            "character": [\n              {\n                "type": "actor",\n                "name": "Jessica"\n              }\n            ],\n            "role": [\n                "actor"\n            ]\n          },\n          {\n            "id": "477fe6b3-35b9-5127-aa4e-125285010eb7",\n            "name": "Joe Dante",\n            "meta": {},\n            "media": [],\n            "character": [],\n            "role": [\n                "director"\n            ]\n          }\n        ],\n        "media": [\n          {\n            "kind": "image:asset",\n            "copyright": "© 2009 Ed Araquel/Bold FIlms/sky",\n            "rendition": {\n              "default": {\n                "href": "https://tv.assets.pressassociation.io/6caf8bc9-2bb9-53f6-b145-8fe056fa7395.jpg"\n              }\n            }\n          }\n        ],\n        "related": [],\n        "link": [\n          {\n            "rel": "contributor",\n            "href": "https://tv.api.pressassociation.io/v2/asset/04ae6b98-6e5f-5f76-a879-16b04d8ade0b/contributor"\n          }\n        ]\n      }\n    }\n  ]\n}',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: '',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Catalogue Asset Collection',
      tags: ['Catalogue'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ catalogueId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          title: Type.Optional(Type.String()),
          start: Type.Optional(
            Type.String({ pattern: 'date-time', default: '2015-05-05T00:00:00' }),
          ),
          end: Type.Optional(Type.String({ pattern: 'date-time', default: '2015-05-06T00:00:00' })),
          updatedAfter: Type.Optional(
            Type.String({ pattern: 'date-time', default: '2015-05-06T00:00:00' }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '500',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          aliases: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
    '/catalogue/:catalogueId/asset/:assetId',
    describeRoute({
      description: 'Return the content of the selected catalogue asset.',
      operationId: 'getCatalogueAssetDetail',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "id": "44cc7da6-6a71-5d4c-a943-c8f457945aa0",\n  "title": "House Guest",\n  "number": 2,\n  "season": 3,\n  "certification": {\n    "netflix": "U"\n  },\n  "meta": {\n    "cast": "Jasmine St. Clair,Allegra Clark,Rosamund Marks,Faye Mata,Kira Buckland,David Roach,Brad Venable",\n    "directors": "Andrew Tan,Stephen Murray",\n    "genres": "Kids\' Music,Kids\' TV,TV Cartoons",\n    "episode": 2,\n    "season": 3\n  },\n  "attribute": [],\n  "media": [],\n  "summary": {\n    "long": "When Dr. Alvah and her gruff friends move into the Friendship House, the girls must find a new spot to hang out."\n  },\n  "link": [\n    {\n      "rel": "asset",\n      "href": "https://tv.api.pressassociation.io/v2/asset/031fa01e-7acf-58d9-95e2-8df67afa860c"\n    }\n  ],\n  "availability": {\n    "start": "2022-07-17T00:00:00.000Z",\n    "region": "UK"\n  },\n  "deeplink": [\n    {\n      "rel": "url",\n      "href": "https://www.netflix.com/browse?jbv=81279856"\n    }\n  ]\n}',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: '',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Catalogue Asset Detail',
      tags: ['Catalogue'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ catalogueId: Type.String(), assetId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
