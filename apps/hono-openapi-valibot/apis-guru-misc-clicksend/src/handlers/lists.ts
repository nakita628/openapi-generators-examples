import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const listsHandler = new Hono()
  .get(
    '/lists',
    describeRoute({
      description: '',
      operationId: 'Get all Contact Lists',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      current_page: 1,
                      data: [
                        {
                          _contacts_count: 0,
                          list_email_id: 'GHPAJCCVGMTD9BLA',
                          list_id: 428,
                          list_name: 'List-reFSsJkvRC',
                        },
                        {
                          _contacts_count: 0,
                          list_email_id: 'IIEXAR72O9UAZ7WW',
                          list_id: 429,
                          list_name: 'List6eaG4lGIc9',
                        },
                        {
                          _contacts_count: 0,
                          list_email_id: 'HSA3VWFEFCZIF2WT',
                          list_id: 430,
                          list_name: 'ListwM4kJrQ7Db',
                        },
                        {
                          _contacts_count: 0,
                          list_email_id: 'HSA3VWFEFCZIF2WT',
                          list_id: 431,
                          list_name: 'ListzH6Qs6Uqh5',
                        },
                        {
                          _contacts_count: 0,
                          list_email_id: '3TCFYRPSW8OXRBK7',
                          list_id: 432,
                          list_name: 'ListJaDZPg7SOy',
                        },
                        {
                          _contacts_count: 0,
                          list_email_id: 'BCT20YT185AHVVNI',
                          list_id: 433,
                          list_name: 'ListxseEIVS4d5',
                        },
                        {
                          _contacts_count: 0,
                          list_email_id: 'NODYGVDCEVV9Q0CG',
                          list_id: 434,
                          list_name: 'ListqX62zF5kan',
                        },
                        {
                          _contacts_count: 0,
                          list_email_id: 'VCYXAZSXNZCVJIPB',
                          list_id: 435,
                          list_name: 'ListklPbrd232Z',
                        },
                        {
                          _contacts_count: 0,
                          list_email_id: 'KCDKIEBYPBIYQXJQ',
                          list_id: 436,
                          list_name: 'ListFfD3OIiTwJ',
                        },
                      ],
                      from: 1,
                      last_page: 1,
                      next_page_url: null,
                      per_page: 15,
                      prev_page_url: null,
                      to: 9,
                      total: 9,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here are your data.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get all Contact Lists',
      tags: ['Contact Lists'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists',
    describeRoute({
      description: '',
      operationId: 'Create a new contact list',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      _contacts_count: 0,
                      list_email_id: 'KB0LHD6WXFVHZWTR',
                      list_id: 437,
                      list_name: 'ListCT3QrVL4od',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'New list has been created.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      security: [{ basic: [] }],
      summary: 'Create a new contact list',
      tags: ['Contact Lists'],
    }),
    validator(
      'json',
      v.pipe(
        v.object({ list_name: v.pipe(v.string(), v.description('Your contact list name.')) }),
        v.metadata({ examples: [{ list_name: 'ListCT3QrVL4od' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:from_list_id/contacts/:contact_id/:to_list_id',
    describeRoute({
      description: 'Transfers a specific contact to another list.',
      operationId: 'Transfer a Contact',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      _list_name: 'List6eaG4lGIc9',
                      address_city: 'Nashville',
                      address_country: 'US',
                      address_line_1: '1554 Buffalo Creek Road',
                      address_line_2: null,
                      address_postal_code: '37214',
                      address_state: 'TN',
                      contact_id: 1,
                      custom_1: 'Custom 1',
                      custom_2: 'Custom 2',
                      custom_3: 'Custom 3',
                      custom_4: 'Custom 4',
                      date_added: '1456721694',
                      email: 'john@doe.com',
                      fax_number: '+61477141888',
                      first_name: 'John',
                      last_name: 'Doe',
                      list_id: 429,
                      organization_name: 'Awesome Company',
                      phone_number: '+61477141888',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Contact #1 has been transferred to List #429',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Transfer a Contact',
      tags: ['Contacts'],
    }),
    validator(
      'param',
      v.object({
        from_list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        contact_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        to_list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:list_id',
    describeRoute({
      description: '',
      operationId: 'Get a specific contact list',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      _contacts_count: 0,
                      list_email_id: 'KB0LHD6WXFVHZWTR',
                      list_id: 437,
                      list_name: 'ListCT3QrVL4od',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here are your data.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get a specific contact list',
      tags: ['Contact Lists'],
    }),
    validator(
      'param',
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:list_id',
    describeRoute({
      description: '',
      operationId: 'Update a specific contact list',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      _contacts_count: 0,
                      list_email_id: 'LINDW2NHNPKHEJB6',
                      list_id: 439,
                      list_name: 'ListlPJf33ksjP',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'List #439 has been updated.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      security: [{ basic: [] }],
      summary: 'Update a specific contact list',
      tags: ['Contact Lists'],
    }),
    validator(
      'param',
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({ list_name: v.pipe(v.string(), v.description('Your new contact list name.')) }),
        ),
        v.metadata({ examples: [{ list_name: 'ListlPJf33ksjP' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/lists/:list_id',
    describeRoute({
      description: '',
      operationId: 'Delete a specific contact list',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [],
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'List #442 has been deleted.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Delete a specific contact list',
      tags: ['Contact Lists'],
    }),
    validator(
      'param',
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:list_id/contacts',
    describeRoute({
      description: '',
      operationId: 'Get all Contacts in a List',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      current_page: 1,
                      data: [
                        {
                          _list_name: 'List6eaG4lGIc9',
                          address_city: null,
                          address_country: null,
                          address_line_1: null,
                          address_line_2: null,
                          address_postal_code: null,
                          address_state: null,
                          contact_id: 552786,
                          custom_1: '',
                          custom_2: '',
                          custom_3: '',
                          custom_4: '',
                          date_added: '1436157486',
                          email: null,
                          fax_number: null,
                          first_name: 'Ellen',
                          last_name: 'Diaz',
                          list_id: 428,
                          organization_name: null,
                          phone_number: '+16783270696',
                        },
                        {
                          _list_name: 'List6eaG4lGIc9',
                          address_city: null,
                          address_country: null,
                          address_line_1: null,
                          address_line_2: null,
                          address_postal_code: null,
                          address_state: null,
                          contact_id: 552787,
                          custom_1: '',
                          custom_2: '',
                          custom_3: '',
                          custom_4: '',
                          date_added: '1436157925',
                          email: null,
                          fax_number: null,
                          first_name: 'Ellen',
                          last_name: 'Diaz',
                          list_id: 428,
                          organization_name: null,
                          phone_number: '+16783270697',
                        },
                        {
                          _list_name: 'List6eaG4lGIc9',
                          address_city: null,
                          address_country: null,
                          address_line_1: null,
                          address_line_2: null,
                          address_postal_code: null,
                          address_state: null,
                          contact_id: 552790,
                          custom_1: '',
                          custom_2: '',
                          custom_3: '',
                          custom_4: '',
                          date_added: '1436158227',
                          email: null,
                          fax_number: null,
                          first_name: 'Ellen',
                          last_name: 'Diaz',
                          list_id: 428,
                          organization_name: null,
                          phone_number: '+16783271811',
                        },
                        {
                          _list_name: 'List6eaG4lGIc9',
                          address_city: null,
                          address_country: null,
                          address_line_1: null,
                          address_line_2: null,
                          address_postal_code: null,
                          address_state: null,
                          contact_id: 552791,
                          custom_1: '',
                          custom_2: '',
                          custom_3: '',
                          custom_4: '',
                          date_added: '1436158297',
                          email: null,
                          fax_number: null,
                          first_name: 'Ellen',
                          last_name: 'Diaz',
                          list_id: 428,
                          organization_name: null,
                          phone_number: '+16783271975',
                        },
                        {
                          _list_name: 'List6eaG4lGIc9',
                          address_city: null,
                          address_country: null,
                          address_line_1: null,
                          address_line_2: null,
                          address_postal_code: null,
                          address_state: null,
                          contact_id: 552789,
                          custom_1: '',
                          custom_2: '',
                          custom_3: '',
                          custom_4: '',
                          date_added: '1436158143',
                          email: null,
                          fax_number: null,
                          first_name: 'Ellen',
                          last_name: 'Diaz',
                          list_id: 428,
                          organization_name: null,
                          phone_number: '+16783272925',
                        },
                        {
                          _list_name: 'List6eaG4lGIc9',
                          address_city: null,
                          address_country: null,
                          address_line_1: null,
                          address_line_2: null,
                          address_postal_code: null,
                          address_state: null,
                          contact_id: 552788,
                          custom_1: '',
                          custom_2: '',
                          custom_3: '',
                          custom_4: '',
                          date_added: '1436158047',
                          email: null,
                          fax_number: null,
                          first_name: 'Ellen',
                          last_name: 'Diaz',
                          list_id: 428,
                          organization_name: null,
                          phone_number: '+16783273589',
                        },
                      ],
                      from: 1,
                      last_page: 1,
                      next_page_url: null,
                      per_page: 15,
                      prev_page_url: null,
                      to: 6,
                      total: 6,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here are your data.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get all Contacts in a List',
      tags: ['Contacts'],
    }),
    validator(
      'param',
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists/:list_id/contacts',
    describeRoute({
      description:
        'Note that the fields `phone_number`, `fax_number` and email` are all optional; however at least one of them must be specified, otherwise the API call will fail.',
      operationId: 'Create a new contact',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      _list_name: 'List6eaG4lGIc9',
                      address_city: 'Nevada',
                      address_country: 'US',
                      address_line_1: 'Block 2',
                      address_line_2: 'Cool Bldg.',
                      address_postal_code: '36063',
                      address_state: 'Las Vegas',
                      contact_id: 552802,
                      custom_1: 'Custom 1',
                      custom_2: 'Custom 2',
                      custom_3: 'Custom 3',
                      custom_4: 'Custom 4',
                      date_added: '1436160803',
                      email: 'ellen@diaz.com',
                      fax_number: '+16783270696',
                      first_name: 'Ellen',
                      last_name: 'Diaz',
                      list_id: 428,
                      organization_name: 'Awesome Organization',
                      phone_number: '+16783270696',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'New contact has been created.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      security: [{ basic: [] }],
      summary: 'Create a new contact',
      tags: ['Contacts'],
    }),
    validator(
      'param',
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.object({
          address_city: v.optional(v.pipe(v.string(), v.description('Contact city.'))),
          address_country: v.optional(
            v.pipe(
              v.string(),
              v.description('Contact two-letter country code defined in ISO 3166.'),
            ),
          ),
          address_line_1: v.optional(v.pipe(v.string(), v.description('Contact address line 1.'))),
          address_line_2: v.optional(v.pipe(v.string(), v.description('Contact address line 2.'))),
          address_postal_code: v.optional(
            v.pipe(v.string(), v.description('Contact postal code.')),
          ),
          address_state: v.optional(v.pipe(v.string(), v.description('Contact state.'))),
          custom_1: v.optional(v.pipe(v.string(), v.description('Contact custom 1 text.'))),
          custom_2: v.optional(v.pipe(v.string(), v.description('Contact custom 2 text.'))),
          custom_3: v.optional(v.pipe(v.string(), v.description('Contact custom 3 text.'))),
          custom_4: v.optional(v.pipe(v.string(), v.description('Contact custom 4 text.'))),
          email: v.optional(v.pipe(v.string(), v.description('Contact email.'))),
          fax_number: v.optional(v.pipe(v.string(), v.description('Contact fax number.'))),
          first_name: v.optional(v.pipe(v.string(), v.description('Contact firstname.'))),
          last_name: v.optional(v.pipe(v.string(), v.description('Contact lastname.'))),
          organization_name: v.optional(
            v.pipe(v.string(), v.description('Your organization name.')),
          ),
          phone_number: v.pipe(v.string(), v.description('Contact phone number in E.164 format.')),
        }),
        v.metadata({
          examples: [
            {
              address_city: 'Nevada',
              address_country: 'US',
              address_line_1: 'Block 2',
              address_line_2: 'Cool Bldg.',
              address_postal_code: '36063',
              address_state: 'Las Vegas',
              custom_1: 'Custom 1',
              custom_2: 'Custom 2',
              custom_3: 'Custom 3',
              custom_4: 'Custom 4',
              email: 'ellen@diaz.com',
              fax_number: '+16783270696',
              first_name: 'Ellen',
              last_name: 'Diaz',
              organization_name: 'Awesome Organization',
              phone_number: '+16783270696',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:list_id/contacts/:contact_id',
    describeRoute({
      description: '',
      operationId: 'Get a specific contact',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      _list_name: 'List6eaG4lGIc9',
                      address_city: 'Nevada',
                      address_country: 'US',
                      address_line_1: 'Block 2',
                      address_line_2: 'Cool Bldg.',
                      address_postal_code: '36063',
                      address_state: 'Las Vegas',
                      contact_id: 552802,
                      custom_1: 'Custom 1',
                      custom_2: 'Custom 2',
                      custom_3: 'Custom 3',
                      custom_4: 'Custom 4',
                      date_added: '1436160803',
                      email: 'ellen@diaz.com',
                      fax_number: '+16783270696',
                      first_name: 'Ellen',
                      last_name: 'Diaz',
                      list_id: 428,
                      organization_name: 'Awesome Organization',
                      phone_number: '+16783270696',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here are your data.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get a specific contact',
      tags: ['Contacts'],
    }),
    validator(
      'param',
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        contact_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:list_id/contacts/:contact_id',
    describeRoute({
      description: '',
      operationId: 'Update a specific contact',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      _list_name: 'List6eaG4lGIc9',
                      address_city: 'Nevada',
                      address_country: 'US',
                      address_line_1: 'Block 6',
                      address_line_2: 'Cool Bldg.',
                      address_postal_code: '36063',
                      address_state: 'Las Vegas',
                      contact_id: 552807,
                      custom_1: 'Custom S72oJ9Teba',
                      custom_2: 'Custom NvrRJrKWeq',
                      custom_3: 'Custom 2ws94p1Dop',
                      custom_4: 'Custom Ku0AaIS5xb',
                      date_added: '1436161955',
                      email: 'ellen@diaz.com',
                      fax_number: '+16783276356',
                      first_name: 'Ellen',
                      last_name: 'Diaz',
                      list_id: 428,
                      organization_name: 'Awesome Organization',
                      phone_number: '+16783275492',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Contact #552807 has been updated.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      security: [{ basic: [] }],
      summary: 'Update a specific contact',
      tags: ['Contacts'],
    }),
    validator(
      'param',
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        contact_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            address_city: v.pipe(v.string(), v.description('Contact city.')),
            address_country: v.pipe(
              v.string(),
              v.description('Contact two-letter country code defined in ISO 3166.'),
            ),
            address_line_1: v.pipe(v.string(), v.description('Contact address line 1.')),
            address_line_2: v.pipe(v.string(), v.description('Contact address line 2.')),
            address_postal_code: v.pipe(v.string(), v.description('Contact postal code.')),
            address_state: v.pipe(v.string(), v.description('Contact state.')),
            custom_1: v.pipe(v.string(), v.description('Contact custom 1 text.')),
            custom_2: v.pipe(v.string(), v.description('Contact custom 2 text.')),
            custom_3: v.pipe(v.string(), v.description('Contact custom 3 text.')),
            custom_4: v.pipe(v.string(), v.description('Contact custom 4 text.')),
            email: v.pipe(v.string(), v.description('Contact email.')),
            fax_number: v.pipe(v.string(), v.description('Contact fax number.')),
            first_name: v.pipe(v.string(), v.description('Contact firstname.')),
            last_name: v.pipe(v.string(), v.description('Contact lastname.')),
            organization_name: v.pipe(v.string(), v.description('Contact organization name.')),
            phone_number: v.pipe(
              v.string(),
              v.description('Contact phone number in E.164 format.'),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              address_city: 'Nevada',
              address_country: 'US',
              address_line_1: 'Block 6',
              address_line_2: 'Cool Bldg.',
              address_postal_code: '36063',
              address_state: 'Las Vegas',
              custom_1: 'Custom S72oJ9Teba',
              custom_2: 'Custom NvrRJrKWeq',
              custom_3: 'Custom 2ws94p1Dop',
              custom_4: 'Custom Ku0AaIS5xb',
              email: 'ellen@diaz.com',
              fax_number: '+16783276356',
              first_name: 'Ellen',
              last_name: 'Diaz',
              organization_name: 'Awesome Organization',
              phone_number: '+16783275492',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/lists/:list_id/contacts/:contact_id',
    describeRoute({
      description: '',
      operationId: 'Delete a specific contact',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [],
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Contact #552807 has been deleted.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Delete a specific contact',
      tags: ['Contacts'],
    }),
    validator(
      'param',
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        contact_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:list_id/export?filename=:filename',
    describeRoute({
      description: '',
      operationId: 'Export Contacts List',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      url: 'https://rest.clicksend.com/files/22D55AF9-6CF0-476D-A8B3-82A998FD2738?filename=export.csv',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Download your file here.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Export Contacts List',
      tags: ['Contact Lists'],
    }),
    validator('param', v.object({ filename: v.string(), list_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists/:list_id/import',
    describeRoute({
      description: '',
      operationId: 'Import Contacts to List',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      id: '6254358460638066203',
                      ids: ['6254358460638066203'],
                      msg: 'Messages put on queue.',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your file is now queued.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Import Contacts to List',
      tags: ['Contact Lists'],
    }),
    validator(
      'param',
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.object({
          field_order: v.pipe(
            v.array(v.any()),
            v.description('Your field order for your contact import file.'),
          ),
          file_url: v.pipe(v.string(), v.description('Path to your CSV import file.')),
        }),
        v.metadata({
          examples: [
            {
              field_order: [
                'phone',
                'first_name',
                'last_name',
                'custom1',
                'custom2',
                'custom3',
                'custom4',
                'fax_number',
                'organization_name',
                'email',
                'address_line_1',
                'address_line_2',
                'address_city',
                'address_state',
                'address_postal_code',
                'address_country',
              ],
              file_url: 'http://yourdomain.com/import.csv',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists/:list_id/import-csv-preview',
    describeRoute({
      description: 'Show first row of the csv import file.',
      operationId: 'Show CSV Import File Preview',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      row: [
                        '61298444214',
                        'John',
                        'Doe 1',
                        'Custom A 1',
                        'Custom B 1',
                        'Custom C 1',
                        'Custom D 1',
                        '61298444214',
                        'Organization 1',
                        'johndoe1@gmail.com',
                        '3842',
                        'Worley Avenue',
                        'Altavista',
                        'VA',
                        '24517',
                        'PH',
                      ],
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your file preview.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Show CSV Import File Preview',
      tags: ['Contact Lists'],
    }),
    validator(
      'param',
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.object({ file_url: v.pipe(v.string(), v.description('Path to your CSV import file.')) }),
        v.metadata({
          examples: [{ file_url: 'http://yourdomain.com/5485EA6144/79E8/import.csv' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:list_id/import-fields',
    describeRoute({
      description: '',
      operationId: 'Get List of Acceptable Import Fields',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      { field: 'phone', label: 'Phone' },
                      { field: 'first_name', label: 'First Name' },
                      { field: 'last_name', label: 'Last Name' },
                      { field: 'custom1', label: 'Custom String 1' },
                      { field: 'custom2', label: 'Custom String 2' },
                      { field: 'custom3', label: 'Custom String 3' },
                      { field: 'custom4', label: 'Custom String 4' },
                      { field: 'fax_number', label: 'Fax Number' },
                      { field: 'organization_name', label: 'Organization Name' },
                      { field: 'email', label: 'Email' },
                      { field: 'address_line_1', label: 'Address Line 1' },
                      { field: 'address_line_2', label: 'Address Line 2' },
                      { field: 'address_city', label: 'City' },
                      { field: 'address_state', label: 'State' },
                      { field: 'address_postal_code', label: 'Postal Code' },
                      { field: 'address_country', label: 'Country' },
                    ],
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'List of acceptable import fields.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get List of Acceptable Import Fields',
      tags: ['Contact Lists'],
    }),
    validator('param', v.object({ list_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:list_id/remove-duplicates',
    describeRoute({
      description: '',
      operationId: 'Remove Duplicate Contacts',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: { deleted: 6 },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your list duplicate contacts has been deleted.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Remove Duplicate Contacts',
      tags: ['Contact Lists'],
    }),
    validator(
      'param',
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.object({
          fields: v.pipe(
            v.array(v.any()),
            v.description("List of Contact's fields to be used for checking."),
          ),
        }),
        v.metadata({
          examples: [
            {
              fields: ['phone_number', 'first_name', 'last_name', 'fax_number', 'address_country'],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:list_id/remove-opted-out-contacts/:opt_out_list_id',
    describeRoute({
      description: '',
      operationId: 'Remove Opted Out Contacts',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: { deleted: 6 },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Optout contacts has been deleted.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Remove Opted Out Contacts',
      tags: ['Contacts'],
    }),
    validator(
      'param',
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        opt_out_list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
