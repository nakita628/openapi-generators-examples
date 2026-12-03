import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const PetSchema = type({ pet_type: 'string' })

export type Pet = typeof PetSchema.infer

export const DogSchema = type(PetSchema).and(
  type({ 'bark?': 'boolean', 'breed?': "'Dingo' | 'Husky' | 'Retriever' | 'Shepherd'" }),
)

export type Dog = typeof DogSchema.infer

export const CatSchema = type(PetSchema).and(
  type({ 'hunts?': 'boolean', 'age?': 'number.integer' }),
)

export type Cat = typeof CatSchema.infer

export const Object1Schema = type({ 'a?': 'string', 'b?': 'string' })

export type Object1 = typeof Object1Schema.infer

export const Object2Schema = type({ 'c?': 'string', 'd?': 'string' })

export type Object2 = typeof Object2Schema.infer

export const String1Schema = type('string')

export type String1 = typeof String1Schema.infer

export const String2Schema = type('string')

export type String2 = typeof String2Schema.infer

export const NestedOneOfRefRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: type({ 'config?': type(String1Schema).or(String2Schema), '+': 'reject' }),
    },
  },
}

export const patchPetsHandler = defineHandler({
  json: {
    '~standard': type(type(CatSchema).and({ pet_type: "'Cat'" })).or(
      type(DogSchema).and({ pet_type: "'Dog'" }),
    )['~standard'],
  },
})

export const postAnythingAllOfObjectHandler = defineHandler({
  json: {
    '~standard': type(type({ 'a?': 'string', 'b?': 'string' })).and(
      type({ 'c?': 'string', 'd?': 'string' }),
    )['~standard'],
  },
})

export const postAnythingAnyOfObjectHandler = defineHandler({
  json: {
    '~standard': type(type({ 'a?': 'string', 'b?': 'string' })).or(
      type({ 'c?': 'string', 'd?': 'string' }),
    )['~standard'],
  },
})

export const postAnythingAnyOfPrimitiveHandler = defineHandler({
  json: { '~standard': type('string | number.integer')['~standard'] },
})

export const postAnythingOneOfObjectHandler = defineHandler({
  json: {
    '~standard': type(type({ 'a?': 'string', 'b?': 'string' })).or(
      type({ 'c?': 'string', 'd?': 'string' }),
    )['~standard'],
  },
})

export const postAnythingOneOfPrimitiveHandler = defineHandler({
  json: { '~standard': type('string | number.integer')['~standard'] },
})

export const postAnythingOneOfObjectRefHandler = defineHandler({
  json: { '~standard': type(Object1Schema).or(Object2Schema)['~standard'] },
})

export const postAnythingNestedOneOfObjectRefHandler = defineHandler({
  json: {
    '~standard': type({ 'config?': type(Object1Schema).or(Object2Schema), '+': 'reject' })[
      '~standard'
    ],
  },
})

export const postAnythingNestedOneOfRefHandler = defineHandler({
  json: {
    '~standard': type({ 'config?': type(String1Schema).or(String2Schema), '+': 'reject' })[
      '~standard'
    ],
  },
})

export const postAnythingNestedOneOfObjectWithNestedOneOfHandler = defineHandler({
  json: {
    '~standard': type({
      'config?': type(type(Object1Schema).or(Object2Schema)).or(
        type(type(CatSchema).and({ pet_type: "'Cat'" })).or(
          type(DogSchema).and({ pet_type: "'Dog'" }),
        ),
      ),
      '+': 'reject',
    })['~standard'],
  },
})

export const postAnyOfWithTypeHandler = defineHandler({
  json: { '~standard': type({ 'event?': 'string | string' })['~standard'] },
})

export const postOneOfComplexHandler = defineHandler({
  json: {
    '~standard': type(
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
    )['~standard'],
  },
})

export const postOneOfWithTypeHandler = defineHandler({
  json: {
    '~standard': type({
      'event?': type(type('unknown').describe('oneof one')).or(
        type('unknown').describe('oneof two'),
      ),
    })['~standard'],
  },
})
