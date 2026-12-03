import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const BasicAuthSecurityScheme = {
  description: 'Basic HTTP Auth',
  scheme: 'basic',
  type: 'http',
}
export const OAuth2SecurityScheme = {
  description: 'OpenID Certified OAuth 2.0 Server and OpenID Connect Provider',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://authz.surevoip.co.uk/oauth2/auth',
      refreshUrl: 'https://authz.surevoip.co.uk/oauth2/token',
      scopes: {
        offline: 'Include this scope if you wish to receive a refresh token',
        offline_access: 'Include this scope if you wish to receive a refresh token',
        openid: 'Include this scope if you wish to perform an OpenID Connect request',
      },
      tokenUrl: 'https://authz.surevoip.co.uk/oauth2/token',
    },
    clientCredentials: {
      scopes: {
        offline: 'Include this scope if you wish to receive a refresh token',
        offline_access: 'Include this scope if you wish to receive a refresh token',
        openid: 'Include this scope if you wish to perform an OpenID Connect request',
      },
      tokenUrl: 'https://authz.surevoip.co.uk/oauth2/token',
    },
    implicit: {
      authorizationUrl: 'https://authz.surevoip.co.uk/oauth2/auth',
      refreshUrl: 'https://authz.surevoip.co.uk/oauth2/token',
      scopes: {
        offline: 'Include this scope if you wish to receive a refresh token',
        offline_access: 'Include this scope if you wish to receive a refresh token',
        openid: 'Include this scope if you wish to perform an OpenID Connect request',
      },
    },
  },
  type: 'oauth2',
}
export const OpenIDConnectSecurityScheme = {
  description: 'OpenID Certified OAuth 2.0 Server and OpenID Connect Provider',
  openIdConnectUrl: 'https://authz.surevoip.co.uk/.well-known/openid-configuration',
  type: 'openIdConnect',
}

export const getHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      hypermedia: Schema.Literals(['yes', 'no']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('yes')),
      ),
      'content-type': Schema.Literals([
        'application/json',
        'text/html',
        'text/xml',
        'application/xml',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ status: Schema.optionalKey(Schema.Literal('OK')) }),
  ),
})

export const getAnnouncementsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Paths1GetResponses200ContentApplication1jsonSchema),
})

export const postAnnouncementsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(Schema.String),
      file: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      announcement: Schema.optionalKey(
        Schema.Struct({
          creation_date: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          file_internal: Schema.optionalKey(Schema.String),
          filename: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          src_ip_address: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(
            Schema.Struct({
              download: Schema.optionalKey(Schema.String),
              href: Schema.optionalKey(Schema.String),
              title: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    }),
  ),
})

export const getAreacodesHandler = defineHandler({})

export const getBillingHandler = defineHandler({})

export const getCallsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      validate: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Paths1GetResponses200ContentApplication1jsonSchema),
})

