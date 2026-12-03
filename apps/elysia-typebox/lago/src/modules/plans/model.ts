import { t, type UnwrapSchema } from 'elysia'

export const PlansModel = {
  findAllPlansQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
  }),
  findPlanParams: t.Object({ code: t.String({ example: 'startup' }) }),
  updatePlanParams: t.Object({ code: t.String({ example: 'startup' }) }),
  destroyPlanParams: t.Object({ code: t.String({ example: 'startup' }) }),
  findAllEntitlementsParams: t.Object({ code: t.String({ example: 'startup' }) }),
  createEntitlementParams: t.Object({ code: t.String({ example: 'startup' }) }),
  updateEntitlementParams: t.Object({ code: t.String({ example: 'startup' }) }),
  findEntitlementParams: t.Object({
    code: t.String({ example: 'startup' }),
    feature_code: t.String({ example: 'seats' }),
  }),
  destroyEntitlementParams: t.Object({
    code: t.String({ example: 'startup' }),
    feature_code: t.String({ example: 'seats' }),
  }),
  removeEntitlementPrivilegeParams: t.Object({
    code: t.String({ example: 'startup' }),
    feature_code: t.String({ example: 'seats' }),
    privilege_code: t.String({ example: 'max_admins' }),
  }),
  replacePlanMetadataParams: t.Object({ code: t.String({ example: 'startup' }) }),
  deleteAllPlanMetadataParams: t.Object({ code: t.String({ example: 'startup' }) }),
  mergePlanMetadataParams: t.Object({ code: t.String({ example: 'startup' }) }),
  deletePlanMetadataKeyParams: t.Object({
    code: t.String({ example: 'startup' }),
    key: t.String({ example: 'external_id' }),
  }),
  findAllPlanChargesParams: t.Object({ code: t.String({ example: 'startup' }) }),
  findAllPlanChargesQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
  }),
  createPlanChargeParams: t.Object({ code: t.String({ example: 'startup' }) }),
  findPlanChargeParams: t.Object({
    code: t.String({ example: 'startup' }),
    charge_code: t.String({ example: 'api_requests_charge' }),
  }),
  updatePlanChargeParams: t.Object({
    code: t.String({ example: 'startup' }),
    charge_code: t.String({ example: 'api_requests_charge' }),
  }),
  destroyPlanChargeParams: t.Object({
    code: t.String({ example: 'startup' }),
    charge_code: t.String({ example: 'api_requests_charge' }),
  }),
  findAllPlanChargeFiltersParams: t.Object({
    code: t.String({ example: 'startup' }),
    charge_code: t.String({ example: 'api_requests_charge' }),
  }),
  findAllPlanChargeFiltersQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
  }),
  createPlanChargeFilterParams: t.Object({
    code: t.String({ example: 'startup' }),
    charge_code: t.String({ example: 'api_requests_charge' }),
  }),
  findPlanChargeFilterParams: t.Object({
    code: t.String({ example: 'startup' }),
    charge_code: t.String({ example: 'api_requests_charge' }),
    filter_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  updatePlanChargeFilterParams: t.Object({
    code: t.String({ example: 'startup' }),
    charge_code: t.String({ example: 'api_requests_charge' }),
    filter_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  destroyPlanChargeFilterParams: t.Object({
    code: t.String({ example: 'startup' }),
    charge_code: t.String({ example: 'api_requests_charge' }),
    filter_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  findAllPlanFixedChargesParams: t.Object({ code: t.String({ example: 'startup' }) }),
  findAllPlanFixedChargesQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
  }),
  createPlanFixedChargeParams: t.Object({ code: t.String({ example: 'startup' }) }),
  findPlanFixedChargeParams: t.Object({
    code: t.String({ example: 'startup' }),
    fixed_charge_code: t.String({ example: 'setup_fee_charge' }),
  }),
  updatePlanFixedChargeParams: t.Object({
    code: t.String({ example: 'startup' }),
    fixed_charge_code: t.String({ example: 'setup_fee_charge' }),
  }),
  destroyPlanFixedChargeParams: t.Object({
    code: t.String({ example: 'startup' }),
    fixed_charge_code: t.String({ example: 'setup_fee_charge' }),
  }),
} as const

export type PlansModel = { [k in keyof typeof PlansModel]: UnwrapSchema<(typeof PlansModel)[k]> }
