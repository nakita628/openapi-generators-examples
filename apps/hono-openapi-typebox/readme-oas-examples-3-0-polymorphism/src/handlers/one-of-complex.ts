import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const oneOfComplexHandler = new Hono().post(
  '/one-of-complex',
  describeRoute({
    summary: 'oneOf object with a complex schema',
    responses: { '200': { description: 'OK' } },
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Union([
        Type.Object({
          listing_id: Type.Integer(),
          regulatory_body: Type.String(),
          registration: Type.Optional(
            Type.Object({
              permit_number: Type.String(),
              registration_ownership: Type.Union([
                Type.Literal('OWNER'),
                Type.Literal('PROPERTY_MANAGER'),
              ]),
              email: Type.String(),
              full_name: Type.String(),
              identification_number: Type.String(),
            }),
          ),
          exemption: Type.Optional(
            Type.Object({
              reason: Type.Union([
                Type.Literal('LISTING_TYPE_NOT_INCLUDED'),
                Type.Literal('LISTING_NOT_TOURIST_ACCOMMODATION'),
              ]),
              registration_ownership: Type.Union([
                Type.Literal('OWNER'),
                Type.Literal('PROPERTY_MANAGER'),
              ]),
              email: Type.String(),
              full_name: Type.String(),
              identification_number: Type.String(),
            }),
          ),
        }),
        Type.Object({
          listing_id: Type.Integer(),
          regulatory_body: Type.String(),
          registration: Type.Optional(
            Type.Object({
              permit_number: Type.String(),
              expiration_date: Type.String(),
              full_name: Type.String(),
              email: Type.String(),
              listing_address: Type.String(),
              attestation_existing_registration: Type.Boolean(),
            }),
          ),
          exemption: Type.Optional(
            Type.Object({
              exemption_reason: Type.Literal('hotel_motel'),
              full_name: Type.String(),
              email: Type.String(),
              attestation_exemption_claim: Type.Boolean(),
            }),
          ),
        }),
        Type.Object({
          listing_id: Type.Integer(),
          regulatory_body: Type.String(),
          registration: Type.Optional(
            Type.Object({
              permit_number: Type.String(),
              email: Type.String(),
              full_name: Type.String(),
              listing_address: Type.String(),
              attestation: Type.Boolean(),
            }),
          ),
          exemption: Type.Optional(
            Type.Object({
              exemption_reason: Type.Union([
                Type.Literal('hotel_motel'),
                Type.Literal('bed_breakfast_lodging'),
                Type.Literal('institutional_business'),
                Type.Literal('hospitals'),
              ]),
              listing_address: Type.String(),
              attestation: Type.Boolean(),
            }),
          ),
        }),
        Type.Object({
          listing_id: Type.Integer(),
          regulatory_body: Type.String(),
          registration: Type.Optional(
            Type.Object({
              permit_number: Type.String(),
              registration_ownership: Type.String(),
              email: Type.String(),
              full_name: Type.String(),
              identification_number: Type.String(),
            }),
          ),
          exemption: Type.Optional(
            Type.Object({
              reason: Type.Union([
                Type.Literal('listing_not_full_building'),
                Type.Literal('listing_is_shared_room'),
                Type.Literal('other_exemption_reason'),
              ]),
              registration_ownership: Type.Union([
                Type.Literal('OWNER'),
                Type.Literal('PROPERTY_MANAGER'),
              ]),
              email: Type.String(),
              full_name: Type.String(),
              identification_number: Type.String(),
            }),
          ),
        }),
        Type.Object({
          listing_id: Type.Integer(),
          regulatory_body: Type.String(),
          registration: Type.Object({ permit_number: Type.String() }),
        }),
        Type.Object({
          listing_id: Type.Integer(),
          regulatory_body: Type.String(),
          affiliation: Type.Object({
            attestation_entrepreneur: Type.Boolean(),
            listing_address: Type.String(),
          }),
        }),
        Type.Object({
          listing_id: Type.Integer(),
          regulatory_body: Type.String(),
          categorization: Type.Object({
            listing_type: Type.Union([
              Type.Literal('primary_residence'),
              Type.Literal('houseboat'),
              Type.Literal('tent'),
              Type.Literal('tree_house'),
              Type.Literal('hotel_or_hostel'),
              Type.Literal('serviced_apartment'),
              Type.Literal('trailer'),
              Type.Literal('mobile_home'),
              Type.Literal('summer_house'),
            ]),
            data_reporting_status: Type.Optional(
              Type.Union([Type.Literal('private_activity'), Type.Literal('business_activity')]),
            ),
            data_reporting_bbr: Type.Optional(Type.String()),
            attestation: Type.Optional(Type.Boolean()),
            attestation_conditional: Type.Optional(Type.Boolean()),
          }),
        }),
      ]),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
