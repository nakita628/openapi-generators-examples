import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ActivateBiddingFunctionRequestSchema = Type.Object(
  {},
  {
    ref: 'ActivateBiddingFunctionRequest',
    description: 'The request to activate a bidding function.',
  },
)

export type ActivateBiddingFunctionRequest = Static<typeof ActivateBiddingFunctionRequestSchema>

export const ArchiveBiddingFunctionRequestSchema = Type.Object(
  {},
  { ref: 'ArchiveBiddingFunctionRequest', description: 'A request to archive a bidding function.' },
)

export type ArchiveBiddingFunctionRequest = Static<typeof ArchiveBiddingFunctionRequestSchema>

export const BiddingFunctionSchema = Type.Object(
  {
    biddingFunction: Type.Optional(
      Type.String({ description: 'The raw Javascript source code of the bidding function.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the bidding function that must follow the pattern: `bidders/{bidder_account_id}/biddingFunctions/{bidding_function_name}`.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [Type.Literal('STATE_UNSPECIFIED'), Type.Literal('ACTIVE'), Type.Literal('ARCHIVED')],
        { description: 'Output only. The state of the bidding function.', readOnly: true },
      ),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('FUNCTION_TYPE_UNSPECIFIED'),
          Type.Literal('TURTLEDOVE_SIMULATION_BIDDING_FUNCTION'),
          Type.Literal('FLEDGE_BIDDING_FUNCTION'),
        ],
        { description: 'The type of the bidding function to be created.' },
      ),
    ),
  },
  {
    ref: 'BiddingFunction',
    description:
      'The bidding function to be executed as part of the TURTLEDOVE simulation experiment bidding flow.',
  },
)

export type BiddingFunction = Static<typeof BiddingFunctionSchema>

export const ListBiddingFunctionsResponseSchema = Type.Object(
  {
    biddingFunctions: Type.Optional(
      Type.Array(BiddingFunctionSchema, { description: "A list of a bidder's bidding functions." }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token which can be passed to a subsequent call to the `ListBiddingFunctions` method to retrieve the next page of results in ListBiddingFunctionsRequest.pageToken.',
      }),
    ),
  },
  {
    ref: 'ListBiddingFunctionsResponse',
    description: "A response containing a list of a bidder's bidding functions.",
  },
)

export type ListBiddingFunctionsResponse = Static<typeof ListBiddingFunctionsResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
