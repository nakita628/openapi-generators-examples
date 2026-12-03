import { t, type UnwrapSchema } from 'elysia'
import { SocialHandleSchema } from '../../components/schemas'

export const SocialplatformsModel = {
  GetAllSocialPlatformsResponse200: t.Record(t.String(), SocialHandleSchema),
} as const

export type SocialplatformsModel = {
  [k in keyof typeof SocialplatformsModel]: UnwrapSchema<(typeof SocialplatformsModel)[k]>
}
