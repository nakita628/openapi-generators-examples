import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BrandAcceptanceDetailsCreateSchema,
  BrandAccountProfileImageSchema,
  BrandAccountProfileImageUpdateSchema,
  BrandAccountProfilePlaceSchema,
  BrandAccountSchema,
  BusinessInviteActionSchema,
  CountrySchema,
  PinterestLibIntegerFormatTypeSchema,
  RmnAcceptanceDetailsCreateSchema,
  RmnBusinessRelationshipInviteActionSchema,
} from '../components'

const t = initTRPC.create()

export const businessAccessRouter = t.router({
  postBusinessAccessBusinessHierarchyBusinessHierarchyIdBrandAccounts: t.procedure
    .input(
      type({
        business_hierarchy_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'about?': type('string').describe('Brand Account about information'),
        country: CountrySchema,
        name: type('string').describe('Brand Account name'),
        'profile_image?': BrandAccountProfileImageSchema,
        username: type('string').describe('Brand Account username'),
        'website?': type('string').describe('Brand Account website'),
      }),
    )
    .output(BrandAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessAccessBusinessHierarchyBusinessHierarchyIdBrandAccountsBrandAccountId: t.procedure
    .input(
      type({
        brand_account_id: 'string',
        business_hierarchy_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'about?': type('string').describe('Brand Account about information'),
        'contact_email?': type('string').describe(
          'Public contact email shown on the business profile.',
        ),
        'contact_phone?': type('string').describe(
          'Public contact phone number shown on the business profile.',
        ),
        'contact_phone_country?': type('string').describe(
          'ISO country code (e.g. "US") of the public contact phone number.',
        ),
        'country?': CountrySchema,
        'enable_profile_address?': type('boolean').describe(
          'Whether the retail-location address is shown on the public business profile.',
        ),
        'impressum_url?': type('string').describe(
          'Impressum URL (legal ownership statement, required in DE/AT/CH).',
        ),
        'name?': type('string').describe('Brand Account name'),
        'profile_image?': BrandAccountProfileImageUpdateSchema,
        'profile_place?': BrandAccountProfilePlaceSchema.describe(
          'Retail-location address, shown on the public business profile when enable_profile_address is true.',
        ),
        'username?': type('string').describe('Brand Account username'),
        'website?': type('string').describe('Brand Account website'),
      }),
    )
    .output(BrandAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessAccessBusinessRmnInvitesBusinessRelationshipInviteIdAuthProcessAction: t.procedure
    .input(
      type({
        business_relationship_invite_id: PinterestLibIntegerFormatTypeSchema,
        action: BusinessInviteActionSchema.describe('Processing action to take on the invite.'),
        'brand_acceptance_details?': BrandAcceptanceDetailsCreateSchema.describe(
          'Details supplied only when the Brand accepts an RMN-sent invite. Required for that accept flow and prohibited for RMN acceptance and for REJECT, CANCEL, or RESEND actions. `ad_account_name` is required within this object; all other fields are optional.',
        ),
        business_entity_id: PinterestLibIntegerFormatTypeSchema.describe(
          'Unique identifier of the business entity acting on the invite.',
        ),
        'rmn_acceptance_details?': RmnAcceptanceDetailsCreateSchema.describe(
          'Details supplied only when the RMN accepts a Brand-sent invite. Optional because resource sharing is optional, and prohibited for Brand acceptance and for REJECT, CANCEL, or RESEND actions. All fields within this object are optional.',
        ),
      }),
    )
    .output(RmnBusinessRelationshipInviteActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
