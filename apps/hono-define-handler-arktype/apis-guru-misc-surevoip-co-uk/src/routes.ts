import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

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
  query: {
    '~standard': type({
      'hypermedia?': "'yes' | 'no'",
      'content-type?': "'application/json' | 'text/html' | 'text/xml' | 'application/xml'",
    })['~standard'],
  },
  response: { '~standard': type({ 'status?': "'OK'" })['~standard'] },
})

export const getAnnouncementsHandler = defineHandler({
  response: { '~standard': Paths1GetResponses200ContentApplication1jsonSchema['~standard'] },
})

export const postAnnouncementsHandler = defineHandler({
  form: { '~standard': type({ 'description?': 'string', 'file?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'announcement?': type({
        'creation_date?': 'string',
        'description?': 'string',
        'file_internal?': 'string',
        'filename?': 'string',
        'id?': 'string',
        'size?': 'number.integer',
        'src_ip_address?': 'string',
        'url?': type({ 'download?': 'string', 'href?': 'string', 'title?': 'string' }),
      }),
    })['~standard'],
  },
})

export const getAreacodesHandler = defineHandler({})

export const getBillingHandler = defineHandler({})

export const getCallsHandler = defineHandler({
  query: {
    '~standard': type({
      'validate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': Paths1GetResponses200ContentApplication1jsonSchema['~standard'] },
})

export const postCallsHandler = defineHandler({
  json: {
    '~standard': type({
      'announcement_at?': type('string').describe(
        'is in seconds. Just take 120 secs away from the hangup_at time for a announcement to be played 2 mins before the end of the call. If provided announcement_id is required\n',
      ),
      'announcement_id?': type('string').describe(
        'is the announcement id (from https://api.surevoip.co.uk/customers/{customer}/announcements/{announcement_id}) to play for example “your call is about to end in 2 mins”. We only allow a wav file, but we may allow "words", which will use SureVoIP provided text to speech. If provided announcement_at is required\n',
      ),
      caller_id: type('string').describe('The caller ID to show the b leg (to).'),
      from: type('string').describe(
        'The person making the call, i.e the a leg. This person must answer in order for the b leg to be rung',
      ),
      'hangup_announcement_id?': type('string').describe(
        'the id of a thank you announcement or similar. You can manage these as you would with any RESTful resource at https://api.surevoip.co.uk/announcements and https://api.surevoip.co.uk/customers/{customer}/announcements/{announcement_id}. It will be played at the end of the call at hangup. If provided hangup_at is required.\n',
      ),
      'hangup_at?': type('string').describe(
        'length in seconds from when the call is *answered* to when the system hangs up. If "hangup_announcement_id" is present, this will be played at hangup\n',
      ),
      'options?': type({
        'a_leg_caller_id?': type('string').describe(
          'Change the caller ID shown to the a leg (from)',
        ),
        'a_leg_only?': type('number.integer').describe(
          'Do not ring the "to" number, only the from and show "caller_id"',
        ),
        'cancel_key?': type('number.integer').describe(
          'The phone keypad number to press to hangup the call and not place the second leg of the call. Default 2',
        ),
        'connect_key?': type('number.integer').describe(
          'The phone keypad number to press in order to place the call to the b leg, i.e. press to confirm. Default 1',
        ),
        'play_audio?': type(
          type({
            'announcement_id?': type('string').describe(
              'Id of announcement audio file which will play to the a leg of the call, i.e. the person that must answer the call first. This plays one or more audio files you have uploaded. The use case being you want to play audio to let the a leg of the call know what the call is about. Imagine a call center agent needs to know that they are calling a customer. These audio files may play a customer account number to the agent for example. \nHave lots of audio files in this array to build up a message\n',
            ),
          }),
        ).array(),
      }),
      to: type('string').describe('The b leg of the call, i.e. the person you are calling'),
    })['~standard'],
  },
  response: { '~standard': type({ 'Call?': 'string', 'Location?': 'string' })['~standard'] },
})

export const getChargesHandler = defineHandler({})

export const postChargesHandler = defineHandler({})

export const getContactsHandler = defineHandler({})

export const getCustomersHandler = defineHandler({})

export const getCustomersAccountHandler = defineHandler({
  param: {
    '~standard': type({
      account: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'address?': 'string',
      'balance?': 'number.integer',
      'city?': 'string',
      'company_name?': 'string',
      'company_website?': 'string',
      'country?': 'string',
      'creditlimit?': 'string',
      'email?': 'string',
      'fax?': 'string',
      'firstname?': 'string',
      'lastname?': 'string',
      'phone?': 'string',
      'postcode?': 'string',
      'state?': 'string',
      'username?': 'number.integer',
    })['~standard'],
  },
})

export const getCustomersAccountAnnouncementsHandler = defineHandler({
  param: {
    '~standard': type({
      account: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'list?': type(Paths1announcementsPostResponses201ContentApplication1jsonSchema).array(),
    })['~standard'],
  },
})

export const getCustomersAccountAnnouncementsAnnouncementIdHandler = defineHandler({
  param: { '~standard': type({ announcement_id: 'string' })['~standard'] },
  response: {
    '~standard': Paths1announcementsPostResponses201ContentApplication1jsonSchema['~standard'],
  },
})

export const deleteCustomersAccountAnnouncementsAnnouncementIdHandler = defineHandler({})

export const getFaxesHandler = defineHandler({})

export const getHostedHandler = defineHandler({})

export const getIpAddressHandler = defineHandler({})

export const getMobileHandler = defineHandler({})

export const getNumbersHandler = defineHandler({})

export const getNumbersAreacodesHandler = defineHandler({
  response: {
    '~standard': type({
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      name: 'string',
    })['~standard'],
  },
})

export const getPartnersHandler = defineHandler({})

export const getPortingHandler = defineHandler({})

export const getServiceStatusHandler = defineHandler({})

export const getSipHandler = defineHandler({})

export const getSmsHandler = defineHandler({})

export const postSupportEchoHandler = defineHandler({})

export const getTopupsHandler = defineHandler({})
