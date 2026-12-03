import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const featureHandler = new Hono()
  .get(
    '/feature',
    describeRoute({
      description: 'Return a collection of Feature.',
      operationId: 'listFeatures',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n\t"id": "98bfb7dc-2531-56b7-acb0-fdbe1b8c1e48",\n\t"start": "2018-08-31T23:00:00.000Z",\n\t"end": "2018-09-30T22:59:59.999Z",\n\t"type": "monthly-all4",\n\t"selection": [{\n\t\t\t"available": "2018-09-08T00:00:00.000Z",\n\t\t\t"summary": {\n\t\t\t\t"long": "(Available now) Remember an Icelandic crime series called Case, which was available early in 2017? The Court is its prequel, set in the offices of a Reykjavik law firm. Lawyers Brynhildur and Hordur offer support to their colleague, Logi Traustason, when he becomes increasingly obsessed with solving a bizarre incident from his youth that led him to his incarceration for manslaughter. The Court, or Rettur as it\'s known in its native country, is Iceland\'s most acclaimed crime series ever, and after watching the first episode, you\'ll realise why."\n\t\t\t},\n\t\t\t"attribute": [],\n\t\t\t"asset": {\n\t\t\t\t"id": "b171d710-cfce-5cf0-835d-f5d99d7f3b49",\n\t\t\t\t"type": "episode",\n\t\t\t\t"certification": {},\n\t\t\t\t"meta": {},\n\t\t\t\t"category": [{\n\t\t\t\t\t\t"code": "movie-drama",\n\t\t\t\t\t\t"name": "Movie/Drama"\n\t\t\t\t\t},\n\t\t\t\t\t{\n\t\t\t\t\t\t"code": "movie-drama:detective-thriller",\n\t\t\t\t\t\t"name": "Detective/Thriller",\n\t\t\t\t\t\t"dvb": "1100"\n\t\t\t\t\t}\n\t\t\t\t],\n\t\t\t\t"attribute": [],\n\t\t\t\t"summary": {\n\t\t\t\t\t"short": "Icelandic crime drama, starring Magnús Jónsson"\n\t\t\t\t},\n\t\t\t\t"media": [],\n\t\t\t\t"contributor": [],\n\t\t\t\t"related": [{\n\t\t\t\t\t"type": "series",\n\t\t\t\t\t"id": "5c6f9b04-ed1f-5c64-b4da-44527804f319",\n\t\t\t\t\t"title": "The Court",\n\t\t\t\t\t"subject": [{\n\t\t\t\t\t\t"code": "series:patv:266353",\n\t\t\t\t\t\t"profile": "asset"\n\t\t\t\t\t}],\n\t\t\t\t\t"media": []\n\t\t\t\t}],\n\t\t\t\t"subject": [{\n\t\t\t\t\t"code": "programme:patv:3071733",\n\t\t\t\t\t"profile": "asset"\n\t\t\t\t}],\n\t\t\t\t"link": []\n\t\t\t}\n\t\t},\n\t\t{\n\t\t\t"available": "2018-09-08T00:00:00.000Z",\n\t\t\t"summary": {\n\t\t\t\t"long": "(From Friday) After Friday, when the internationally renowned VICE channel makes 900 hours of its award-winning programmes available via All 4, viewers really won\'t be able to say they can\'t find anything to watch anymore. Among the highlights we can expect Jamali Maddix\'s documentary series Hate Thy Neighbour, the Emmy-nominated travel series Gaycation, Black Market, which is a personal project for The Wire and Boardwalk Empire star Michael K Williams, and Needles and Pins, an in-depth look at the tattoo scene."\n\t\t\t},\n\t\t\t"attribute": [],\n\t\t\t"asset": {\n\t\t\t\t"id": "ef8805aa-ee59-5985-aa15-86b755c63e83",\n\t\t\t\t"type": "episode",\n\t\t\t\t"certification": {},\n\t\t\t\t"meta": {},\n\t\t\t\t"category": [{\n\t\t\t\t\t\t"code": "social-political-issues-economics",\n\t\t\t\t\t\t"name": "Social/Political Issues/Economics"\n\t\t\t\t\t},\n\t\t\t\t\t{\n\t\t\t\t\t\t"code": "social-political-issues-economics:general",\n\t\t\t\t\t\t"name": "General",\n\t\t\t\t\t\t"dvb": "8000"\n\t\t\t\t\t}\n\t\t\t\t],\n\t\t\t\t"attribute": [],\n\t\t\t\t"summary": {\n\t\t\t\t\t"short": "All4 on demand platform"\n\t\t\t\t},\n\t\t\t\t"contributor": [],\n\t\t\t\t"media": [],\n\t\t\t\t"related": [{\n\t\t\t\t\t"type": "series",\n\t\t\t\t\t"id": "5b1ff7e7-5cbc-5e80-a9b3-1b065d384ac9",\n\t\t\t\t\t"title": "Vice",\n\t\t\t\t\t"subject": [{\n\t\t\t\t\t\t"code": "series:patv:266357",\n\t\t\t\t\t\t"profile": "asset"\n\t\t\t\t\t}],\n\t\t\t\t\t"media": []\n\t\t\t\t}],\n\t\t\t\t"subject": [{\n\t\t\t\t\t"code": "programme:patv:3071756",\n\t\t\t\t\t"profile": "asset"\n\t\t\t\t}],\n\t\t\t\t"link": []\n\t\t\t}\n\t\t},\n\t\t{\n\t\t\t"available": "2018-09-01T00:00:00.000Z",\n\t\t\t"summary": {},\n\t\t\t"attribute": [],\n\t\t\t"asset": {\n\t\t\t\t"id": "bc0324e2-14d3-51fc-aff4-012ba9871ffb",\n\t\t\t\t"type": "episode",\n\t\t\t\t"title": "Box Set",\n\t\t\t\t"certification": {},\n\t\t\t\t"meta": {},\n\t\t\t\t"category": [],\n\t\t\t\t"attribute": [],\n\t\t\t\t"summary": {\n\t\t\t\t\t"short": "Drama following a group of young people in Chester",\n\t\t\t\t\t"medium": "Drama following the lives and loves of young people in Chester",\n\t\t\t\t\t"long": "Drama following the lives and loves of a group of teenagers and young adults in Chester"\n\t\t\t\t},\n\t\t\t\t"contributor": [],\n\t\t\t\t"media": [],\n\t\t\t\t"related": [{\n\t\t\t\t\t"type": "series",\n\t\t\t\t\t"id": "895826b7-cce2-52fb-91bd-46419c793880",\n\t\t\t\t\t"title": "Hollyoaks",\n\t\t\t\t\t"subject": [{\n\t\t\t\t\t\t"code": "series:patv:798",\n\t\t\t\t\t\t"profile": "asset"\n\t\t\t\t\t}],\n\t\t\t\t\t"media": []\n\t\t\t\t}],\n\t\t\t\t"subject": [{\n\t\t\t\t\t"code": "programme:patv:3049329",\n\t\t\t\t\t"profile": "asset"\n\t\t\t\t}],\n\t\t\t\t"link": []\n\t\t\t}\n\t\t}\n\t]\n}',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: '',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Feature Collection',
      tags: ['Feature'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('netflix-monthly')),
          ),
          date: Schema.String.check(Schema.isPattern(/date/)).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2018-09-15')),
          ),
          start: Schema.String.check(Schema.isPattern(/date/)).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2018-09-15')),
          ),
          end: Schema.String.check(Schema.isPattern(/date/)).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2018-10-15')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/feature/:featureId',
    describeRoute({
      description: 'Return the content of the selected feature.',
      operationId: 'getFeature',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n\t"id": "98bfb7dc-2531-56b7-acb0-fdbe1b8c1e48",\n\t"start": "2018-08-31T23:00:00.000Z",\n\t"end": "2018-09-30T22:59:59.999Z",\n\t"type": "monthly-all4",\n\t"selection": [{\n\t\t\t"available": "2018-09-08T00:00:00.000Z",\n\t\t\t"summary": {\n\t\t\t\t"long": "(Available now) Remember an Icelandic crime series called Case, which was available early in 2017? The Court is its prequel, set in the offices of a Reykjavik law firm. Lawyers Brynhildur and Hordur offer support to their colleague, Logi Traustason, when he becomes increasingly obsessed with solving a bizarre incident from his youth that led him to his incarceration for manslaughter. The Court, or Rettur as it\'s known in its native country, is Iceland\'s most acclaimed crime series ever, and after watching the first episode, you\'ll realise why."\n\t\t\t},\n\t\t\t"attribute": [],\n\t\t\t"asset": {\n\t\t\t\t"id": "b171d710-cfce-5cf0-835d-f5d99d7f3b49",\n\t\t\t\t"type": "episode",\n\t\t\t\t"certification": {},\n\t\t\t\t"meta": {},\n\t\t\t\t"category": [{\n\t\t\t\t\t\t"code": "movie-drama",\n\t\t\t\t\t\t"name": "Movie/Drama"\n\t\t\t\t\t},\n\t\t\t\t\t{\n\t\t\t\t\t\t"code": "movie-drama:detective-thriller",\n\t\t\t\t\t\t"name": "Detective/Thriller",\n\t\t\t\t\t\t"dvb": "1100"\n\t\t\t\t\t}\n\t\t\t\t],\n\t\t\t\t"attribute": [],\n\t\t\t\t"summary": {\n\t\t\t\t\t"short": "Icelandic crime drama, starring Magnús Jónsson"\n\t\t\t\t},\n\t\t\t\t"contributor": [],\n\t\t\t\t"media": [],\n\t\t\t\t"related": [{\n\t\t\t\t\t"type": "series",\n\t\t\t\t\t"id": "5c6f9b04-ed1f-5c64-b4da-44527804f319",\n\t\t\t\t\t"title": "The Court",\n\t\t\t\t\t"subject": [{\n\t\t\t\t\t\t"code": "series:patv:266353",\n\t\t\t\t\t\t"profile": "asset"\n\t\t\t\t\t}],\n\t\t\t\t\t"media": []\n\t\t\t\t}],\n\t\t\t\t"subject": [{\n\t\t\t\t\t"code": "programme:patv:3071733",\n\t\t\t\t\t"profile": "asset"\n\t\t\t\t}],\n\t\t\t\t"link": []\n\t\t\t}\n\t\t},\n\t\t{\n\t\t\t"available": "2018-09-08T00:00:00.000Z",\n\t\t\t"summary": {\n\t\t\t\t"long": "(From Friday) After Friday, when the internationally renowned VICE channel makes 900 hours of its award-winning programmes available via All 4, viewers really won\'t be able to say they can\'t find anything to watch anymore. Among the highlights we can expect Jamali Maddix\'s documentary series Hate Thy Neighbour, the Emmy-nominated travel series Gaycation, Black Market, which is a personal project for The Wire and Boardwalk Empire star Michael K Williams, and Needles and Pins, an in-depth look at the tattoo scene."\n\t\t\t},\n\t\t\t"attribute": [],\n\t\t\t"asset": {\n\t\t\t\t"id": "ef8805aa-ee59-5985-aa15-86b755c63e83",\n\t\t\t\t"type": "episode",\n\t\t\t\t"certification": {},\n\t\t\t\t"meta": {},\n\t\t\t\t"category": [{\n\t\t\t\t\t\t"code": "social-political-issues-economics",\n\t\t\t\t\t\t"name": "Social/Political Issues/Economics"\n\t\t\t\t\t},\n\t\t\t\t\t{\n\t\t\t\t\t\t"code": "social-political-issues-economics:general",\n\t\t\t\t\t\t"name": "General",\n\t\t\t\t\t\t"dvb": "8000"\n\t\t\t\t\t}\n\t\t\t\t],\n\t\t\t\t"attribute": [],\n\t\t\t\t"summary": {\n\t\t\t\t\t"short": "All4 on demand platform"\n\t\t\t\t},\n\t\t\t\t"media": [],\n\t\t\t\t"contributor": [],\n\t\t\t\t"related": [{\n\t\t\t\t\t"type": "series",\n\t\t\t\t\t"id": "5b1ff7e7-5cbc-5e80-a9b3-1b065d384ac9",\n\t\t\t\t\t"title": "Vice",\n\t\t\t\t\t"subject": [{\n\t\t\t\t\t\t"code": "series:patv:266357",\n\t\t\t\t\t\t"profile": "asset"\n\t\t\t\t\t}],\n\t\t\t\t\t"media": []\n\t\t\t\t}],\n\t\t\t\t"subject": [{\n\t\t\t\t\t"code": "programme:patv:3071756",\n\t\t\t\t\t"profile": "asset"\n\t\t\t\t}],\n\t\t\t\t"link": []\n\t\t\t}\n\t\t},\n\t\t{\n\t\t\t"available": "2018-09-01T00:00:00.000Z",\n\t\t\t"summary": {},\n\t\t\t"attribute": [],\n\t\t\t"asset": {\n\t\t\t\t"id": "bc0324e2-14d3-51fc-aff4-012ba9871ffb",\n\t\t\t\t"type": "episode",\n\t\t\t\t"title": "Box Set",\n\t\t\t\t"certification": {},\n\t\t\t\t"meta": {},\n\t\t\t\t"category": [],\n\t\t\t\t"attribute": [],\n\t\t\t\t"summary": {\n\t\t\t\t\t"short": "Drama following a group of young people in Chester",\n\t\t\t\t\t"medium": "Drama following the lives and loves of young people in Chester",\n\t\t\t\t\t"long": "Drama following the lives and loves of a group of teenagers and young adults in Chester"\n\t\t\t\t},\n\t\t\t\t"media": [],\n\t\t\t\t"contributor": [],\n\t\t\t\t"related": [{\n\t\t\t\t\t"type": "series",\n\t\t\t\t\t"id": "895826b7-cce2-52fb-91bd-46419c793880",\n\t\t\t\t\t"title": "Hollyoaks",\n\t\t\t\t\t"subject": [{\n\t\t\t\t\t\t"code": "series:patv:798",\n\t\t\t\t\t\t"profile": "asset"\n\t\t\t\t\t}],\n\t\t\t\t\t"media": []\n\t\t\t\t}],\n\t\t\t\t"subject": [{\n\t\t\t\t\t"code": "programme:patv:3049329",\n\t\t\t\t\t"profile": "asset"\n\t\t\t\t}],\n\t\t\t\t"link": []\n\t\t\t}\n\t\t}\n\t]\n}',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: '',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Feature Detail',
      tags: ['Feature'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ featureId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
