import { t, type UnwrapSchema } from 'elysia'

export const OneOfComplexModel = {
  postOneOfComplexBody: t.Union([
    t.Object(
      {
        listing_id: t.Integer({ maximum: 9007199254740991 }),
        regulatory_body: t.String(),
        registration: t.Optional(
          t.Object({
            permit_number: t.String(),
            registration_ownership: t.UnionEnum(['OWNER', 'PROPERTY_MANAGER'], {
              default: undefined,
            }),
            email: t.String(),
            full_name: t.String(),
            identification_number: t.String(),
          }),
        ),
        exemption: t.Optional(
          t.Object({
            reason: t.UnionEnum(
              ['LISTING_TYPE_NOT_INCLUDED', 'LISTING_NOT_TOURIST_ACCOMMODATION'],
              { default: undefined },
            ),
            registration_ownership: t.UnionEnum(['OWNER', 'PROPERTY_MANAGER'], {
              default: undefined,
            }),
            email: t.String(),
            full_name: t.String(),
            identification_number: t.String(),
          }),
        ),
      },
      { title: 'Andalucia' },
    ),
    t.Object(
      {
        listing_id: t.Integer({ maximum: 9007199254740991 }),
        regulatory_body: t.String(),
        registration: t.Optional(
          t.Object({
            permit_number: t.String(),
            expiration_date: t.String(),
            full_name: t.String(),
            email: t.String(),
            listing_address: t.String(),
            attestation_existing_registration: t.Boolean(),
          }),
        ),
        exemption: t.Optional(
          t.Object({
            exemption_reason: t.Literal('hotel_motel'),
            full_name: t.String(),
            email: t.String(),
            attestation_exemption_claim: t.Boolean(),
          }),
        ),
      },
      { title: 'Baltimore' },
    ),
    t.Object(
      {
        listing_id: t.Integer({ maximum: 9007199254740991 }),
        regulatory_body: t.String(),
        registration: t.Optional(
          t.Object({
            permit_number: t.String(),
            email: t.String(),
            full_name: t.String(),
            listing_address: t.String(),
            attestation: t.Boolean(),
          }),
        ),
        exemption: t.Optional(
          t.Object({
            exemption_reason: t.UnionEnum(
              ['hotel_motel', 'bed_breakfast_lodging', 'institutional_business', 'hospitals'],
              { default: undefined },
            ),
            listing_address: t.String(),
            attestation: t.Boolean(),
          }),
        ),
      },
      { title: 'Boston' },
    ),
    t.Object(
      {
        listing_id: t.Integer({ maximum: 9007199254740991 }),
        regulatory_body: t.String(),
        registration: t.Optional(
          t.Object({
            permit_number: t.String(),
            registration_ownership: t.String(),
            email: t.String(),
            full_name: t.String(),
            identification_number: t.String(),
          }),
        ),
        exemption: t.Optional(
          t.Object({
            reason: t.UnionEnum(
              ['listing_not_full_building', 'listing_is_shared_room', 'other_exemption_reason'],
              { default: undefined },
            ),
            registration_ownership: t.UnionEnum(['OWNER', 'PROPERTY_MANAGER'], {
              default: undefined,
            }),
            email: t.String(),
            full_name: t.String(),
            identification_number: t.String(),
          }),
        ),
      },
      { title: 'Catalonia' },
    ),
    t.Object(
      {
        listing_id: t.Integer({ maximum: 9007199254740991 }),
        regulatory_body: t.String(),
        registration: t.Object({ permit_number: t.String() }),
      },
      { title: 'Chicago' },
    ),
    t.Object(
      {
        listing_id: t.Integer({ maximum: 9007199254740991 }),
        regulatory_body: t.String(),
        affiliation: t.Object({
          attestation_entrepreneur: t.Boolean(),
          listing_address: t.String(),
        }),
      },
      { title: 'Cuba' },
    ),
    t.Object(
      {
        listing_id: t.Integer({ maximum: 9007199254740991 }),
        regulatory_body: t.String(),
        categorization: t.Object({
          listing_type: t.UnionEnum(
            [
              'primary_residence',
              'houseboat',
              'tent',
              'tree_house',
              'hotel_or_hostel',
              'serviced_apartment',
              'trailer',
              'mobile_home',
              'summer_house',
            ],
            { default: undefined },
          ),
          data_reporting_status: t.Optional(
            t.UnionEnum(['private_activity', 'business_activity'], { default: undefined }),
          ),
          data_reporting_bbr: t.Optional(t.String()),
          attestation: t.Optional(t.Boolean()),
          attestation_conditional: t.Optional(t.Boolean()),
        }),
      },
      { title: 'Denmark' },
    ),
  ]),
} as const

export type OneOfComplexModel = {
  [k in keyof typeof OneOfComplexModel]: UnwrapSchema<(typeof OneOfComplexModel)[k]>
}
