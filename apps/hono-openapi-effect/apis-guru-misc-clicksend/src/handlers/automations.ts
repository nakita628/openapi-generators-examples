import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const automationsHandler = new Hono()
  .get(
    '/automations/email/receipt',
    describeRoute({
      description: '',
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
                          action: 'URL',
                          action_address: 'http://yourdomain.com',
                          enabled: 1,
                          match_type: 0,
                          receipt_rule_id: 1,
                          rule_name: 'Email Test Rule',
                        },
                        {
                          action: 'URL',
                          action_address: 'http://yourdomain.com',
                          enabled: 1,
                          match_type: 0,
                          receipt_rule_id: 2,
                          rule_name: 'test',
                        },
                        {
                          action: 'URL',
                          action_address: 'http://yourdomain.com',
                          enabled: 1,
                          match_type: 0,
                          receipt_rule_id: 6,
                          rule_name: 'test',
                        },
                        {
                          action: 'URL',
                          action_address: 'http://yourdomain.com',
                          enabled: 1,
                          match_type: 0,
                          receipt_rule_id: 7,
                          rule_name: 'test',
                        },
                      ],
                      from: 1,
                      last_page: 1,
                      next_page_url: null,
                      per_page: 15,
                      prev_page_url: null,
                      to: 4,
                      total: 4,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here is your result.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List Rules',
      tags: ['Automation Rules'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automations/email/receipt',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      action: 'URL',
                      action_address: 'http://yourdomain.com',
                      enabled: 1,
                      match_type: 0,
                      receipt_rule_id: 8,
                      rule_name: 'My Rule',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Automation email receipt rule has been created.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Create a New Rule',
      tags: ['Automation Rules'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.String.annotate({ description: 'Action.' }),
          action_address: Schema.String.annotate({ description: 'Action Address.' }),
          enabled: Schema.Number.annotate({ description: 'Enabled.' }),
          match_type: Schema.Number.annotate({ description: 'Match Type. 0=All reports.' }),
          rule_name: Schema.String.annotate({ description: 'Rule Name.' }),
        }).annotate({
          jsonSchemaExamples: [
            {
              action: 'URL',
              action_address: 'http://yourdomain.com',
              enabled: 1,
              match_type: 0,
              rule_name: 'My Rule',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/email/receipt/:rule_id',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      action: 'URL',
                      action_address: 'http://yourdomain.com',
                      enabled: 1,
                      match_type: 0,
                      receipt_rule_id: 1,
                      rule_name: 'Email Test Rule',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here is your result.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get a Specific Rule',
      tags: ['Automation Rules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automations/email/receipt/:rule_id',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      action: 'URL',
                      action_address: 'http://yourdomain.com',
                      enabled: 1,
                      match_type: 0,
                      receipt_rule_id: 8,
                      rule_name: 'My Rule',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Automation email receipt rule has been updated.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Update a Rule',
      tags: ['Automation Rules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(Schema.String.annotate({ description: 'Action.' })),
          action_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'Action Address.' }),
          ),
          enabled: Schema.optionalKey(Schema.Number.annotate({ description: 'Enabled.' })),
          match_type: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Match Type. 0=All reports.' }),
          ),
          rule_name: Schema.optionalKey(Schema.String.annotate({ description: 'Rule Name.' })),
        }).annotate({
          jsonSchemaExamples: [
            {
              action: 'URL',
              action_address: 'http://yourdomain.com',
              enabled: 1,
              match_type: 0,
              rule_name: 'My Rule',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/email/receipt/:rule_id',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: true,
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Automation email receipt rule has been deleted.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Delete a Rule',
      tags: ['Automation Rules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/fax/inbound',
    describeRoute({
      description: '',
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
                          action: 'EMAIL_FIXED',
                          action_address: 'test@test.com',
                          dedicated_number: '19',
                          enabled: 1,
                          inbound_rule_id: 1,
                          rule_name: 'Email',
                          user_id: 1,
                        },
                        {
                          action: 'URL',
                          action_address: 'http://yourdomain.com',
                          dedicated_number: '19',
                          enabled: 0,
                          inbound_rule_id: 2,
                          rule_name: 'URL',
                          user_id: 1,
                        },
                        {
                          action: 'POLL',
                          action_address: 'http://yourdomain.com',
                          dedicated_number: '19',
                          enabled: 0,
                          inbound_rule_id: 3,
                          rule_name: 'POLL',
                          user_id: 1,
                        },
                        {
                          action: 'EMAIL_FIXED',
                          action_address: 'http://yourdomain.com',
                          dedicated_number: '19',
                          enabled: 0,
                          inbound_rule_id: 4,
                          rule_name: 'POLL',
                          user_id: 1,
                        },
                        {
                          action: 'NOTHING',
                          action_address: 'http://yourdomain.com',
                          dedicated_number: '19',
                          enabled: 0,
                          inbound_rule_id: 6,
                          rule_name: 'POLL',
                          user_id: 1,
                        },
                        {
                          action: 'NOTHING',
                          action_address: 'http://yourdomain.com',
                          dedicated_number: '19',
                          enabled: 0,
                          inbound_rule_id: 7,
                          rule_name: 'POLL',
                          user_id: 1,
                        },
                        {
                          action: 'NOTHING',
                          action_address: 'http://yourdomain.com',
                          dedicated_number: '19',
                          enabled: 0,
                          inbound_rule_id: 8,
                          rule_name: 'POLL',
                          user_id: 1,
                        },
                        {
                          action: 'NOTHING',
                          action_address: 'http://yourdomain.com',
                          dedicated_number: '19',
                          enabled: 0,
                          inbound_rule_id: 9,
                          rule_name: 'POLL',
                          user_id: 1,
                        },
                        {
                          action: 'POLL',
                          action_address: 'http://yourdomain.com',
                          dedicated_number: '19',
                          enabled: 0,
                          inbound_rule_id: 10,
                          rule_name: 'POLL',
                          user_id: 1,
                        },
                        {
                          action: 'EMAIL_FIXED',
                          action_address: '',
                          dedicated_number: '+61298441484',
                          enabled: 1,
                          inbound_rule_id: 12,
                          rule_name: 'Rule Name',
                          user_id: 1,
                        },
                        {
                          action: 'EMAIL_FIXED',
                          action_address: '',
                          dedicated_number: '+61298441484',
                          enabled: 1,
                          inbound_rule_id: 13,
                          rule_name: 'Rule Name',
                          user_id: 1,
                        },
                        {
                          action: 'EMAIL_FIXED',
                          action_address: 'email@domain.com',
                          dedicated_number: '+61298441484',
                          enabled: 1,
                          inbound_rule_id: 14,
                          rule_name: 'Rule Name',
                          user_id: 1,
                        },
                        {
                          action: 'EMAIL_FIXED',
                          action_address: 'email@domain.com',
                          dedicated_number: '+61298441484',
                          enabled: 1,
                          inbound_rule_id: 15,
                          rule_name: 'Rule Name',
                          user_id: 1,
                        },
                        {
                          action: 'EMAIL_FIXED',
                          action_address: 'email@domain.com',
                          dedicated_number: '+61298441484',
                          enabled: 1,
                          inbound_rule_id: 16,
                          rule_name: 'Rule Name',
                          user_id: 1,
                        },
                        {
                          action: 'EMAIL_FIXED',
                          action_address: 'email@domain.com',
                          dedicated_number: '+61298441484',
                          enabled: 1,
                          inbound_rule_id: 17,
                          rule_name: 'Rule Name',
                          user_id: 1,
                        },
                      ],
                      from: 1,
                      last_page: 2,
                      next_page_url: 'https://rest.clicksend.com/v3/automations/fax/inbound?page=2',
                      per_page: 15,
                      prev_page_url: null,
                      to: 15,
                      total: 20,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your inbound fax.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List rules',
      tags: ['Automation Rules'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automations/fax/inbound',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      action: 'EMAIL_FIXED',
                      action_address: 'email@domain.com',
                      dedicated_number: '+61298441484',
                      enabled: 1,
                      inbound_rule_id: 24,
                      rule_name: 'My Rule',
                      user_id: 1,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'New rule has been added.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Create a new rule',
      tags: ['Automation Rules'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.String.annotate({ description: 'Action' }),
          action_address: Schema.String.annotate({ description: 'Action Address' }),
          dedicated_number: Schema.String.annotate({ description: 'Decicated Number' }),
          enabled: Schema.Number.annotate({ description: 'Enable' }),
          rule_name: Schema.String.annotate({ description: 'Rule Name' }),
        }).annotate({
          jsonSchemaExamples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'email@domain.com',
              dedicated_number: '+61298441484',
              enabled: 1,
              rule_name: 'Rule Name',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/fax/inbound/:inbound_rule_id',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      action: 'EMAIL_FIXED',
                      action_address: 'email@domain.com',
                      dedicated_number: '+61298441484',
                      enabled: 1,
                      inbound_rule_id: 14,
                      rule_name: 'Rule Name',
                      user_id: 1,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your inbound fax.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get a specific rule',
      tags: ['Automation Rules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbound_rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automations/fax/inbound/:inbound_rule_id',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      action: 'EMAIL_FIXED',
                      action_address: 'email@domain.com',
                      dedicated_number: '+61298441484',
                      enabled: 1,
                      inbound_rule_id: 14,
                      rule_name: 'Rule Name',
                      user_id: 1,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your inbound fax.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Update a rule',
      tags: ['Automation Rules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbound_rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.String.annotate({ description: 'Action' }),
          action_address: Schema.String.annotate({ description: 'Action Address' }),
          dedicated_number: Schema.String.annotate({ description: 'Decicated Number' }),
          enabled: Schema.Number.annotate({ description: 'Enable' }),
          rule_name: Schema.String.annotate({ description: 'Rule Name' }),
        }).annotate({
          jsonSchemaExamples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'email@domain.com',
              dedicated_number: '+61298441484',
              enabled: 1,
              rule_name: 'Rule Name',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/fax/inbound/:inbound_rule_id',
    describeRoute({
      description: '',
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
                    response_msg: 'Your fax inbound rule has been deleted.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Delete a rule',
      tags: ['Automation Rules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbound_rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/fax/receipts',
    describeRoute({
      description: '',
      operationId: 'List Rules',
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
                          action: 'URL',
                          action_address: 'http://yourdomain.com',
                          enabled: 1,
                          match_type: 0,
                          receipt_rule_id: 1,
                          rule_name: 'Email Test Rule',
                        },
                        {
                          action: 'URL',
                          action_address: 'http://yourdomain.com',
                          enabled: 1,
                          match_type: 0,
                          receipt_rule_id: 2,
                          rule_name: 'test',
                        },
                        {
                          action: 'URL',
                          action_address: 'http://yourdomain.com',
                          enabled: 1,
                          match_type: 0,
                          receipt_rule_id: 6,
                          rule_name: 'test',
                        },
                        {
                          action: 'URL',
                          action_address: 'http://yourdomain.com',
                          enabled: 1,
                          match_type: 0,
                          receipt_rule_id: 7,
                          rule_name: 'test',
                        },
                      ],
                      from: 1,
                      last_page: 1,
                      next_page_url: null,
                      per_page: 15,
                      prev_page_url: null,
                      to: 4,
                      total: 4,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here is your result.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List Rules',
      tags: ['Automation Rules'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automations/fax/receipts',
    describeRoute({
      description: '',
      operationId: 'Create a New Rule',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      action: 'EMAIL_FIXED',
                      action_address: 'john@doe.com',
                      enabled: 1,
                      match_type: 2,
                      receipt_rule_id: 4,
                      rule_name: 'My Rule',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your new Fax receipt has been added.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Create a New Rule',
      tags: ['Automation Rules'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.String.annotate({ description: 'Action.' }),
          action_address: Schema.String.annotate({ description: 'Action Address.' }),
          enabled: Schema.Number.annotate({ description: 'Enabled.' }),
          match_type: Schema.Number.annotate({ description: 'Match Type. 0=All reports.' }),
          rule_name: Schema.String.annotate({ description: 'Rule Name.' }),
        }).annotate({
          jsonSchemaExamples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'john@doe.com',
              enabled: 1,
              match_type: 2,
              rule_name: 'My Rule',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/fax/receipts/:rule_id',
    describeRoute({
      description: '',
      operationId: 'Get a Specific Rule',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      action: 'EMAIL_FIXED',
                      action_address: 'john@doe.com',
                      enabled: 1,
                      match_type: 2,
                      receipt_rule_id: 4,
                      rule_name: 'My Rule',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your rule incoming fax receipt.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get a Specific Rule',
      tags: ['Automation Rules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automations/fax/receipts/:rule_id',
    describeRoute({
      description: '',
      operationId: 'Update a Rule',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      action: 'EMAIL_FIXED',
                      action_address: 'john@doe.com',
                      enabled: 1,
                      match_type: 1,
                      receipt_rule_id: 4,
                      rule_name: 'My Rule',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your rule incoming fax receipt has been updated.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Update a Rule',
      tags: ['Automation Rules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(Schema.String.annotate({ description: 'Action.' })),
          action_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'Action Address.' }),
          ),
          enabled: Schema.optionalKey(Schema.Number.annotate({ description: 'Enabled.' })),
          match_type: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Match Type. 0=All reports.' }),
          ),
          rule_name: Schema.optionalKey(Schema.String.annotate({ description: 'Rule Name.' })),
        }).annotate({
          jsonSchemaExamples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'john@doe.com',
              enabled: 1,
              match_type: 1,
              rule_name: 'My Rule',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/fax/receipts/:rule_id',
    describeRoute({
      description: '',
      operationId: 'Delete a Rule',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: null,
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your rule incoming fax receipt has been deleted.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Delete a Rule',
      tags: ['Automation Rules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/sms/inbound',
    describeRoute({
      description: '',
      operationId: 'List rules',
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
                          action: 'CREATE_CONTACT_PLUS_EMAIL',
                          action_address: '430',
                          body: 'test@test.com',
                          dedicated_number: '+61298441484',
                          enabled: 1,
                          inbound_rule_id: 10,
                          message_search_term: 'My Search Term',
                          message_search_type: 3,
                          rule_name: 'My Rule 10',
                        },
                        {
                          action: 'CREATE_CONTACT',
                          action_address: 'john@doe.com',
                          body: null,
                          dedicated_number: '+61298441484',
                          enabled: 1,
                          inbound_rule_id: 9,
                          message_search_term: 'My Search Term',
                          message_search_type: 3,
                          rule_name: 'My Rule 9',
                        },
                        {
                          action: 'MOVE_CONTACT',
                          action_address: 'john@doe.com',
                          body: null,
                          dedicated_number: '+61298441484',
                          enabled: 1,
                          inbound_rule_id: 8,
                          message_search_term: 'My Search Term',
                          message_search_type: 3,
                          rule_name: 'My Rule 8',
                        },
                        {
                          action: 'GROUP_SMS',
                          action_address: 'john@doe.com',
                          body: null,
                          dedicated_number: '+61298441484',
                          enabled: 1,
                          inbound_rule_id: 7,
                          message_search_term: 'My Search Term',
                          message_search_type: 3,
                          rule_name: 'My Rule 7',
                        },
                        {
                          action: 'POLL',
                          action_address: 'john@doe.com',
                          body: null,
                          dedicated_number: '+61298441484',
                          enabled: 1,
                          inbound_rule_id: 6,
                          message_search_term: 'My Search Term',
                          message_search_type: 3,
                          rule_name: 'My Rule 6',
                        },
                        {
                          action: 'SMS',
                          action_address: 'john@doe.com',
                          body: null,
                          dedicated_number: '+61298441484',
                          enabled: 1,
                          inbound_rule_id: 5,
                          message_search_term: 'My Search Term',
                          message_search_type: 3,
                          rule_name: 'My Rule 5',
                        },
                        {
                          action: 'URL',
                          action_address: 'john@doe.com',
                          body: null,
                          dedicated_number: '+61298441484',
                          enabled: 1,
                          inbound_rule_id: 4,
                          message_search_term: 'My Search Term',
                          message_search_type: 3,
                          rule_name: 'My Rule 4',
                        },
                        {
                          action: 'EMAIL_FIXED',
                          action_address: 'john@doe.com',
                          body: null,
                          dedicated_number: '+61298441484',
                          enabled: 1,
                          inbound_rule_id: 3,
                          message_search_term: 'My Search Term',
                          message_search_type: 3,
                          rule_name: 'My Rule 3',
                        },
                        {
                          action: 'EMAIL_USER',
                          action_address: 'john@doe.com',
                          body: null,
                          dedicated_number: '+61298441484',
                          enabled: 1,
                          inbound_rule_id: 2,
                          message_search_term: 'My Search Term',
                          message_search_type: 3,
                          rule_name: 'My Rule 2',
                        },
                        {
                          action: 'AUTO_REPLY',
                          action_address: 'john@doe.com',
                          body: null,
                          dedicated_number: '+61298441484',
                          enabled: 1,
                          inbound_rule_id: 1,
                          message_search_term: null,
                          message_search_type: 3,
                          rule_name: 'My Rule 1',
                        },
                        {
                          action: 'CREATE_CONTACT_PLUS_NAME',
                          action_address: 534,
                          body: null,
                          dedicated_number: '+61298441484',
                          enabled: 1,
                          inbound_rule_id: 1,
                          message_search_term: null,
                          message_search_type: 3,
                          rule_name: 'My Rule 1',
                        },
                      ],
                      from: 1,
                      last_page: 1,
                      next_page_url: null,
                      per_page: 15,
                      prev_page_url: null,
                      to: 10,
                      total: 10,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your list of inbound rules.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List rules',
      tags: ['Automation Rules'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automations/sms/inbound/',
    describeRoute({
      description: '',
      operationId: 'Create a new rule',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      action: 'EMAIL_FIXED',
                      action_address: 'john@doe.com',
                      dedicated_number: '+61298441484',
                      enabled: 1,
                      inbound_rule_id: 11,
                      message_search_term: 'My Search Term',
                      message_search_type: 3,
                      rule_name: 'My Rule',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your record has been added.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Create a new rule',
      tags: ['Automation Rules'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.String.annotate({ description: 'Action.' }),
          action_address: Schema.String.annotate({ description: 'Action Address.' }),
          dedicated_number: Schema.Number.annotate({ description: 'Dedicated Number.' }),
          enabled: Schema.Number.annotate({ description: 'Enabled.' }),
          message_search_term: Schema.String.annotate({ description: 'Message Search Term.' }),
          message_search_type: Schema.Number.annotate({
            description:
              'Message Search Type: 0=Any message, 1=starts with, 2=contains, 3=does not contain.',
          }),
          rule_name: Schema.String.annotate({ description: 'Rule Name.' }),
        }).annotate({
          jsonSchemaExamples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'john@doe.com',
              dedicated_number: '+61298441484',
              enabled: 1,
              message_search_term: 'My Search Term',
              message_search_type: 3,
              rule_name: 'My Rule',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/sms/inbound/:inbound_rule_id',
    describeRoute({
      description: '',
      operationId: 'Get a specific rule',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      action: 'EMAIL_FIXED',
                      action_address: 'john@doe.com',
                      body: null,
                      dedicated_number: '+61298441484',
                      enabled: 1,
                      inbound_rule_id: 1,
                      message_search_term: null,
                      message_search_type: 3,
                      rule_name: 'My Rule',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your inbound rule.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get a specific rule',
      tags: ['Automation Rules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbound_rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automations/sms/inbound/:inbound_rule_id',
    describeRoute({
      description: '',
      operationId: 'Update a rule',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      action: 'EMAIL_FIXED',
                      action_address: 'john@doe.com',
                      body: null,
                      dedicated_number: '+61298441484',
                      enabled: 1,
                      inbound_rule_id: 1,
                      message_search_term: null,
                      message_search_type: 3,
                      rule_name: 'My Rule',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your record has been updated.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Update a rule',
      tags: ['Automation Rules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbound_rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.String.annotate({ description: 'Action.' }),
          action_address: Schema.String.annotate({ description: 'Action Address.' }),
          dedicated_number: Schema.String.annotate({ description: 'Dedicated Number' }),
          enabled: Schema.Number.annotate({ description: 'Enabled.' }),
          message_search_term: Schema.String.annotate({ description: 'Message Search Term.' }),
          message_search_type: Schema.Number.annotate({
            description:
              'Message Search Type: 0=Any message, 1=starts with, 2=contains, 3=does not contain.',
          }),
        }).annotate({
          jsonSchemaExamples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'john@doe.com',
              dedicated_number: '+61298441484',
              enabled: 1,
              message_search_term: 'My Search Term',
              message_search_type: 3,
              rule_name: 'My Rule',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/sms/inbound/:inbound_rule_id',
    describeRoute({
      description: '',
      operationId: 'Delete a rule',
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
                    response_msg: 'Your record has been deleted.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Delete a rule',
      tags: ['Automation Rules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbound_rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/sms/receipts',
    describeRoute({
      description: '',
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
                          action: 'EMAIL_FIXED',
                          action_address: 'john@doe.com',
                          enabled: 0,
                          match_type: 0,
                          receipt_rule_id: 5,
                          rule_name: 'My Rule',
                        },
                        {
                          action: 'EMAIL_FIXED',
                          action_address: 'john@doe.com',
                          enabled: 1,
                          match_type: 0,
                          receipt_rule_id: 6,
                          rule_name: 'My Rule',
                        },
                        {
                          action: 'EMAIL_FIXED',
                          action_address: 'john@doe.com',
                          enabled: 1,
                          match_type: 0,
                          receipt_rule_id: 7,
                          rule_name: 'My Rule',
                        },
                        {
                          action: 'SMS',
                          action_address: '+61298441484',
                          enabled: 1,
                          match_type: 0,
                          receipt_rule_id: 8,
                          rule_name: 'My Rule',
                        },
                        {
                          action: 'URL',
                          action_address: '+61298441485',
                          enabled: 1,
                          match_type: 0,
                          receipt_rule_id: 9,
                          rule_name: 'My Rule',
                        },
                      ],
                      from: 1,
                      last_page: 1,
                      next_page_url: null,
                      per_page: 15,
                      prev_page_url: null,
                      to: 5,
                      total: 5,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your list of rule incoming sms receipt.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List rules',
      tags: ['Automation Rules'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automations/sms/receipts',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      action: 'EMAIL_FIXED',
                      action_address: 'john@doe.com',
                      enabled: 1,
                      match_type: 3,
                      receipt_rule_id: 10,
                      rule_name: 'My Rule',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your new SMS receipt has been added.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Create a new rule',
      tags: ['Automation Rules'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.String.annotate({ description: 'Action.' }),
          action_address: Schema.String.annotate({ description: 'Action Address.' }),
          enabled: Schema.Number.annotate({ description: 'Enabled.' }),
          match_type: Schema.Number.annotate({
            description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
          }),
          rule_name: Schema.String.annotate({ description: 'Rule Name.' }),
        }).annotate({
          jsonSchemaExamples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'john@doe.com',
              enabled: 1,
              match_type: 3,
              rule_name: 'My Rule',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/sms/receipts/:receipt_rule_id',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      action: 'EMAIL_FIXED',
                      action_address: 'john@doe.com',
                      enabled: 1,
                      match_type: 0,
                      receipt_rule_id: 6,
                      rule_name: 'My Rule',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your rule incoming voice receipt.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get a specific rule',
      tags: ['Automation Rules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          receipt_rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automations/sms/receipts/:receipt_rule_id',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      action: 'EMAIL_FIXED',
                      action_address: 'john@doe.com',
                      enabled: 1,
                      match_type: 0,
                      receipt_rule_id: 7,
                      rule_name: 'My Rule',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your rule incoming sms receipt has been updated.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Update a rule',
      tags: ['Automation Rules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          receipt_rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.String.annotate({ description: 'Action.' }),
          action_address: Schema.String.annotate({ description: 'Action Address.' }),
          enabled: Schema.Number.annotate({ description: 'Enabled.' }),
          match_type: Schema.Number.annotate({
            description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
          }),
          rule_name: Schema.String.annotate({ description: 'Rule Name.' }),
        }).annotate({
          jsonSchemaExamples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'john@doe.com',
              enabled: 1,
              match_type: 3,
              rule_name: 'My Rule',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/sms/receipts/:receipt_rule_id',
    describeRoute({
      description: '',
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
                    response_msg: 'Your rule incoming sms receipt has been deleted.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Delete a rule',
      tags: ['Automation Rules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          receipt_rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/voice/receipts',
    describeRoute({
      description: '',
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
                          action: 'URL',
                          action_address: 'http://yourdomain.com',
                          enabled: 1,
                          match_type: 3,
                          receipt_rule_id: 2,
                          rule_name: 'My Rule 2',
                        },
                      ],
                      from: 1,
                      last_page: 1,
                      next_page_url: null,
                      per_page: 15,
                      prev_page_url: null,
                      to: 1,
                      total: 1,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your voice receipts.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List rules',
      tags: ['Automation Rules'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automations/voice/receipts',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      action: 'EMAIL_FIXED',
                      action_address: 'john@doe.com',
                      enabled: 1,
                      match_type: 3,
                      receipt_rule_id: 3,
                      rule_name: 'My Rule',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your new voice receipt has been added.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Create a new rule',
      tags: ['Automation Rules'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.String.annotate({ description: 'Action.' }),
          action_address: Schema.String.annotate({ description: 'Action Address.' }),
          enabled: Schema.Number.annotate({ description: 'Enabled.' }),
          match_type: Schema.Number.annotate({
            description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
          }),
          rule_name: Schema.String.annotate({ description: 'Rule Name.' }),
        }).annotate({
          jsonSchemaExamples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'john@doe.com',
              enabled: 1,
              match_type: 3,
              rule_name: 'My Rule',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/voice/receipts/:receipt_rule_id',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      action: 'URL',
                      action_address: 'http://yourdomain.com',
                      enabled: 1,
                      match_type: 3,
                      receipt_rule_id: 2,
                      rule_name: 'My Rule 2',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your rule incoming voice receipt.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get a specific rule',
      tags: ['Automation Rules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          receipt_rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automations/voice/receipts/:receipt_rule_id',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      action: 'URL',
                      action_address: 'http://yourdomain.com',
                      enabled: 1,
                      match_type: 3,
                      receipt_rule_id: 2,
                      rule_name: 'My Rule 2',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your rule incoming voice receipt.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Update a rule',
      tags: ['Automation Rules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          receipt_rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.String.annotate({ description: 'Action.' }),
          action_address: Schema.String.annotate({ description: 'Action Address.' }),
          enabled: Schema.Number.annotate({ description: 'Enabled.' }),
          match_type: Schema.Number.annotate({
            description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
          }),
          rule_name: Schema.String.annotate({ description: 'Rule Name.' }),
        }).annotate({
          jsonSchemaExamples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'john@doe.com',
              enabled: 1,
              match_type: 3,
              rule_name: 'My Rule',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/voice/receipts/:receipt_rule_id',
    describeRoute({
      description: '',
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
                    response_msg: 'Your rule voice receipt has been deleted.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Delete a rule',
      tags: ['Automation Rules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          receipt_rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
