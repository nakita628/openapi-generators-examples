import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const _401ResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ["Request header 'Authorization' missing / Invalid Token"],
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Unauthorised'] })),
})

export type _401Response = Schema.Schema.Type<typeof _401ResponseSchema>

export const _403ResponseSchema = Schema.Struct({
  title: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['Wrong authentication - You are not authorised to access this resource'],
    }),
  ),
})

export type _403Response = Schema.Schema.Type<typeof _403ResponseSchema>

export const AccountResponseSchema = Schema.Struct({
  access_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The provider access token (only for `messenger`)',
      jsonSchemaExamples: ['accessToken'],
    }),
  ),
  api_key: Schema.String.annotate({
    description: 'The external api key for this account',
    jsonSchemaExamples: ['abcd1234'],
  }),
  applications: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The array of associated application ids',
      jsonSchemaExamples: [['applicationId']],
    }),
  ),
  external_id: Schema.String.annotate({
    description: 'The external identifier for this account',
    jsonSchemaExamples: ['12345678'],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The account name', jsonSchemaExamples: ['name'] }),
  ),
  provider: Schema.Literals(['messenger', 'viber_service_msg', 'whatsapp']).annotate({
    description: 'The provider (will be one of `messenger, viber_service_msg, whatsapp`).',
    jsonSchemaExamples: ['messenger'],
  }),
})

export type AccountResponse = Schema.Schema.Type<typeof AccountResponseSchema>

export const MessengerAccountResponseSchema = Schema.Struct({
  access_token: Schema.String.annotate({
    description: 'The provider access token',
    jsonSchemaExamples: ['myAccessToken'],
  }),
  api_key: Schema.String.annotate({
    description: 'The external api key for this account',
    jsonSchemaExamples: ['abcd1234'],
  }),
  applications: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The array of associated application ids',
      jsonSchemaExamples: [['optionalApplicationId']],
    }),
  ),
  external_id: Schema.String.annotate({
    description: 'The external identifier for this account',
    jsonSchemaExamples: ['12345678'],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The account name',
      jsonSchemaExamples: ['optionalName'],
    }),
  ),
  provider: Schema.String.annotate({
    description: 'The provider (will be `messenger`).',
    jsonSchemaExamples: ['messenger'],
  }),
})

export type MessengerAccountResponse = Schema.Schema.Type<typeof MessengerAccountResponseSchema>

export const VSMAccountResponseSchema = Schema.Struct({
  api_key: Schema.String.annotate({
    description: 'The external api key for this account',
    jsonSchemaExamples: ['abcd1234'],
  }),
  applications: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The array of associated application ids',
      jsonSchemaExamples: [['optionalApplicationId']],
    }),
  ),
  external_id: Schema.String.annotate({
    description: 'The external identifier for this account',
    jsonSchemaExamples: ['12345678'],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The account name',
      jsonSchemaExamples: ['optionalName'],
    }),
  ),
  provider: Schema.String.annotate({
    description: 'The provider (will be `viber_service_msg`).',
    jsonSchemaExamples: ['viber_service_msg'],
  }),
})

export type VSMAccountResponse = Schema.Schema.Type<typeof VSMAccountResponseSchema>

export const WAAccountResponseSchema = Schema.Struct({
  api_key: Schema.String.annotate({
    description: 'The external api key for this account',
    jsonSchemaExamples: ['abcd1234'],
  }),
  applications: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The array of associated application ids',
      jsonSchemaExamples: [['optionalApplicationId']],
    }),
  ),
  external_id: Schema.String.annotate({
    description: 'The external identifier for this account',
    jsonSchemaExamples: ['12345678'],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The account name',
      jsonSchemaExamples: ['optionalName'],
    }),
  ),
  provider: Schema.String.annotate({
    description: 'The provider (will be `whatsapp`).',
    jsonSchemaExamples: ['whatsapp'],
  }),
})

export type WAAccountResponse = Schema.Schema.Type<typeof WAAccountResponseSchema>

