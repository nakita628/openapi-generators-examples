import { t, type UnwrapSchema } from 'elysia'
import { BrandingConfSchema } from '../../components/schemas'

export const BrandingModel = {
  getBrandingConfResponse200: t.Object({
    action: t.Literal('getBrandingConf', { description: 'The id of the action' }),
    data: t.Object({ branding: BrandingConfSchema }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  updateBRandingConfResponse200: t.Object({
    action: t.Literal('updateBRandingConf', { description: 'The id of the action' }),
    data: t.Object({ branding: BrandingConfSchema }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  reloadBrandingConfResponse200: t.Object({
    action: t.Literal('getBrandingConf', { description: 'The id of the action' }),
    data: t.Object({ branding: BrandingConfSchema }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
} as const

export type BrandingModel = {
  [k in keyof typeof BrandingModel]: UnwrapSchema<(typeof BrandingModel)[k]>
}
