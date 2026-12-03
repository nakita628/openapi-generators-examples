import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const oneOfComplexRouter = t.router({
  postOneOfComplex: t.procedure
    .input(
      type(
        type(
          type(
            type(
              type(
                type(
                  type({
                    listing_id: 'number.integer',
                    regulatory_body: 'string',
                    'registration?': type({
                      permit_number: 'string',
                      registration_ownership: "'OWNER' | 'PROPERTY_MANAGER'",
                      email: 'string',
                      full_name: 'string',
                      identification_number: 'string',
                    }),
                    'exemption?': type({
                      reason: "'LISTING_TYPE_NOT_INCLUDED' | 'LISTING_NOT_TOURIST_ACCOMMODATION'",
                      registration_ownership: "'OWNER' | 'PROPERTY_MANAGER'",
                      email: 'string',
                      full_name: 'string',
                      identification_number: 'string',
                    }),
                  }),
                ).or(
                  type({
                    listing_id: 'number.integer',
                    regulatory_body: 'string',
                    'registration?': type({
                      permit_number: 'string',
                      expiration_date: 'string',
                      full_name: 'string',
                      email: 'string',
                      listing_address: 'string',
                      attestation_existing_registration: 'boolean',
                    }),
                    'exemption?': type({
                      exemption_reason: "'hotel_motel'",
                      full_name: 'string',
                      email: 'string',
                      attestation_exemption_claim: 'boolean',
                    }),
                  }),
                ),
              ).or(
                type({
                  listing_id: 'number.integer',
                  regulatory_body: 'string',
                  'registration?': type({
                    permit_number: 'string',
                    email: 'string',
                    full_name: 'string',
                    listing_address: 'string',
                    attestation: 'boolean',
                  }),
                  'exemption?': type({
                    exemption_reason:
                      "'hotel_motel' | 'bed_breakfast_lodging' | 'institutional_business' | 'hospitals'",
                    listing_address: 'string',
                    attestation: 'boolean',
                  }),
                }),
              ),
            ).or(
              type({
                listing_id: 'number.integer',
                regulatory_body: 'string',
                'registration?': type({
                  permit_number: 'string',
                  registration_ownership: 'string',
                  email: 'string',
                  full_name: 'string',
                  identification_number: 'string',
                }),
                'exemption?': type({
                  reason:
                    "'listing_not_full_building' | 'listing_is_shared_room' | 'other_exemption_reason'",
                  registration_ownership: "'OWNER' | 'PROPERTY_MANAGER'",
                  email: 'string',
                  full_name: 'string',
                  identification_number: 'string',
                }),
              }),
            ),
          ).or(
            type({
              listing_id: 'number.integer',
              regulatory_body: 'string',
              registration: type({ permit_number: 'string' }),
            }),
          ),
        ).or(
          type({
            listing_id: 'number.integer',
            regulatory_body: 'string',
            affiliation: type({ attestation_entrepreneur: 'boolean', listing_address: 'string' }),
          }),
        ),
      ).or(
        type({
          listing_id: 'number.integer',
          regulatory_body: 'string',
          categorization: type({
            listing_type:
              "'primary_residence' | 'houseboat' | 'tent' | 'tree_house' | 'hotel_or_hostel' | 'serviced_apartment' | 'trailer' | 'mobile_home' | 'summer_house'",
            'data_reporting_status?': "'private_activity' | 'business_activity'",
            'data_reporting_bbr?': 'string',
            'attestation?': 'boolean',
            'attestation_conditional?': 'boolean',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