export const GetAllAccountResponseSchema = (() => {
  const M0 = MessengerAccountResponseSchema
  const M1 = VSMAccountResponseSchema
  const M2 = WAAccountResponseSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type GetAllAccountResponse = Schema.Schema.Type<typeof GetAllAccountResponseSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const getHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      provider: Schema.optionalKey(Schema.Literals(['messenger', 'viber_service_msg', 'whatsapp'])),
      page_number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      _embedded: Schema.optionalKey(Schema.Array(GetAllAccountResponseSchema)),
      _links: Schema.optionalKey(
        Schema.Struct({
          first: Schema.optionalKey(
            Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
                  ],
                }),
              ),
            }),
          ),
          last: Schema.optionalKey(
            Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://api.nexmo.com/beta/chatapp-accounts?page_number=4&page_size=10',
                  ],
                }),
              ),
            }),
          ),
          next: Schema.optionalKey(
            Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://api.nexmo.com/beta/chatapp-accounts?page_number=3&page_size=10',
                  ],
                }),
              ),
            }),
          ),
          prev: Schema.optionalKey(
            Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
                  ],
                }),
              ),
            }),
          ),
          self: Schema.optionalKey(
            Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
                  ],
                }),
              ),
            }),
          ),
        }),
      ),
      page_number: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      page_size: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
      ),
    }),
  ),
})

export const postMessengerHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      access_token: Schema.String.annotate({
        description:
          'This is the Facebook Business Page token. You can obtain the token using one of the following methods:\n\n* Linking your Facebook Business Page to your account [with our Dashboard tool](https://dashboard.nexmo.com/messages/social-channels/facebook-connect)\n* Requesting a Page Access Token using the steps in the [Facebook token reference](https://developers.facebook.com/docs/pages/access-tokens/)\n',
        jsonSchemaExamples: ['myAccessToken'],
      }),
      applications: Schema.optionalKey(
        Schema.Array(Schema.String)
          .check(Schema.isMinLength(0), Schema.isMaxLength(1))
          .annotate({
            description:
              'Contains a list of application IDs which are linked to the account. <ul> <li>There is just one application allowed per an account.</li> <li>The application type must be type "messages".</li> </ul> For more information see [Application API spec](https://developer.nexmo.com/api/application.v2)',
            jsonSchemaExamples: [['optionalApplicationId']],
          }),
      ),
      external_id: Schema.String.annotate({
        description:
          'This is the unique identifier within the provider\'s domain. In this case it is the Page ID for your Facebook Page. Go to your Facebook Page, click "Settings", click "Messenger platform " scroll down to "Messenger link" to find your Page ID.',
        jsonSchemaExamples: ['12345678'],
      }),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Custom account name',
          jsonSchemaExamples: ['optionalName'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MessengerAccountResponseSchema),
})

export const getMessengerExternalIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ external_id: Schema.String })),
  response: Schema.toStandardSchemaV1(MessengerAccountResponseSchema),
})

export const deleteMessengerExternalIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ external_id: Schema.String })),
})

export const patchMessengerExternalIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ external_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      access_token: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['updatedAccessToken'] }),
      ),
      applications: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['newApplicationId']] }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The new account name',
          jsonSchemaExamples: ['newName'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      access_token: Schema.String.annotate({
        description: 'The provider access token',
        jsonSchemaExamples: ['updatedAccessToken'],
      }),
      api_key: Schema.String.annotate({
        description: 'The external api key for this account',
        jsonSchemaExamples: ['abcd1234'],
      }),
      applications: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'The array of associated application ids',
          jsonSchemaExamples: [['newApplicationId']],
        }),
      ),
      external_id: Schema.String.annotate({
        description:
          'The external identifier for this account. In this case it is the Facebook Page ID.',
        jsonSchemaExamples: ['12345678'],
      }),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The account name',
          jsonSchemaExamples: ['newName'],
        }),
      ),
      provider: Schema.String.annotate({
        description: 'The provider (will be `messenger`).',
        jsonSchemaExamples: ['messenger'],
      }),
    }),
  ),
})

export const getViberServiceMsgExternalIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ external_id: Schema.String })),
  response: Schema.toStandardSchemaV1(VSMAccountResponseSchema),
})

export const getWhatsappExternalIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ external_id: Schema.String })),
  response: Schema.toStandardSchemaV1(WAAccountResponseSchema),
})

export const postProviderExternalIdApplicationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      provider: Schema.Literals(['messenger', 'viber_service_msg', 'whatsapp']),
      external_id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      application: Schema.String.annotate({
        description:
          'There is just one application allowed per an account. The application type must be type "messages". For more information please see [Application API Spec](https://developer.nexmo.com/api/application.v2)',
        jsonSchemaExamples: ['applicationId'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountResponseSchema),
})

export const deleteProviderExternalIdApplicationsApplicationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      provider: Schema.Literals(['messenger', 'viber_service_msg', 'whatsapp']),
      external_id: Schema.String,
      application_id: Schema.String,
    }),
  ),
})
