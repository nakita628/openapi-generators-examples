import { t, type UnwrapSchema } from 'elysia'

export const PreviewModel = {
  isSandboxPublicParams: t.Object({ signedPreviewToken: t.String() }),
  isSandboxPublicResponse200: t.Boolean(),
  isValidAuthTokenParams: t.Object({ signedPreviewToken: t.String(), authToken: t.String() }),
  isValidAuthTokenResponse200: t.Boolean(),
  hasSandboxAccessParams: t.Object({ signedPreviewToken: t.String() }),
  hasSandboxAccessResponse200: t.Boolean(),
  getSandboxIdFromSignedPreviewUrlTokenParams: t.Object({
    signedPreviewToken: t.String(),
    port: t.Number(),
  }),
  getSandboxIdFromSignedPreviewUrlTokenResponse200: t.String(),
} as const

export type PreviewModel = {
  [k in keyof typeof PreviewModel]: UnwrapSchema<(typeof PreviewModel)[k]>
}
