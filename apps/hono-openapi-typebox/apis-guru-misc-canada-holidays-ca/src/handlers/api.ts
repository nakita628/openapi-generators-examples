import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, HolidaySchema, ProvinceSchema } from '../components'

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

export const apiHandler = new Hono()
  .get(
    '/api/v1',
    describeRoute({
      description: 'Returns a welcome message.',
      operationId: 'Root',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                '/': {
                  value: {
                    _links: {
                      holidays: { href: 'https://canada-holidays.ca/api/v1/holidays' },
                      provinces: { href: 'https://canada-holidays.ca/api/v1/provinces' },
                      self: { href: 'https://canada-holidays.ca/api/v1/' },
                      spec: { href: 'https://canada-holidays.ca/api/v1/spec' },
                    },
                    message:
                      'Hello / Bonjour! Welcome to the Canada Holidays API / Bienvenue dans l’API canadienne des jours fériés',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    _links: Type.Optional(
                      Type.Object({
                        holidays: Type.Optional(
                          Type.Object({
                            href: Type.Optional(
                              Type.String({
                                description: 'Domain to get all holidays',
                                examples: ['https://canada-holidays.ca/api/v1/holidays'],
                              }),
                            ),
                          }),
                        ),
                        provinces: Type.Optional(
                          Type.Object({
                            href: Type.Optional(
                              Type.String({
                                description: 'Domain to get all provinces',
                                examples: ['https://canada-holidays.ca/api/v1/provinces'],
                              }),
                            ),
                          }),
                        ),
                        self: Type.Optional(
                          Type.Object({
                            href: Type.Optional(
                              Type.String({
                                description: 'Root domain',
                                examples: ['https://canada-holidays.ca/api/v1/'],
                              }),
                            ),
                          }),
                        ),
                        spec: Type.Optional(
                          Type.Object({
                            href: Type.Optional(
                              Type.String({ examples: ['https://canada-holidays.ca/api/v1/spec'] }),
                            ),
                          }),
                        ),
                      }),
                    ),
                    message: Type.Optional(
                      Type.String({
                        description: 'A welcome message',
                        examples: ['Hello / Bonjour!'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'root',
      tags: ['info'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/holidays',
    describeRoute({
      description:
        'Returns Canadian public holidays. Each holiday lists the regions that observe it.',
      operationId: 'Holidays',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                '/holidays': {
                  value: {
                    holidays: [
                      {
                        date: '2023-01-01',
                        federal: 1,
                        id: 1,
                        nameEn: 'New Year’s Day',
                        nameFr: 'Jour de l’An',
                        observedDate: '2023-01-02',
                        provinces: [
                          {
                            id: 'AB',
                            nameEn: 'Alberta',
                            nameFr: 'Alberta',
                            sourceEn: 'General holidays in Alberta',
                            sourceLink:
                              'https://www.alberta.ca/alberta-general-holidays.aspx#jumplinks-1',
                          },
                          {
                            id: 'BC',
                            nameEn: 'British Columbia',
                            nameFr: 'Colombie-Britannique',
                            sourceEn: 'Statutory Holidays in British Columbia',
                            sourceLink:
                              'https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/statutory-holidays#body',
                          },
                          {
                            id: 'MB',
                            nameEn: 'Manitoba',
                            nameFr: 'Manitoba',
                            sourceEn: 'General holidays in Manitoba',
                            sourceLink:
                              'https://www.gov.mb.ca/labour/standards/doc,gen-holidays-after-april-30-07,factsheet.html#q12',
                          },
                          {
                            id: 'NB',
                            nameEn: 'New Brunswick',
                            nameFr: 'Nouveau-Brunswick',
                            sourceEn: '10 prescribed days of rest',
                            sourceLink:
                              'https://www2.gnb.ca/content/gnb/en/departments/elg/local_government/content/governance/content/days_of_rest_act/faq.html#2',
                          },
                          {
                            id: 'NL',
                            nameEn: 'Newfoundland and Labrador',
                            nameFr: 'Terre-Neuve-et-Labrador',
                            sourceEn: 'Public holidays in Newfoundland',
                            sourceLink:
                              'https://gist.github.com/pcraig3/81dff348ddf52777c9f918c3032531bd',
                          },
                          {
                            id: 'NT',
                            nameEn: 'Northwest Territories',
                            nameFr: 'Territoires du Nord-Ouest',
                            sourceEn: 'Employment Standards, Northwest Territories',
                            sourceLink:
                              'https://www.ece.gov.nt.ca/en/services/employment-standards/frequently-asked-questions#Statutory%20Holidays',
                          },
                          {
                            id: 'NS',
                            nameEn: 'Nova Scotia',
                            nameFr: 'Nouvelle-Écosse',
                            sourceEn: 'Paid holidays in Nova Scotia',
                            sourceLink:
                              'https://novascotia.ca/lae/employmentrights/holidaychart.asp',
                          },
                          {
                            id: 'NU',
                            nameEn: 'Nunavut',
                            nameFr: 'Nunavut',
                            sourceEn: 'Nunavut General Holidays',
                            sourceLink: 'https://nu-lsco.ca/faq-s?tmpl=component&faqid=11',
                          },
                          {
                            id: 'ON',
                            nameEn: 'Ontario',
                            nameFr: 'Ontario',
                            sourceEn: 'Ontario Public holidays',
                            sourceLink:
                              'https://www.ontario.ca/document/your-guide-employment-standards-act-0/public-holidays',
                          },
                          {
                            id: 'PE',
                            nameEn: 'Prince Edward Island',
                            nameFr: 'Île-du-Prince-Édouard',
                            sourceEn: 'PEI Paid Holidays',
                            sourceLink:
                              'https://www.princeedwardisland.ca/en/information/economic-growth-tourism-and-culture/paid-holidays',
                          },
                          {
                            id: 'QC',
                            nameEn: 'Quebec',
                            nameFr: 'Québec',
                            sourceEn: 'Jours fériés, chômés et payés',
                            sourceLink:
                              'https://www2.gouv.qc.ca/entreprises/portail/quebec/ressourcesh?lang=fr&g=ressourcesh&sg=personnel&t=o&e=2318829344:3908165687',
                          },
                          {
                            id: 'SK',
                            nameEn: 'Saskatchewan',
                            nameFr: 'Saskatchewan',
                            sourceEn: 'Saskatchewan Public Holidays',
                            sourceLink:
                              'https://www.saskatchewan.ca/business/employment-standards/public-statutory-holidays/list-of-saskatchewan-public-holidays',
                          },
                          {
                            id: 'YT',
                            nameEn: 'Yukon',
                            nameFr: 'Yukon',
                            sourceEn: 'Yukon statutory holiday dates',
                            sourceLink:
                              'https://yukon.ca/en/doing-business/employer-responsibilities/find-yukon-statutory-holiday',
                          },
                        ],
                      },
                      {
                        date: '2023-02-20',
                        federal: 0,
                        id: 2,
                        nameEn: 'Louis Riel Day',
                        nameFr: 'Journée Louis Riel',
                        observedDate: '2023-02-20',
                        provinces: [
                          {
                            id: 'MB',
                            nameEn: 'Manitoba',
                            nameFr: 'Manitoba',
                            sourceEn: 'General holidays in Manitoba',
                            sourceLink:
                              'https://www.gov.mb.ca/labour/standards/doc,gen-holidays-after-april-30-07,factsheet.html#q12',
                          },
                        ],
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ holidays: Type.Optional(Type.Array(HolidaySchema)) }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get all holidays',
      tags: ['holidays'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          year: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '2023' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 2016,
                  () => 'must be >= 2016',
                ),
                (value) => Number(value) <= 2029,
                () => 'must be <= 2029',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          federal: Type.Optional(
            Type.Union([
              Type.Literal('1'),
              Type.Literal('0'),
              Type.Literal('true'),
              Type.Literal('false'),
            ]),
          ),
          optional: Type.Optional(
            Type.Union(
              [Type.Literal('1'), Type.Literal('0'), Type.Literal('true'), Type.Literal('false')],
              { default: 'false' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/holidays/:holidayId',
    describeRoute({
      description:
        'Returns one Canadian statutory holiday by integer id. Returns a 404 response for invalid ids.',
      operationId: 'Holiday',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                '/holidays/32': {
                  value: {
                    holiday: {
                      date: '2023-12-26',
                      federal: 1,
                      id: 32,
                      nameEn: 'Boxing Day',
                      nameFr: 'Lendemain de Noël',
                      observedDate: '2023-12-26',
                      provinces: [
                        {
                          id: 'NL',
                          nameEn: 'Newfoundland and Labrador',
                          nameFr: 'Terre-Neuve-et-Labrador',
                          sourceEn: 'Public holidays in Newfoundland',
                          sourceLink:
                            'https://gist.github.com/pcraig3/81dff348ddf52777c9f918c3032531bd',
                        },
                        {
                          id: 'ON',
                          nameEn: 'Ontario',
                          nameFr: 'Ontario',
                          sourceEn: 'Ontario Public holidays',
                          sourceLink:
                            'https://www.ontario.ca/document/your-guide-employment-standards-act-0/public-holidays',
                        },
                      ],
                    },
                  },
                },
                '/holidays/32?optional=true': {
                  value: {
                    holiday: {
                      date: '2023-12-26',
                      federal: 1,
                      id: 32,
                      nameEn: 'Boxing Day',
                      nameFr: 'Lendemain de Noël',
                      observedDate: '2023-12-26',
                      provinces: [
                        {
                          id: 'NL',
                          nameEn: 'Newfoundland and Labrador',
                          nameFr: 'Terre-Neuve-et-Labrador',
                          sourceEn: 'Public holidays in Newfoundland',
                          sourceLink:
                            'https://gist.github.com/pcraig3/81dff348ddf52777c9f918c3032531bd',
                        },
                        {
                          id: 'ON',
                          nameEn: 'Ontario',
                          nameFr: 'Ontario',
                          sourceEn: 'Ontario Public holidays',
                          sourceLink:
                            'https://www.ontario.ca/document/your-guide-employment-standards-act-0/public-holidays',
                        },
                        {
                          id: 'AB',
                          nameEn: 'Alberta',
                          nameFr: 'Alberta',
                          optional: 1,
                          sourceEn: 'General holidays in Alberta',
                          sourceLink:
                            'https://www.alberta.ca/alberta-general-holidays.aspx#jumplinks-1',
                        },
                        {
                          id: 'BC',
                          nameEn: 'British Columbia',
                          nameFr: 'Colombie-Britannique',
                          optional: 1,
                          sourceEn: 'Statutory Holidays in British Columbia',
                          sourceLink:
                            'https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/statutory-holidays#body',
                        },
                        {
                          id: 'MB',
                          nameEn: 'Manitoba',
                          nameFr: 'Manitoba',
                          optional: 1,
                          sourceEn: 'General holidays in Manitoba',
                          sourceLink:
                            'https://www.gov.mb.ca/labour/standards/doc,gen-holidays-after-april-30-07,factsheet.html#q12',
                        },
                      ],
                    },
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(Type.Object({ holiday: Type.Optional(HolidaySchema) })),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                '/holidays/100': {
                  value: {
                    error: {
                      message: 'Error: request.params.holidayId should be <= 31',
                      status: 400,
                      timestamp: '2020-04-28T03:59:56.605Z',
                    },
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(Type.Object({ error: Type.Optional(ErrorSchema) })),
              ),
            },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Get a holiday by id',
      tags: ['holidays'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          holidayId: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 32,
              () => 'must be <= 32',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          year: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '2023' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 2016,
                  () => 'must be >= 2016',
                ),
                (value) => Number(value) <= 2029,
                () => 'must be <= 2029',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          optional: Type.Optional(
            Type.Union(
              [Type.Literal('1'), Type.Literal('0'), Type.Literal('true'), Type.Literal('false')],
              { default: 'false' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/provinces',
    describeRoute({
      description:
        'Returns provinces and territories in Canada. Each province or territory lists its associated holidays.',
      operationId: 'Provinces',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                '/provinces': {
                  value: {
                    provinces: [
                      {
                        holidays: [
                          {
                            date: '2023-01-01',
                            federal: 1,
                            id: 1,
                            nameEn: 'New Year’s Day',
                            nameFr: 'Jour de l’An',
                            observedDate: '2023-01-02',
                          },
                          {
                            date: '2023-02-20',
                            federal: 0,
                            id: 4,
                            nameEn: 'Family Day',
                            nameFr: 'Fête de la famille',
                            observedDate: '2023-02-20',
                          },
                        ],
                        id: 'AB',
                        nameEn: 'Alberta',
                        nameFr: 'Alberta',
                        nextHoliday: {
                          date: '2023-01-01',
                          federal: 1,
                          id: 1,
                          nameEn: 'New Year’s Day',
                          nameFr: 'Jour de l’An',
                          observedDate: '2023-01-02',
                        },
                        sourceEn: 'General holidays in Alberta',
                        sourceLink:
                          'https://www.alberta.ca/alberta-general-holidays.aspx#jumplinks-1',
                      },
                      {
                        holidays: [
                          {
                            date: '2023-01-01',
                            federal: 1,
                            id: 1,
                            nameEn: 'New Year’s Day',
                            nameFr: 'Jour de l’An',
                            observedDate: '2023-01-02',
                          },
                          {
                            date: '2023-02-20',
                            federal: 0,
                            id: 4,
                            nameEn: 'Family Day',
                            nameFr: 'Fête de la famille',
                            observedDate: '2023-02-20',
                          },
                        ],
                        id: 'BC',
                        nameEn: 'British Columbia',
                        nameFr: 'Colombie-Britannique',
                        nextHoliday: {
                          date: '2023-01-01',
                          federal: 1,
                          id: 1,
                          nameEn: 'New Year’s Day',
                          nameFr: 'Jour de l’An',
                          observedDate: '2023-01-02',
                        },
                        sourceEn: 'Statutory Holidays in British Columbia',
                        sourceLink:
                          'https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/statutory-holidays#body',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ provinces: Type.Optional(Type.Array(ProvinceSchema)) }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get all provinces',
      tags: ['provinces'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          year: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '2023' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 2016,
                  () => 'must be >= 2016',
                ),
                (value) => Number(value) <= 2029,
                () => 'must be <= 2029',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          optional: Type.Optional(
            Type.Union(
              [Type.Literal('1'), Type.Literal('0'), Type.Literal('true'), Type.Literal('false')],
              { default: 'false' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/provinces/:provinceId',
    describeRoute({
      description:
        'Returns a Canadian province or territory with its associated holidays. Returns a 404 response for invalid abbreviations.',
      operationId: 'Province',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                '/provinces/MB': {
                  value: {
                    province: {
                      holidays: [
                        {
                          date: '2023-01-01',
                          federal: 1,
                          id: 1,
                          nameEn: 'New Year’s Day',
                          nameFr: 'Jour de l’An',
                          observedDate: '2023-01-02',
                        },
                        {
                          date: '2023-02-20',
                          federal: 0,
                          id: 2,
                          nameEn: 'Louis Riel Day',
                          nameFr: 'Journée Louis Riel',
                          observedDate: '2023-02-20',
                        },
                        {
                          date: '2023-04-07',
                          federal: 1,
                          id: 7,
                          nameEn: 'Good Friday',
                          nameFr: 'Vendredi saint',
                          observedDate: '2023-04-07',
                        },
                        {
                          date: '2023-05-22',
                          federal: 1,
                          id: 11,
                          nameEn: 'Victoria Day',
                          nameFr: 'Fête de la Reine',
                          observedDate: '2023-05-22',
                        },
                        {
                          date: '2023-07-01',
                          federal: 1,
                          id: 15,
                          nameEn: 'Canada Day',
                          nameFr: 'Fête du Canada',
                          observedDate: '2023-07-03',
                        },
                        {
                          date: '2023-09-04',
                          federal: 1,
                          id: 26,
                          nameEn: 'Labour Day',
                          nameFr: 'Fête du travail',
                          observedDate: '2023-09-04',
                        },
                        {
                          date: '2023-10-09',
                          federal: 1,
                          id: 29,
                          nameEn: 'Thanksgiving',
                          nameFr: 'Action de grâce',
                          observedDate: '2023-10-09',
                        },
                        {
                          date: '2023-12-25',
                          federal: 1,
                          id: 31,
                          nameEn: 'Christmas Day',
                          nameFr: 'Noël',
                          observedDate: '2023-12-25',
                        },
                      ],
                      id: 'MB',
                      nameEn: 'Manitoba',
                      nameFr: 'Manitoba',
                      nextHoliday: {
                        date: '2023-01-01',
                        federal: 1,
                        id: 1,
                        nameEn: 'New Year’s Day',
                        nameFr: 'Jour de l’An',
                        observedDate: '2023-01-02',
                      },
                      sourceEn: 'General holidays in Manitoba',
                      sourceLink:
                        'https://www.gov.mb.ca/labour/standards/doc,gen-holidays-after-april-30-07,factsheet.html#q12',
                    },
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(Type.Object({ province: Type.Optional(ProvinceSchema) })),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                '/provinces/100': {
                  value: {
                    error: {
                      message:
                        'Error: request.params.provinceId should be equal to one of the allowed values: AB, BC, MB, NB, NL, NS, NT, NU, ON, PE, QC, SK, YT',
                      status: 400,
                      timestamp: '2020-04-28T04:02:38.813Z',
                    },
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(Type.Object({ error: Type.Optional(ErrorSchema) })),
              ),
            },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Get a province or territory by abbreviation',
      tags: ['provinces'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          provinceId: Type.Union(
            [
              Type.Literal('AB'),
              Type.Literal('BC'),
              Type.Literal('MB'),
              Type.Literal('NB'),
              Type.Literal('NL'),
              Type.Literal('NS'),
              Type.Literal('NT'),
              Type.Literal('NU'),
              Type.Literal('ON'),
              Type.Literal('PE'),
              Type.Literal('QC'),
              Type.Literal('SK'),
              Type.Literal('YT'),
            ],
            { examples: ['MB'] },
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          year: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '2023' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 2016,
                  () => 'must be >= 2016',
                ),
                (value) => Number(value) <= 2029,
                () => 'must be <= 2029',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          optional: Type.Optional(
            Type.Union(
              [Type.Literal('1'), Type.Literal('0'), Type.Literal('true'), Type.Literal('false')],
              { default: 'false' },
            ),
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
      operationId: 'Spec',
      responses: {
        '200': {
          description: 'OK',
          headers: {
            'content-type': { description: 'text/yaml; charset=UTF-8', schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get JSON schema',
      tags: ['info'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
