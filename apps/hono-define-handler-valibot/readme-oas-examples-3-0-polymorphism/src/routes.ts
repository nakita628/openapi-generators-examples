import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const PetSchema = v.object({ pet_type: v.string() })

export type Pet = v.InferOutput<typeof PetSchema>

export const DogSchema = v.intersect([
  PetSchema,
  v.partial(
    v.object({ bark: v.boolean(), breed: v.picklist(['Dingo', 'Husky', 'Retriever', 'Shepherd']) }),
  ),
])

export type Dog = v.InferOutput<typeof DogSchema>

export const CatSchema = v.intersect([
  PetSchema,
  v.partial(v.object({ hunts: v.boolean(), age: v.pipe(v.number(), v.integer()) })),
])

export type Cat = v.InferOutput<typeof CatSchema>

export const Object1Schema = v.partial(v.object({ a: v.string(), b: v.string() }))

export type Object1 = v.InferOutput<typeof Object1Schema>

export const Object2Schema = v.partial(v.object({ c: v.string(), d: v.string() }))

export type Object2 = v.InferOutput<typeof Object2Schema>

export const String1Schema = v.string()

export type String1 = v.InferOutput<typeof String1Schema>

export const String2Schema = v.string()

export type String2 = v.InferOutput<typeof String2Schema>

export const NestedOneOfRefRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: v.partial(v.strictObject({ config: v.union([String1Schema, String2Schema]) })),
    },
  },
}

export const patchPetsHandler = defineHandler({
  json: v.union([
    v.intersect([CatSchema, v.object({ pet_type: v.literal('Cat') })]),
    v.intersect([DogSchema, v.object({ pet_type: v.literal('Dog') })]),
  ]),
})

export const postAnythingAllOfObjectHandler = defineHandler({
  json: v.intersect([
    v.partial(v.object({ a: v.string(), b: v.string() })),
    v.partial(v.object({ c: v.string(), d: v.string() })),
  ]),
})

export const postAnythingAnyOfObjectHandler = defineHandler({
  json: v.union([
    v.partial(v.object({ a: v.string(), b: v.string() })),
    v.partial(v.object({ c: v.string(), d: v.string() })),
  ]),
})

export const postAnythingAnyOfPrimitiveHandler = defineHandler({
  json: v.union([v.string(), v.pipe(v.number(), v.integer())]),
})

export const postAnythingOneOfObjectHandler = defineHandler({
  json: v.union([
    v.partial(v.object({ a: v.string(), b: v.string() })),
    v.partial(v.object({ c: v.string(), d: v.string() })),
  ]),
})

export const postAnythingOneOfPrimitiveHandler = defineHandler({
  json: v.union([v.string(), v.pipe(v.number(), v.integer())]),
})

export const postAnythingOneOfObjectRefHandler = defineHandler({
  json: v.union([Object1Schema, Object2Schema]),
})

export const postAnythingNestedOneOfObjectRefHandler = defineHandler({
  json: v.partial(v.strictObject({ config: v.union([Object1Schema, Object2Schema]) })),
})

export const postAnythingNestedOneOfRefHandler = defineHandler({
  json: v.partial(v.strictObject({ config: v.union([String1Schema, String2Schema]) })),
})

export const postAnythingNestedOneOfObjectWithNestedOneOfHandler = defineHandler({
  json: v.partial(
    v.strictObject({
      config: v.union([
        Object1Schema,
        Object2Schema,
        v.union([
          v.intersect([CatSchema, v.object({ pet_type: v.literal('Cat') })]),
          v.intersect([DogSchema, v.object({ pet_type: v.literal('Dog') })]),
        ]),
      ]),
    }),
  ),
})

export const postAnyOfWithTypeHandler = defineHandler({
  json: v.partial(v.object({ event: v.union([v.string(), v.string()]) })),
})

