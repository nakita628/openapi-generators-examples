import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ActivateBiddingFunctionRequestSchema = z
  .object({})
  .meta({ description: 'The request to activate a bidding function.' })
  .meta({ ref: 'ActivateBiddingFunctionRequest' })

export type ActivateBiddingFunctionRequest = z.infer<typeof ActivateBiddingFunctionRequestSchema>

export const ArchiveBiddingFunctionRequestSchema = z
  .object({})
  .meta({ description: 'A request to archive a bidding function.' })
  .meta({ ref: 'ArchiveBiddingFunctionRequest' })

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
  .meta({ ref: 'BiddingFunction' })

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
  .meta({ ref: 'ListBiddingFunctionsResponse' })

export type ListBiddingFunctionsResponse = z.infer<typeof ListBiddingFunctionsResponseSchema>

export const XgafvParamsSchema = resolver(z.enum(['1', '2']))
export const AccessTokenParamsSchema = resolver(z.string())
export const AltParamsSchema = resolver(z.enum(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(z.string())
export const FieldsParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(z.string())
export const OauthTokenParamsSchema = resolver(z.string())
export const PrettyPrintParamsSchema = resolver(z.stringbool())
export const QuotaUserParamsSchema = resolver(z.string())
export const UploadTypeParamsSchema = resolver(z.string())
export const UploadProtocolParamsSchema = resolver(z.string())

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
