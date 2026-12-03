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

export const scheduleHandler = new Hono().get(
  '/schedule',
  describeRoute({
    description:
      'The schedule endpoint produces a linear TV schedule for a given channel and date range.\n\n - The date range supplied must be no larger than 21 days.\n - If no end data is passed the API will default to start date + 24 hours.',
    operationId: 'listSchedule',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value:
                  '{\n\t"hasNext": false,\n\t"total": 3,\n\t"item": [{\n\t\t\t"id": "8d37623a-a2c5-429a-ab1b-a2fd32a99830",\n\t\t\t"title": "Weather for the Week Ahead",\n\t\t\t"dateTime": "2018-09-11T00:25:00.000Z",\n\t\t\t"duration": 5,\n\t\t\t"certification": {},\n\t\t\t"meta": {},\n\t\t\t"attribute": [\n\t\t\t\t"subtitles",\n\t\t\t\t"16x9",\n\t\t\t\t"hd"\n\t\t\t],\n\t\t\t"summary": {},\n\t\t\t"asset": {\n\t\t\t\t"id": "fcb7f5ac-8745-5644-a4a8-854eecf9ed7f",\n\t\t\t\t"type": "episode",\n\t\t\t\t"certification": {},\n\t\t\t\t"meta": {},\n\t\t\t\t"category": [{\n\t\t\t\t\t\t"code": "news-current-affairs",\n\t\t\t\t\t\t"name": "News/Current Affairs"\n\t\t\t\t\t},\n\t\t\t\t\t{\n\t\t\t\t\t\t"code": "news-current-affairs:weather",\n\t\t\t\t\t\t"name": "Weather",\n\t\t\t\t\t\t"dvb": "2F03"\n\t\t\t\t\t}\n\t\t\t\t],\n\t\t\t\t"attribute": [],\n\t\t\t\t"summary": {},\n\t\t\t\t"media": [],\n\t\t\t\t"related": [{\n\t\t\t\t\t"type": "series",\n\t\t\t\t\t"id": "6953ebec-f877-5881-8dae-33329dc7dab2",\n\t\t\t\t\t"title": "Weather for the Week Ahead",\n\t\t\t\t\t"subject": [{\n\t\t\t\t\t\t"code": "series:patv:12838",\n\t\t\t\t\t\t"profile": "asset"\n\t\t\t\t\t}],\n\t\t\t\t\t"media": [{\n\t\t\t\t\t\t"kind": "image:asset",\n\t\t\t\t\t\t"copyright": "BBC iPlayer",\n\t\t\t\t\t\t"rendition": {\n\t\t\t\t\t\t\t"default": {\n\t\t\t\t\t\t\t\t"href": "https://tv.assets.pressassociation.io/f6edde30-7a58-57f7-a186-1c96bea11b9d.jpg"\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t},\n\t\t\t\t\t\t"expiry": "2018-09-18T00:00:00.000Z"\n\t\t\t\t\t}]\n\t\t\t\t}],\n\t\t\t\t"subject": [{\n\t\t\t\t\t"code": "programme:patv:3070067",\n\t\t\t\t\t"profile": "asset"\n\t\t\t\t}],\n\t\t\t\t"link": []\n\t\t\t}\n\t\t},\n\t\t{\n\t\t\t"id": "5b3249e1-766d-4e6e-ad82-043f993630b7",\n\t\t\t"title": "BBC News",\n\t\t\t"dateTime": "2018-09-11T00:30:00.000Z",\n\t\t\t"duration": 270,\n\t\t\t"certification": {},\n\t\t\t"meta": {},\n\t\t\t"attribute": [\n\t\t\t\t"subtitles",\n\t\t\t\t"16x9",\n\t\t\t\t"hd"\n\t\t\t],\n\t\t\t"summary": {},\n\t\t\t"asset": {\n\t\t\t\t"id": "89e90a81-01bd-5837-8166-8d850963e430",\n\t\t\t\t"type": "episode",\n\t\t\t\t"title": "10/09/2018",\n\t\t\t\t"certification": {},\n\t\t\t\t"meta": {},\n\t\t\t\t"category": [],\n\t\t\t\t"attribute": [],\n\t\t\t\t"summary": {},\n\t\t\t\t"contributor": [],\n\t\t\t\t"media": [],\n\t\t\t\t"related": [{\n\t\t\t\t\t"type": "series",\n\t\t\t\t\t"id": "6725dbee-4db4-50c6-b3cc-d5162ca8a231",\n\t\t\t\t\t"title": "BBC News",\n\t\t\t\t\t"subject": [{\n\t\t\t\t\t\t"code": "series:patv:212735",\n\t\t\t\t\t\t"profile": "asset"\n\t\t\t\t\t}],\n\t\t\t\t\t"media": [{\n\t\t\t\t\t\t"kind": "image:asset",\n\t\t\t\t\t\t"copyright": "BBC",\n\t\t\t\t\t\t"rendition": {\n\t\t\t\t\t\t\t"default": {\n\t\t\t\t\t\t\t\t"href": "https://tv.assets.pressassociation.io/36e7ad3d-6ab6-5ae6-b911-5e2c333e1478.jpg"\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t},\n\t\t\t\t\t\t"expiry": "2018-09-18T00:00:00.000Z"\n\t\t\t\t\t}]\n\t\t\t\t}],\n\t\t\t\t"subject": [{\n\t\t\t\t\t"code": "programme:patv:3074741",\n\t\t\t\t\t"profile": "asset"\n\t\t\t\t}],\n\t\t\t\t"link": []\n\t\t\t}\n\t\t},\n\t\t{\n\t\t\t"id": "c30669b1-056b-4bf5-a8a2-3fe75355b038",\n\t\t\t"title": "Breakfast",\n\t\t\t"dateTime": "2018-09-11T05:00:00.000Z",\n\t\t\t"duration": 195,\n\t\t\t"certification": {},\n\t\t\t"meta": {},\n\t\t\t"attribute": [\n\t\t\t\t"subtitles",\n\t\t\t\t"16x9",\n\t\t\t\t"interactive-content",\n\t\t\t\t"hd"\n\t\t\t],\n\t\t\t"summary": {\n\t\t\t\t"short": "Presented by Dan Walker and Naga Munchetty",\n\t\t\t\t"medium": "A round-up of national and international news, plus current affairs, arts and entertainment, and weather. Presented by Dan Walker and Naga Munchetty"\n\t\t\t},\n\t\t\t"asset": {\n\t\t\t\t"id": "62ab7c29-311e-56ef-8584-06a5fb134a47",\n\t\t\t\t"type": "episode",\n\t\t\t\t"title": "11/09/2018",\n\t\t\t\t"certification": {},\n\t\t\t\t"meta": {},\n\t\t\t\t"category": [],\n\t\t\t\t"attribute": [],\n\t\t\t\t"summary": {\n\t\t\t\t\t"short": "Presented by Dan Walker and Naga Munchetty",\n\t\t\t\t\t"medium": "A round-up of national and international news, plus current affairs, arts and entertainment, and weather. Presented by Dan Walker and Naga Munchetty"\n\t\t\t\t},\n\t\t\t\t"contributor": [],\n\t\t\t\t"media": [],\n\t\t\t\t"related": [{\n\t\t\t\t\t"type": "series",\n\t\t\t\t\t"id": "0cb4dfe4-9fb4-5ccc-85fc-f7794b5267dd",\n\t\t\t\t\t"title": "Breakfast",\n\t\t\t\t\t"subject": [{\n\t\t\t\t\t\t"code": "series:patv:15041",\n\t\t\t\t\t\t"profile": "asset"\n\t\t\t\t\t}],\n\t\t\t\t\t"media": [{\n\t\t\t\t\t\t"kind": "image:asset",\n\t\t\t\t\t\t"copyright": "BBC",\n\t\t\t\t\t\t"rendition": {\n\t\t\t\t\t\t\t"default": {\n\t\t\t\t\t\t\t\t"href": "https://tv.assets.pressassociation.io/b9bc4659-ce07-55ac-894d-66e2bfe95c9a.jpg"\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t},\n\t\t\t\t\t\t"expiry": "2018-09-18T00:00:00.000Z"\n\t\t\t\t\t}]\n\t\t\t\t}],\n\t\t\t\t"subject": [{\n\t\t\t\t\t"code": "programme:patv:3069479",\n\t\t\t\t\t"profile": "asset"\n\t\t\t\t}],\n\t\t\t\t"link": []\n\t\t\t}\n\t\t}\n\t]\n}',
              },
            },
            schema: resolver(toStandardSchemaV1(Type.Object({}))),
          },
        },
        description: '',
      },
    },
    security: [{ apikey: [] }],
    summary: 'Schedule Collection',
    tags: ['Schedule'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        channelId: Type.String(),
        start: Type.Optional(Type.String({ pattern: 'date-time', default: '2015-05-05T00:00:00' })),
        end: Type.Optional(Type.String({ pattern: 'date-time', default: '2015-05-06T00:00:00' })),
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
