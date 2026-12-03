import { t, type UnwrapSchema } from 'elysia'

export const DigestAuthModel = {
  getDigestAuthByQopByUserByPasswdParams: t.Object({
    qop: t.String(),
    user: t.String(),
    passwd: t.String(),
  }),
  getDigestAuthByQopByUserByPasswdByAlgorithmParams: t.Object({
    qop: t.String(),
    user: t.String(),
    passwd: t.String(),
    algorithm: t.String({ default: 'MD5' }),
  }),
  getDigestAuthByQopByUserByPasswdByAlgorithmByStale_afterParams: t.Object({
    qop: t.String(),
    user: t.String(),
    passwd: t.String(),
    algorithm: t.String({ default: 'MD5' }),
    stale_after: t.String({ default: 'never' }),
  }),
} as const

export type DigestAuthModel = {
  [k in keyof typeof DigestAuthModel]: UnwrapSchema<(typeof DigestAuthModel)[k]>
}
