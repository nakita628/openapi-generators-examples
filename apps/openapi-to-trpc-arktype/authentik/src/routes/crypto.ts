import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CertificateDataSchema,
  CertificateGenerationRequestSchema,
  CertificateKeyPairRequestSchema,
  CertificateKeyPairSchema,
  KeyTypeEnumSchema,
  PaginatedCertificateKeyPairListSchema,
  UsedBySchema,
} from '../components'

const t = initTRPC.create()

export const cryptoRouter = t.router({
  getCryptoCertificatekeypairs: t.procedure
    .input(
      type({
        'has_key?': 'boolean',
        'key_type?': type(KeyTypeEnumSchema)
          .array()
          .describe(
            "Filter by key algorithm type (RSA, EC, DSA, etc). Can be specified multiple times (e.g. '?key_type=rsa&key_type=ec')",
          ),
        'managed?': 'string',
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedCertificateKeyPairListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCryptoCertificatekeypairs: t.procedure
    .input(CertificateKeyPairRequestSchema)
    .output(CertificateKeyPairSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCryptoCertificatekeypairsKpUuid: t.procedure
    .input(type({ kp_uuid: 'string.uuid' }))
    .output(CertificateKeyPairSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCryptoCertificatekeypairsKpUuid: t.procedure
    .input(
      type({
        kp_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        certificate_data: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('PEM-encoded Certificate data'),
        'key_data?': type('string').describe(
          'Optional Private Key. If this is set, you can use this keypair for encryption.',
        ),
      }),
    )
    .output(CertificateKeyPairSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCryptoCertificatekeypairsKpUuid: t.procedure
    .input(type({ kp_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCryptoCertificatekeypairsKpUuid: t.procedure
    .input(
      type({
        kp_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'certificate_data?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('PEM-encoded Certificate data'),
        'key_data?': type('string').describe(
          'Optional Private Key. If this is set, you can use this keypair for encryption.',
        ),
      }),
    )
    .output(CertificateKeyPairSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCryptoCertificatekeypairsKpUuidUsedBy: t.procedure
    .input(type({ kp_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCryptoCertificatekeypairsKpUuidViewCertificate: t.procedure
    .input(type({ 'download?': 'boolean', kp_uuid: 'string.uuid' }))
    .output(CertificateDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCryptoCertificatekeypairsKpUuidViewPrivateKey: t.procedure
    .input(type({ 'download?': 'boolean', kp_uuid: 'string.uuid' }))
    .output(CertificateDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCryptoCertificatekeypairsGenerate: t.procedure
    .input(CertificateGenerationRequestSchema)
    .output(CertificateKeyPairSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
