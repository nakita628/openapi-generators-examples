import { t } from 'elysia'

export const HouseSchema = t.UnionEnum(['Commons', 'Lords'], { default: undefined })

export const BusinessItemHouseSchema = t.Object(
  { house: t.Optional(HouseSchema), name: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const BusinessItemSchema = t.Object(
  {
    businessItemUri: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    houseId: t.Optional(t.Union([t.String(), t.Null()])),
    houseName: t.Optional(t.Union([t.String(), t.Null()])),
    houseUri: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    houses: t.Optional(t.Union([t.Array(BusinessItemHouseSchema), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    itemDate: t.Optional(t.Date()),
    link: t.Optional(t.Union([t.String(), t.Null()])),
    procedureStepId: t.Optional(t.Union([t.String(), t.Null()])),
    procedureStepUri: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    sequence: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    stepName: t.Optional(t.Union([t.String(), t.Null()])),
    treatyId: t.Optional(t.Union([t.String(), t.Null()])),
    treatyUri: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    workpackageProcedureUri: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
  },
  { additionalProperties: false },
)

export const LinkSchema = t.Object(
  {
    href: t.Optional(t.Union([t.String(), t.Null()])),
    method: t.Optional(t.Union([t.String(), t.Null()])),
    rel: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const BusinessItemResourceSchema = t.Object(
  {
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    value: t.Optional(BusinessItemSchema),
  },
  { additionalProperties: false },
)

export const BusinessItemResourceCollectionSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(BusinessItemResourceSchema), t.Null()])),
    itemsPerPage: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    totalResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const DepartmentSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const GovernmentOrganisationSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const GovernmentOrganisationResourceSchema = t.Object(
  {
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    value: t.Optional(GovernmentOrganisationSchema),
  },
  { additionalProperties: false },
)

export const GovernmentOrganisationResourceCollectionSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(GovernmentOrganisationResourceSchema), t.Null()])),
    itemsPerPage: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    totalResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const ParliamentaryConclusionSchema = t.UnionEnum(
  ['NotConcluded', 'CanRatify', 'CantRatify'],
  { default: undefined },
)

export const ParliamentaryProcessSchema = t.UnionEnum(['NotConcluded', 'Concluded'], {
  default: undefined,
})

export const SeriesMembershipSchema = t.Object(
  {
    description: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const SeriesMembershipResourceSchema = t.Object(
  {
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    value: t.Optional(SeriesMembershipSchema),
  },
  { additionalProperties: false },
)

export const SeriesMembershipResourceCollectionSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(SeriesMembershipResourceSchema), t.Null()])),
    itemsPerPage: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    totalResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const SeriesMembershipTypeSchema = t.UnionEnum(
  ['CountrySeriesMembership', 'EuropeanUnionSeriesMembership', 'MiscellaneousSeriesMembership'],
  { default: undefined },
)

export const TreatySeriesMembershipSchema = t.Object(
  {
    citation: t.Optional(t.Union([t.String(), t.Null()])),
    seriesMembershipType: t.Optional(SeriesMembershipTypeSchema),
    uri: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
  },
  { additionalProperties: false },
)

export const TreatySchema = t.Object(
  {
    commandPaperNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    commandPaperPrefix: t.Optional(t.Union([t.String(), t.Null()])),
    commonsLayingDate: t.Optional(t.Date()),
    countrySeriesItemCitation: t.Optional(t.Union([t.String(), t.Null()])),
    countrySeriesMembership: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    debateScheduled: t.Optional(t.Union([t.String(), t.Null()])),
    europeanSeriesItemCitation: t.Optional(t.Union([t.String(), t.Null()])),
    europeanUnionSeriesMembership: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    layingBodyDepartment: t.Optional(DepartmentSchema),
    layingBodyDepartmentId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    layingBodyName: t.Optional(t.Union([t.String(), t.Null()])),
    leadDepartment: t.Optional(DepartmentSchema),
    leadGovernmentOrganisationDepartmentId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    leadGovernmentOrganisationGroupName: t.Optional(t.Union([t.String(), t.Null()])),
    lordsLayingDate: t.Optional(t.Date()),
    miscSeriesItemCitation: t.Optional(t.Union([t.String(), t.Null()])),
    miscellaneousSeriesMembership: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    parliamentaryConclusion: t.Optional(ParliamentaryConclusionSchema),
    treatySeriesMembership: t.Optional(TreatySeriesMembershipSchema),
    uri: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    webLink: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
  },
  { additionalProperties: false },
)

export const TreatyResourceSchema = t.Object(
  { links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])), value: t.Optional(TreatySchema) },
  { additionalProperties: false },
)

export const TreatyResourceCollectionSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(TreatyResourceSchema), t.Null()])),
    itemsPerPage: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    totalResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)
