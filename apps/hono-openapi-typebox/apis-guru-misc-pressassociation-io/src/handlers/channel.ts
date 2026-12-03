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

export const channelHandler = new Hono()
  .get(
    '/channel',
    describeRoute({
      description:
        'If you are interested in a list of channels that have had there schedule updated you can filter by the following query params.\n - scheduleStart\n - scheduleEnd\n - scheduleUpdatedSince\n\nadding these query params will filter the channel collection to only return channels that have been updated within the given range, updatedSince stores the state of your previous call.\n\nExample Usage: Every 10 minutes get me the channels that have updated schedules for the next 2 weeks.\n\n/channel?platform={uuid}&scheduleStart={today}&scheduleEnd={today + 2 weeks}&updatedSince={10 minutes ago}\n\nAlso please note epg numbers are only exposed when a platform and region are passed to the query.',
      operationId: 'listChannels',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n\t"hasNext": false,\n\t"total": 4,\n\t"item": [{\n\t\t\t"id": "39a2da9d-dfff-5c6c-8117-43f7d97c992a",\n\t\t\t"title": "Sky Arts HD",\n\t\t\t"epg": "122",\n\t\t\t"attribute": [\n\t\t\t\t"hd"\n\t\t\t],\n\t\t\t"meta": {},\n\t\t\t"category": [{\n\t\t\t\t"code": "entertainment",\n\t\t\t\t"name": "Entertainment"\n\t\t\t}],\n\t\t\t"media": [{\n\t\t\t\t"kind": "image:logo",\n\t\t\t\t"rendition": {\n\t\t\t\t\t"default": {\n\t\t\t\t\t\t"href": "https://tv.assets.pressassociation.io/703fd0ae-9879-5931-aabd-e28d924881b2.png"\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}],\n\t\t\t"subject": [{\n\t\t\t\t"code": "channel:patv:1356",\n\t\t\t\t"profile": "channel"\n\t\t\t}]\n\t\t},\n\t\t{\n\t\t\t"id": "5c56dba8-10dd-5b7e-aa9d-0317867ec2c9",\n\t\t\t"title": "Sky Atlantic",\n\t\t\t"epg": "808",\n\t\t\t"attribute": [],\n\t\t\t"meta": {},\n\t\t\t"category": [{\n\t\t\t\t"code": "entertainment",\n\t\t\t\t"name": "Entertainment"\n\t\t\t}],\n\t\t\t"media": [{\n\t\t\t\t"kind": "image:logo",\n\t\t\t\t"rendition": {\n\t\t\t\t\t"default": {\n\t\t\t\t\t\t"href": "https://tv.assets.pressassociation.io/9815ca87-c213-5c76-8ccc-244f698b391b.png"\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}],\n\t\t\t"subject": [{\n\t\t\t\t"code": "channel:patv:1628",\n\t\t\t\t"profile": "channel"\n\t\t\t}]\n\t\t},\n\t\t{\n\t\t\t"id": "a09789e9-1ed1-5dc9-9bb0-843240810372",\n\t\t\t"title": "Sky Atlantic +1",\n\t\t\t"epg": "208",\n\t\t\t"attribute": [],\n\t\t\t"meta": {},\n\t\t\t"category": [{\n\t\t\t\t"code": "entertainment",\n\t\t\t\t"name": "Entertainment"\n\t\t\t}],\n\t\t\t"media": [{\n\t\t\t\t"kind": "image:logo",\n\t\t\t\t"rendition": {\n\t\t\t\t\t"default": {\n\t\t\t\t\t\t"href": "https://tv.assets.pressassociation.io/9b7e7ce9-a080-5f64-b22a-e09bb62b5c92.png"\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}],\n\t\t\t"subject": [{\n\t\t\t\t"code": "channel:patv:1757",\n\t\t\t\t"profile": "channel"\n\t\t\t}]\n\t\t},\n\t\t{\n\t\t\t"id": "17430b79-ac54-55a9-8530-1b62247e9d9f",\n\t\t\t"title": "Sky Atlantic HD",\n\t\t\t"epg": "108",\n\t\t\t"attribute": [\n\t\t\t\t"hd"\n\t\t\t],\n\t\t\t"meta": {},\n\t\t\t"category": [{\n\t\t\t\t"code": "entertainment",\n\t\t\t\t"name": "Entertainment"\n\t\t\t}],\n\t\t\t"media": [{\n\t\t\t\t"kind": "image:logo",\n\t\t\t\t"rendition": {\n\t\t\t\t\t"default": {\n\t\t\t\t\t\t"href": "https://tv.assets.pressassociation.io/9f1a0be2-570d-56cf-a0ed-07f8efcec6b1.png"\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}],\n\t\t\t"subject": [{\n\t\t\t\t"code": "channel:patv:1629",\n\t\t\t\t"profile": "channel"\n\t\t\t}]\n\t\t}\n\t]\n}',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: '',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Channel Collection',
      tags: ['Channel'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          platformId: Type.Optional(
            Type.String({ default: 'd3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3' }),
          ),
          regionId: Type.Optional(Type.String({ default: 'afa4f624-da9b-54ce-b514-570345dbbdce' })),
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
          date: Type.Optional(Type.String({ pattern: 'date', default: '2018-09-15' })),
          scheduleStart: Type.Optional(
            Type.String({ pattern: 'date-time', default: '2015-05-05T00:00:00' }),
          ),
          scheduleEnd: Type.Optional(
            Type.String({ pattern: 'date-time', default: '2015-05-06T00:00:00' }),
          ),
          scheduleUpdatedSince: Type.Optional(
            Type.String({ pattern: 'date-time', default: '2015-05-05T00:00:00' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channel/:channelId',
    describeRoute({
      description: 'Return the content of the selected channel.',
      operationId: 'getChannel',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n\t"id": "04498b90-567b-56f0-a4ee-793c4d5d1f40",\n\t"title": "BBC One HD",\n\t"attribute": [\n\t\t"hd"\n\t],\n\t"meta": {\n\t\t"live-stream": "https://www.bbc.co.uk/tv/bbcone/live"\n\t},\n\t"category": [{\n\t\t"code": "entertainment",\n\t\t"name": "Entertainment"\n\t}],\n\t"media": [{\n\t\t"kind": "image:logo",\n\t\t"rendition": {\n\t\t\t"default": {\n\t\t\t\t"href": "https://tv.assets.pressassociation.io/ea24a3e3-bd81-53fe-9d30-b0cbcea05abf.png"\n\t\t\t}\n\t\t}\n\t}],\n\t"subject": [{\n\t\t\t"code": "channel:patv:1609",\n\t\t\t"profile": "channel"\n\t\t},\n\t\t{\n\t\t\t"code": "channel:youview:1182",\n\t\t\t"profile": "channel"\n\t\t}\n\t]\n}',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: '',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Channel Detail',
      tags: ['Channel'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ channelId: Type.String() }))),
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
