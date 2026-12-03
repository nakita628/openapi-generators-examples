import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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

export const searchHandler = new Hono()
  .get(
    '/search/v1/dataset',
    describeRoute({
      description: '',
      operationId: 'Get datasets',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    datasets: [
                      {
                        attribution: 'The Big Cities Health Coalition',
                        categories: ['education', 'health'],
                        created_at: '2015-09-01T19:23:15.000Z',
                        dataset_url: 'https://bchi.bigcitieshealth.org/d/rwyf-6cby',
                        description:
                          'This dataset illustrates health status of 26 of the nation’s largest and most urban cities as captured by 34 health (and six demographics-related) indicators. These indicators represent some of the leading causes of morbidity and mortality in the United States and leading priorities of national, state, and local health agencies. Public health data were captured in nine overarching categories: HIV/AIDS, cancer, nutrition/physical activity/obesity, food safety, infectious disease, maternal and child health, tobacco, injury/violence, and behavioral health/substance abuse.',
                        dev_docs_url:
                          'https://dev.socrata.com/foundry/bchi.bigcitieshealth.org/ffnx-yiyc',
                        domain: 'bchi.bigcitieshealth.org',
                        domain_url: 'http://bchi.bigcitieshealth.org',
                        name: 'Big Cities Health Data Inventory',
                        updated_at: '2016-06-27T19:10:04.000Z',
                      },
                      {
                        attribution: 'Public Health - Seattle & King County',
                        categories: ['health'],
                        created_at: '2014-03-06T23:17:51.000Z',
                        dataset_url: 'https://data.kingcounty.gov/d/ajpg-dges',
                        description:
                          'Health reporting area (HRA) and zip code-level indicators for monitoring the impact of the Affordable Care Act in King County, WA. Topic areas range from access to care to population health. Imported to Socrata to allow data to be pulled as JSON from SODA to feed into Leaflet.js-based maps on an external site.',
                        dev_docs_url:
                          'https://dev.socrata.com/foundry/data.kingcounty.gov/t34p-gkbv',
                        domain: 'data.kingcounty.gov',
                        domain_url: 'http://data.kingcounty.gov',
                        name: 'King County Health Reform Indicators',
                        updated_at: '2014-12-17T00:09:12.000Z',
                      },
                    ],
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get datasets',
      tags: [],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          entity_id: Type.Optional(Type.String()),
          dataset_id: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '10',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          app_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-app-token': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/v1/question',
    describeRoute({
      description: '',
      operationId: 'Get questions',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    questions: [
                      {
                        entity: { id: '310M200US42660', name: 'Seattle Metro Area (WA)' },
                        metric: 'population',
                        text: 'What is the population count of Seattle Metro Area (WA)?',
                        variable_name: 'population count',
                        vector: 'population',
                      },
                      {
                        entity: { id: '310M200US42660', name: 'Seattle Metro Area (WA)' },
                        metric: 'business_and_finance',
                        text: 'What is the business and finance employment rate of Seattle Metro Area (WA)?',
                        variable_name: 'business and finance employment rate',
                        vector: 'occupations',
                      },
                    ],
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get questions',
      tags: [],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.String(),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '10',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          app_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-app-token': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