export const postOneOfComplexHandler = defineHandler({
  json: v.union([
    v.object({
      listing_id: v.pipe(v.number(), v.integer()),
      regulatory_body: v.string(),
      registration: v.optional(
        v.object({
          permit_number: v.string(),
          registration_ownership: v.picklist(['OWNER', 'PROPERTY_MANAGER']),
          email: v.string(),
          full_name: v.string(),
          identification_number: v.string(),
        }),
      ),
      exemption: v.optional(
        v.object({
          reason: v.picklist(['LISTING_TYPE_NOT_INCLUDED', 'LISTING_NOT_TOURIST_ACCOMMODATION']),
          registration_ownership: v.picklist(['OWNER', 'PROPERTY_MANAGER']),
          email: v.string(),
          full_name: v.string(),
          identification_number: v.string(),
        }),
      ),
    }),
    v.object({
      listing_id: v.pipe(v.number(), v.integer()),
      regulatory_body: v.string(),
      registration: v.optional(
        v.object({
          permit_number: v.string(),
          expiration_date: v.string(),
          full_name: v.string(),
          email: v.string(),
          listing_address: v.string(),
          attestation_existing_registration: v.boolean(),
        }),
      ),
      exemption: v.optional(
        v.object({
          exemption_reason: v.literal('hotel_motel'),
          full_name: v.string(),
          email: v.string(),
          attestation_exemption_claim: v.boolean(),
        }),
      ),
    }),
    v.object({
      listing_id: v.pipe(v.number(), v.integer()),
      regulatory_body: v.string(),
      registration: v.optional(
        v.object({
          permit_number: v.string(),
          email: v.string(),
          full_name: v.string(),
          listing_address: v.string(),
          attestation: v.boolean(),
        }),
      ),
      exemption: v.optional(
        v.object({
          exemption_reason: v.picklist([
            'hotel_motel',
            'bed_breakfast_lodging',
            'institutional_business',
            'hospitals',
          ]),
          listing_address: v.string(),
          attestation: v.boolean(),
        }),
      ),
    }),
    v.object({
      listing_id: v.pipe(v.number(), v.integer()),
      regulatory_body: v.string(),
      registration: v.optional(
        v.object({
          permit_number: v.string(),
          registration_ownership: v.string(),
          email: v.string(),
          full_name: v.string(),
          identification_number: v.string(),
        }),
      ),
      exemption: v.optional(
        v.object({
          reason: v.picklist([
            'listing_not_full_building',
            'listing_is_shared_room',
            'other_exemption_reason',
          ]),
          registration_ownership: v.picklist(['OWNER', 'PROPERTY_MANAGER']),
          email: v.string(),
          full_name: v.string(),
          identification_number: v.string(),
        }),
      ),
    }),
    v.object({
      listing_id: v.pipe(v.number(), v.integer()),
      regulatory_body: v.string(),
      registration: v.object({ permit_number: v.string() }),
    }),
    v.object({
      listing_id: v.pipe(v.number(), v.integer()),
      regulatory_body: v.string(),
      affiliation: v.object({ attestation_entrepreneur: v.boolean(), listing_address: v.string() }),
    }),
    v.object({
      listing_id: v.pipe(v.number(), v.integer()),
      regulatory_body: v.string(),
      categorization: v.object({
        listing_type: v.picklist([
          'primary_residence',
          'houseboat',
          'tent',
          'tree_house',
          'hotel_or_hostel',
          'serviced_apartment',
          'trailer',
          'mobile_home',
          'summer_house',
        ]),
        data_reporting_status: v.optional(v.picklist(['private_activity', 'business_activity'])),
        data_reporting_bbr: v.optional(v.string()),
        attestation: v.optional(v.boolean()),
        attestation_conditional: v.optional(v.boolean()),
      }),
    }),
  ]),
})

export const postOneOfWithTypeHandler = defineHandler({
  json: v.partial(
    v.object({
      event: v.union([
        v.pipe(v.any(), v.description('oneof one')),
        v.pipe(v.any(), v.description('oneof two')),
      ]),
    }),
  ),
})
