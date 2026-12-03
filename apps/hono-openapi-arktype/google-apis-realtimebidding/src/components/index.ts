import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ActivateBiddingFunctionRequestSchema = type({})
  .describe('The request to activate a bidding function.')
  .configure({ ref: 'ActivateBiddingFunctionRequest' })

export type ActivateBiddingFunctionRequest = typeof ActivateBiddingFunctionRequestSchema.infer

export const ArchiveBiddingFunctionRequestSchema = type({})
  .describe('A request to archive a bidding function.')
  .configure({ ref: 'ArchiveBiddingFunctionRequest' })

export type ArchiveBiddingFunctionRequest = typeof ArchiveBiddingFunctionRequestSchema.infer

export const BiddingFunctionSchema = type({
  'biddingFunction?': type('string').describe(
    'The raw Javascript source code of the bidding function.',
  ),
  'name?': type('string').describe(
    'The name of the bidding function that must follow the pattern: `bidders/{bidder_account_id}/biddingFunctions/{bidding_function_name}`.',
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'ACTIVE' | 'ARCHIVED'").describe(
    'Output only. The state of the bidding function.',
  ),
  'type?': type(
    "'FUNCTION_TYPE_UNSPECIFIED' | 'TURTLEDOVE_SIMULATION_BIDDING_FUNCTION' | 'FLEDGE_BIDDING_FUNCTION'",
  ).describe('The type of the bidding function to be created.'),
})
  .describe(
    'The bidding function to be executed as part of the TURTLEDOVE simulation experiment bidding flow.',
  )
  .configure({ ref: 'BiddingFunction' })

export type BiddingFunction = typeof BiddingFunctionSchema.infer

export const ListBiddingFunctionsResponseSchema = type({
  'biddingFunctions?': type(BiddingFunctionSchema)
    .array()
    .describe("A list of a bidder's bidding functions."),
  'nextPageToken?': type('string').describe(
    'A token which can be passed to a subsequent call to the `ListBiddingFunctions` method to retrieve the next page of results in ListBiddingFunctionsRequest.pageToken.',
  ),
})
  .describe("A response containing a list of a bidder's bidding functions.")
  .configure({ ref: 'ListBiddingFunctionsResponse' })

export type ListBiddingFunctionsResponse = typeof ListBiddingFunctionsResponseSchema.infer

export const XgafvParamsSchema = resolver(type("'1' | '2'"))
export const AccessTokenParamsSchema = resolver(type('string'))
export const AltParamsSchema = resolver(type("'json' | 'media' | 'proto'"))
export const CallbackParamsSchema = resolver(type('string'))
export const FieldsParamsSchema = resolver(type('string'))
export const KeyParamsSchema = resolver(type('string'))
export const OauthTokenParamsSchema = resolver(type('string'))
export const PrettyPrintParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const QuotaUserParamsSchema = resolver(type('string'))
export const UploadTypeParamsSchema = resolver(type('string'))
export const UploadProtocolParamsSchema = resolver(type('string'))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/realtime-bidding':
          'See, create, edit, and delete your Authorized Buyers and Open Bidding account entities',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/realtime-bidding':
          'See, create, edit, and delete your Authorized Buyers and Open Bidding account entities',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
