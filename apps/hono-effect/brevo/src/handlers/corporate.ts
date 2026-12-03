import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const corporateHandler = new Hono()
  .post(
    '/corporate/group',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupName: Schema.String.annotate({
            description: 'The name of the group of sub-accounts',
            jsonSchemaExamples: ['My group'],
          }),
          subAccountIds: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).annotate({
              description: 'Pass the list of sub-account Ids to be included in the group',
              jsonSchemaExamples: [[234322, 325553, 893432]],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/group/unlink/:groupId/subAccounts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subAccountIds: Schema.Array(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ).annotate({
            description: 'List of sub-account ids',
            jsonSchemaExamples: [[423432, 234323, 87678]],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporate/group/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/group/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the group of sub-accounts',
              jsonSchemaExamples: ['My group'],
            }),
          ),
          subAccountIds: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).annotate({
              description: 'Pass the list of sub-account Ids to be included in the group',
              jsonSchemaExamples: [[234322, 325553, 893432]],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/corporate/group/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/corporate/groups', (c) => { throw new Error('Not implemented') })
  .get(
    '/corporate/invited/users',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/corporate/ip', (c) => { throw new Error('Not implemented') })
  .get('/corporate/masterAccount', (c) => { throw new Error('Not implemented') })
  .post(
    '/corporate/ssoToken',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.annotate({
            description: 'User email of admin account',
            jsonSchemaExamples: ['vipin+ent-user@brevo.com'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporate/subAccount',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporate/subAccount',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyName: Schema.String.annotate({
            description: 'Set the name of the sub-account company',
          }),
          email: Schema.String.annotate({ description: 'Email address for the organization' }),
          groupIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Set the group(s) for the sub-account',
            }),
          ),
          language: Schema.optionalKey(
            Schema.Literals(['en', 'fr', 'it', 'es', 'pt', 'de']).annotate({
              description: 'Set the language of the sub-account',
            }),
          ),
          timezone: Schema.optionalKey(
            Schema.String.annotate({ description: 'Set the timezone of the sub-account' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              companyName: 'Test Sub-account',
              email: 'test-sub@example.com',
              groupIds: ['5f8f8c3b5f56a02d4433b3a7', '5f8f8c3b5f56a02d4433b3a8'],
              language: 'fr',
              timezone: 'Europe/Paris',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporate/subAccount/ip/associate',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Array(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ).annotate({
            description: 'Pass the list of sub-account Ids to be associated with the IP\naddress',
            jsonSchemaExamples: [[234322, 325553, 893432]],
          }),
          ip: Schema.String.annotate({
            description: 'IP address',
            jsonSchemaExamples: ['103.11.32.88'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/subAccount/ip/dissociate',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Array(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ).annotate({
            description: 'Pass the list of sub-account Ids to be dissociated from the IP\naddress',
            jsonSchemaExamples: [[234322, 325553, 893432]],
          }),
          ip: Schema.String.annotate({
            description: 'IP address',
            jsonSchemaExamples: ['103.11.32.88'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporate/subAccount/key',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Id of the sub-account organization',
              jsonSchemaExamples: [3232323],
            }),
          name: Schema.String.annotate({
            description: 'Name of the API key',
            jsonSchemaExamples: ['My Api Key'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporate/subAccount/ssoToken',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'User email of sub-account organization',
              jsonSchemaExamples: ['vipin+subaccount@brevo.com'],
            }),
          ),
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Id of the sub-account organization',
              jsonSchemaExamples: [3232323],
            }),
          target: Schema.optionalKey(
            Schema.Literals([
              'automation',
              'email_campaign',
              'contacts',
              'landing_pages',
              'email_transactional',
              'senders',
              'sms_campaign',
              'sms_transactional',
            ]).annotate({
              description:
                '**Set target after login success** * **automation** - Redirect\nto Automation after login * **email_campaign** - Redirect to\nEmail Campaign after login * **contacts** - Redirect to Contacts\nafter login * **landing_pages** - Redirect to Landing Pages\nafter login * **email_transactional** - Redirect to Email\nTransactional after login * **senders** - Redirect to Senders\nafter login * **sms_campaign** - Redirect to Sms Campaign after\nlogin * **sms_transactional** - Redirect to Sms Transactional\nafter login',
              jsonSchemaExamples: ['contacts'],
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Set the full target URL after login success. The user will land\ndirectly on this target URL after login',
              jsonSchemaExamples: ['https://app.brevo.com/senders/domain/list'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporate/subAccount/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/corporate/subAccount/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/subAccount/:id/applications/toggle',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          analytics: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Set this field to enable or disable Analytics on the\nsub-account. Requires the master account's plan to include\nAnalytics; otherwise the call returns a 400 error.",
            }),
          ),
          automation: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Set this field to enable or disable Automation on the\nsub-account',
            }),
          ),
          conversations: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Set this field to enable or disable Conversations on the\nsub-account',
            }),
          ),
          crm: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Set this field to enable or disable Sales CRM on the sub-account',
            }),
          ),
          'email-campaigns': Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set this field to enable or disable Email Campaigns on the\nsub-account',
            }),
          ),
          'facebook-ads': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Set this field to enable or disable Facebook ads on the\nsub-account',
            }),
          ),
          inbox: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set this field to enable or disable Inbox on the sub-account /\nNot applicable on ENTv2',
            }),
          ),
          'landing-pages': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Set this field to enable or disable Landing pages on the\nsub-account',
            }),
          ),
          meetings: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Set this field to enable or disable Meetings on the sub-account',
            }),
          ),
          'sms-campaigns': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Set this field to enable or disable SMS Marketing on the\nsub-account',
            }),
          ),
          'transactional-emails': Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set this field to enable or disable Transactional Email on the\nsub-account',
            }),
          ),
          'transactional-sms': Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set this field to enable or disable Transactional SMS on the\nsub-account',
            }),
          ),
          'web-push': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Set this field to enable or disable Web Push on the sub-account',
            }),
          ),
          whatsapp: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set this field to enable or disable Whatsapp campaigns on the\nsub-account',
            }),
          ),
        }).annotate({
          description: 'List of enable/disable applications on the sub-account',
          jsonSchemaExamples: [
            {
              'landing-pages': true,
              meetings: true,
              'sms-campaigns': false,
              'web-push': false,
              whatsapp: true,
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/subAccount/:id/plan',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          credits: Schema.optionalKey(
            Schema.Struct({
              email: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description:
                      'Number of email credits | Pass the value -1 for unlimited\nemails in ENTv2 only',
                  }),
              ),
              externalFeeds: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Number of externalFeeds credits, possible values are 0 or 1\n|available in ENTv2 only',
                }),
              ),
              sms: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Number of SMS credits | Pass the value -1 for unlimited SMS\nin ENTv2 only',
                }),
              ),
              whatsapp: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Number of whatsapp credits | Pass the value -1 for unlimited\nwhatsapp in ENTv2 only',
                }),
              ),
              wpSubscribers: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description:
                      'Number of Push credits, possible value is 0 and -1 |\navailable in ENT-v2 only',
                  }),
              ),
            }).annotate({ description: 'Credit details to update' }),
          ),
          features: Schema.optionalKey(
            Schema.Struct({
              inbox: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({ description: 'Number of inboxes / Not required on ENTv2' }),
              ),
              landingPage: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({ description: 'Number of landing pages' }),
              ),
              salesUsers: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description: 'Number of sales and service users | only available in ENT-V2',
                  }),
              ),
              users: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({ description: 'Number of multi-users' }),
              ),
            }).annotate({ description: 'Features details to update' }),
          ),
        }).annotate({
          description: 'Details of the plan to be changed',
          jsonSchemaExamples: [
            {
              credits: {
                email: 5000,
                externalFeeds: 1,
                sms: 2000,
                whatsapp: 100,
                wpSubscribers: -1,
              },
              features: { inbox: 10, landingPage: 20, salesUsers: 6, users: 15 },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/subAccounts/plan',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          credits: Schema.optionalKey(
            Schema.Struct({
              email: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description:
                      'Number of email credits | Pass the value -1 for unlimited\nemails in ENTv2 only',
                  }),
              ),
              externalFeeds: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Number of externalFeeds credits, possible values are 0 or 1\n|available in ENTv2 only',
                }),
              ),
              sms: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Number of SMS credits | Pass the value -1 for unlimited SMS\nin ENTv2 only',
                }),
              ),
              whatsapp: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Number of whatsapp credits | Pass the value -1 for unlimited\nwhatsapp in ENTv2 only',
                }),
              ),
              wpSubscribers: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description:
                      'Number of Push credits, possible value is 0 and -1 |\navailable in ENT-v2 only',
                  }),
              ),
            }).annotate({ description: 'Credit details to update' }),
          ),
          features: Schema.optionalKey(
            Schema.Struct({
              landingPage: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({ description: 'Number of landing pages' }),
              ),
              salesUsers: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description: 'Number of sales and service users | only available in ENT-V2',
                  }),
              ),
              users: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({ description: 'Number of multi-users' }),
              ),
            }).annotate({ description: 'Features details to update' }),
          ),
          subAccountIds: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).annotate({ description: 'List of sub-account ids' }),
          ),
        }).annotate({
          description: 'Details of the plan to be changed',
          jsonSchemaExamples: [
            {
              credits: {
                email: 5000,
                externalFeeds: 1,
                sms: 2000,
                whatsapp: 100,
                wpSubscribers: -1,
              },
              features: { landingPage: 20, salesUsers: 6, users: 15 },
              subAccountIds: [4534345, 987893, 876785],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporate/user/invitation/send',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          all_features_access: Schema.Literals([true, false]).annotate({
            description: 'All access to the features',
            jsonSchemaExamples: [true],
          }),
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({
            description: 'Email address for the organization',
            jsonSchemaExamples: ['inviteuser@example.com'],
          }),
          groupIds: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ description: 'Group Id' })).annotate({
              description: 'Ids of Group',
              jsonSchemaExamples: [['2baxxxxxxxxxxxxxxxxxxxxxcaa', '65axxxxxxxxxxxxxxxxxxxxxc5a']],
            }),
          ),
          privileges: Schema.Array(
            Schema.Struct({
              feature: Schema.optionalKey(
                Schema.Literals([
                  'my_plan',
                  'api',
                  'user_management',
                  'app_management',
                  'sub_organization_groups',
                  'create_sub_organizations',
                  'manage_sub_organizations',
                  'analytics',
                  'security',
                ]).annotate({
                  description: 'Feature name',
                  jsonSchemaExamples: ['user_management'],
                }),
              ),
              permissions: Schema.optionalKey(
                Schema.Array(
                  Schema.Literals([
                    'all',
                    'none',
                    'create',
                    'edit_delete',
                    'download_data',
                    'create_alerts',
                  ]).annotate({
                    jsonSchemaExamples: [
                      "'all', 'none', 'create', 'edit_delete', 'download_data', 'create_alerts'",
                    ],
                  }),
                ).annotate({ description: 'Permissions for a given feature' }),
              ),
            }).annotate({
              description: 'Privileges given to the user',
              jsonSchemaExamples: [
                [
                  { feature: 'my_plan', permissions: ['all'] },
                  { feature: 'api', permissions: ['none'] },
                  { feature: 'user_management', permissions: ['all'] },
                  { feature: 'app_management', permissions: ['all'] },
                  { feature: 'sub_organization_groups', permissions: ['create', 'edit_delete'] },
                  { feature: 'create_sub_organizations', permissions: ['all'] },
                  { feature: 'manage_sub_organizations', permissions: ['all'] },
                  {
                    feature: 'analytics',
                    permissions: ['download_data', 'create_alerts', 'my_looks', 'explore_create'],
                  },
                  { feature: 'security', permissions: ['all'] },
                ],
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/user/invitation/:action/:email',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ action: Schema.Literals(['resend', 'cancel']), email: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/corporate/user/revoke/:email',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporate/user/:email/permissions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/user/:email/permissions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          all_features_access: Schema.Literals([true, false]).annotate({
            description: 'All access to the features',
            jsonSchemaExamples: [true],
          }),
          privileges: Schema.Array(
            Schema.Struct({
              feature: Schema.optionalKey(
                Schema.Literals([
                  'user_management',
                  'api',
                  'my_plan',
                  'apps_management',
                  'analytics',
                  'sub_organization_groups',
                  'create_sub_organizations',
                  'manage_sub_organizations',
                  'security',
                ]).annotate({
                  description: 'feature name',
                  jsonSchemaExamples: ['user_management'],
                }),
              ),
              permissions: Schema.optionalKey(
                Schema.Array(
                  Schema.Literals([
                    'all',
                    'none',
                    'create',
                    'edit_delete',
                    'create_alerts',
                    'download_data',
                    'my_looks',
                    'explore_create',
                  ]),
                ).annotate({
                  description: 'Permission for the feature',
                  jsonSchemaExamples: [['all']],
                }),
              ),
            }).annotate({ description: 'Permission on features' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
