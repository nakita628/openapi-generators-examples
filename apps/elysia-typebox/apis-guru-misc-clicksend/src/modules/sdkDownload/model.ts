import { t, type UnwrapSchema } from 'elysia'

export const SdkDownloadModel = { SDKDownloadParams: t.Object({ type: t.String() }) } as const

export type SdkDownloadModel = {
  [k in keyof typeof SdkDownloadModel]: UnwrapSchema<(typeof SdkDownloadModel)[k]>
}
