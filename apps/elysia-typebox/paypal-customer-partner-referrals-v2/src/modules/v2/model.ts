import { t, type UnwrapSchema } from 'elysia'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _422Schema,
  Error400Schema,
  Error401Schema,
  Error403Schema,
  Error422Schema,
} from '../../components/schemas'

export const V2Model = {
  partnerReferralsCreateResponse400: t.Intersect([Error400Schema, _400Schema]),
  partnerReferralsCreateResponse401: t.Intersect([Error401Schema, _401Schema]),
  partnerReferralsCreateResponse403: t.Intersect([Error403Schema, _403Schema]),
  partnerReferralsCreateResponse422: t.Intersect([Error422Schema, _422Schema]),
  partnerReferralsReadParams: t.Object({ partner_referral_id: t.String() }),
  partnerReferralsReadResponse401: t.Intersect([Error401Schema, _401Schema]),
  partnerReferralsReadResponse403: t.Intersect([Error403Schema, _403Schema]),
} as const

export type V2Model = { [k in keyof typeof V2Model]: UnwrapSchema<(typeof V2Model)[k]> }
