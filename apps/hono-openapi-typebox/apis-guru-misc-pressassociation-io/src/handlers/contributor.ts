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

export const contributorHandler = new Hono()
  .get(
    '/contributor',
    describeRoute({
      description: 'Return a collection of Contributors.',
      operationId: 'listContributor',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n\t"hasNext": true,\n\t"limit": 10,\n\t"item": [{\n\t\t\t"id": "3190b65d-a5f4-52a3-ab81-7e4c74d4b669",\n\t\t\t"name": "Ned Michaels",\n\t\t\t"meta": {},\n\t\t\t"media": [],\n\t\t\t"subject": [{\n\t\t\t\t"code": "person:patv:219728",\n\t\t\t\t"profile": "contributor"\n\t\t\t}],\n\t\t\t"createdAt": "2018-09-13T14:07:01.210Z",\n\t\t\t"updatedAt": "2018-09-13T10:07:01.210Z"\n\t\t},\n\t\t{\n\t\t\t"id": "ddae2b39-8eb6-5b42-a7dc-401a45342b60",\n\t\t\t"name": "Adriano Falivene",\n\t\t\t"meta": {},\n\t\t\t"media": [],\n\t\t\t"subject": [{\n\t\t\t\t"code": "person:patv:219727",\n\t\t\t\t"profile": "contributor"\n\t\t\t}],\n\t\t\t"createdAt": "2018-09-13T11:51:00.811Z",\n\t\t\t"updatedAt": "2018-09-13T11:51:00.811Z"\n\t\t},\n\t\t{\n\t\t\t"id": "e2f80721-76d7-5a88-81c0-c7ee595faa7d",\n\t\t\t"name": "Luca Tanganelli",\n\t\t\t"meta": {},\n\t\t\t"media": [],\n\t\t\t"subject": [{\n\t\t\t\t"code": "person:patv:219726",\n\t\t\t\t"profile": "contributor"\n\t\t\t}],\n\t\t\t"createdAt": "2018-09-13T11:50:40.808Z",\n\t\t\t"updatedAt": "2018-09-13T12:50:40.808Z"\n\t\t},\n\t\t{\n\t\t\t"id": "43cad8e3-3bd1-58fe-8fd5-f896bc2830d9",\n\t\t\t"name": "Vincenzo De Michele",\n\t\t\t"meta": {},\n\t\t\t"media": [],\n\t\t\t"subject": [{\n\t\t\t\t"code": "person:patv:219725",\n\t\t\t\t"profile": "contributor"\n\t\t\t}],\n\t\t\t"createdAt": "2018-09-13T11:50:20.778Z",\n\t\t\t"updatedAt": "2018-09-13T13:50:20.778Z"\n\t\t},\n\t\t{\n\t\t\t"id": "884b1aa4-c432-5d25-9fb1-5628a16f6006",\n\t\t\t"name": "Giovanni Calcagno",\n\t\t\t"meta": {},\n\t\t\t"media": [],\n\t\t\t"subject": [{\n\t\t\t\t"code": "person:patv:219724",\n\t\t\t\t"profile": "contributor"\n\t\t\t}],\n\t\t\t"createdAt": "2018-09-13T11:50:00.900Z",\n\t\t\t"updatedAt": "2018-09-13T14:50:00.900Z"\n\t\t},\n\t\t{\n\t\t\t"id": "823328c0-c60f-5d6c-9ced-9faa9ff7d93e",\n\t\t\t"name": "Franco Salamon",\n\t\t\t"meta": {},\n\t\t\t"media": [],\n\t\t\t"subject": [{\n\t\t\t\t"code": "person:patv:219723",\n\t\t\t\t"profile": "contributor"\n\t\t\t}],\n\t\t\t"createdAt": "2018-09-13T11:49:40.809Z",\n\t\t\t"updatedAt": "2018-09-13T15:49:40.809Z"\n\t\t},\n\t\t{\n\t\t\t"id": "a1476b32-e459-57a5-987e-431abaa7d4f7",\n\t\t\t"name": "Giulio Beranek",\n\t\t\t"meta": {},\n\t\t\t"media": [],\n\t\t\t"subject": [{\n\t\t\t\t"code": "person:patv:219722",\n\t\t\t\t"profile": "contributor"\n\t\t\t}],\n\t\t\t"createdAt": "2018-09-13T11:49:20.942Z",\n\t\t\t"updatedAt": "2018-09-13T16:49:20.942Z"\n\t\t},\n\t\t{\n\t\t\t"id": "eca6748f-7a64-5e91-b51c-e7faffeafda8",\n\t\t\t"name": "Massimiliano Frateschi",\n\t\t\t"meta": {},\n\t\t\t"media": [],\n\t\t\t"subject": [{\n\t\t\t\t"code": "person:patv:219721",\n\t\t\t\t"profile": "contributor"\n\t\t\t}],\n\t\t\t"createdAt": "2018-09-13T11:49:20.940Z",\n\t\t\t"updatedAt": "2018-09-13T17:49:20.940Z"\n\t\t},\n\t\t{\n\t\t\t"id": "f860d05f-49c5-5021-8ad1-6051d3dcb7cd",\n\t\t\t"name": "Luca Marinelli",\n\t\t\t"meta": {},\n\t\t\t"media": [],\n\t\t\t"subject": [{\n\t\t\t\t"code": "person:patv:219720",\n\t\t\t\t"profile": "contributor"\n\t\t\t}],\n\t\t\t"createdAt": "2018-09-13T11:48:20.978Z",\n\t\t\t"updatedAt": "2018-09-13T18:48:20.978Z"\n\t\t},\n\t\t{\n\t\t\t"id": "27ba4011-9bc8-5236-9161-d87737a28f44",\n\t\t\t"name": "Ruben Alba",\n\t\t\t"meta": {},\n\t\t\t"media": [],\n\t\t\t"subject": [{\n\t\t\t\t"code": "person:patv:219719",\n\t\t\t\t"profile": "contributor"\n\t\t\t}],\n\t\t\t"createdAt": "2018-09-13T10:00:40.717Z",\n\t\t\t"updatedAt": "2018-09-13T19:00:40.717Z"\n\t\t}\n\t]\n}',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: '',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Contributor Collection',
      tags: ['Contributor'],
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
    '/contributor/:contributorId',
    describeRoute({
      description: 'Return the content of the selected contributor.',
      operationId: 'getContributor',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n\t"id": "e315bafc-c277-5e83-a496-050920771a32",\n\t"name": "Stephen Merchant",\n\t"dob": "1974-11-24",\n\t"from": "Bristol",\n\t"gender": "male",\n\t"meta": {\n\t\t"best-known-for": "Being Ricky Gervais\' best friend, and sending Karl Pilkington around the world.",\n\t\t"early-life": "Merchant was born in Bristol and attended Hanham High School. He graduated from University of Warwick with a first-class degree in Film and Literature.",\n\t\t"career": "Before Merchant met Gervais, he was performing stand-up comedy. The pair worked together at London radio station XFM. Later, Merchant worked on a production course at the BBC, in which he enlisted Gervais\' help for a short film called \'Seedy Boss\' - which is when the idea of The Office arose, with both writing and directing the series. While The Office then enjoyed success Stateside, Gervais and Merchant also concentrated on BBC sitcom Extras. Then came Merchant\'s radio show for BBC 6 Music, The Steve Show. The comic is in the midst of nationwide tour of the UK, with a stop in New York, and continues to show up in movies and TV shows, including vehicles like An Idiot Abroad and Life\'s Too Short. ",\n\t\t"quote": "\\"Ricky\'s quite happy to provoke opinion, to blur the line between his acting and his stand-up persona. He likes to be a little bit provocative. He takes pleasure from that and he\'s good at it, and to him it feels challenging. It feels important. That doesn\'t concern me.\\"  ",\n\t\t"trivia": ""\n\t},\n\t"media": [],\n\t"subject": [{\n\t\t"code": "person:patv:44703",\n\t\t"profile": "contributor"\n\t}],\n\t"createdAt": "2018-07-18T16:20:19.008Z",\n\t"updatedAt": "2018-07-18T16:20:19.008Z"\n}',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: '',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Contributor Detail',
      tags: ['Contributor'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ contributorId: Type.String() }))),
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
