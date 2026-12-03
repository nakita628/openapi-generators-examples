import { defineHandler } from 'hono/factory'
import * as z from 'zod'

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
  query: z.object({
    hypermedia: z.enum(['yes', 'no']).default('yes').exactOptional(),
    'content-type': z
      .enum(['application/json', 'text/html', 'text/xml', 'application/xml'])
      .default('application/json')
      .exactOptional(),
  }),
  response: z.object({ status: z.literal('OK').exactOptional() }),
})

export const getAnnouncementsHandler = defineHandler({
  response: Paths1GetResponses200ContentApplication1jsonSchema,
})

export const postAnnouncementsHandler = defineHandler({
  form: z.object({ description: z.string().exactOptional(), file: z.string().exactOptional() }),
  response: z.object({
    announcement: z
      .object({
        creation_date: z.string().exactOptional(),
        description: z.string().exactOptional(),
        file_internal: z.string().exactOptional(),
        filename: z.string().exactOptional(),
        id: z.string().exactOptional(),
        size: z.int().exactOptional(),
        src_ip_address: z.string().exactOptional(),
        url: z
          .object({
            download: z.string().exactOptional(),
            href: z.string().exactOptional(),
            title: z.string().exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getAreacodesHandler = defineHandler({})

export const getBillingHandler = defineHandler({})

export const getCallsHandler = defineHandler({
  query: z.object({
    validate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: Paths1GetResponses200ContentApplication1jsonSchema,
})

export const postCallsHandler = defineHandler({
  json: z.object({
    announcement_at: z
      .string()
      .meta({
        description:
          'is in seconds. Just take 120 secs away from the hangup_at time for a announcement to be played 2 mins before the end of the call. If provided announcement_id is required\n',
        examples: [180],
      })
      .exactOptional(),
    announcement_id: z
      .string()
      .meta({
        description:
          'is the announcement id (from https://api.surevoip.co.uk/customers/{customer}/announcements/{announcement_id}) to play for example “your call is about to end in 2 mins”. We only allow a wav file, but we may allow "words", which will use SureVoIP provided text to speech. If provided announcement_at is required\n',
        examples: ['hgCRVfWB4hGRSEAkICyA'],
      })
      .exactOptional(),
    caller_id: z
      .string()
      .meta({ description: 'The caller ID to show the b leg (to).', examples: [1224900123] }),
    from: z
      .string()
      .meta({
        description:
          'The person making the call, i.e the a leg. This person must answer in order for the b leg to be rung',
        examples: [442035159999],
      }),
    hangup_announcement_id: z
      .string()
      .meta({
        description:
          'the id of a thank you announcement or similar. You can manage these as you would with any RESTful resource at https://api.surevoip.co.uk/announcements and https://api.surevoip.co.uk/customers/{customer}/announcements/{announcement_id}. It will be played at the end of the call at hangup. If provided hangup_at is required.\n',
        examples: ['RVfWB4hGRSEAkIXYCyA'],
      })
      .exactOptional(),
    hangup_at: z
      .string()
      .meta({
        description:
          'length in seconds from when the call is *answered* to when the system hangs up. If "hangup_announcement_id" is present, this will be played at hangup\n',
        examples: [300],
      })
      .exactOptional(),
    options: z
      .object({
        a_leg_caller_id: z
          .string()
          .meta({
            description: 'Change the caller ID shown to the a leg (from)',
            examples: [1224900123],
          })
          .exactOptional(),
        a_leg_only: z
          .int()
          .meta({
            description: 'Do not ring the "to" number, only the from and show "caller_id"',
            examples: [1],
          })
          .exactOptional(),
        cancel_key: z
          .int()
          .meta({
            description:
              'The phone keypad number to press to hangup the call and not place the second leg of the call. Default 2',
            examples: [2],
          })
          .exactOptional(),
        connect_key: z
          .int()
          .meta({
            description:
              'The phone keypad number to press in order to place the call to the b leg, i.e. press to confirm. Default 1',
            examples: [1],
          })
          .exactOptional(),
        play_audio: z
          .array(
            z.object({
              announcement_id: z
                .string()
                .meta({
                  description:
                    'Id of announcement audio file which will play to the a leg of the call, i.e. the person that must answer the call first. This plays one or more audio files you have uploaded. The use case being you want to play audio to let the a leg of the call know what the call is about. Imagine a call center agent needs to know that they are calling a customer. These audio files may play a customer account number to the agent for example. \nHave lots of audio files in this array to build up a message\n',
                  examples: ['zgL4QmsB6hGmv5YnsW_4lQ'],
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    to: z
      .string()
      .meta({
        description: 'The b leg of the call, i.e. the person you are calling',
        examples: [442035159995],
      }),
  }),
  response: z.object({ Call: z.string().exactOptional(), Location: z.string().exactOptional() }),
})

export const getChargesHandler = defineHandler({})

export const postChargesHandler = defineHandler({})

export const getContactsHandler = defineHandler({})

export const getCustomersHandler = defineHandler({})

export const getCustomersAccountHandler = defineHandler({
  param: z.object({
    account: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    address: z.string().exactOptional(),
    balance: z.int().exactOptional(),
    city: z.string().exactOptional(),
    company_name: z.string().exactOptional(),
    company_website: z.string().exactOptional(),
    country: z.string().exactOptional(),
    creditlimit: z.string().exactOptional(),
    email: z.string().exactOptional(),
    fax: z.string().exactOptional(),
    firstname: z.string().exactOptional(),
    lastname: z.string().exactOptional(),
    phone: z.string().exactOptional(),
    postcode: z.string().exactOptional(),
    state: z.string().exactOptional(),
    username: z.int().exactOptional(),
  }),
})

export const getCustomersAccountAnnouncementsHandler = defineHandler({
  param: z.object({
    account: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    list: z.array(Paths1announcementsPostResponses201ContentApplication1jsonSchema).exactOptional(),
  }),
})

export const getCustomersAccountAnnouncementsAnnouncementIdHandler = defineHandler({
  param: z.object({ announcement_id: z.string() }),
  response: Paths1announcementsPostResponses201ContentApplication1jsonSchema,
})

export const deleteCustomersAccountAnnouncementsAnnouncementIdHandler = defineHandler({})

export const getFaxesHandler = defineHandler({})

export const getHostedHandler = defineHandler({})

export const getIpAddressHandler = defineHandler({})

export const getMobileHandler = defineHandler({})

export const getNumbersHandler = defineHandler({})

export const getNumbersAreacodesHandler = defineHandler({
  response: z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    name: z.string(),
  }),
})

export const getPartnersHandler = defineHandler({})

export const getPortingHandler = defineHandler({})

export const getServiceStatusHandler = defineHandler({})

export const getSipHandler = defineHandler({})

export const getSmsHandler = defineHandler({})

export const postSupportEchoHandler = defineHandler({})

export const getTopupsHandler = defineHandler({})
