import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  parameters: z
                    .object({
                      language: z.string().exactOptional(),
                      platform: z.string().exactOptional(),
                    })
                    .meta({ description: 'copy of the input parameters from the request' })
                    .exactOptional(),
                  result: z
                    .object({ categories: z.array(z.any()).exactOptional() })
                    .meta({ description: 'the result of operation' })
                    .exactOptional(),
                }),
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
      z.object({
        platform: z.enum(['ios7', 'win8', 'win10', 'android', 'androidL', 'color', 'office']),
        language: z.enum(['en-US', 'fr-FR', 'de-DE', 'it-IT', 'pt-BR', 'pl-PL', 'ru-RU', 'es-ES']),
      }),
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
                z.object({
                  parameters: z
                    .object({
                      amount: z.number().exactOptional(),
                      category: z.string().exactOptional(),
                      language: z.string().exactOptional(),
                      offset: z.string().exactOptional(),
                      platform: z.string().exactOptional(),
                      subcategory: z.string().exactOptional(),
                    })
                    .meta({ description: 'copy of the input parameters from the request' })
                    .exactOptional(),
                  result: z
                    .object({ category: z.array(z.any()).exactOptional() })
                    .meta({ description: 'the result of operation' })
                    .exactOptional(),
                }),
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
      z.object({
        category: z.string(),
        subcategory: z.string(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(25),
        offset: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        platform: z.enum(['ios7', 'win8', 'win10', 'android', 'androidL', 'color', 'office']),
        language: z.enum(['en-US', 'fr-FR', 'de-DE', 'it-IT', 'pt-BR', 'pl-PL', 'ru-RU', 'es-ES']),
      }),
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
                z.object({
                  parameters: z
                    .object({
                      amount: z.number().exactOptional(),
                      language: z.string().exactOptional(),
                      offset: z.string().exactOptional(),
                      platform: z.string().exactOptional(),
                      term: z.string().exactOptional(),
                    })
                    .meta({ description: 'copy of the input parameters from the request' })
                    .exactOptional(),
                  result: z
                    .object({ latest: z.array(z.any()).exactOptional() })
                    .meta({ description: 'the result of operation' })
                    .exactOptional(),
                }),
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
      z.object({
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(25),
        offset: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        platform: z.enum(['ios7', 'win8', 'win10', 'android', 'androidL', 'color', 'office']),
        language: z.enum(['en-US', 'fr-FR', 'de-DE', 'it-IT', 'pt-BR', 'pl-PL', 'ru-RU', 'es-ES']),
      }),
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
                z.object({
                  parameters: z
                    .object({
                      amount: z.number().exactOptional(),
                      language: z.string().exactOptional(),
                      offset: z.string().exactOptional(),
                      platform: z.string().exactOptional(),
                      term: z.string().exactOptional(),
                    })
                    .meta({ description: 'copy of the input parameters from the request' })
                    .exactOptional(),
                  result: z
                    .object({ search: z.array(z.any()).exactOptional() })
                    .meta({ description: 'the result of operation' })
                    .exactOptional(),
                }),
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
      z.object({
        term: z.string(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(25),
        exact_amount: z.stringbool(),
        offset: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        platform: z.enum(['ios7', 'win8', 'win10', 'android', 'androidL', 'color', 'office']),
        language: z.enum(['en-US', 'fr-FR', 'de-DE', 'it-IT', 'pt-BR', 'pl-PL', 'ru-RU', 'es-ES']),
      }),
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
                z.object({
                  parameters: z
                    .object({ since: z.string().exactOptional() })
                    .meta({ description: 'copy of the input parameters from the request' })
                    .exactOptional(),
                  result: z
                    .object({ total: z.array(z.any()).exactOptional() })
                    .meta({ description: 'the result of operation' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ since: z.string() })),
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
                z.object({
                  icons: z
                    .array(z.any())
                    .meta({ description: 'the result of operation' })
                    .exactOptional(),
                  parameters: z
                    .object({
                      'amount `50`': z.string().exactOptional(),
                      language: z.string().exactOptional(),
                      offset: z.string().exactOptional(),
                      platform: z.string().exactOptional(),
                      term: z.string().exactOptional(),
                    })
                    .meta({ description: 'copy of the input parameters from the request' })
                    .exactOptional(),
                }),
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
      z.object({
        term: z.string(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(50),
        offset: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        platform: z
          .enum([
            'all',
            'ios7',
            'ios11',
            'win8',
            'win10',
            'android',
            'androidL',
            'color',
            'office',
            'ultraviolet',
            'nolan',
            'p1em',
            'dotty',
            'dusk',
            'Dusk_Wired',
            'cotton',
            'doodle',
            'flat_round',
          ])
          .default('all'),
        language: z
          .enum([
            'en-US',
            'fr-FR',
            'de-DE',
            'it-IT',
            'pt-BR',
            'pl-PL',
            'ru-RU',
            'es-ES',
            'zh-CN',
            'ja-JP',
          ])
          .default('en-US'),
      }),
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
                z.object({
                  messages: z.array(z.any()).exactOptional(),
                  result: z
                    .object({
                      description: z
                        .string()
                        .meta({ description: 'human readable description' })
                        .exactOptional(),
                      id: z.string().meta({ description: 'task identifier' }),
                      results: z.object({ zip: z.string().exactOptional() }).exactOptional(),
                      status: z.string().meta({ description: 'task status' }),
                      type: z.string().meta({ description: 'task type' }),
                    })
                    .exactOptional(),
                }),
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
      z
        .object({
          auth: z
            .object({ hash: z.string().meta({ description: 'Authorization hash' }) })
            .exactOptional(),
          task: z
            .object({
              arguments: z
                .object({
                  collection: z.string().meta({ description: 'collection identifier' }),
                  css_prefix: z
                    .string()
                    .default('icons8')
                    .meta({ description: 'prefix for CSS rules, used to generate LESS/SCSS' })
                    .exactOptional(),
                  css_rules_case: z
                    .enum(['lowercase', 'as_is'])
                    .default('lowercase')
                    .meta({ description: 'glyph names conversion rule' })
                    .exactOptional(),
                  css_selector: z
                    .string()
                    .default('.icons8-{{glyph}}')
                    .meta({
                      description:
                        'template for glyph selector; placeholder {{glyph}} will be replaced with glyph names',
                    })
                    .exactOptional(),
                  font_name: z
                    .string()
                    .default('font_icons8')
                    .meta({ description: 'name of iconic webfont' }),
                })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .meta({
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
        }),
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
                z.object({
                  messages: z.array(z.any()).exactOptional(),
                  result: z
                    .object({
                      description: z
                        .string()
                        .meta({ description: 'human readable description' })
                        .exactOptional(),
                      id: z.string().meta({ description: 'task identifier' }),
                      results: z.object({ zip: z.string().exactOptional() }).exactOptional(),
                      status: z.string().meta({ description: 'task status' }),
                      type: z.string().meta({ description: 'task type' }),
                    })
                    .exactOptional(),
                }),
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
      z
        .object({
          auth: z
            .object({ hash: z.string().meta({ description: 'Authorization hash' }) })
            .exactOptional(),
          task: z
            .object({
              arguments: z
                .object({
                  collection: z.string().meta({ description: 'collection identifier' }),
                  css_prefix: z
                    .string()
                    .default('icons8')
                    .meta({ description: 'prefix for CSS rules, used to generate LESS/SCSS' })
                    .exactOptional(),
                  css_rules_case: z
                    .enum(['lowercase', 'as_is'])
                    .default('lowercase')
                    .meta({ description: 'glyph names conversion rule' })
                    .exactOptional(),
                  css_selector: z
                    .string()
                    .default('.icons8-{{glyph}}')
                    .meta({
                      description:
                        'template for glyph selector; placeholder {{glyph}} will be replaced with glyph names',
                    })
                    .exactOptional(),
                  font_name: z
                    .string()
                    .default('font_icons8')
                    .meta({ description: 'name of iconic webfont' }),
                })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
