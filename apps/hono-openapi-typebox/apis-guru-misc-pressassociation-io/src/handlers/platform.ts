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

export const platformHandler = new Hono()
  .get(
    '/platform',
    describeRoute({
      description: 'Return a list of available platforms.',
      operationId: 'listPlatforms',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n\t"hasNext": false,\n\t"total": 13,\n\t"item": [{\n\t\t\t"id": "f55acb3b-a288-5ff7-962b-0da29811d046",\n\t\t\t"title": "BT TV",\n\t\t\t"subject": [{\n\t\t\t\t"code": "platform:patv:11",\n\t\t\t\t"profile": "platform"\n\t\t\t}]\n\t\t},\n\t\t{\n\t\t\t"id": "4f44db8b-c50b-5505-8f26-96d6893d5f68",\n\t\t\t"title": "Freesat",\n\t\t\t"subject": [{\n\t\t\t\t"code": "platform:patv:4",\n\t\t\t\t"profile": "platform"\n\t\t\t}]\n\t\t},\n\t\t{\n\t\t\t"id": "f00688ce-618e-52bd-ac1b-6829e20fc236",\n\t\t\t"title": "Freeview",\n\t\t\t"subject": [{\n\t\t\t\t"code": "platform:patv:3",\n\t\t\t\t"profile": "platform"\n\t\t\t}]\n\t\t},\n\t\t{\n\t\t\t"id": "33139c53-38e4-5e58-bb11-ecce4985b1fb",\n\t\t\t"title": "International",\n\t\t\t"subject": [{\n\t\t\t\t"code": "platform:patv:14",\n\t\t\t\t"profile": "platform"\n\t\t\t}]\n\t\t},\n\t\t{\n\t\t\t"id": "1a8b9f29-ac88-54d1-814c-4d51fbbc3986",\n\t\t\t"title": "Irish Radio",\n\t\t\t"subject": [{\n\t\t\t\t"code": "platform:patv:13",\n\t\t\t\t"profile": "platform"\n\t\t\t}]\n\t\t},\n\t\t{\n\t\t\t"id": "afff7fdb-4da4-5c49-8e06-94be28be1ffc",\n\t\t\t"title": "Saorsat",\n\t\t\t"subject": [{\n\t\t\t\t"code": "platform:patv:9",\n\t\t\t\t"profile": "platform"\n\t\t\t}]\n\t\t},\n\t\t{\n\t\t\t"id": "01c13cf5-d37a-5158-a614-592c37514ebc",\n\t\t\t"title": "Saorview",\n\t\t\t"subject": [{\n\t\t\t\t"code": "platform:patv:8",\n\t\t\t\t"profile": "platform"\n\t\t\t}]\n\t\t},\n\t\t{\n\t\t\t"id": "d3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3",\n\t\t\t"title": "Sky HD",\n\t\t\t"subject": [{\n\t\t\t\t"code": "platform:patv:1",\n\t\t\t\t"profile": "platform"\n\t\t\t}]\n\t\t},\n\t\t{\n\t\t\t"id": "663c1c3c-e306-59fc-a51b-53faa97640fa",\n\t\t\t"title": "Sky SD",\n\t\t\t"subject": [{\n\t\t\t\t"code": "platform:patv:2",\n\t\t\t\t"profile": "platform"\n\t\t\t}]\n\t\t},\n\t\t{\n\t\t\t"id": "04330045-d657-56a4-92ca-3c3df585ccf5",\n\t\t\t"title": "TalkTalk YouView",\n\t\t\t"subject": [{\n\t\t\t\t"code": "platform:patv:12",\n\t\t\t\t"profile": "platform"\n\t\t\t}]\n\t\t},\n\t\t{\n\t\t\t"id": "972ff074-8146-554a-b0b9-9b20238f1553",\n\t\t\t"title": "Virgin",\n\t\t\t"subject": [{\n\t\t\t\t"code": "platform:patv:5",\n\t\t\t\t"profile": "platform"\n\t\t\t}]\n\t\t},\n\t\t{\n\t\t\t"id": "77167797-7f2e-5076-9eaf-8be13fc65ff3",\n\t\t\t"title": "Virgin Media Ireland",\n\t\t\t"subject": [{\n\t\t\t\t"code": "platform:patv:7",\n\t\t\t\t"profile": "platform"\n\t\t\t}]\n\t\t},\n\t\t{\n\t\t\t"id": "752f9903-b233-58f9-9b38-65f16f09a65b",\n\t\t\t"title": "YouView",\n\t\t\t"subject": [{\n\t\t\t\t"code": "platform:patv:10",\n\t\t\t\t"profile": "platform"\n\t\t\t}]\n\t\t}\n\t]\n}',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: '',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Platform Collection',
      tags: ['Platform'],
    }),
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
    '/platform/:platformId',
    describeRoute({
      description: 'Return the content of the selected platform.',
      operationId: 'getPlatform',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n\t"id": "d3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3",\n\t"title": "Sky HD",\n\t"subject": [{\n\t\t"code": "platform:patv:1",\n\t\t"profile": "platform"\n\t}]\n}',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: '',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Platform Detail',
      tags: ['Platform'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          platformId: Type.Optional(
            Type.String({ default: 'd3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/:platformId/region',
    describeRoute({
      description: 'Return a list of regions for a platform.',
      operationId: 'listPlatformRegions',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n\t"hasNext": false,\n\t"total": 3,\n\t"item": [{\n\t\t\t"id": "b7ca55cd-8528-5422-bb04-5c14491a3274",\n\t\t\t"title": "Anglia",\n\t\t\t"subject": [{\n\t\t\t\t"code": "region:patv:1",\n\t\t\t\t"profile": "region"\n\t\t\t}]\n\t\t},\n\t\t{\n\t\t\t"id": "de884ff9-8ab7-5edc-a16a-7f4ad9dbf166",\n\t\t\t"title": "Cambridgeshire",\n\t\t\t"subject": [{\n\t\t\t\t"code": "region:patv:2",\n\t\t\t\t"profile": "region"\n\t\t\t}]\n\t\t},\n\t\t{\n\t\t\t"id": "b21a3fcd-36cd-5d12-8536-52cdc9ef63b4",\n\t\t\t"title": "Channel Islands",\n\t\t\t"subject": [{\n\t\t\t\t"code": "region:patv:3",\n\t\t\t\t"profile": "region"\n\t\t\t}]\n\t\t}\n\t]\n}',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: '',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Platform Region Collection',
      tags: ['Platform'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          platformId: Type.Optional(
            Type.String({ default: 'd3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3' }),
          ),
        }),
      ),
    ),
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
