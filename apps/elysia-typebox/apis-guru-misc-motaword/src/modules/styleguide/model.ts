import { t, type UnwrapSchema } from 'elysia'

export const StyleguideModel = { downloadGlobalStyleGuideResponse200: t.String() } as const

export type StyleguideModel = {
  [k in keyof typeof StyleguideModel]: UnwrapSchema<(typeof StyleguideModel)[k]>
}
