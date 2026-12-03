import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ActivateBiddingFunctionRequestSchema = type({}).describe(
  'The request to activate a bidding function.',
)

export type ActivateBiddingFunctionRequest = typeof ActivateBiddingFunctionRequestSchema.infer

export const ArchiveBiddingFunctionRequestSchema = type({}).describe(
  'A request to archive a bidding function.',
)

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
}).describe(
  'The bidding function to be executed as part of the TURTLEDOVE simulation experiment bidding flow.',
)

export type BiddingFunction = typeof BiddingFunctionSchema.infer

export const ListBiddingFunctionsResponseSchema = type({
  'biddingFunctions?': type(BiddingFunctionSchema)
    .array()
    .describe("A list of a bidder's bidding functions."),
  'nextPageToken?': type('string').describe(
    'A token which can be passed to a subsequent call to the `ListBiddingFunctions` method to retrieve the next page of results in ListBiddingFunctionsRequest.pageToken.',
  ),
}).describe("A response containing a list of a bidder's bidding functions.")

export type ListBiddingFunctionsResponse = typeof ListBiddingFunctionsResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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

export const postV1alphaNameActivateHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ActivateBiddingFunctionRequestSchema['~standard'] },
  response: { '~standard': BiddingFunctionSchema['~standard'] },
})

export const postV1alphaNameArchiveHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ArchiveBiddingFunctionRequestSchema['~standard'] },
  response: { '~standard': BiddingFunctionSchema['~standard'] },
})

export const getV1alphaParentBiddingFunctionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListBiddingFunctionsResponseSchema['~standard'] },
})

export const postV1alphaParentBiddingFunctionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': BiddingFunctionSchema['~standard'] },
  response: { '~standard': BiddingFunctionSchema['~standard'] },
})
