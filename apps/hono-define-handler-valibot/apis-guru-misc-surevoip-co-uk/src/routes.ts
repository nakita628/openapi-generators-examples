import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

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
  query: v.object({
    hypermedia: v.optional(v.picklist(['yes', 'no']), 'yes'),
    'content-type': v.optional(
      v.picklist(['application/json', 'text/html', 'text/xml', 'application/xml']),
      'application/json',
    ),
  }),
  response: v.partial(v.object({ status: v.literal('OK') })),
})

export const getAnnouncementsHandler = defineHandler({
  response: Paths1GetResponses200ContentApplication1jsonSchema,
})

export const postAnnouncementsHandler = defineHandler({
  form: v.partial(v.object({ description: v.string(), file: v.string() })),
  response: v.partial(
    v.object({
      announcement: v.partial(
        v.object({
          creation_date: v.string(),
          description: v.string(),
          file_internal: v.string(),
          filename: v.string(),
          id: v.string(),
          size: v.pipe(v.number(), v.integer()),
          src_ip_address: v.string(),
          url: v.partial(v.object({ download: v.string(), href: v.string(), title: v.string() })),
        }),
      ),
    }),
  ),
})

export const getAreacodesHandler = defineHandler({})

export const getBillingHandler = defineHandler({})

export const getCallsHandler = defineHandler({
  query: v.partial(
    v.object({
      validate: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: Paths1GetResponses200ContentApplication1jsonSchema,
})

export const postCallsHandler = defineHandler({
  json: v.object({
    announcement_at: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'is in seconds. Just take 120 secs away from the hangup_at time for a announcement to be played 2 mins before the end of the call. If provided announcement_id is required\n',
        ),
        v.metadata({ examples: [180] }),
      ),
    ),
    announcement_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'is the announcement id (from https://api.surevoip.co.uk/customers/{customer}/announcements/{announcement_id}) to play for example “your call is about to end in 2 mins”. We only allow a wav file, but we may allow "words", which will use SureVoIP provided text to speech. If provided announcement_at is required\n',
        ),
        v.metadata({ examples: ['hgCRVfWB4hGRSEAkICyA'] }),
      ),
    ),
    caller_id: v.pipe(
      v.string(),
      v.description('The caller ID to show the b leg (to).'),
      v.metadata({ examples: [1224900123] }),
    ),
    from: v.pipe(
      v.string(),
      v.description(
        'The person making the call, i.e the a leg. This person must answer in order for the b leg to be rung',
      ),
      v.metadata({ examples: [442035159999] }),
    ),
    hangup_announcement_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'the id of a thank you announcement or similar. You can manage these as you would with any RESTful resource at https://api.surevoip.co.uk/announcements and https://api.surevoip.co.uk/customers/{customer}/announcements/{announcement_id}. It will be played at the end of the call at hangup. If provided hangup_at is required.\n',
        ),
        v.metadata({ examples: ['RVfWB4hGRSEAkIXYCyA'] }),
      ),
    ),
    hangup_at: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'length in seconds from when the call is *answered* to when the system hangs up. If "hangup_announcement_id" is present, this will be played at hangup\n',
        ),
        v.metadata({ examples: [300] }),
      ),
    ),
    options: v.optional(
      v.partial(
        v.object({
          a_leg_caller_id: v.pipe(
            v.string(),
            v.description('Change the caller ID shown to the a leg (from)'),
            v.metadata({ examples: [1224900123] }),
          ),
          a_leg_only: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Do not ring the "to" number, only the from and show "caller_id"'),
            v.metadata({ examples: [1] }),
          ),
          cancel_key: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The phone keypad number to press to hangup the call and not place the second leg of the call. Default 2',
            ),
            v.metadata({ examples: [2] }),
          ),
          connect_key: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The phone keypad number to press in order to place the call to the b leg, i.e. press to confirm. Default 1',
            ),
            v.metadata({ examples: [1] }),
          ),
          play_audio: v.array(
            v.partial(
              v.object({
                announcement_id: v.pipe(
                  v.string(),
                  v.description(
                    'Id of announcement audio file which will play to the a leg of the call, i.e. the person that must answer the call first. This plays one or more audio files you have uploaded. The use case being you want to play audio to let the a leg of the call know what the call is about. Imagine a call center agent needs to know that they are calling a customer. These audio files may play a customer account number to the agent for example. \nHave lots of audio files in this array to build up a message\n',
                  ),
                  v.metadata({ examples: ['zgL4QmsB6hGmv5YnsW_4lQ'] }),
                ),
              }),
            ),
          ),
        }),
      ),
    ),
    to: v.pipe(
      v.string(),
      v.description('The b leg of the call, i.e. the person you are calling'),
      v.metadata({ examples: [442035159995] }),
    ),
  }),
  response: v.partial(v.object({ Call: v.string(), Location: v.string() })),
})

export const getChargesHandler = defineHandler({})

export const postChargesHandler = defineHandler({})

export const getContactsHandler = defineHandler({})

export const getCustomersHandler = defineHandler({})

export const getCustomersAccountHandler = defineHandler({
  param: v.object({
    account: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      address: v.string(),
      balance: v.pipe(v.number(), v.integer()),
      city: v.string(),
      company_name: v.string(),
      company_website: v.string(),
      country: v.string(),
      creditlimit: v.string(),
      email: v.string(),
      fax: v.string(),
      firstname: v.string(),
      lastname: v.string(),
      phone: v.string(),
      postcode: v.string(),
      state: v.string(),
      username: v.pipe(v.number(), v.integer()),
    }),
  ),
})

export const getCustomersAccountAnnouncementsHandler = defineHandler({
  param: v.object({
    account: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({ list: v.array(Paths1announcementsPostResponses201ContentApplication1jsonSchema) }),
  ),
})

export const getCustomersAccountAnnouncementsAnnouncementIdHandler = defineHandler({
  param: v.object({ announcement_id: v.string() }),
  response: Paths1announcementsPostResponses201ContentApplication1jsonSchema,
})

export const deleteCustomersAccountAnnouncementsAnnouncementIdHandler = defineHandler({})

export const getFaxesHandler = defineHandler({})

export const getHostedHandler = defineHandler({})

export const getIpAddressHandler = defineHandler({})

export const getMobileHandler = defineHandler({})

export const getNumbersHandler = defineHandler({})

export const getNumbersAreacodesHandler = defineHandler({
  response: v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
  }),
})

export const getPartnersHandler = defineHandler({})

export const getPortingHandler = defineHandler({})

export const getServiceStatusHandler = defineHandler({})

export const getSipHandler = defineHandler({})

export const getSmsHandler = defineHandler({})

export const postSupportEchoHandler = defineHandler({})

export const getTopupsHandler = defineHandler({})
