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

export const assetHandler = new Hono()
  .get(
    '/asset',
    describeRoute({
      description: 'Return a collection of Assets.',
      operationId: 'listAssets',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n\t"hasNext": true,\n\t"limit": 2,\n\t"item": [{\n\t\t\t"id": "5ad4cc44-3f18-52c5-8a3b-b65e791a25cf",\n\t\t\t"type": "movie",\n\t\t\t"title": "Hello Ladies: The Movie",\n\t\t\t"runtime": 85,\n\t\t\t"productionYear": 2014,\n\t\t\t"certification": {\n\t\t\t\t"bbfc": "12"\n\t\t\t},\n\t\t\t"meta": {},\n\t\t\t"category": [{\n\t\t\t\t\t"code": "movie-drama",\n\t\t\t\t\t"name": "Movie/Drama"\n\t\t\t\t},\n\t\t\t\t{\n\t\t\t\t\t"code": "movie-drama:comedy",\n\t\t\t\t\t"name": "Comedy",\n\t\t\t\t\t"dvb": "1400"\n\t\t\t\t}\n\t\t\t],\n\t\t\t"attribute": [\n\t\t\t\t"tv-movie"\n\t\t\t],\n\t\t\t"summary": {\n\t\t\t\t"long": "Stuart\'s ex calls him from Britain to tell him she and her husband are visiting Los Angeles, so he sets out to impress them by recruiting a Russian model to pose as his girlfriend. However, the plan soon starts to unravel when she cancels, leaving Stuart to try to persuade his flatmate Jessica to take over. Feature-length special of the comedy, starring Stephen Merchant and Christine Woods, with a cameo appearance by Nicole Kidman",\n\t\t\t\t"medium": "Stuart tries to impress his visiting ex and her husband by recruiting a Russian model to pose as his girlfriend. Feature-length special of the comedy, starring Stephen Merchant",\n\t\t\t\t"short": "Feature-length special of the comedy, starring Stephen Merchant"\n\t\t\t},\n\t\t\t"media": [{\n\t\t\t\t"kind": "image:asset",\n\t\t\t\t"copyright": "¬© HBO",\n\t\t\t\t"expiry": "2019-01-01T00:00:00.000Z",\n\t\t\t\t"rendition": {\n\t\t\t\t\t"default": {\n\t\t\t\t\t\t"href": "https://tv.assets.pressassociation.io/aa8e0f8e-6650-50dc-8196-919e7caeba2c.jpg"\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}],\n\t\t\t"related": [{\n\t\t\t\t"type": "series",\n\t\t\t\t"id": "476baf58-6cbf-54c9-9d69-00be74be6c34",\n\t\t\t\t"title": "Hello Ladies",\n\t\t\t\t"media": []\n\t\t\t}],\n\t\t\t"subject": [{\n\t\t    "code": "programme:patv:2091892",\n\t\t    "profile": "asset"\n\t    }],\n\t\t\t"link": [{\n\t\t\t\t"rel": "contributor",\n\t\t\t\t"href": "https://tv.api.pressassociation.io/v2/asset/5ad4cc44-3f18-52c5-8a3b-b65e791a25cf/contributor"\n\t\t\t}],\n\t\t\t"createdAt": "2018-07-21T18:07:00.425Z",\n\t\t\t"updatedAt": "2018-09-13T11:32:41.140Z"\n\t\t},\n\t\t{\n\t\t\t"id": "4f83438e-7e0b-50e3-b491-0fbdb758fde9",\n\t\t\t"type": "episode",\n\t\t\t"number": 3,\n\t\t\t"certification": {},\n\t\t\t"meta": {\n\t\t\t\t"episode": "3"\n\t\t\t},\n\t\t\t"category": [],\n\t\t\t"attribute": [],\n\t\t\t"summary": {\n\t\t\t\t"medium": "The sheer power that online platforms have to bring about the downfall of anyone in a matter of hours",\n\t\t\t\t"short": "The power that online platforms to bring people down"\n\t\t\t},\n\t\t\t"media": [],\n\t\t\t"related": [{\n\t\t\t\t\t"type": "season",\n\t\t\t\t\t"id": "9f8c14fd-e1bb-5acf-bea7-18d2f87ba940",\n\t\t\t\t\t"title": "Vogue Season 2",\n\t\t\t\t\t"number": 2,\n\t\t\t\t\t"media": []\n\t\t\t\t},\n\t\t\t\t{\n\t\t\t\t\t"type": "series",\n\t\t\t\t\t"id": "7bb984f4-85d6-5d70-9b95-967c56009cdf",\n\t\t\t\t\t"title": "Vogue",\n\t\t\t\t\t"media": []\n\t\t\t\t}\n\t\t\t],\n\t\t\t"subject": [{\n\t\t    "code": "programme:patv:3082393",\n\t\t    "profile": "asset"\n\t    }],\n\t\t\t"link": [],\n\t\t\t"createdAt": "2018-09-13T12:08:41.188Z",\n\t\t\t"updatedAt": "2018-09-13T12:08:41.188Z"\n\t\t}\n\t]\n}',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: '',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Asset Collection',
      tags: ['Asset'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          updatedAfter: Type.Optional(
            Type.String({ pattern: 'date-time', default: '2015-05-05T00:00:00.000Z' }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
    '/asset/:assetId',
    describeRoute({
      description: 'Return the content of the selected asset.',
      operationId: 'getAsset',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n\t"id": "5ad4cc44-3f18-52c5-8a3b-b65e791a25cf",\n\t"type": "movie",\n\t"title": "Hello Ladies: The Movie",\n\t"runtime": 85,\n\t"productionYear": 2014,\n\t"certification": {\n\t\t"bbfc": "12"\n\t},\n\t"meta": {},\n\t"category": [{\n\t\t\t"code": "movie-drama",\n\t\t\t"name": "Movie/Drama"\n\t\t},\n\t\t{\n\t\t\t"code": "movie-drama:comedy",\n\t\t\t"name": "Comedy",\n\t\t\t"dvb": "1400"\n\t\t}\n\t],\n\t"attribute": [\n\t\t"tv-movie"\n\t],\n\t"summary": {\n\t\t"long": "Stuart\'s ex calls him from Britain to tell him she and her husband are visiting Los Angeles, so he sets out to impress them by recruiting a Russian model to pose as his girlfriend. However, the plan soon starts to unravel when she cancels, leaving Stuart to try to persuade his flatmate Jessica to take over. Feature-length special of the comedy, starring Stephen Merchant and Christine Woods, with a cameo appearance by Nicole Kidman",\n\t\t"medium": "Stuart tries to impress his visiting ex and her husband by recruiting a Russian model to pose as his girlfriend. Feature-length special of the comedy, starring Stephen Merchant",\n\t\t"short": "Feature-length special of the comedy, starring Stephen Merchant"\n\t},\n\t"media": [{\n\t\t"kind": "image:asset",\n\t\t"copyright": "¬© HBO",\n\t\t"expiry": "2019-01-01T00:00:00.000Z",\n\t\t"rendition": {\n\t\t\t"default": {\n\t\t\t\t"href": "https://tv.assets.pressassociation.io/aa8e0f8e-6650-50dc-8196-919e7caeba2c.jpg"\n\t\t\t}\n\t\t}\n\t}],\n\t"related": [{\n\t\t"type": "series",\n\t\t"id": "476baf58-6cbf-54c9-9d69-00be74be6c34",\n\t\t"title": "Hello Ladies",\n\t\t"subject": [{\n\t\t\t"code": "series:patv:171382",\n\t\t\t"profile": "asset"\n\t\t}],\n\t\t"media": []\n\t}],\n\t"subject": [{\n\t\t"code": "programme:patv:2091892",\n\t\t"profile": "asset"\n\t}],\n\t"link": [{\n\t\t"rel": "contributor",\n\t\t"href": "https://tv.api.pressassociation.io/v2/asset/5ad4cc44-3f18-52c5-8a3b-b65e791a25cf/contributor"\n\t}],\n\t"createdAt": "2018-07-21T18:07:00.425Z",\n\t"updatedAt": "2018-09-13T12:32:41.140Z"\n}',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: '',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Asset Detail',
      tags: ['Asset'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ assetId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
    '/asset/:assetId/contributor',
    describeRoute({
      description: 'Return the contributors of the selected asset.',
      operationId: 'getAssetContributors',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n\t"hasNext": false,\n\t"total": 12,\n\t"item": [{\n\t\t\t"id": "e315bafc-c277-5e83-a496-050920771a32",\n\t\t\t"name": "Stephen Merchant",\n\t\t\t"dob": "1974-11-24",\n\t\t\t"from": "Bristol",\n\t\t\t"gender": "male",\n\t\t\t"meta": {\n\t\t\t\t"best-known-for": "Being Ricky Gervais\' best friend, and sending Karl Pilkington around the world.",\n\t\t\t\t"early-life": "Merchant was born in Bristol and attended Hanham High School. He graduated from University of Warwick with a first-class degree in Film and Literature.",\n\t\t\t\t"career": "Before Merchant met Gervais, he was performing stand-up comedy. The pair worked together at London radio station XFM. Later, Merchant worked on a production course at the BBC, in which he enlisted Gervais\' help for a short film called \'Seedy Boss\' - which is when the idea of The Office arose, with both writing and directing the series. While The Office then enjoyed success Stateside, Gervais and Merchant also concentrated on BBC sitcom Extras. Then came Merchant\'s radio show for BBC 6 Music, The Steve Show. The comic is in the midst of nationwide tour of the UK, with a stop in New York, and continues to show up in movies and TV shows, including vehicles like An Idiot Abroad and Life\'s Too Short. ",\n\t\t\t\t"quote": "\\"Ricky\'s quite happy to provoke opinion, to blur the line between his acting and his stand-up persona. He likes to be a little bit provocative. He takes pleasure from that and he\'s good at it, and to him it feels challenging. It feels important. That doesn\'t concern me.\\"  ",\n\t\t\t\t"trivia": ""\n\t\t\t},\n\t\t\t"media": [],\n\t\t\t"subject": [{\n\t\t\t\t"code": "person:patv:44703",\n\t\t\t\t"profile": "contributor"\n\t\t\t}],\n\t\t\t"createdAt": "2018-07-18T16:20:19.008Z",\n\t\t\t"updatedAt": "2018-07-18T16:20:19.008Z",\n\t\t\t"character": [{\n\t\t\t\t"type": "actor",\n\t\t\t\t"name": "Stuart"\n\t\t\t}],\n\t\t\t"role": [\n\t\t\t\t"actor",\n\t\t\t\t"director"\n\t\t\t]\n\t\t},\n\t\t{\n\t\t\t"id": "4e8e4d70-73bd-5ddc-a3f6-b641dd74a1c5",\n\t\t\t"name": "Christine Woods",\n\t\t\t"meta": {},\n\t\t\t"media": [],\n\t\t\t"subject": [{\n\t\t\t\t"code": "person:patv:116603",\n\t\t\t\t"profile": "contributor"\n\t\t\t}],\n\t\t\t"createdAt": "2018-07-18T17:20:13.612Z",\n\t\t\t"updatedAt": "2018-07-18T17:20:13.612Z",\n\t\t\t"character": [{\n\t\t\t\t"type": "actor",\n\t\t\t\t"name": "Jessica"\n\t\t\t}],\n\t\t\t"role": [\n\t\t\t\t"actor"\n\t\t\t]\n\t\t},\n\t\t{\n\t\t\t"id": "32a484a4-2db7-595e-aa1a-d3da8a627ceb",\n\t\t\t"name": "Nate Torrence",\n\t\t\t"meta": {},\n\t\t\t"media": [],\n\t\t\t"subject": [{\n\t\t\t\t"code": "person:patv:108549",\n\t\t\t\t"profile": "contributor"\n\t\t\t}],\n\t\t\t"createdAt": "2018-07-18T17:11:30.159Z",\n\t\t\t"updatedAt": "2018-07-18T17:11:30.159Z",\n\t\t\t"character": [{\n\t\t\t\t"type": "actor",\n\t\t\t\t"name": "Wade"\n\t\t\t}],\n\t\t\t"role": [\n\t\t\t\t"actor"\n\t\t\t]\n\t\t},\n\t\t{\n\t\t\t"id": "3935f2eb-6750-5382-ab7b-3efaf2278ff8",\n\t\t\t"name": "Kevin Weisman",\n\t\t\t"meta": {},\n\t\t\t"media": [],\n\t\t\t"subject": [{\n\t\t\t\t"code": "person:patv:70416",\n\t\t\t\t"profile": "contributor"\n\t\t\t}],\n\t\t\t"createdAt": "2018-07-18T16:38:08.180Z",\n\t\t\t"updatedAt": "2018-07-18T16:38:08.180Z",\n\t\t\t"character": [{\n\t\t\t\t"type": "actor",\n\t\t\t\t"name": "Kives"\n\t\t\t}],\n\t\t\t"role": [\n\t\t\t\t"actor"\n\t\t\t]\n\t\t},\n\t\t{\n\t\t\t"id": "96b213f4-6b60-539e-8bc8-9bea41498f72",\n\t\t\t"name": "Kyle Mooney",\n\t\t\t"meta": {},\n\t\t\t"media": [],\n\t\t\t"subject": [{\n\t\t\t\t"code": "person:patv:187866",\n\t\t\t\t"profile": "contributor"\n\t\t\t}],\n\t\t\t"createdAt": "2018-07-18T18:23:43.446Z",\n\t\t\t"updatedAt": "2018-07-18T18:23:43.446Z",\n\t\t\t"character": [{\n\t\t\t\t"type": "actor",\n\t\t\t\t"name": "Rory"\n\t\t\t}],\n\t\t\t"role": [\n\t\t\t\t"actor"\n\t\t\t]\n\t\t},\n\t\t{\n\t\t\t"id": "f4da7be8-0ee9-501e-80a7-34f1d2882ee9",\n\t\t\t"name": "Adam Campbell",\n\t\t\t"meta": {},\n\t\t\t"media": [],\n\t\t\t"subject": [{\n\t\t\t\t"code": "person:patv:85937",\n\t\t\t\t"profile": "contributor"\n\t\t\t}],\n\t\t\t"createdAt": "2018-07-18T16:53:34.535Z",\n\t\t\t"updatedAt": "2018-07-18T16:53:34.535Z",\n\t\t\t"character": [{\n\t\t\t\t"type": "actor",\n\t\t\t\t"name": "Mike"\n\t\t\t}],\n\t\t\t"role": [\n\t\t\t\t"actor"\n\t\t\t]\n\t\t},\n\t\t{\n\t\t\t"id": "6a1808ee-0576-59d2-ae04-2387f4c51baf",\n\t\t\t"name": "Carly Craig",\n\t\t\t"meta": {},\n\t\t\t"media": [],\n\t\t\t"subject": [{\n\t\t\t\t"code": "person:patv:187867",\n\t\t\t\t"profile": "contributor"\n\t\t\t}],\n\t\t\t"createdAt": "2018-07-18T18:23:43.349Z",\n\t\t\t"updatedAt": "2018-07-18T18:23:43.349Z",\n\t\t\t"character": [{\n\t\t\t\t"type": "actor",\n\t\t\t\t"name": "Carrie"\n\t\t\t}],\n\t\t\t"role": [\n\t\t\t\t"actor"\n\t\t\t]\n\t\t},\n\t\t{\n\t\t\t"id": "4c0b74e6-73e7-51b5-9cdb-d9c1b8ee4b65",\n\t\t\t"name": "Crista Flanagan",\n\t\t\t"meta": {},\n\t\t\t"media": [],\n\t\t\t"subject": [{\n\t\t\t\t"code": "person:patv:112273",\n\t\t\t\t"profile": "contributor"\n\t\t\t}],\n\t\t\t"createdAt": "2018-07-18T17:16:10.228Z",\n\t\t\t"updatedAt": "2018-07-18T17:16:10.228Z",\n\t\t\t"character": [{\n\t\t\t\t"type": "actor",\n\t\t\t\t"name": "Marion"\n\t\t\t}],\n\t\t\t"role": [\n\t\t\t\t"actor"\n\t\t\t]\n\t\t},\n\t\t{\n\t\t\t"id": "92b14527-1e9a-5b07-995a-dcc28777d635",\n\t\t\t"name": "Stephanie Corneliussen",\n\t\t\t"meta": {},\n\t\t\t"media": [],\n\t\t\t"subject": [{\n\t\t\t\t"code": "person:patv:187868",\n\t\t\t\t"profile": "contributor"\n\t\t\t}],\n\t\t\t"createdAt": "2018-07-18T18:23:43.342Z",\n\t\t\t"updatedAt": "2018-07-18T18:23:43.342Z",\n\t\t\t"character": [{\n\t\t\t\t"type": "actor",\n\t\t\t\t"name": "Tatiana"\n\t\t\t}],\n\t\t\t"role": [\n\t\t\t\t"actor"\n\t\t\t]\n\t\t},\n\t\t{\n\t\t\t"id": "de803291-8e80-5cca-ab09-417ac9a4a314",\n\t\t\t"name": "Stephen Tobolowsky",\n\t\t\t"meta": {},\n\t\t\t"media": [],\n\t\t\t"subject": [{\n\t\t\t\t"code": "person:patv:13712",\n\t\t\t\t"profile": "contributor"\n\t\t\t}],\n\t\t\t"createdAt": "2018-07-18T15:54:00.330Z",\n\t\t\t"updatedAt": "2018-07-18T15:54:00.330Z",\n\t\t\t"character": [{\n\t\t\t\t"type": "actor",\n\t\t\t\t"name": "Alan"\n\t\t\t}],\n\t\t\t"role": [\n\t\t\t\t"actor"\n\t\t\t]\n\t\t},\n\t\t{\n\t\t\t"id": "2fbf8395-44e9-5127-8e3a-d27eb9afab9c",\n\t\t\t"name": "Allison Tolman",\n\t\t\t"meta": {},\n\t\t\t"media": [],\n\t\t\t"subject": [{\n\t\t\t\t"code": "person:patv:178796",\n\t\t\t\t"profile": "contributor"\n\t\t\t}],\n\t\t\t"createdAt": "2018-07-18T18:16:38.032Z",\n\t\t\t"updatedAt": "2018-07-18T18:16:38.032Z",\n\t\t\t"character": [{\n\t\t\t\t"type": "actor",\n\t\t\t\t"name": "Kate"\n\t\t\t}],\n\t\t\t"role": [\n\t\t\t\t"actor"\n\t\t\t]\n\t\t},\n\t\t{\n\t\t\t"id": "93cb60a6-4cc3-5644-89c0-a45928a8498b",\n\t\t\t"name": "Nicole Kidman",\n\t\t\t"dob": "1967-06-20",\n\t\t\t"from": "Honolulu, Hawaii",\n\t\t\t"gender": "female",\n\t\t\t"meta": {\n\t\t\t\t"best-known-for": "A string of Hollywood movies.",\n\t\t\t\t"early-life": "Nicole Mary Kidman was born in Honolulu, Hawaii, on June 20, 1967, but spent three years in Washington DC before her parents moved to their native Sydney, Australia. Her father was a biochemist and clinical psychologist, her mother a nursing instructor. Her younger sister, Antonia, is a TV presenter in Australia. Nicole took ballet lessons, but eventually turned to acting, and received a letter of praise and encouragement from Jane Campion, who saw her in a play and later directed her in The Portrait of a Lady in 1996.",\n\t\t\t\t"career": "At 16, Kidman made her TV and film debuts in Young Talent Time and BMX Bandits respectively. Roles in Bush Christmas and A Country Practice followed. In 1989, Dead Calm and miniseries Bangkok Hilton brought her international acclaim, and launched her career in America. Future husband Tom Cruise cast her in Days of Thunder, while To Die For proved she was more than just a pretty face. Since then, she\'s appeared in a number of Hollywood movies, including Eyes Wide Shut, Moulin Rouge!, The Others and The Hours (for which she won an Oscar). More recent films include Rabbit Hole, The Paperboy, The Railway Man, Grace of Monaco, Before I Go to Sleep and Paddington.",\n\t\t\t\t"quote": "\\"I believe that as much as you take, you have to give back. It\'s important not to focus on yourself too much.\\"",\n\t\t\t\t"trivia": "In 1994, Kidman was appointed a goodwill ambassador for Unicef."\n\t\t\t},\n\t\t\t"media": [],\n\t\t\t"subject": [{\n\t\t\t\t"code": "person:patv:2030",\n\t\t\t\t"profile": "contributor"\n\t\t\t}],\n\t\t\t"createdAt": "2018-07-18T15:51:34.948Z",\n\t\t\t"updatedAt": "2018-07-18T15:51:34.948Z",\n\t\t\t"character": [{\n\t\t\t\t"type": "actor",\n\t\t\t\t"name": "Herself"\n\t\t\t}],\n\t\t\t"role": [\n\t\t\t\t"actor"\n\t\t\t]\n\t\t}\n\t]\n}',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: '',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Asset Contributors',
      tags: ['Asset'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ assetId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
