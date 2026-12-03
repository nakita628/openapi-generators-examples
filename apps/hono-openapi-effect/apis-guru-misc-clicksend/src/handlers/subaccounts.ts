import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const subaccountsHandler = new Hono()
  .get(
    '/subaccounts',
    describeRoute({
      description: '',
      operationId: 'Get all Subaccounts',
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
                          access_billing: 1,
                          access_contacts: 1,
                          access_email: 1,
                          access_fax: 1,
                          access_mms: 1,
                          access_post: 1,
                          access_reporting: 1,
                          access_reseller: 1,
                          access_settings: 1,
                          access_sms: 1,
                          access_users: 1,
                          access_voice: 1,
                          api_key: 'E72D09F6-AC80-0A5C-F7F0-1A244A377A5C',
                          api_username: 'johndoe',
                          email: 'john@doe.com',
                          first_name: 'John',
                          last_name: 'Doe',
                          notes: null,
                          phone_number: '+13523944199',
                          share_campaigns: 0,
                          subaccount_id: 1,
                        },
                        {
                          access_billing: 1,
                          access_contacts: 1,
                          access_email: 1,
                          access_fax: 1,
                          access_mms: 1,
                          access_post: 1,
                          access_reporting: 1,
                          access_reseller: 1,
                          access_settings: 1,
                          access_sms: 1,
                          access_users: 1,
                          access_voice: 1,
                          api_key: 'B7825E96-6A67-1275-0F35-8DB8AC743B2C',
                          api_username: 'name9Fb',
                          email: 'testvT9@gmail.com',
                          first_name: 'Firstname7JiPG',
                          last_name: 'Lastname2olB1',
                          notes: null,
                          phone_number: '+19417516953',
                          share_campaigns: 0,
                          subaccount_id: 27,
                        },
                        {
                          access_billing: 1,
                          access_contacts: 1,
                          access_email: 1,
                          access_fax: 1,
                          access_mms: 1,
                          access_post: 1,
                          access_reporting: 1,
                          access_reseller: 1,
                          access_settings: 1,
                          access_sms: 1,
                          access_users: 1,
                          access_voice: 1,
                          api_key: 'D09BA7BC-546A-C951-6D3D-DAE3FEE6D848',
                          api_username: 'nameLXD',
                          email: 'testIiq@gmail.com',
                          first_name: 'FirstnameSA3tA',
                          last_name: 'Lastname22Pam',
                          notes: null,
                          phone_number: '+19417519130',
                          share_campaigns: 0,
                          subaccount_id: 28,
                        },
                        {
                          access_billing: 1,
                          access_contacts: 1,
                          access_email: 1,
                          access_fax: 1,
                          access_mms: 1,
                          access_post: 1,
                          access_reporting: 1,
                          access_reseller: 1,
                          access_settings: 1,
                          access_sms: 1,
                          access_users: 1,
                          access_voice: 1,
                          api_key: '9415E584-794E-4F90-699D-7ECEF7290E51',
                          api_username: 'nameh7m',
                          email: 'testxQv.updated@gmail.com',
                          first_name: 'Firstname5dgZw Updated',
                          last_name: 'Lastname0voRd Updated',
                          notes: null,
                          phone_number: '+19417519640',
                          share_campaigns: 0,
                          subaccount_id: 29,
                        },
                        {
                          access_billing: 1,
                          access_contacts: 1,
                          access_email: 1,
                          access_fax: 1,
                          access_mms: 1,
                          access_post: 1,
                          access_reporting: 1,
                          access_reseller: 1,
                          access_settings: 1,
                          access_sms: 1,
                          access_users: 1,
                          access_voice: 1,
                          api_key: '6E1491FC-797E-3011-1274-595EAFDE06EE',
                          api_username: 'name5XC',
                          email: 'testaLj.updated@gmail.com',
                          first_name: 'FirstnameZcMSS Updated',
                          last_name: 'LastnameDLmEB Updated',
                          notes: null,
                          phone_number: '+19417514461',
                          share_campaigns: 0,
                          subaccount_id: 30,
                        },
                        {
                          access_billing: 1,
                          access_contacts: 1,
                          access_email: 1,
                          access_fax: 1,
                          access_mms: 1,
                          access_post: 1,
                          access_reporting: 1,
                          access_reseller: 1,
                          access_settings: 1,
                          access_sms: 1,
                          access_users: 1,
                          access_voice: 1,
                          api_key: '2C3B97DD-6C61-94BF-7886-9CA11DF550AF',
                          api_username: 'franklinew5',
                          email: 'frank@test.com',
                          first_name: 'John',
                          last_name: 'Doe',
                          notes: null,
                          phone_number: '+13108147982',
                          share_campaigns: 0,
                          subaccount_id: 47,
                        },
                        {
                          access_billing: 1,
                          access_contacts: 1,
                          access_email: 1,
                          access_fax: 1,
                          access_mms: 1,
                          access_post: 1,
                          access_reporting: 1,
                          access_reseller: 1,
                          access_settings: 1,
                          access_sms: 1,
                          access_users: 1,
                          access_voice: 1,
                          api_key: 'DE5F8C8F-E939-941B-C9E0-2BD542C3FFE3',
                          api_username: 'franklinew6',
                          email: 'frank@test.com',
                          first_name: 'John',
                          last_name: 'Doe',
                          notes: null,
                          phone_number: '+13108147982',
                          share_campaigns: 0,
                          subaccount_id: 48,
                        },
                        {
                          access_billing: 1,
                          access_contacts: 1,
                          access_email: 0,
                          access_fax: 0,
                          access_mms: 0,
                          access_post: 0,
                          access_reporting: 1,
                          access_reseller: 0,
                          access_settings: 1,
                          access_sms: 0,
                          access_users: 1,
                          access_voice: 0,
                          api_key: '6279E8E9-8D02-72AE-9824-BF7C0C2E4FE7',
                          api_username: 'franklinew7',
                          email: 'frank@test.com',
                          first_name: 'John',
                          last_name: 'Doe',
                          notes: null,
                          phone_number: '+13108147982',
                          share_campaigns: 0,
                          subaccount_id: 49,
                        },
                      ],
                      from: 1,
                      last_page: 1,
                      next_page_url: null,
                      per_page: 15,
                      prev_page_url: null,
                      to: 8,
                      total: 8,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'SUCCESS',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get all Subaccounts',
      tags: ['Subaccounts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subaccounts',
    describeRoute({
      description: '',
      operationId: 'Create a new subaccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      access_billing: 1,
                      access_contacts: 1,
                      access_email: 1,
                      access_fax: 1,
                      access_mms: 1,
                      access_post: 1,
                      access_reporting: 1,
                      access_reseller: 1,
                      access_settings: 1,
                      access_sms: 1,
                      access_users: 1,
                      access_voice: 1,
                      api_key: '367C506E-FBCA-1EDA-E8E0-1384F9F196D5',
                      api_username: 'nameP99',
                      email: 'testvrq@gmail.com',
                      first_name: 'FirstnameeGPqV',
                      last_name: 'LastnamePvjJp',
                      notes: null,
                      phone_number: '+619417513278',
                      share_campaigns: 0,
                      subaccount_id: 59,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'New account has been created.',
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
      summary: 'Create a new subaccount',
      tags: ['Subaccounts'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_billing: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your access billing flag value, must be 1 or 0.',
            }),
          ),
          access_contacts: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your access contacts flag value, must be 1 or 0.',
            }),
          ),
          access_reporting: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your access reporting flag value, must be 1 or 0.',
            }),
          ),
          access_settings: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your access settings flag value, must be 1 or 0.',
            }),
          ),
          access_users: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your access users flag value, must be 1 or 0.',
            }),
          ),
          api_username: Schema.String.annotate({ description: 'Your new api username.' }),
          email: Schema.String.annotate({ description: 'Your new email.' }),
          first_name: Schema.String.annotate({ description: 'Your firstname.' }),
          last_name: Schema.String.annotate({ description: 'Your lastname.' }),
          password: Schema.String.annotate({ description: 'Your new password.' }),
          phone_number: Schema.String.annotate({
            description: 'Your phone number in E.164 format.',
          }),
          share_campaigns: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your share campaigns flag value, must be 1 or 0.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              api_username: 'nameP99',
              email: 'testvrq@gmail.com',
              first_name: 'FirstnameeGPqV',
              last_name: 'LastnamePvjJp',
              password: 'pass',
              phone_number: '941-751-3278',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subaccounts/:subaccount_id',
    describeRoute({
      description: '',
      operationId: 'Get a specific subaccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      access_billing: 1,
                      access_contacts: 1,
                      access_email: 1,
                      access_fax: 1,
                      access_mms: 1,
                      access_post: 1,
                      access_reporting: 1,
                      access_reseller: 1,
                      access_settings: 1,
                      access_sms: 1,
                      access_users: 1,
                      access_voice: 1,
                      api_key: '367C506E-FBCA-1EDA-E8E0-1384F9F196D5',
                      api_username: 'nameP99',
                      email: 'testvrq@gmail.com',
                      first_name: 'FirstnameeGPqV',
                      last_name: 'LastnamePvjJp',
                      notes: null,
                      phone_number: '+619417513278',
                      share_campaigns: 0,
                      subaccount_id: 59,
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
      summary: 'Get a specific subaccount',
      tags: ['Subaccounts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ subaccount_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subaccounts/:subaccount_id',
    describeRoute({
      description: '',
      operationId: 'Update a specific subaccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      access_billing: 1,
                      access_contacts: 1,
                      access_email: 1,
                      access_fax: 1,
                      access_mms: 1,
                      access_post: 1,
                      access_reporting: 1,
                      access_reseller: 1,
                      access_settings: 1,
                      access_sms: 1,
                      access_users: 1,
                      access_voice: 1,
                      api_key: '367C506E-FBCA-1EDA-E8E0-1384F9F196D5',
                      api_username: 'nameP99',
                      email: 'testfP0.updated@gmail.com',
                      first_name: 'FirstnameKvdRZ Updated',
                      last_name: 'LastnameHUPYG Updated',
                      notes: null,
                      phone_number: '+619417513065',
                      share_campaigns: 0,
                      subaccount_id: 59,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Subaccount #59 has been updated.',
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
      summary: 'Update a specific subaccount',
      tags: ['Subaccounts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subaccount_id: Schema.String.check(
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
          access_billing: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your access billing flag value, must be 1 or 0.',
            }),
          ),
          access_contacts: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your access contacts flag value, must be 1 or 0.',
            }),
          ),
          access_reporting: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your access reporting flag value, must be 1 or 0.',
            }),
          ),
          access_settings: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your access settings flag value, must be 1 or 0.',
            }),
          ),
          access_users: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your access users flag value, must be 1 or 0.',
            }),
          ),
          email: Schema.optionalKey(Schema.String.annotate({ description: 'Your new email.' })),
          first_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Your firstname.' }),
          ),
          last_name: Schema.optionalKey(Schema.String.annotate({ description: 'Your lastname.' })),
          password: Schema.optionalKey(
            Schema.String.annotate({ description: 'Your new password.' }),
          ),
          phone_number: Schema.optionalKey(
            Schema.String.annotate({ description: 'Your phone number in E.164 format.' }),
          ),
          share_campaigns: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your share campaigns flag value, must be 1 or 0.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              access_billing: 1,
              access_contacts: 1,
              access_email: 1,
              access_fax: 1,
              access_mms: 1,
              access_post: 1,
              access_reporting: 1,
              access_reseller: 1,
              access_settings: 1,
              access_sms: 1,
              access_users: 1,
              access_voice: 1,
              email: 'testfP0.updated@gmail.com',
              first_name: 'FirstnameKvdRZUpdated',
              last_name: 'LastnameHUPYGUpdated',
              notes: null,
              password: 'pass',
              phone_number: '+19417519130',
              share_campaigns: 0,
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subaccounts/:subaccount_id',
    describeRoute({
      description: '',
      operationId: 'Delete a specific subaccount',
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
                    response_msg: 'Subaccount #59 has been deleted',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Delete a specific subaccount',
      tags: ['Subaccounts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subaccount_id: Schema.String.check(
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
    '/subaccounts/:subaccount_id/regen-api-key',
    describeRoute({
      description: '',
      operationId: 'Regenerate API Key',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: { api_key: 'E72D09F6-AC80-0A5C-F7F0-1A244A377A5C' },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your API Key has been regenerated.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Regenerate API Key',
      tags: ['Subaccounts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subaccount_id: Schema.String.check(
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
