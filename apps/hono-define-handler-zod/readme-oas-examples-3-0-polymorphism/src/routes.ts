import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const PetSchema = z.object({ pet_type: z.string() })

export type Pet = z.infer<typeof PetSchema>

export const DogSchema = z.intersection(
  PetSchema,
  z.object({
    bark: z.boolean().exactOptional(),
    breed: z.enum(['Dingo', 'Husky', 'Retriever', 'Shepherd']).exactOptional(),
  }),
)

export type Dog = z.infer<typeof DogSchema>

export const CatSchema = z.intersection(
  PetSchema,
  z.object({ hunts: z.boolean().exactOptional(), age: z.int().exactOptional() }),
)

export type Cat = z.infer<typeof CatSchema>

export const Object1Schema = z.object({
  a: z.string().exactOptional(),
  b: z.string().exactOptional(),
})

export type Object1 = z.infer<typeof Object1Schema>

export const Object2Schema = z.object({
  c: z.string().exactOptional(),
  d: z.string().exactOptional(),
})

export type Object2 = z.infer<typeof Object2Schema>

export const String1Schema = z.string()

export type String1 = z.infer<typeof String1Schema>

export const String2Schema = z.string()

export type String2 = z.infer<typeof String2Schema>

export const NestedOneOfRefRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: z.strictObject({ config: z.xor([String1Schema, String2Schema]).exactOptional() }),
    },
  },
}

export const patchPetsHandler = defineHandler({
  json: z.xor([
    z.intersection(CatSchema, z.object({ pet_type: z.literal('Cat') })),
    z.intersection(DogSchema, z.object({ pet_type: z.literal('Dog') })),
  ]),
})

export const postAnythingAllOfObjectHandler = defineHandler({
  json: z.intersection(
    z.object({ a: z.string().exactOptional(), b: z.string().exactOptional() }),
    z.object({ c: z.string().exactOptional(), d: z.string().exactOptional() }),
  ),
})

export const postAnythingAnyOfObjectHandler = defineHandler({
  json: z.union([
    z.object({ a: z.string().exactOptional(), b: z.string().exactOptional() }),
    z.object({ c: z.string().exactOptional(), d: z.string().exactOptional() }),
  ]),
})

export const postAnythingAnyOfPrimitiveHandler = defineHandler({
  json: z.union([z.string(), z.int()]),
})

export const postAnythingOneOfObjectHandler = defineHandler({
  json: z.xor([
    z.object({ a: z.string().exactOptional(), b: z.string().exactOptional() }),
    z.object({ c: z.string().exactOptional(), d: z.string().exactOptional() }),
  ]),
})

export const postAnythingOneOfPrimitiveHandler = defineHandler({
  json: z.xor([z.string(), z.int()]),
})

export const postAnythingOneOfObjectRefHandler = defineHandler({
  json: z.xor([Object1Schema, Object2Schema]),
})

export const postAnythingNestedOneOfObjectRefHandler = defineHandler({
  json: z.strictObject({ config: z.xor([Object1Schema, Object2Schema]).exactOptional() }),
})

export const postAnythingNestedOneOfRefHandler = defineHandler({
  json: z.strictObject({ config: z.xor([String1Schema, String2Schema]).exactOptional() }),
})

export const postAnythingNestedOneOfObjectWithNestedOneOfHandler = defineHandler({
  json: z.strictObject({
    config: z
      .xor([
        Object1Schema,
        Object2Schema,
        z.xor([
          z.intersection(CatSchema, z.object({ pet_type: z.literal('Cat') })),
          z.intersection(DogSchema, z.object({ pet_type: z.literal('Dog') })),
        ]),
      ])
      .exactOptional(),
  }),
})

export const postAnyOfWithTypeHandler = defineHandler({
  json: z.object({ event: z.union([z.string(), z.string()]).exactOptional() }),
})

export const postOneOfComplexHandler = defineHandler({
  json: z.xor([
    z.object({
      listing_id: z.int(),
      regulatory_body: z.string(),
      registration: z
        .object({
          permit_number: z.string(),
          registration_ownership: z.enum(['OWNER', 'PROPERTY_MANAGER']),
          email: z.string(),
          full_name: z.string(),
          identification_number: z.string(),
        })
        .exactOptional(),
      exemption: z
        .object({
          reason: z.enum(['LISTING_TYPE_NOT_INCLUDED', 'LISTING_NOT_TOURIST_ACCOMMODATION']),
          registration_ownership: z.enum(['OWNER', 'PROPERTY_MANAGER']),
          email: z.string(),
          full_name: z.string(),
          identification_number: z.string(),
        })
        .exactOptional(),
    }),
    z.object({
      listing_id: z.int(),
      regulatory_body: z.string(),
      registration: z
        .object({
          permit_number: z.string(),
          expiration_date: z.string(),
          full_name: z.string(),
          email: z.string(),
          listing_address: z.string(),
          attestation_existing_registration: z.boolean(),
        })
        .exactOptional(),
      exemption: z
        .object({
          exemption_reason: z.literal('hotel_motel'),
          full_name: z.string(),
          email: z.string(),
          attestation_exemption_claim: z.boolean(),
        })
        .exactOptional(),
    }),
    z.object({
      listing_id: z.int(),
      regulatory_body: z.string(),
      registration: z
        .object({
          permit_number: z.string(),
          email: z.string(),
          full_name: z.string(),
          listing_address: z.string(),
          attestation: z.boolean(),
        })
        .exactOptional(),
      exemption: z
        .object({
          exemption_reason: z.enum([
            'hotel_motel',
            'bed_breakfast_lodging',
            'institutional_business',
            'hospitals',
          ]),
          listing_address: z.string(),
          attestation: z.boolean(),
        })
        .exactOptional(),
    }),
    z.object({
      listing_id: z.int(),
      regulatory_body: z.string(),
      registration: z
        .object({
          permit_number: z.string(),
          registration_ownership: z.string(),
          email: z.string(),
          full_name: z.string(),
          identification_number: z.string(),
        })
        .exactOptional(),
      exemption: z
        .object({
          reason: z.enum([
            'listing_not_full_building',
            'listing_is_shared_room',
            'other_exemption_reason',
          ]),
          registration_ownership: z.enum(['OWNER', 'PROPERTY_MANAGER']),
          email: z.string(),
          full_name: z.string(),
          identification_number: z.string(),
        })
        .exactOptional(),
    }),
    z.object({
      listing_id: z.int(),
      regulatory_body: z.string(),
      registration: z.object({ permit_number: z.string() }),
    }),
    z.object({
      listing_id: z.int(),
      regulatory_body: z.string(),
      affiliation: z.object({ attestation_entrepreneur: z.boolean(), listing_address: z.string() }),
    }),
    z.object({
      listing_id: z.int(),
      regulatory_body: z.string(),
      categorization: z.object({
        listing_type: z.enum([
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
        data_reporting_status: z.enum(['private_activity', 'business_activity']).exactOptional(),
        data_reporting_bbr: z.string().exactOptional(),
        attestation: z.boolean().exactOptional(),
        attestation_conditional: z.boolean().exactOptional(),
      }),
    }),
  ]),
})

export const postOneOfWithTypeHandler = defineHandler({
  json: z.object({
    event: z
      .xor([z.any().meta({ description: 'oneof one' }), z.any().meta({ description: 'oneof two' })])
      .exactOptional(),
  }),
})
