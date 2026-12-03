import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.partial(
                  v.object({
                    parameters: v.pipe(
                      v.partial(v.object({ language: v.string(), platform: v.string() })),
                      v.description('copy of the input parameters from the request'),
                    ),
                    result: v.pipe(
                      v.partial(v.object({ categories: v.array(v.any()) })),
                      v.description('the result of operation'),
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
      v.object({
        platform: v.picklist(['ios7', 'win8', 'win10', 'android', 'androidL', 'color', 'office']),
        language: v.picklist([
          'en-US',
          'fr-FR',
          'de-DE',
          'it-IT',
          'pt-BR',
          'pl-PL',
          'ru-RU',
          'es-ES',
        ]),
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
                v.partial(
                  v.object({
                    parameters: v.pipe(
                      v.partial(
                        v.object({
                          amount: v.number(),
                          category: v.string(),
                          language: v.string(),
                          offset: v.string(),
                          platform: v.string(),
                          subcategory: v.string(),
                        }),
                      ),
                      v.description('copy of the input parameters from the request'),
                    ),
                    result: v.pipe(
                      v.partial(v.object({ category: v.array(v.any()) })),
                      v.description('the result of operation'),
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
      v.object({
        category: v.string(),
        subcategory: v.string(),
        amount: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        offset: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        platform: v.picklist(['ios7', 'win8', 'win10', 'android', 'androidL', 'color', 'office']),
        language: v.picklist([
          'en-US',
          'fr-FR',
          'de-DE',
          'it-IT',
          'pt-BR',
          'pl-PL',
          'ru-RU',
          'es-ES',
        ]),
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
                v.partial(
                  v.object({
                    parameters: v.pipe(
                      v.partial(
                        v.object({
                          amount: v.number(),
                          language: v.string(),
                          offset: v.string(),
                          platform: v.string(),
                          term: v.string(),
                        }),
                      ),
                      v.description('copy of the input parameters from the request'),
                    ),
                    result: v.pipe(
                      v.partial(v.object({ latest: v.array(v.any()) })),
                      v.description('the result of operation'),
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
      v.object({
        amount: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        offset: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        platform: v.picklist(['ios7', 'win8', 'win10', 'android', 'androidL', 'color', 'office']),
        language: v.picklist([
          'en-US',
          'fr-FR',
          'de-DE',
          'it-IT',
          'pt-BR',
          'pl-PL',
          'ru-RU',
          'es-ES',
        ]),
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
                v.partial(
                  v.object({
                    parameters: v.pipe(
                      v.partial(
                        v.object({
                          amount: v.number(),
                          language: v.string(),
                          offset: v.string(),
                          platform: v.string(),
                          term: v.string(),
                        }),
                      ),
                      v.description('copy of the input parameters from the request'),
                    ),
                    result: v.pipe(
                      v.partial(v.object({ search: v.array(v.any()) })),
                      v.description('the result of operation'),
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
      v.object({
        term: v.string(),
        amount: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        exact_amount: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        offset: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        platform: v.picklist(['ios7', 'win8', 'win10', 'android', 'androidL', 'color', 'office']),
        language: v.picklist([
          'en-US',
          'fr-FR',
          'de-DE',
          'it-IT',
          'pt-BR',
          'pl-PL',
          'ru-RU',
          'es-ES',
        ]),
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
                v.partial(
                  v.object({
                    parameters: v.pipe(
                      v.partial(v.object({ since: v.string() })),
                      v.description('copy of the input parameters from the request'),
                    ),
                    result: v.pipe(
                      v.partial(v.object({ total: v.array(v.any()) })),
                      v.description('the result of operation'),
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
    validator('param', v.object({ since: v.string() })),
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
                v.partial(
                  v.object({
                    icons: v.pipe(v.array(v.any()), v.description('the result of operation')),
                    parameters: v.pipe(
                      v.partial(
                        v.object({
                          'amount `50`': v.string(),
                          language: v.string(),
                          offset: v.string(),
                          platform: v.string(),
                          term: v.string(),
                        }),
                      ),
                      v.description('copy of the input parameters from the request'),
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
      v.object({
        term: v.string(),
        amount: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        offset: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        platform: v.optional(
          v.picklist([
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
          ]),
          'all',
        ),
        language: v.optional(
          v.picklist([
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
          ]),
          'en-US',
        ),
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
                v.partial(
                  v.object({
                    messages: v.array(v.any()),
                    result: v.object({
                      description: v.optional(
                        v.pipe(v.string(), v.description('human readable description')),
                      ),
                      id: v.pipe(v.string(), v.description('task identifier')),
                      results: v.optional(v.partial(v.object({ zip: v.string() }))),
                      status: v.pipe(v.string(), v.description('task status')),
                      type: v.pipe(v.string(), v.description('task type')),
                    }),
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
      v.pipe(
        v.partial(
          v.object({
            auth: v.object({ hash: v.pipe(v.string(), v.description('Authorization hash')) }),
            task: v.partial(
              v.object({
                arguments: v.object({
                  collection: v.pipe(v.string(), v.description('collection identifier')),
                  css_prefix: v.pipe(
                    v.optional(v.string(), 'icons8'),
                    v.description('prefix for CSS rules, used to generate LESS/SCSS'),
                  ),
                  css_rules_case: v.pipe(
                    v.optional(v.picklist(['lowercase', 'as_is']), 'lowercase'),
                    v.description('glyph names conversion rule'),
                  ),
                  css_selector: v.pipe(
                    v.optional(v.string(), '.icons8-{{glyph}}'),
                    v.description(
                      'template for glyph selector; placeholder {{glyph}} will be replaced with glyph names',
                    ),
                  ),
                  font_name: v.pipe(
                    v.optional(v.string(), 'font_icons8'),
                    v.description('name of iconic webfont'),
                  ),
                }),
              }),
            ),
          }),
        ),
        v.metadata({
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
                v.partial(
                  v.object({
                    messages: v.array(v.any()),
                    result: v.object({
                      description: v.optional(
                        v.pipe(v.string(), v.description('human readable description')),
                      ),
                      id: v.pipe(v.string(), v.description('task identifier')),
                      results: v.optional(v.partial(v.object({ zip: v.string() }))),
                      status: v.pipe(v.string(), v.description('task status')),
                      type: v.pipe(v.string(), v.description('task type')),
                    }),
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
      v.pipe(
        v.partial(
          v.object({
            auth: v.object({ hash: v.pipe(v.string(), v.description('Authorization hash')) }),
            task: v.partial(
              v.object({
                arguments: v.object({
                  collection: v.pipe(v.string(), v.description('collection identifier')),
                  css_prefix: v.pipe(
                    v.optional(v.string(), 'icons8'),
                    v.description('prefix for CSS rules, used to generate LESS/SCSS'),
                  ),
                  css_rules_case: v.pipe(
                    v.optional(v.picklist(['lowercase', 'as_is']), 'lowercase'),
                    v.description('glyph names conversion rule'),
                  ),
                  css_selector: v.pipe(
                    v.optional(v.string(), '.icons8-{{glyph}}'),
                    v.description(
                      'template for glyph selector; placeholder {{glyph}} will be replaced with glyph names',
                    ),
                  ),
                  font_name: v.pipe(
                    v.optional(v.string(), 'font_icons8'),
                    v.description('name of iconic webfont'),
                  ),
                }),
              }),
            ),
          }),
        ),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
