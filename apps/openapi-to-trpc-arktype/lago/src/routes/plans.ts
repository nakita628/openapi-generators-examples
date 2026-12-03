import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ChargeFilterInputSchema,
  ChargeFilterResponseSchema,
  ChargeFiltersPaginatedSchema,
  ChargeInputSchema,
  ChargeModelEnumSchema,
  ChargeObjectPropertiesSchema,
  ChargePropertiesSchema,
  ChargeSchema,
  ChargesPaginatedSchema,
  CurrencySchema,
  FixedChargeInputSchema,
  FixedChargePropertiesSchema,
  FixedChargeSchema,
  FixedChargesPaginatedSchema,
  MetadataInputSchema,
  MetadataObjectSchema,
  MinimumCommitmentInputSchema,
  PlanCreateInputSchema,
  PlanEntitlementSchema,
  PlanEntitlementsSchema,
  PlanMetadataResponseSchema,
  PlanSchema,
  PlansPaginatedSchema,
  TaxCodesSchema,
  UsageThresholdInputSchema,
} from '../components'

const t = initTRPC.create()

export const plansRouter = t.router({
  getPlans: t.procedure
    .input(type({ 'page?': 'number.integer', 'per_page?': 'number.integer' }))
    .output(PlansPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlans: t.procedure
    .input(PlanCreateInputSchema)
    .output(PlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlansCode: t.procedure
    .input(type({ code: 'string' }))
    .output(PlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPlansCode: t.procedure
    .input(
      type({
        code: 'string',
        plan: type({
          'name?': type('string').describe('The name of the plan.'),
          'invoice_display_name?': type('string | null').describe(
            'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the plan will be used as the default display name.',
          ),
          'code?': type('string').describe(
            'The code of the plan. It serves as a unique identifier associated with a particular plan. The code is typically used for internal or system-level identification purposes, like assigning a subscription, for instance.',
          ),
          'interval?': type(
            "'weekly' | 'monthly' | 'quarterly' | 'semiannual' | 'yearly'",
          ).describe(
            'The interval used for recurring billing. It represents the frequency at which subscription billing occurs. The interval can be one of the following values: `yearly`, `semiannual`, `quarterly`, `monthly`, or `weekly`.',
          ),
          'description?': type('string | null').describe('The description on the plan.'),
          'amount_cents?': type('number.integer').describe(
            'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
          ),
          'amount_currency?': CurrencySchema.describe(
            "The currency of the plan. It indicates the monetary unit in which the plan's cost, including taxes and usage-based charges, is expressed.",
          ),
          'trial_period?': type('number | null').describe(
            'The duration in days during which the base cost of the plan is offered for free.',
          ),
          'pay_in_advance?': type('boolean').describe(
            'This field determines the billing timing for the plan. When set to `true`, the base cost of the plan is due at the beginning of each billing period. Conversely, when set to `false`, the base cost of the plan is due at the end of each billing period.',
          ),
          'bill_charges_monthly?': type('boolean | null').describe(
            "This field, when set to `true`, enables to invoice usage-based charges on monthly basis, even if the cadence of the plan is yearly or semiannual. This allows customers to pay charges overage on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
          ),
          'bill_fixed_charges_monthly?': type('boolean | null').describe(
            "This field, when set to `true`, enables to invoice fixed charges on monthly basis, even if the cadence of the plan is `yearly` or `semiannual`. This allows customers to pay fixed charges on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
          ),
          'tax_codes?': TaxCodesSchema,
          'minimum_commitment?': MinimumCommitmentInputSchema,
          'charges?': type(
            type({
              'id?': type('string.uuid').describe(
                'Unique identifier of the charge created by Lago.',
              ),
              'billable_metric_id?': type('string.uuid').describe(
                'Unique identifier of the billable metric created by Lago.',
              ),
              'code?': type('string').describe(
                'Unique code identifying the charge within the plan. On a new charge, if not provided, it is generated from the code of the billable metric.',
              ),
              'charge_model?': ChargeModelEnumSchema,
              'pay_in_advance?': type('boolean').describe(
                'This field determines the billing timing for this specific usage-based charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period.',
              ),
              'invoiceable?': type('boolean').describe(
                'This field specifies whether the charge should be included in a proper invoice. If set to false, no invoice will be issued for this charge. You can only set it to `false` when `pay_in_advance` is `true`.',
              ),
              'regroup_paid_fees?': type("'invoice' | null").describe(
                'This setting can only be configured if `pay_in_advance` is `true` and `invoiceable` is `false`.\nThis field determines whether and when the charge fee should be included in\nthe invoice. If `null`, no invoice will be issued for this charge fee.\nIf `invoice`, an invoice will be generated at the end of the period,\nconsolidating all charge fees with a succeeded payment status.',
              ),
              'invoice_display_name?': type('string').describe(
                'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
              ),
              'prorated?': type('boolean').describe(
                'Specifies whether a charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.',
              ),
              'min_amount_cents?': type('number.integer').describe(
                'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
              ),
              'properties?': ChargeObjectPropertiesSchema.describe(
                'List of all thresholds utilized for calculating the charge.',
              ),
              'filters?': type(ChargeFilterInputSchema)
                .array()
                .describe(
                  'List of filters used to apply differentiated pricing based on additional event properties.',
                ),
              'tax_codes?': TaxCodesSchema,
              'applied_pricing_unit?': type({
                'code?': type('string').describe(
                  'The code of the pricing unit. Only used when the charge is created by this request.',
                ),
                'conversion_rate?': type('string').describe(
                  "The conversion rate from pricing units to the plan's currency.\nThis rate determines how many currency units (in the plan's base currency) equal one pricing unit.\nFor example, if the plan uses USD and the conversion rate is 0.5, then 1 pricing unit = $0.50 USD.",
                ),
              }).describe(
                'The pricing unit of the charge. For an existing charge, only `conversion_rate` is updated, and only if the charge already has an applied pricing unit. For a new charge (no `id`), `code` selects the pricing unit to apply.',
              ),
              'accepts_target_wallet?': type('boolean | null').describe(
                'Specifies whether the charge accepts a target wallet for prepaid credits deduction.',
              ),
            }),
          )
            .array()
            .describe('Additional usage-based charges for this plan.'),
          'fixed_charges?': type(
            type({
              'id?': type('string.uuid').describe(
                'Unique identifier of the fixed charge created by Lago (required for updates).',
              ),
              'add_on_id?': type('string.uuid').describe(
                'Unique identifier of the add-on associated with this fixed charge.',
              ),
              'code?': type('string').describe(
                'Unique code for the fixed charge. If not provided, it will be automatically generated based on the add-on code.',
              ),
              'invoice_display_name?': type('string').describe(
                'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
              ),
              'units?': type('number').describe(
                'The number of units for the fixed charge. Defaults to 0 if not provided.',
              ),
              'charge_model?': type("'standard' | 'graduated' | 'volume'").describe(
                'The charge model for the fixed charge. Only `standard`, `graduated`, and `volume` models are supported for fixed charges.',
              ),
              'pay_in_advance?': type('boolean').describe(
                'This field determines the billing timing for this specific fixed charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period. Defaults to `false` if not provided.',
              ),
              'prorated?': type('boolean').describe(
                'Specifies whether a fixed charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- Defaults to `false` if not provided.\n\nNote: Prorated fixed charges with `graduated` model and `pay_in_advance` are not allowed.\n',
              ),
              'properties?': FixedChargePropertiesSchema.describe(
                'List of all thresholds utilized for calculating the fixed charge.',
              ),
              'tax_codes?': TaxCodesSchema.describe('List of taxes applied to the fixed charge.'),
              'apply_units_immediately?': type('boolean').describe(
                'Determines if the units should be applied immediately upon assignment or deferred to the next billing cycle.',
              ),
            }),
          )
            .array()
            .describe('Additional fixed charges for this plan.'),
          'usage_thresholds?': type(UsageThresholdInputSchema)
            .array()
            .describe('List of usage thresholds to apply to the plan.'),
          'cascade_updates?': type('boolean').describe(
            'This field determines whether the changes made to the plan should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
          ),
          'metadata?': MetadataInputSchema,
        }),
      }),
    )
    .output(PlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlansCode: t.procedure
    .input(type({ code: 'string' }))
    .output(PlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlansCodeEntitlements: t.procedure
    .input(type({ code: 'string' }))
    .output(PlanEntitlementsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlansCodeEntitlements: t.procedure
    .input(
      type({
        code: 'string',
        'entitlements?': type({
          '[string]': type({ '[string]': 'number.integer | boolean | string' }).describe(
            'Privilege values for this feature. All privileges must exist on the feature.',
          ),
        }).describe(
          'Feature entitlements with their privilege values. Each key is a feature code, and the value is an object containing privilege codes with their associated values. The key is optional and defaults to an empty object. On the replacing endpoints (POST) an omitted or empty object removes every entitlement. On the partial update endpoints (PATCH) it changes nothing.',
        ),
      }),
    )
    .output(PlanEntitlementsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlansCodeEntitlements: t.procedure
    .input(
      type({
        code: 'string',
        'entitlements?': type({
          '[string]': type({ '[string]': 'number.integer | boolean | string' }).describe(
            'Privilege values for this feature. All privileges must exist on the feature.',
          ),
        }).describe(
          'Feature entitlements with their privilege values. Each key is a feature code, and the value is an object containing privilege codes with their associated values. The key is optional and defaults to an empty object. On the replacing endpoints (POST) an omitted or empty object removes every entitlement. On the partial update endpoints (PATCH) it changes nothing.',
        ),
      }),
    )
    .output(PlanEntitlementsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlansCodeEntitlementsFeatureCode: t.procedure
    .input(type({ code: 'string', feature_code: 'string' }))
    .output(PlanEntitlementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlansCodeEntitlementsFeatureCode: t.procedure
    .input(type({ code: 'string', feature_code: 'string' }))
    .output(PlanEntitlementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlansCodeEntitlementsFeatureCodePrivilegesPrivilegeCode: t.procedure
    .input(type({ code: 'string', feature_code: 'string', privilege_code: 'string' }))
    .output(PlanEntitlementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlansCodeMetadata: t.procedure
    .input(type({ code: 'string', metadata: MetadataObjectSchema }))
    .output(PlanMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlansCodeMetadata: t.procedure
    .input(type({ code: 'string' }))
    .output(PlanMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlansCodeMetadata: t.procedure
    .input(type({ code: 'string', metadata: MetadataObjectSchema }))
    .output(PlanMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlansCodeMetadataKey: t.procedure
    .input(type({ code: 'string', key: 'string' }))
    .output(PlanMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlansCodeCharges: t.procedure
    .input(type({ code: 'string', 'page?': 'number.integer', 'per_page?': 'number.integer' }))
    .output(ChargesPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlansCodeCharges: t.procedure
    .input(
      type({
        code: 'string',
        charge: type(type(ChargeInputSchema).and('unknown')).and(
          type({
            'cascade_updates?': type('boolean').describe(
              'This field determines whether the creation of the charge should be cascaded to the children plans. When set to `true`, the charge will be created in children plans. Conversely, when set to `false`, the charge will only be created in the plan itself. If not defined in the request, default value is `false`.',
            ),
          }),
        ),
      }),
    )
    .output(ChargeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlansCodeChargesChargeCode: t.procedure
    .input(type({ code: 'string', charge_code: 'string' }))
    .output(ChargeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPlansCodeChargesChargeCode: t.procedure
    .input(
      type({
        code: 'string',
        charge_code: 'string',
        charge: type(ChargeInputSchema).and(
          type({
            'cascade_updates?': type('boolean').describe(
              'This field determines whether the changes made to the charge should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
            ),
          }),
        ),
      }),
    )
    .output(ChargeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlansCodeChargesChargeCode: t.procedure
    .input(
      type({
        code: 'string',
        charge_code: 'string',
        'charge?': type({
          'cascade_updates?': type('boolean').describe(
            'When set to `true`, the deletion will be cascaded to the children plans.',
          ),
        }),
      }),
    )
    .output(ChargeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlansCodeChargesChargeCodeFilters: t.procedure
    .input(
      type({
        code: 'string',
        charge_code: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
      }),
    )
    .output(ChargeFiltersPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlansCodeChargesChargeCodeFilters: t.procedure
    .input(
      type({
        code: 'string',
        charge_code: 'string',
        filter: type({
          'cascade_updates?': type('boolean').describe(
            'This field determines whether the creation of the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
          ),
          'invoice_display_name?': type('string | null').describe(
            'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
          ),
          'properties?': ChargePropertiesSchema.describe(
            'List of all thresholds utilized for calculating the charge.',
          ),
          values: type({ '[string]': 'string[]' }).describe(
            'List of possible filter values. The key and values must match one of the billable metric filters.',
          ),
        }),
      }),
    )
    .output(ChargeFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlansCodeChargesChargeCodeFiltersFilterId: t.procedure
    .input(type({ code: 'string', charge_code: 'string', filter_id: 'string.uuid' }))
    .output(ChargeFilterResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPlansCodeChargesChargeCodeFiltersFilterId: t.procedure
    .input(
      type({
        code: 'string',
        charge_code: 'string',
        filter_id: 'string.uuid',
        filter: type({
          'cascade_updates?': type('boolean').describe(
            'This field determines whether the changes made to the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
          ),
          'invoice_display_name?': type('string | null').describe(
            'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
          ),
          'properties?': ChargePropertiesSchema.describe(
            'List of all thresholds utilized for calculating the charge.',
          ),
          'values?': type({ '[string]': 'string[]' }).describe(
            'List of possible filter values. The key and values must match one of the billable metric filters.',
          ),
        }),
      }),
    )
    .output(ChargeFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlansCodeChargesChargeCodeFiltersFilterId: t.procedure
    .input(
      type({
        code: 'string',
        charge_code: 'string',
        filter_id: 'string.uuid',
        'filter?': type({
          'cascade_updates?': type('boolean').describe(
            'When set to `true`, the deletion will be cascaded to the children plans.',
          ),
        }),
      }),
    )
    .output(ChargeFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlansCodeFixedCharges: t.procedure
    .input(type({ code: 'string', 'page?': 'number.integer', 'per_page?': 'number.integer' }))
    .output(FixedChargesPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlansCodeFixedCharges: t.procedure
    .input(
      type({
        code: 'string',
        fixed_charge: type(type(FixedChargeInputSchema).and('unknown')).and(
          type({
            'cascade_updates?': type('boolean').describe(
              'This field determines whether the creation of the fixed charge should be cascaded to the children plans. When set to `true`, the fixed charge will be created in children plans. Conversely, when set to `false`, the fixed charge will only be created in the plan itself. If not defined in the request, default value is `false`.',
            ),
          }),
        ),
      }),
    )
    .output(FixedChargeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlansCodeFixedChargesFixedChargeCode: t.procedure
    .input(type({ code: 'string', fixed_charge_code: 'string' }))
    .output(FixedChargeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPlansCodeFixedChargesFixedChargeCode: t.procedure
    .input(
      type({
        code: 'string',
        fixed_charge_code: 'string',
        fixed_charge: type(FixedChargeInputSchema).and(
          type({
            'cascade_updates?': type('boolean').describe(
              'This field determines whether the changes made to the fixed charge should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
            ),
          }),
        ),
      }),
    )
    .output(FixedChargeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlansCodeFixedChargesFixedChargeCode: t.procedure
    .input(
      type({
        code: 'string',
        fixed_charge_code: 'string',
        'fixed_charge?': type({
          'cascade_updates?': type('boolean').describe(
            'When set to `true`, the deletion will be cascaded to the children plans.',
          ),
        }),
      }),
    )
    .output(FixedChargeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
