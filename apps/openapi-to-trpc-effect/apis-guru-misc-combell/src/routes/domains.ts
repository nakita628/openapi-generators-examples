import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DomainDetailSchema,
  DomainSchema,
  RegisterDomainSchema,
  TransferDomainSchema,
} from '../components'

const t = initTRPC.create()

export const domainsRouter = t.router({
  getDomains: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The number of items to skip in the resultset.',
            }),
          ),
          take: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The number of items to return in the resultset. The returned count can be equal or less than this number.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DomainSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsRegistrations: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterDomainSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsTransfers: t.procedure
    .input(Schema.toStandardSchemaV1(TransferDomainSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'The domain name' }),
          domainName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DomainDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDomainsDomainNameNameservers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'The domain name' }),
          domainName: Schema.String,
          name_servers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'List of name servers.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDomainsDomainNameRenew: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'The domain name' }),
          domainName: Schema.String,
          will_renew: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Indication of renewal.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