export const postCallsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      announcement_at: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'is in seconds. Just take 120 secs away from the hangup_at time for a announcement to be played 2 mins before the end of the call. If provided announcement_id is required\n',
          jsonSchemaExamples: [180],
        }),
      ),
      announcement_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'is the announcement id (from https://api.surevoip.co.uk/customers/{customer}/announcements/{announcement_id}) to play for example “your call is about to end in 2 mins”. We only allow a wav file, but we may allow "words", which will use SureVoIP provided text to speech. If provided announcement_at is required\n',
          jsonSchemaExamples: ['hgCRVfWB4hGRSEAkICyA'],
        }),
      ),
      caller_id: Schema.String.annotate({
        description: 'The caller ID to show the b leg (to).',
        jsonSchemaExamples: [1224900123],
      }),
      from: Schema.String.annotate({
        description:
          'The person making the call, i.e the a leg. This person must answer in order for the b leg to be rung',
        jsonSchemaExamples: [442035159999],
      }),
      hangup_announcement_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'the id of a thank you announcement or similar. You can manage these as you would with any RESTful resource at https://api.surevoip.co.uk/announcements and https://api.surevoip.co.uk/customers/{customer}/announcements/{announcement_id}. It will be played at the end of the call at hangup. If provided hangup_at is required.\n',
          jsonSchemaExamples: ['RVfWB4hGRSEAkIXYCyA'],
        }),
      ),
      hangup_at: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'length in seconds from when the call is *answered* to when the system hangs up. If "hangup_announcement_id" is present, this will be played at hangup\n',
          jsonSchemaExamples: [300],
        }),
      ),
      options: Schema.optionalKey(
        Schema.Struct({
          a_leg_caller_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Change the caller ID shown to the a leg (from)',
              jsonSchemaExamples: [1224900123],
            }),
          ),
          a_leg_only: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Do not ring the "to" number, only the from and show "caller_id"',
              jsonSchemaExamples: [1],
            }),
          ),
          cancel_key: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The phone keypad number to press to hangup the call and not place the second leg of the call. Default 2',
              jsonSchemaExamples: [2],
            }),
          ),
          connect_key: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The phone keypad number to press in order to place the call to the b leg, i.e. press to confirm. Default 1',
              jsonSchemaExamples: [1],
            }),
          ),
          play_audio: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                announcement_id: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Id of announcement audio file which will play to the a leg of the call, i.e. the person that must answer the call first. This plays one or more audio files you have uploaded. The use case being you want to play audio to let the a leg of the call know what the call is about. Imagine a call center agent needs to know that they are calling a customer. These audio files may play a customer account number to the agent for example. \nHave lots of audio files in this array to build up a message\n',
                    jsonSchemaExamples: ['zgL4QmsB6hGmv5YnsW_4lQ'],
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
      to: Schema.String.annotate({
        description: 'The b leg of the call, i.e. the person you are calling',
        jsonSchemaExamples: [442035159995],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Call: Schema.optionalKey(Schema.String),
      Location: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getChargesHandler = defineHandler({})

export const postChargesHandler = defineHandler({})

export const getContactsHandler = defineHandler({})

export const getCustomersHandler = defineHandler({})

export const getCustomersAccountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      address: Schema.optionalKey(Schema.String),
      balance: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      city: Schema.optionalKey(Schema.String),
      company_name: Schema.optionalKey(Schema.String),
      company_website: Schema.optionalKey(Schema.String),
      country: Schema.optionalKey(Schema.String),
      creditlimit: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(Schema.String),
      fax: Schema.optionalKey(Schema.String),
      firstname: Schema.optionalKey(Schema.String),
      lastname: Schema.optionalKey(Schema.String),
      phone: Schema.optionalKey(Schema.String),
      postcode: Schema.optionalKey(Schema.String),
      state: Schema.optionalKey(Schema.String),
      username: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
})

export const getCustomersAccountAnnouncementsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      list: Schema.optionalKey(
        Schema.Array(Paths1announcementsPostResponses201ContentApplication1jsonSchema),
      ),
    }),
  ),
})

export const getCustomersAccountAnnouncementsAnnouncementIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ announcement_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Paths1announcementsPostResponses201ContentApplication1jsonSchema,
  ),
})

export const deleteCustomersAccountAnnouncementsAnnouncementIdHandler = defineHandler({})

export const getFaxesHandler = defineHandler({})

export const getHostedHandler = defineHandler({})

export const getIpAddressHandler = defineHandler({})

export const getMobileHandler = defineHandler({})

export const getNumbersHandler = defineHandler({})

export const getNumbersAreacodesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      name: Schema.String,
    }),
  ),
})

export const getPartnersHandler = defineHandler({})

export const getPortingHandler = defineHandler({})

export const getServiceStatusHandler = defineHandler({})

export const getSipHandler = defineHandler({})

export const getSmsHandler = defineHandler({})

export const postSupportEchoHandler = defineHandler({})

export const getTopupsHandler = defineHandler({})
