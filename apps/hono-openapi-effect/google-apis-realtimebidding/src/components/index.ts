import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const ActivateBiddingFunctionRequestSchema = Schema.Struct({})
  .annotate({ description: 'The request to activate a bidding function.' })
  .annotate({ identifier: 'ActivateBiddingFunctionRequest' })

export type ActivateBiddingFunctionRequest = Schema.Schema.Type<
  typeof ActivateBiddingFunctionRequestSchema
>

export const ArchiveBiddingFunctionRequestSchema = Schema.Struct({})
  .annotate({ description: 'A request to archive a bidding function.' })
  .annotate({ identifier: 'ArchiveBiddingFunctionRequest' })

export type ArchiveBiddingFunctionRequest = Schema.Schema.Type<
  typeof ArchiveBiddingFunctionRequestSchema
>

export const BiddingFunctionSchema = Schema.Struct({
  biddingFunction: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The raw Javascript source code of the bidding function.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the bidding function that must follow the pattern: `bidders/{bidder_account_id}/biddingFunctions/{bidding_function_name}`.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'ACTIVE', 'ARCHIVED']).annotate({
      description: 'Output only. The state of the bidding function.',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'FUNCTION_TYPE_UNSPECIFIED',
      'TURTLEDOVE_SIMULATION_BIDDING_FUNCTION',
      'FLEDGE_BIDDING_FUNCTION',
    ]).annotate({ description: 'The type of the bidding function to be created.' }),
  ),
})
  .annotate({
    description:
      'The bidding function to be executed as part of the TURTLEDOVE simulation experiment bidding flow.',
  })
  .annotate({ identifier: 'BiddingFunction' })

export type BiddingFunction = Schema.Schema.Type<typeof BiddingFunctionSchema>

export const ListBiddingFunctionsResponseSchema = Schema.Struct({
  biddingFunctions: Schema.optionalKey(
    Schema.Array(BiddingFunctionSchema).annotate({
      description: "A list of a bidder's bidding functions.",
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token which can be passed to a subsequent call to the `ListBiddingFunctions` method to retrieve the next page of results in ListBiddingFunctionsRequest.pageToken.',
    }),
  ),
})
  .annotate({ description: "A response containing a list of a bidder's bidding functions." })
  .annotate({ identifier: 'ListBiddingFunctionsResponse' })

export type ListBiddingFunctionsResponse = Schema.Schema.Type<
  typeof ListBiddingFunctionsResponseSchema
>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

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
