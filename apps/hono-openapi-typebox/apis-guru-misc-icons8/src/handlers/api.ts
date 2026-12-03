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

export const apiHandler = new Hono()
  .get(
    '/api/iconsets/v3/categories?platform=:platform&language=:language',
    describeRoute({
      description:
        'The operation will not return the categories that have less than 10 icons.\nWe need it to test the categories without showing garbage on the production website.',
      operationId: 'Categories',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    parameters: { language: '', platform: '' },
                    result: {
                      categories: [
                        {
                          category_code: '',
                          category_name: '',
                          subcategory: [
                            {
                              icons: [
                                {
                                  common_icon_id: 0,
                                  created: '',
                                  features: { bitmap: 0, nolink: 0, vector: 0 },
                                  id: 0,
                                  name: '',
                                  platform_code: '',
                                  svg: '',
                                  url: '',
                                },
                              ],
                              subcategory_code: '',
                              subcategory_name: '',
                            },
                          ],
                        },
                        {
                          api_code: 'Alphabet',
                          category_code: '',
                          category_name: '',
                          name: 'Alphabet',
                          subcategory: [
                            {
                              icons: [
                                {
                                  common_icon_id: 0,
                                  created: '',
                                  features: { bitmap: 0, nolink: 0, vector: 0 },
                                  id: 0,
                                  name: '',
                                  platform_code: '',
                                  svg: '',
                                  url: '',
                                },
                              ],
                              subcategory_code: '',
                              subcategory_name: '',
                            },
                          ],
                        },
                        {
                          api_code: 'Very_Basic',
                          category_code: '',
                          category_name: '',
                          name: 'Very Basic',
                          subcategory: [
                            {
                              icons: [
                                {
                                  common_icon_id: 0,
                                  created: '',
                                  features: { bitmap: 0, nolink: 0, vector: 0 },
                                  id: 0,
                                  name: '',
                                  platform_code: '',
                                  svg: '',
                                  url: '',
                                },
                              ],
                              subcategory_code: '',
                              subcategory_name: '',
                            },
                          ],
                        },
                        {
                          api_code: 'Photo_Video',
                          category_code: '',
                          category_name: '',
                          name: 'Photo and Video',
                          subcategory: [
                            {
                              icons: [
                                {
                                  common_icon_id: 0,
                                  created: '',
                                  features: { bitmap: 0, nolink: 0, vector: 0 },
                                  id: 0,
                                  name: '',
                                  platform_code: '',
                                  svg: '',
                                  url: '',
                                },
                              ],
                              subcategory_code: '',
                              subcategory_name: '',
                            },
                          ],
                        },
                      ],
                    },
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    parameters: Type.Optional(
                      Type.Object(
                        {
                          language: Type.Optional(Type.String()),
                          platform: Type.Optional(Type.String()),
                        },
                        { description: 'copy of the input parameters from the request' },
                      ),
                    ),
                    result: Type.Optional(
                      Type.Object(
                        { categories: Type.Optional(Type.Array(Type.Any())) },
                        { description: 'the result of operation' },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Categories',
      tags: [],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          platform: Type.Union([
            Type.Literal('ios7'),
            Type.Literal('win8'),
            Type.Literal('win10'),
            Type.Literal('android'),
            Type.Literal('androidL'),
            Type.Literal('color'),
            Type.Literal('office'),
          ]),
          language: Type.Union([
            Type.Literal('en-US'),
            Type.Literal('fr-FR'),
            Type.Literal('de-DE'),
            Type.Literal('it-IT'),
            Type.Literal('pt-BR'),
            Type.Literal('pl-PL'),
            Type.Literal('ru-RU'),
            Type.Literal('es-ES'),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/iconsets/v3/category?category=:category&subcategory=:subcategory&amount=:amount&offset=:offset&platform=:platform&language=:language',
    describeRoute({
      description: '',
      operationId: 'By Category',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    parameters: {
                      amount: 0,
                      category: '',
                      language: '',
                      offset: '',
                      platform: '',
                      subcategory: '',
                    },
                    result: {
                      category: [
                        {
                          category_code: '',
                          category_name: '',
                          subcategory: [
                            {
                              icons: [
                                {
                                  common_icon_id: 0,
                                  created: '',
                                  features: { bitmap: 0, nolink: 0, vector: 0 },
                                  id: 0,
                                  name: '',
                                  platform_code: '',
                                  svg: '',
                                  url: '',
                                },
                              ],
                              subcategory_code: '',
                              subcategory_name: '',
                            },
                          ],
                        },
                        {
                          category: 'Very Basic',
                          common_icon_id: '72',
                          created: '2015-05-21T05:28:59+00:00',
                          features: { bitmap: '1', nolink: '1', vector: '1' },
                          id: '12229',
                          name: 'Home',
                          platform_code: 'color',
                          share: {
                            png: [
                              { link: 'https://maxcdn.icons8.com/Share/google/h/home.png' },
                              {
                                link: 'https://maxcdn.icons8.com/Share/twitter/h/home.png',
                                type: 'twitter',
                              },
                              {
                                link: 'https://maxcdn.icons8.com/Share/social/h/home.png',
                                type: 'social',
                              },
                            ],
                            url: 'http://ic8.link/12229',
                          },
                          subcategory: { api_code: 'website_sections', name: 'Website Sections' },
                          svg: '/* Plain SVG content here */',
                          url: '/web-app/12229/home',
                          vector: {
                            eps: 'absolute/private/url/to/home.eps',
                            pdf: 'absolute/private/url/to/home.pdf',
                            'svg-editable': 'absolute/private/url/to/original/home.svg',
                            'svg-simplified': 'absolute/private/url/to/simplified/home.svg',
                          },
                        },
                      ],
                    },
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    parameters: Type.Optional(
                      Type.Object(
                        {
                          amount: Type.Optional(Type.Number()),
                          category: Type.Optional(Type.String()),
                          language: Type.Optional(Type.String()),
                          offset: Type.Optional(Type.String()),
                          platform: Type.Optional(Type.String()),
                          subcategory: Type.Optional(Type.String()),
                        },
                        { description: 'copy of the input parameters from the request' },
                      ),
                    ),
                    result: Type.Optional(
                      Type.Object(
                        { category: Type.Optional(Type.Array(Type.Any())) },
                        { description: 'the result of operation' },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'By Category',
      tags: [],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          category: Type.String(),
          subcategory: Type.String(),
          amount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '25',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          platform: Type.Union([
            Type.Literal('ios7'),
            Type.Literal('win8'),
            Type.Literal('win10'),
            Type.Literal('android'),
            Type.Literal('androidL'),
            Type.Literal('color'),
            Type.Literal('office'),
          ]),
          language: Type.Union([
            Type.Literal('en-US'),
            Type.Literal('fr-FR'),
            Type.Literal('de-DE'),
            Type.Literal('it-IT'),
            Type.Literal('pt-BR'),
            Type.Literal('pl-PL'),
            Type.Literal('ru-RU'),
            Type.Literal('es-ES'),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/iconsets/v3/latest?term=:term&amount=:amount&offset=:offset&platform=:platform&language=:language',
    describeRoute({
      description: '',
      operationId: 'Latest',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    parameters: { amount: 0, language: '', offset: '', platform: '', term: '' },
                    result: {
                      latest: [
                        {
                          common_icon_id: 0,
                          created: 'color',
                          features: { bitmap: 0, nolink: 0, vector: 0 },
                          id: 0,
                          name: '',
                          platform_code: '',
                          share: { png: [{ link: '' }], url: '' },
                          subcategory: { api_code: '', name: '' },
                          svg: '',
                          vector: { eps: '', pdf: '', 'svg-simplified': '' },
                        },
                        {
                          common_icon_id: '72',
                          created: '2015-05-21T05:28:59+00:00',
                          features: { bitmap: '1', nolink: '1', vector: '1' },
                          id: '12229',
                          name: 'Home',
                          platform_code: 'color',
                          share: {
                            png: [
                              { link: 'https://maxcdn.icons8.com/Share/google/h/home.png' },
                              {
                                link: 'https://maxcdn.icons8.com/Share/twitter/h/home.png',
                                type: 'twitter',
                              },
                              {
                                link: 'https://maxcdn.icons8.com/Share/social/h/home.png',
                                type: 'social',
                              },
                            ],
                            url: 'http://ic8.link/12229',
                          },
                          subcategory: { api_code: '', name: '' },
                          svg: '',
                          url: '/web-app/12229/home',
                          vector: { eps: '', pdf: '', 'svg-simplified': '' },
                        },
                      ],
                    },
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    parameters: Type.Optional(
                      Type.Object(
                        {
                          amount: Type.Optional(Type.Number()),
                          language: Type.Optional(Type.String()),
                          offset: Type.Optional(Type.String()),
                          platform: Type.Optional(Type.String()),
                          term: Type.Optional(Type.String()),
                        },
                        { description: 'copy of the input parameters from the request' },
                      ),
                    ),
                    result: Type.Optional(
                      Type.Object(
                        { latest: Type.Optional(Type.Array(Type.Any())) },
                        { description: 'the result of operation' },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Latest',
      tags: [],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          amount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '25',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          platform: Type.Union([
            Type.Literal('ios7'),
            Type.Literal('win8'),
            Type.Literal('win10'),
            Type.Literal('android'),
            Type.Literal('androidL'),
            Type.Literal('color'),
            Type.Literal('office'),
          ]),
          language: Type.Union([
            Type.Literal('en-US'),
            Type.Literal('fr-FR'),
            Type.Literal('de-DE'),
            Type.Literal('it-IT'),
            Type.Literal('pt-BR'),
            Type.Literal('pl-PL'),
            Type.Literal('ru-RU'),
            Type.Literal('es-ES'),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/iconsets/v3/search?term=:term&amount=:amount&offset=:offset&platform=:platform&language=:language&exact_amount=:exact_amount',
    describeRoute({
      description: '',
      operationId: 'By Keyword v3',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    parameters: { amount: 0, language: '', offset: '', platform: '', term: '' },
                    result: {
                      search: [
                        {
                          common_icon_id: 0,
                          created: 'color',
                          features: { bitmap: 0, nolink: 0, vector: 0 },
                          id: 0,
                          name: '',
                          platform_code: '',
                          share: { png: [{ link: '' }], url: '' },
                          subcategory: { api_code: '', name: '' },
                          svg: '',
                          vector: { eps: '', pdf: '', 'svg-simplified': '' },
                        },
                        {
                          category: 'Very Basic',
                          common_icon_id: '72',
                          created: '2015-05-21T05:28:59+00:00',
                          features: { bitmap: '1', nolink: '1', vector: '1' },
                          id: '12229',
                          name: 'Home',
                          platform_code: 'color',
                          share: {
                            png: [
                              { link: 'https://maxcdn.icons8.com/Share/google/h/home.png' },
                              {
                                link: 'https://maxcdn.icons8.com/Share/twitter/h/home.png',
                                type: 'twitter',
                              },
                              {
                                link: 'https://maxcdn.icons8.com/Share/social/h/home.png',
                                type: 'social',
                              },
                            ],
                            url: 'http://ic8.link/12229',
                          },
                          subcategory: { api_code: 'website_sections', name: 'Website Sections' },
                          svg: '/* Plain SVG content here */',
                          url: '/web-app/12229/home',
                          vector: {
                            eps: 'absolute/private/url/to/home.eps',
                            pdf: 'absolute/private/url/to/home.pdf',
                            'svg-editable': 'absolute/private/url/to/original/home.svg',
                            'svg-simplified': 'absolute/private/url/to/simplified/home.svg',
                          },
                        },
                      ],
                    },
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    parameters: Type.Optional(
                      Type.Object(
                        {
                          amount: Type.Optional(Type.Number()),
                          language: Type.Optional(Type.String()),
                          offset: Type.Optional(Type.String()),
                          platform: Type.Optional(Type.String()),
                          term: Type.Optional(Type.String()),
                        },
                        { description: 'copy of the input parameters from the request' },
                      ),
                    ),
                    result: Type.Optional(
                      Type.Object(
                        { search: Type.Optional(Type.Array(Type.Any())) },
                        { description: 'the result of operation' },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'By Keyword v3',
      tags: [],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          term: Type.String(),
          amount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '25',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          exact_amount: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
          offset: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          platform: Type.Union([
            Type.Literal('ios7'),
            Type.Literal('win8'),
            Type.Literal('win10'),
            Type.Literal('android'),
            Type.Literal('androidL'),
            Type.Literal('color'),
            Type.Literal('office'),
          ]),
          language: Type.Union([
            Type.Literal('en-US'),
            Type.Literal('fr-FR'),
            Type.Literal('de-DE'),
            Type.Literal('it-IT'),
            Type.Literal('pt-BR'),
            Type.Literal('pl-PL'),
            Type.Literal('ru-RU'),
            Type.Literal('es-ES'),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/iconsets/v3/total?since=:since',
    describeRoute({
      description: '',
      operationId: 'Totals',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    parameters: { since: '' },
                    result: {
                      total: [
                        { api_code: 'ios7', name: '', total: 0 },
                        { api_code: 'win8', name: 'Windows 8/Metro', total: '802' },
                        { api_code: 'ios7', name: 'iPhone/iOS 7', total: '7379' },
                      ],
                    },
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    parameters: Type.Optional(
                      Type.Object(
                        { since: Type.Optional(Type.String()) },
                        { description: 'copy of the input parameters from the request' },
                      ),
                    ),
                    result: Type.Optional(
                      Type.Object(
                        { total: Type.Optional(Type.Array(Type.Any())) },
                        { description: 'the result of operation' },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Totals',
      tags: [],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ since: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/iconsets/v4/search?term=:term&amount=:amount&offset=:offset&platform=:platform&language=:language&exact_amount=:exact_amount',
    describeRoute({
      description: '',
      operationId: 'By Keyword v4',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    icons: [
                      {
                        category: 'Travel',
                        commonId: '3022',
                        commonName: 'sea-waves',
                        id: '23756',
                        name: 'Sea Waves',
                        platform: 'win10',
                        timestamp: '1461024690',
                      },
                      {
                        category: 'Animals',
                        commonId: '3035',
                        commonName: 'starfish',
                        id: '19995',
                        name: 'Sea Star',
                        platform: 'win10',
                        timestamp: '1450119085',
                      },
                    ],
                    parameters: {
                      'amount `50`': '',
                      language: 'en-US',
                      offset: '0',
                      platform: 'win10',
                      term: 'sea',
                    },
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    icons: Type.Optional(
                      Type.Array(Type.Any(), { description: 'the result of operation' }),
                    ),
                    parameters: Type.Optional(
                      Type.Object(
                        {
                          'amount `50`': Type.Optional(Type.String()),
                          language: Type.Optional(Type.String()),
                          offset: Type.Optional(Type.String()),
                          platform: Type.Optional(Type.String()),
                          term: Type.Optional(Type.String()),
                        },
                        { description: 'copy of the input parameters from the request' },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'By Keyword v4',
      tags: [],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          term: Type.String(),
          amount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '50',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          platform: Type.Optional(
            Type.Union(
              [
                Type.Literal('all'),
                Type.Literal('ios7'),
                Type.Literal('ios11'),
                Type.Literal('win8'),
                Type.Literal('win10'),
                Type.Literal('android'),
                Type.Literal('androidL'),
                Type.Literal('color'),
                Type.Literal('office'),
                Type.Literal('ultraviolet'),
                Type.Literal('nolan'),
                Type.Literal('p1em'),
                Type.Literal('dotty'),
                Type.Literal('dusk'),
                Type.Literal('Dusk_Wired'),
                Type.Literal('cotton'),
                Type.Literal('doodle'),
                Type.Literal('flat_round'),
              ],
              { default: 'all' },
            ),
          ),
          language: Type.Optional(
            Type.Union(
              [
                Type.Literal('en-US'),
                Type.Literal('fr-FR'),
                Type.Literal('de-DE'),
                Type.Literal('it-IT'),
                Type.Literal('pt-BR'),
                Type.Literal('pl-PL'),
                Type.Literal('ru-RU'),
                Type.Literal('es-ES'),
                Type.Literal('zh-CN'),
                Type.Literal('ja-JP'),
              ],
              { default: 'en-US' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/task/web-font/collection',
    describeRoute({
      description: '',
      operationId: 'From a Collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    messages: [
                      {
                        code: 'paid_feature',
                        description: 'Icons "dog", "cat" and 5 more were excluded',
                      },
                      {
                        code: 'not_possible',
                        description: 'Icons "dog-color" and "cat-color" were excluded',
                      },
                    ],
                    result: {
                      description: '',
                      id: 'abc-def',
                      results: { zip: 'https://st.icons8.com/zip/abc-def/icons8-font.zip' },
                      status: 'complete',
                      type: 'create_web_font',
                    },
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    messages: Type.Optional(Type.Array(Type.Any())),
                    result: Type.Optional(
                      Type.Object({
                        description: Type.Optional(
                          Type.String({ description: 'human readable description' }),
                        ),
                        id: Type.String({ description: 'task identifier' }),
                        results: Type.Optional(Type.Object({ zip: Type.Optional(Type.String()) })),
                        status: Type.String({ description: 'task status' }),
                        type: Type.String({ description: 'task type' }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'From a Collection',
      tags: [],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            auth: Type.Optional(
              Type.Object({ hash: Type.String({ description: 'Authorization hash' }) }),
            ),
            task: Type.Optional(
              Type.Object({
                arguments: Type.Optional(
                  Type.Object({
                    collection: Type.String({ description: 'collection identifier' }),
                    css_prefix: Type.Optional(
                      Type.String({
                        description: 'prefix for CSS rules, used to generate LESS/SCSS',
                        default: 'icons8',
                      }),
                    ),
                    css_rules_case: Type.Optional(
                      Type.Union([Type.Literal('lowercase'), Type.Literal('as_is')], {
                        description: 'glyph names conversion rule',
                        default: 'lowercase',
                      }),
                    ),
                    css_selector: Type.Optional(
                      Type.String({
                        description:
                          'template for glyph selector; placeholder {{glyph}} will be replaced with glyph names',
                        default: '.icons8-{{glyph}}',
                      }),
                    ),
                    font_name: Type.Optional(
                      Type.String({
                        description: 'name of iconic webfont',
                        default: 'font_icons8',
                      }),
                    ),
                  }),
                ),
              }),
            ),
          },
          {
            examples: [
              {
                auth: { hash: 'api-demo-user' },
                task: {
                  arguments: {
                    collection: 'bef787ce-41ad-4424-8e0e-19ce78e104c3',
                    css_prefix: 'icons8',
                    css_rules_case: 'lowercase',
                    css_selector: '.icons8-{{glyph}}',
                    font_name: 'Material Very Basic',
                  },
                },
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/task/web-font/icons',
    describeRoute({
      description: '',
      operationId: 'From Separate Icons',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    messages: [
                      {
                        code: 'paid_feature',
                        description: 'Icons "dog", "cat" and 5 more were excluded',
                      },
                      {
                        code: 'not_possible',
                        description: 'Icons "dog-color" and "cat-color" were excluded',
                      },
                    ],
                    result: {
                      description: '',
                      id: 'abc-def',
                      results: { zip: 'https://st.icons8.com/zip/abc-def/icons8-font.zip' },
                      status: 'complete',
                      type: 'create_web_font',
                    },
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    messages: Type.Optional(Type.Array(Type.Any())),
                    result: Type.Optional(
                      Type.Object({
                        description: Type.Optional(
                          Type.String({ description: 'human readable description' }),
                        ),
                        id: Type.String({ description: 'task identifier' }),
                        results: Type.Optional(Type.Object({ zip: Type.Optional(Type.String()) })),
                        status: Type.String({ description: 'task status' }),
                        type: Type.String({ description: 'task type' }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'From Separate Icons',
      tags: [],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            auth: Type.Optional(
              Type.Object({ hash: Type.String({ description: 'Authorization hash' }) }),
            ),
            task: Type.Optional(
              Type.Object({
                arguments: Type.Optional(
                  Type.Object({
                    collection: Type.String({ description: 'collection identifier' }),
                    css_prefix: Type.Optional(
                      Type.String({
                        description: 'prefix for CSS rules, used to generate LESS/SCSS',
                        default: 'icons8',
                      }),
                    ),
                    css_rules_case: Type.Optional(
                      Type.Union([Type.Literal('lowercase'), Type.Literal('as_is')], {
                        description: 'glyph names conversion rule',
                        default: 'lowercase',
                      }),
                    ),
                    css_selector: Type.Optional(
                      Type.String({
                        description:
                          'template for glyph selector; placeholder {{glyph}} will be replaced with glyph names',
                        default: '.icons8-{{glyph}}',
                      }),
                    ),
                    font_name: Type.Optional(
                      Type.String({
                        description: 'name of iconic webfont',
                        default: 'font_icons8',
                      }),
                    ),
                  }),
                ),
              }),
            ),
          },
          {
            examples: [
              {
                auth: { hash: 'api-demo-user' },
                task: {
                  arguments: {
                    collection: 'bef787ce-41ad-4424-8e0e-19ce78e104c3',
                    css_prefix: 'icons8',
                    css_rules_case: 'lowercase',
                    css_selector: '.icons8-{{glyph}}',
                    font_name: 'Material Very Basic',
                  },
                },
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
