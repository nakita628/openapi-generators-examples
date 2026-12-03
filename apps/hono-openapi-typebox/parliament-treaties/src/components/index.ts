import { Type, type Static } from 'typebox'

export const HouseSchema = Type.Union([Type.Literal('Commons'), Type.Literal('Lords')], {
  ref: 'House',
})

export type House = Static<typeof HouseSchema>

export const BusinessItemHouseSchema = Type.Object(
  {
    house: Type.Optional(HouseSchema),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'BusinessItemHouse', additionalProperties: false },
)

export type BusinessItemHouse = Static<typeof BusinessItemHouseSchema>

export const BusinessItemSchema = Type.Object(
  {
    businessItemUri: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    houseId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    houseName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    houseUri: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    houses: Type.Optional(Type.Union([Type.Array(BusinessItemHouseSchema), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    itemDate: Type.Optional(Type.String({ format: 'date-time' })),
    link: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    procedureStepId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    procedureStepUri: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    sequence: Type.Optional(Type.Integer()),
    stepName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    treatyId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    treatyUri: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    workpackageProcedureUri: Type.Optional(
      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
    ),
  },
  { ref: 'BusinessItem', additionalProperties: false },
)

export type BusinessItem = Static<typeof BusinessItemSchema>

export const LinkSchema = Type.Object(
  {
    href: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    method: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    rel: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Link', additionalProperties: false },
)

export type Link = Static<typeof LinkSchema>

export const BusinessItemResourceSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(BusinessItemSchema),
  },
  { ref: 'BusinessItemResource', additionalProperties: false },
)

export type BusinessItemResource = Static<typeof BusinessItemResourceSchema>

export const BusinessItemResourceCollectionSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(BusinessItemResourceSchema), Type.Null()])),
    itemsPerPage: Type.Optional(Type.Integer()),
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    totalResults: Type.Optional(Type.Integer()),
  },
  { ref: 'BusinessItemResourceCollection', additionalProperties: false },
)

export type BusinessItemResourceCollection = Static<typeof BusinessItemResourceCollectionSchema>

export const DepartmentSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Department', additionalProperties: false },
)

export type Department = Static<typeof DepartmentSchema>

export const GovernmentOrganisationSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'GovernmentOrganisation', additionalProperties: false },
)

export type GovernmentOrganisation = Static<typeof GovernmentOrganisationSchema>

export const GovernmentOrganisationResourceSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(GovernmentOrganisationSchema),
  },
  { ref: 'GovernmentOrganisationResource', additionalProperties: false },
)

export type GovernmentOrganisationResource = Static<typeof GovernmentOrganisationResourceSchema>

export const GovernmentOrganisationResourceCollectionSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Union([Type.Array(GovernmentOrganisationResourceSchema), Type.Null()]),
    ),
    itemsPerPage: Type.Optional(Type.Integer()),
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    totalResults: Type.Optional(Type.Integer()),
  },
  { ref: 'GovernmentOrganisationResourceCollection', additionalProperties: false },
)

export type GovernmentOrganisationResourceCollection = Static<
  typeof GovernmentOrganisationResourceCollectionSchema
>

export const ParliamentaryConclusionSchema = Type.Union(
  [Type.Literal('NotConcluded'), Type.Literal('CanRatify'), Type.Literal('CantRatify')],
  { ref: 'ParliamentaryConclusion' },
)

export type ParliamentaryConclusion = Static<typeof ParliamentaryConclusionSchema>

export const ParliamentaryProcessSchema = Type.Union(
  [Type.Literal('NotConcluded'), Type.Literal('Concluded')],
  { ref: 'ParliamentaryProcess' },
)

export type ParliamentaryProcess = Static<typeof ParliamentaryProcessSchema>

export const SeriesMembershipSchema = Type.Object(
  {
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
  },
  { ref: 'SeriesMembership', additionalProperties: false },
)

export type SeriesMembership = Static<typeof SeriesMembershipSchema>

export const SeriesMembershipResourceSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(SeriesMembershipSchema),
  },
  { ref: 'SeriesMembershipResource', additionalProperties: false },
)

export type SeriesMembershipResource = Static<typeof SeriesMembershipResourceSchema>

export const SeriesMembershipResourceCollectionSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(SeriesMembershipResourceSchema), Type.Null()])),
    itemsPerPage: Type.Optional(Type.Integer()),
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    totalResults: Type.Optional(Type.Integer()),
  },
  { ref: 'SeriesMembershipResourceCollection', additionalProperties: false },
)

export type SeriesMembershipResourceCollection = Static<
  typeof SeriesMembershipResourceCollectionSchema
>

export const SeriesMembershipTypeSchema = Type.Union(
  [
    Type.Literal('CountrySeriesMembership'),
    Type.Literal('EuropeanUnionSeriesMembership'),
    Type.Literal('MiscellaneousSeriesMembership'),
  ],
  { ref: 'SeriesMembershipType' },
)

export type SeriesMembershipType = Static<typeof SeriesMembershipTypeSchema>

export const TreatySeriesMembershipSchema = Type.Object(
  {
    citation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seriesMembershipType: Type.Optional(SeriesMembershipTypeSchema),
    uri: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
  },
  { ref: 'TreatySeriesMembership', additionalProperties: false },
)

export type TreatySeriesMembership = Static<typeof TreatySeriesMembershipSchema>

export const TreatySchema = Type.Object(
  {
    commandPaperNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    commandPaperPrefix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    commonsLayingDate: Type.Optional(Type.String({ format: 'date-time' })),
    countrySeriesItemCitation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    countrySeriesMembership: Type.Optional(
      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
    ),
    debateScheduled: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    europeanSeriesItemCitation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    europeanUnionSeriesMembership: Type.Optional(
      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
    ),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    layingBodyDepartment: Type.Optional(DepartmentSchema),
    layingBodyDepartmentId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    layingBodyName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    leadDepartment: Type.Optional(DepartmentSchema),
    leadGovernmentOrganisationDepartmentId: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()]),
    ),
    leadGovernmentOrganisationGroupName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lordsLayingDate: Type.Optional(Type.String({ format: 'date-time' })),
    miscSeriesItemCitation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    miscellaneousSeriesMembership: Type.Optional(
      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
    ),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    parliamentaryConclusion: Type.Optional(ParliamentaryConclusionSchema),
    treatySeriesMembership: Type.Optional(TreatySeriesMembershipSchema),
    uri: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    webLink: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
  },
  { ref: 'Treaty', additionalProperties: false },
)

export type Treaty = Static<typeof TreatySchema>

export const TreatyResourceSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(TreatySchema),
  },
  { ref: 'TreatyResource', additionalProperties: false },
)

export type TreatyResource = Static<typeof TreatyResourceSchema>

export const TreatyResourceCollectionSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(TreatyResourceSchema), Type.Null()])),
    itemsPerPage: Type.Optional(Type.Integer()),
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    totalResults: Type.Optional(Type.Integer()),
  },
  { ref: 'TreatyResourceCollection', additionalProperties: false },
)

export type TreatyResourceCollection = Static<typeof TreatyResourceCollectionSchema>
