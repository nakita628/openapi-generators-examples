import { t, type UnwrapSchema } from 'elysia'
import { UsedBySchema } from '../../components/schemas'

export const CryptoModel = {
  crypto_certificatekeypairs_listQuery: t.Object({
    has_key: t.Optional(t.Boolean()),
    key_type: t.Optional(
      t.Array(
        t.UnionEnum(['dsa', 'ec', 'ed25519', 'ed448', 'mldsa44', 'mldsa65', 'mldsa87', 'rsa'], {
          default: undefined,
        }),
        {
          description:
            "Filter by key algorithm type (RSA, EC, DSA, etc). Can be specified multiple times (e.g. '?key_type=rsa&key_type=ec')",
        },
      ),
    ),
    managed: t.Optional(t.String()),
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  crypto_certificatekeypairs_retrieveParams: t.Object({ kp_uuid: t.String({ format: 'uuid' }) }),
  crypto_certificatekeypairs_updateParams: t.Object({ kp_uuid: t.String({ format: 'uuid' }) }),
  crypto_certificatekeypairs_destroyParams: t.Object({ kp_uuid: t.String({ format: 'uuid' }) }),
  crypto_certificatekeypairs_partial_updateParams: t.Object({
    kp_uuid: t.String({ format: 'uuid' }),
  }),
  crypto_certificatekeypairs_used_by_listParams: t.Object({
    kp_uuid: t.String({ format: 'uuid' }),
  }),
  crypto_certificatekeypairs_used_by_listResponse200: t.Array(UsedBySchema),
  crypto_certificatekeypairs_view_certificate_retrieveParams: t.Object({
    kp_uuid: t.String({ format: 'uuid' }),
  }),
  crypto_certificatekeypairs_view_certificate_retrieveQuery: t.Object({
    download: t.Optional(t.Boolean()),
  }),
  crypto_certificatekeypairs_view_private_key_retrieveParams: t.Object({
    kp_uuid: t.String({ format: 'uuid' }),
  }),
  crypto_certificatekeypairs_view_private_key_retrieveQuery: t.Object({
    download: t.Optional(t.Boolean()),
  }),
} as const

export type CryptoModel = { [k in keyof typeof CryptoModel]: UnwrapSchema<(typeof CryptoModel)[k]> }
