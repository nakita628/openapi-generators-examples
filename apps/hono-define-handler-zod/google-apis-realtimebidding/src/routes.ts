import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ActivateBiddingFunctionRequestSchema = z
  .object({})
  .meta({ description: 'The request to activate a bidding function.' })

export type ActivateBiddingFunctionRequest = z.infer<typeof ActivateBiddingFunctionRequestSchema>

export const ArchiveBiddingFunctionRequestSchema = z
  .object({})
  .meta({ description: 'A request to archive a bidding function.' })

export type ArchiveBiddingFunctionRequest = z.infer<typeof ArchiveBiddingFunctionRequestSchema>

export const BiddingFunctionSchema = z
  .object({
    biddingFunction: z
      .string()
      .meta({ description: 'The raw Javascript source code of the bidding function.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the bidding function that must follow the pattern: `bidders/{bidder_account_id}/biddingFunctions/{bidding_function_name}`.',
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'ARCHIVED'])
      .meta({ description: 'Output only. The state of the bidding function.', readOnly: true })
      .exactOptional(),
    type: z
      .enum([
        'FUNCTION_TYPE_UNSPECIFIED',
        'TURTLEDOVE_SIMULATION_BIDDING_FUNCTION',
        'FLEDGE_BIDDING_FUNCTION',
      ])
      .meta({ description: 'The type of the bidding function to be created.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The bidding function to be executed as part of the TURTLEDOVE simulation experiment bidding flow.',
  })

export type BiddingFunction = z.infer<typeof BiddingFunctionSchema>

export const ListBiddingFunctionsResponseSchema = z
  .object({
    biddingFunctions: z
      .array(BiddingFunctionSchema)
      .meta({ description: "A list of a bidder's bidding functions." })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token which can be passed to a subsequent call to the `ListBiddingFunctions` method to retrieve the next page of results in ListBiddingFunctionsRequest.pageToken.',
      })
      .exactOptional(),
  })
  .meta({ description: "A response containing a list of a bidder's bidding functions." })

export type ListBiddingFunctionsResponse = z.infer<typeof ListBiddingFunctionsResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ActivateBiddingFunctionRequestSchema,
  response: BiddingFunctionSchema,
})

export const postV1alphaNameArchiveHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ArchiveBiddingFunctionRequestSchema,
  response: BiddingFunctionSchema,
})

export const getV1alphaParentBiddingFunctionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListBiddingFunctionsResponseSchema,
})

export const postV1alphaParentBiddingFunctionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: BiddingFunctionSchema,
  response: BiddingFunctionSchema,
})
