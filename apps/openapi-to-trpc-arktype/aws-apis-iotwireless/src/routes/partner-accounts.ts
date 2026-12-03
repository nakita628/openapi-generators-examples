import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AmazonIdSchema,
  AppServerPrivateKeySchema,
  AssociateAwsAccountWithPartnerAccountResponseSchema,
  DisassociateAwsAccountFromPartnerAccountResponseSchema,
  GetPartnerAccountResponseSchema,
  ListPartnerAccountsResponseSchema,
  TagSchema,
  UpdatePartnerAccountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const partnerAccountsRouter = t.router({
  getPartnerAccounts: t.procedure
    .input(
      type({
        'nextToken?': type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
        'maxResults?': type('number.integer >= 0 & number.integer <= 250').describe(
          'The maximum number of results to return in this operation.',
        ),
      }),
    )
    .output(ListPartnerAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPartnerAccounts: t.procedure
    .input(
      type({
        Sidewalk: type({
          'AmazonId?': type(AmazonIdSchema).and(
            type('unknown').describe('The Sidewalk Amazon ID.'),
          ),
          'AppServerPrivateKey?': type(AppServerPrivateKeySchema).and(
            type('unknown').describe('The Sidewalk application server private key.'),
          ),
        }).describe('Information about a Sidewalk account.'),
        'ClientRequestToken?': type('string')
          .and(/^[a-zA-Z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          ),
        'Tags?': type(type(TagSchema).array())
          .and(type('0 <= unknown[] <= 200'))
          .describe(
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
      }),
    )
    .output(AssociateAwsAccountWithPartnerAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPartnerAccountsPartnerAccountIdPartnerType: t.procedure
    .input(
      type({
        PartnerAccountId: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        partnerType: "'Sidewalk'",
      }),
    )
    .output(GetPartnerAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePartnerAccountsPartnerAccountIdPartnerType: t.procedure
    .input(
      type({
        PartnerAccountId: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        partnerType: "'Sidewalk'",
      }),
    )
    .output(DisassociateAwsAccountFromPartnerAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPartnerAccountsPartnerAccountIdPartnerType: t.procedure
    .input(
      type({
        PartnerAccountId: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        partnerType: "'Sidewalk'",
        Sidewalk: type({
          'AppServerPrivateKey?': type(AppServerPrivateKeySchema).and(
            type('unknown').describe('The new Sidewalk application server private key.'),
          ),
        }).describe('Sidewalk update.'),
      }),
    )
    .output(UpdatePartnerAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
