import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { UpdatePrivateAuctionProposalRequestSchema } from '../components'

export const privateauctionHandler = new Hono().post(
  '/privateauction/:privateAuctionId/updateproposal',
  describeRoute({
    description: 'Update a given private auction proposal',
    operationId: 'adexchangebuyer.marketplaceprivateauction.updateproposal',
    responses: { '200': { description: 'Successful response' } },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
        Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
      },
    ],
    tags: ['marketplaceprivateauction'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ privateAuctionId: Schema.String }))),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdatePrivateAuctionProposalRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
