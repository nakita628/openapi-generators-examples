import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { GroundhogSchema, PredictionSchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1',
    describeRoute({
      description: 'Returns a welcome message.',
      operationId: 'root',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                '/': {
                  value: {
                    _links: {
                      groundhog: {
                        href: 'https://groundhog-day.com/api/v1/groundhogs/wiarton-willie',
                      },
                      groundhogs: { href: 'https://groundhog-day.com/api/v1/groundhogs' },
                      predictions: {
                        href: 'https://groundhog-day.com/api/v1/predictions?year=2022',
                      },
                      self: { href: 'https://groundhog-day.com/api/v1/' },
                      spec: { href: 'https://groundhog-day.com/api/v1/spec' },
                    },
                    message:
                      'Hello! Welcome to the Groundhog Day API: the leading Groundhog Day data source',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    _links: Schema.optionalKey(
                      Schema.Struct({
                        groundhog: Schema.optionalKey(Schema.Struct({ href: Schema.String })),
                        groundhogs: Schema.optionalKey(Schema.Struct({ href: Schema.String })),
                        predictions: Schema.optionalKey(Schema.Struct({ href: Schema.String })),
                        self: Schema.optionalKey(Schema.Struct({ href: Schema.String })),
                        spec: Schema.optionalKey(Schema.Struct({ href: Schema.String })),
                      }),
                    ),
                    message: Schema.String,
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Root',
      tags: ['info'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groundhogs',
    describeRoute({
      description: 'Returns all prognosticating animals with their known predictions.',
      operationId: 'groundhogs',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                '/groundhogs': {
                  value: {
                    groundhogs: [
                      {
                        active: 1,
                        city: 'Punxsutawney',
                        contact: '',
                        coordinates: '40.9311988,-78.9622483',
                        country: 'USA',
                        currentPrediction: 'https://www.groundhog.org/prognostication',
                        description:
                          'Punxsutawney Phil is a superstar prognosticating groundhog from Punxsutawney, Pennsylvania. He makes his predictions from his burrow on Gobler’s Knob. According to legend, Phil has made weather prognostications since 1886, owing his improbably long life to the miraculous “groundhog nog” administered at the annual Groundhog Picnic.',
                        id: 1,
                        image: 'https://groundhog-day.com/images/ghogs/punxsutawney-phil.png',
                        isGroundhog: 1,
                        name: 'Punxsutawney Phil',
                        predictions: [
                          {
                            details:
                              'At 7:25 a.m. with 18,000 Phil Phans present, Phil saw his shadow! Six More Weeks of Winter!',
                            shadow: 1,
                            year: 2018,
                          },
                          {
                            details: 'NO Shadow at 7:28 AM; 14º fog & mist with -1º Wind Chill.',
                            shadow: 0,
                            year: 2019,
                          },
                          {
                            details: 'NO Shadow at 7:26 AM; 30º with light snow falling.',
                            shadow: 0,
                            year: 2020,
                          },
                          {
                            details:
                              'Shadow at 7:25 AM; 19º with light snow. Coronavirus fear prohibits crowds on Gobbler’s Knob.',
                            shadow: 1,
                            year: 2021,
                          },
                          {
                            details:
                              'Shadow at 7:27 AM; 27º with clear skies. A loyal crowd of thousands returned to Gobbler’s Knob.',
                            shadow: 1,
                            year: 2022,
                          },
                        ],
                        predictionsCount: 127,
                        region: 'Pennsylvania',
                        shortname: 'Phil',
                        slug: 'punxsutawney-phil',
                        source: 'https://www.groundhog.org/history-past-predictions',
                        type: 'Groundhog',
                      },
                      {
                        active: 1,
                        city: 'Barrington',
                        contact: '',
                        coordinates: '43.5623505,-65.5700017',
                        country: 'Canada',
                        currentPrediction:
                          'https://twitter.com/CailinONeil/status/1488894511107485702',
                        description:
                          'Lucy the Lobster makes Groundhog Day predictions on February 2nd to kick off the Lobster Crawl festival in Barrington, Nova Scotia. The Municipality of Barrington says Lucy is the only prognosticating crustacean to make a prediction in Canada. Bill Murray was reported as being bemused by the idea of a lobster forecaster.',
                        id: 51,
                        image: 'https://groundhog-day.com/images/ghogs/lucy-the-lobster.png',
                        isGroundhog: 0,
                        name: 'Lucy the Lobster',
                        predictions: [
                          { details: '', shadow: 0, year: 2018 },
                          { details: '', shadow: 1, year: 2019 },
                          { details: '', shadow: 1, year: 2020 },
                          { details: '', shadow: null, year: 2021 },
                          { details: '', shadow: 1, year: 2022 },
                        ],
                        predictionsCount: 4,
                        region: 'Nova Scotia',
                        shortname: 'Lucy',
                        slug: 'lucy-the-lobster',
                        source: 'https://twitter.com/lucylobsterns',
                        type: 'Atlantic lobster',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ groundhogs: Schema.optionalKey(Schema.Array(GroundhogSchema)) }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get all groundhogs',
      tags: ['groundhogs'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Canada or USA'] }),
          ),
          isGroundhog: Schema.optionalKey(Schema.Literals(['1', '0', 'true', 'false'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groundhogs/:slug',
    describeRoute({
      description: 'Returns a prognosticating animal and its known predictions.',
      operationId: 'groundhog',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                '/groundhogs/lucy-the-lobster': {
                  value: {
                    groundhog: {
                      active: 1,
                      city: 'Barrington',
                      contact: '',
                      coordinates: '43.5623505,-65.5700017',
                      country: 'Canada',
                      currentPrediction:
                        'https://twitter.com/CailinONeil/status/1488894511107485702',
                      description:
                        'Lucy the Lobster makes Groundhog Day predictions on February 2nd to kick off the Lobster Crawl festival in Barrington, Nova Scotia. The Municipality of Barrington says Lucy is the only prognosticating crustacean to make a prediction in Canada. Bill Murray was reported as being bemused by the idea of a lobster forecaster.',
                      id: 51,
                      image: 'https://groundhog-day.com/images/ghogs/lucy-the-lobster.png',
                      isGroundhog: 0,
                      name: 'Lucy the Lobster',
                      predictions: [
                        { details: '', shadow: 0, year: 2018 },
                        { details: '', shadow: 1, year: 2019 },
                        { details: '', shadow: 1, year: 2020 },
                        { details: '', shadow: null, year: 2021 },
                        { details: '', shadow: 1, year: 2022 },
                      ],
                      predictionsCount: 4,
                      region: 'Nova Scotia',
                      shortname: 'Lucy',
                      slug: 'lucy-the-lobster',
                      source: 'https://twitter.com/lucylobsterns',
                      type: 'Atlantic lobster',
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ groundhog: Schema.optionalKey(GroundhogSchema) }),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                '/groundhogs/punxsutawney-paul': {
                  value: {
                    error: {
                      message:
                        "BadRequestError: Bad groundhog identifier ('punxsutawney-paul'), maybe you spelled it wrong?",
                      status: 400,
                      timestamp: '2022-10-03T03:37:51.567Z',
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.Struct({
                        message: Schema.String,
                        status: Schema.Number.check(Schema.isInt()),
                        timestamp: Schema.String,
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Get a groundhog by slug',
      tags: ['groundhogs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/predictions',
    describeRoute({
      description: 'Get all predictions for a given year.',
      operationId: 'predictions',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                '/predictions?year=2020': {
                  value: {
                    predictions: [
                      {
                        details: 'NO Shadow at 7:26 AM; 30º with light snow falling.',
                        groundhog: {
                          active: 1,
                          city: 'Punxsutawney',
                          contact: '',
                          coordinates: '40.9311988,-78.9622483',
                          country: 'USA',
                          currentPrediction: 'https://www.groundhog.org/prognostication',
                          description:
                            'Punxsutawney Phil is a superstar prognosticating groundhog from Punxsutawney, Pennsylvania. He makes his predictions from his burrow on Gobler’s Knob. According to legend, Phil has made weather prognostications since 1886, owing his improbably long life to the miraculous “groundhog nog” administered at the annual Groundhog Picnic.',
                          id: 1,
                          image: 'https://groundhog-day.com/images/ghogs/punxsutawney-phil.png',
                          isGroundhog: 1,
                          name: 'Punxsutawney Phil',
                          predictionsCount: 127,
                          region: 'Pennsylvania',
                          shortname: 'Phil',
                          slug: 'punxsutawney-phil',
                          source: 'https://www.groundhog.org/history-past-predictions',
                          type: 'Groundhog',
                        },
                        shadow: 0,
                        year: 2020,
                      },
                      {
                        details: '',
                        groundhog: {
                          active: 1,
                          city: 'Barrington',
                          contact: '',
                          coordinates: '43.5623505,-65.5700017',
                          country: 'Canada',
                          currentPrediction:
                            'https://twitter.com/CailinONeil/status/1488894511107485702',
                          description:
                            'Lucy the Lobster makes Groundhog Day predictions on February 2nd to kick off the Lobster Crawl festival in Barrington, Nova Scotia. The Municipality of Barrington says Lucy is the only prognosticating crustacean to make a prediction in Canada. Bill Murray was reported as being bemused by the idea of a lobster forecaster.',
                          id: 51,
                          image: 'https://groundhog-day.com/images/ghogs/lucy-the-lobster.png',
                          isGroundhog: 0,
                          name: 'Lucy the Lobster',
                          predictionsCount: 127,
                          region: 'Nova Scotia',
                          shortname: 'Lucy',
                          slug: 'lucy-the-lobster',
                          source: 'https://twitter.com/lucylobsterns',
                          type: 'Atlantic lobster',
                        },
                        shadow: 1,
                        year: 2020,
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    predictions: Schema.optionalKey(Schema.Array(PredictionSchema)),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '302': {
          description: 'Found',
          headers: {
            location: { description: '/api/v1/predictions?year=2022', schema: { type: 'string' } },
          },
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                '/predictions?year=1800': {
                  value: {
                    error: {
                      message:
                        "BadRequestError: The 'year' must be between 1886 and 2022 (inclusive).",
                      status: 400,
                      timestamp: '2022-10-03T03:38:55.169Z',
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.Struct({
                        message: Schema.String,
                        status: Schema.Number.check(Schema.isInt()),
                        timestamp: Schema.String,
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Get predictions for a given year',
      tags: ['predictions'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1886)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/spec',
    describeRoute({
      description: 'Gets the schema for the JSON API as a yaml file.',
      operationId: 'spec',
      responses: {
        '200': {
          description: 'OK',
          headers: {
            'content-disposition': {
              description: 'attachment; filename="Groundhog-Day-API.v1.yaml"',
              schema: { type: 'string' },
            },
            'content-type': { description: 'text/yaml; charset=UTF-8', schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get JSON schema',
      tags: ['info'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
