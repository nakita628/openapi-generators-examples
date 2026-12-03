import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  EeCreatePinResponseSchema,
  EeCreateTokenResponseSchema,
  EeOffersResponseSchema,
  EePlanListItemSchema,
  EePlansSchema,
  EeValidatePinResponseSchema,
} from '../components'

const t = initTRPC.create()

export const eeRouter = t.router({
  postEeMsisdn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lang: Schema.optionalKey(Schema.String),
          eeProductId: Schema.String.annotate({ description: 'Product id from /ee/offers' }),
          msisdn: Schema.String.annotate({ description: 'The validated msisdn.' }),
          profileToken: Schema.String.annotate({ description: 'The ITV profile token' }),
          trackingHeader: Schema.String.annotate({ description: 'trackingHeader' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEeOffers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
          accessToken: Schema.String.annotate({
            description: 'EE API authorization Token received from GET /ee/token/create.',
          }),
          msisdn: Schema.String.annotate({ description: 'The msisdn.' }),
          trackingHeader: Schema.optionalKey(
            Schema.String.annotate({ description: 'trackingHeader.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EeOffersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEePin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
          accessToken: Schema.String.annotate({
            description: 'EE API authorization Token received from GET /ee/token/create.',
          }),
          msisdn: Schema.String.annotate({ description: 'The msisdn.' }),
          trackingHeader: Schema.optionalKey(
            Schema.String.annotate({ description: 'trackingHeader' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EeCreatePinResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEePin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
          accessToken: Schema.String.annotate({
            description: 'EE API authorization Token received from GET /ee/token/create.',
          }),
          pin: Schema.String.annotate({ description: 'The pin entered by a user. 6 digits' }),
          pinReference: Schema.String.annotate({ description: 'The pinReference.' }),
          trackingHeader: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Tracking header to be able to search logs for a specific user requests. If not provided it will be generated. FE should store it for later user.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EeValidatePinResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEePlans: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(EePlansSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEePlansId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, lang: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EePlanListItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEeTokenCreate: t.procedure
    .output(Schema.toStandardSchemaV1(EeCreateTokenResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
