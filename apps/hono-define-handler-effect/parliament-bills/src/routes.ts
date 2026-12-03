import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AmendmentDecisionSchema = Schema.Literals([
  'NoDecision',
  'Withdrawn',
  'Disagreed',
  'NotMoved',
  'Agreed',
])

export type AmendmentDecision = Schema.Schema.Type<typeof AmendmentDecisionSchema>

export const AmendmentLineSchema = Schema.StructWithRest(
  Schema.Struct({
    hangingIndentation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    imageType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    indentation: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    isImage: Schema.optionalKey(Schema.Boolean),
    text: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['hangingIndentation', 'imageType', 'indentation', 'isImage', 'text'].includes(key),
    ),
  ),
)

export type AmendmentLine = Schema.Schema.Type<typeof AmendmentLineSchema>

export const AmendmentTypeSchema = Schema.Literals([
  'EditLongTitle',
  'EditBillBody',
  'AddClauseOrSchedule',
  'DeleteClauseOrSchedule',
])

export type AmendmentType = Schema.Schema.Type<typeof AmendmentTypeSchema>

export const HouseSchema = Schema.Literals(['All', 'Commons', 'Lords', 'Unassigned'])

export type House = Schema.Schema.Type<typeof HouseSchema>

export const AmendmentMemberSchema = Schema.StructWithRest(
  Schema.Struct({
    house: Schema.optionalKey(HouseSchema),
    isLead: Schema.optionalKey(Schema.Boolean),
    memberFrom: Schema.optionalKey(Schema.NullOr(Schema.String)),
    memberId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    memberPage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    memberPhoto: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    party: Schema.optionalKey(Schema.NullOr(Schema.String)),
    partyColour: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortOrder: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'house',
        'isLead',
        'memberFrom',
        'memberId',
        'memberPage',
        'memberPhoto',
        'name',
        'party',
        'partyColour',
        'sortOrder',
      ].includes(key),
    ),
  ),
)

export type AmendmentMember = Schema.Schema.Type<typeof AmendmentMemberSchema>

export const AmendmentDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    amendmentId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    amendmentLines: Schema.optionalKey(Schema.NullOr(Schema.Array(AmendmentLineSchema))),
    amendmentNote: Schema.optionalKey(Schema.NullOr(Schema.String)),
    amendmentPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
    amendmentType: Schema.optionalKey(AmendmentTypeSchema),
    billId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    billStageId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    clause: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    decision: Schema.optionalKey(AmendmentDecisionSchema),
    explanatoryText: Schema.optionalKey(Schema.NullOr(Schema.String)),
    explanatoryTextPrefix: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lineNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    marshalledListText: Schema.optionalKey(Schema.NullOr(Schema.String)),
    pageNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    schedule: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    sponsors: Schema.optionalKey(Schema.NullOr(Schema.Array(AmendmentMemberSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amendmentId',
        'amendmentLines',
        'amendmentNote',
        'amendmentPosition',
        'amendmentType',
        'billId',
        'billStageId',
        'clause',
        'decision',
        'explanatoryText',
        'explanatoryTextPrefix',
        'lineNumber',
        'marshalledListText',
        'pageNumber',
        'schedule',
        'sponsors',
      ].includes(key),
    ),
  ),
)

export type AmendmentDetail = Schema.Schema.Type<typeof AmendmentDetailSchema>

export const AmendmentSearchItemSchema = Schema.StructWithRest(
  Schema.Struct({
    amendmentId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    amendmentPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
    amendmentType: Schema.optionalKey(AmendmentTypeSchema),
    billId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    billStageId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    clause: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    decision: Schema.optionalKey(AmendmentDecisionSchema),
    lineNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    marshalledListText: Schema.optionalKey(Schema.NullOr(Schema.String)),
    pageNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    schedule: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    sponsors: Schema.optionalKey(Schema.NullOr(Schema.Array(AmendmentMemberSchema))),
    summaryText: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amendmentId',
        'amendmentPosition',
        'amendmentType',
        'billId',
        'billStageId',
        'clause',
        'decision',
        'lineNumber',
        'marshalledListText',
        'pageNumber',
        'schedule',
        'sponsors',
        'summaryText',
      ].includes(key),
    ),
  ),
)

export type AmendmentSearchItem = Schema.Schema.Type<typeof AmendmentSearchItemSchema>

export const AmendmentSearchItemSearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(AmendmentSearchItemSchema))),
    itemsPerPage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'itemsPerPage', 'totalResults'].includes(key)),
  ),
)

export type AmendmentSearchItemSearchResult = Schema.Schema.Type<
  typeof AmendmentSearchItemSearchResultSchema
>

export const BillAgentSchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.optionalKey(Schema.NullOr(Schema.String)),
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    phoneNo: Schema.optionalKey(Schema.NullOr(Schema.String)),
    website: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['address', 'email', 'name', 'phoneNo', 'website'].includes(key),
    ),
  ),
)

export type BillAgent = Schema.Schema.Type<typeof BillAgentSchema>

export const BillStageSittingSchema = Schema.StructWithRest(
  Schema.Struct({
    billId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    billStageId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    date: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    stageId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['billId', 'billStageId', 'date', 'id', 'stageId'].includes(key),
    ),
  ),
)

export type BillStageSitting = Schema.Schema.Type<typeof BillStageSittingSchema>

export const StageSummarySchema = Schema.StructWithRest(
  Schema.Struct({
    abbreviation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    house: Schema.optionalKey(HouseSchema),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sessionId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sortOrder: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    stageId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    stageSittings: Schema.optionalKey(Schema.NullOr(Schema.Array(BillStageSittingSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'abbreviation',
        'description',
        'house',
        'id',
        'sessionId',
        'sortOrder',
        'stageId',
        'stageSittings',
      ].includes(key),
    ),
  ),
)

export type StageSummary = Schema.Schema.Type<typeof StageSummarySchema>

export const PromoterSchema = Schema.StructWithRest(
  Schema.Struct({
    organisationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    organisationUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['organisationName', 'organisationUrl'].includes(key)),
  ),
)

export type Promoter = Schema.Schema.Type<typeof PromoterSchema>

export const MemberSchema = Schema.StructWithRest(
  Schema.Struct({
    house: Schema.optionalKey(HouseSchema),
    memberFrom: Schema.optionalKey(Schema.NullOr(Schema.String)),
    memberId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    memberPage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    memberPhoto: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    party: Schema.optionalKey(Schema.NullOr(Schema.String)),
    partyColour: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'house',
        'memberFrom',
        'memberId',
        'memberPage',
        'memberPhoto',
        'name',
        'party',
        'partyColour',
      ].includes(key),
    ),
  ),
)

export type Member = Schema.Schema.Type<typeof MemberSchema>

export const OrganisationSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['name', 'url'].includes(key))),
)

export type Organisation = Schema.Schema.Type<typeof OrganisationSchema>

export const SponsorSchema = Schema.StructWithRest(
  Schema.Struct({
    member: Schema.optionalKey(MemberSchema),
    organisation: Schema.optionalKey(OrganisationSchema),
    sortOrder: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['member', 'organisation', 'sortOrder'].includes(key)),
  ),
)

export type Sponsor = Schema.Schema.Type<typeof SponsorSchema>

export const BillSchema = Schema.StructWithRest(
  Schema.Struct({
    agent: Schema.optionalKey(BillAgentSchema),
    billId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    billTypeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    billWithdrawn: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    currentHouse: Schema.optionalKey(HouseSchema),
    currentStage: Schema.optionalKey(StageSummarySchema),
    includedSessionIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    introducedSessionId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    isAct: Schema.optionalKey(Schema.Boolean),
    isDefeated: Schema.optionalKey(Schema.Boolean),
    lastUpdate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    longTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    originatingHouse: Schema.optionalKey(HouseSchema),
    petitionInformation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    petitioningPeriod: Schema.optionalKey(Schema.NullOr(Schema.String)),
    promoters: Schema.optionalKey(Schema.NullOr(Schema.Array(PromoterSchema))),
    shortTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sponsors: Schema.optionalKey(Schema.NullOr(Schema.Array(SponsorSchema))),
    summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'agent',
        'billId',
        'billTypeId',
        'billWithdrawn',
        'currentHouse',
        'currentStage',
        'includedSessionIds',
        'introducedSessionId',
        'isAct',
        'isDefeated',
        'lastUpdate',
        'longTitle',
        'originatingHouse',
        'petitionInformation',
        'petitioningPeriod',
        'promoters',
        'shortTitle',
        'sponsors',
        'summary',
      ].includes(key),
    ),
  ),
)

export type Bill = Schema.Schema.Type<typeof BillSchema>

export const PublicationDocumentSchema = Schema.StructWithRest(
  Schema.Struct({
    contentLength: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    contentType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    filename: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['contentLength', 'contentType', 'filename', 'id'].includes(key),
    ),
  ),
)

export type PublicationDocument = Schema.Schema.Type<typeof PublicationDocumentSchema>

export const PublicationLinkSchema = Schema.StructWithRest(
  Schema.Struct({
    contentType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['contentType', 'id', 'title', 'url'].includes(key)),
  ),
)

export type PublicationLink = Schema.Schema.Type<typeof PublicationLinkSchema>

export const PublicationTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['description', 'id', 'name'].includes(key)),
  ),
)

export type PublicationType = Schema.Schema.Type<typeof PublicationTypeSchema>

export const BillPublicationSchema = Schema.StructWithRest(
  Schema.Struct({
    displayDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    files: Schema.optionalKey(Schema.NullOr(Schema.Array(PublicationDocumentSchema))),
    house: Schema.optionalKey(HouseSchema),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(PublicationLinkSchema))),
    publicationType: Schema.optionalKey(PublicationTypeSchema),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['displayDate', 'files', 'house', 'id', 'links', 'publicationType', 'title'].includes(key),
    ),
  ),
)

export type BillPublication = Schema.Schema.Type<typeof BillPublicationSchema>

export const BillPublicationListSchema = Schema.StructWithRest(
  Schema.Struct({
    billId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    publications: Schema.optionalKey(Schema.NullOr(Schema.Array(BillPublicationSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['billId', 'publications'].includes(key)),
  ),
)

export type BillPublicationList = Schema.Schema.Type<typeof BillPublicationListSchema>

export const BillSortOrderSchema = Schema.Literals([
  'TitleAscending',
  'TitleDescending',
  'DateUpdatedAscending',
  'DateUpdatedDescending',
])

export type BillSortOrder = Schema.Schema.Type<typeof BillSortOrderSchema>

export const CommitteeHouseSchema = Schema.Literals(['Commons', 'Lords', 'Joint'])

export type CommitteeHouse = Schema.Schema.Type<typeof CommitteeHouseSchema>

export const CommitteeSchema = Schema.StructWithRest(
  Schema.Struct({
    category: Schema.optionalKey(Schema.NullOr(Schema.String)),
    house: Schema.optionalKey(CommitteeHouseSchema),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['category', 'house', 'id', 'name', 'url'].includes(key)),
  ),
)

export type Committee = Schema.Schema.Type<typeof CommitteeSchema>

export const BillStageDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    abbreviation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    committee: Schema.optionalKey(CommitteeSchema),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    house: Schema.optionalKey(HouseSchema),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    lastUpdate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    nextStageBillStageId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    previousStageBillStageId: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())),
    ),
    sessionId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sortOrder: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    stageId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    stageSittings: Schema.optionalKey(Schema.NullOr(Schema.Array(BillStageSittingSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'abbreviation',
        'committee',
        'description',
        'house',
        'id',
        'lastUpdate',
        'nextStageBillStageId',
        'previousStageBillStageId',
        'sessionId',
        'sortOrder',
        'stageId',
        'stageSittings',
      ].includes(key),
    ),
  ),
)

export type BillStageDetails = Schema.Schema.Type<typeof BillStageDetailsSchema>

export const PublicationSchema = Schema.StructWithRest(
  Schema.Struct({
    displayDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    files: Schema.optionalKey(Schema.NullOr(Schema.Array(PublicationDocumentSchema))),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(PublicationLinkSchema))),
    publicationType: Schema.optionalKey(PublicationTypeSchema),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['displayDate', 'files', 'id', 'links', 'publicationType', 'title'].includes(key),
    ),
  ),
)

export type Publication = Schema.Schema.Type<typeof PublicationSchema>

export const BillStageSittingPublicationListSchema = Schema.StructWithRest(
  Schema.Struct({
    publications: Schema.optionalKey(Schema.NullOr(Schema.Array(PublicationSchema))),
    sittingId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['publications', 'sittingId'].includes(key)),
  ),
)

export type BillStageSittingPublicationList = Schema.Schema.Type<
  typeof BillStageSittingPublicationListSchema
>

export const BillStagePublicationListSchema = Schema.StructWithRest(
  Schema.Struct({
    billStageId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    publications: Schema.optionalKey(Schema.NullOr(Schema.Array(PublicationSchema))),
    sittings: Schema.optionalKey(
      Schema.NullOr(Schema.Array(BillStageSittingPublicationListSchema)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['billStageId', 'publications', 'sittings'].includes(key)),
  ),
)

export type BillStagePublicationList = Schema.Schema.Type<typeof BillStagePublicationListSchema>

export const BillStageSittingSearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(BillStageSittingSchema))),
    itemsPerPage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'itemsPerPage', 'totalResults'].includes(key)),
  ),
)

export type BillStageSittingSearchResult = Schema.Schema.Type<
  typeof BillStageSittingSearchResultSchema
>

export const BillSummarySchema = Schema.StructWithRest(
  Schema.Struct({
    billId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    billTypeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    billWithdrawn: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    currentHouse: Schema.optionalKey(HouseSchema),
    currentStage: Schema.optionalKey(StageSummarySchema),
    includedSessionIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    introducedSessionId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    isAct: Schema.optionalKey(Schema.Boolean),
    isDefeated: Schema.optionalKey(Schema.Boolean),
    lastUpdate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    originatingHouse: Schema.optionalKey(HouseSchema),
    shortTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'billId',
        'billTypeId',
        'billWithdrawn',
        'currentHouse',
        'currentStage',
        'includedSessionIds',
        'introducedSessionId',
        'isAct',
        'isDefeated',
        'lastUpdate',
        'originatingHouse',
        'shortTitle',
      ].includes(key),
    ),
  ),
)

export type BillSummary = Schema.Schema.Type<typeof BillSummarySchema>

export const BillSummarySearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(BillSummarySchema))),
    itemsPerPage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'itemsPerPage', 'totalResults'].includes(key)),
  ),
)

export type BillSummarySearchResult = Schema.Schema.Type<typeof BillSummarySearchResultSchema>

export const BillTypeCategorySchema = Schema.Literals(['Public', 'Private', 'Hybrid'])

export type BillTypeCategory = Schema.Schema.Type<typeof BillTypeCategorySchema>

export const BillTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    category: Schema.optionalKey(BillTypeCategorySchema),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['category', 'description', 'id', 'name'].includes(key)),
  ),
)

export type BillType = Schema.Schema.Type<typeof BillTypeSchema>

export const BillTypeSearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(BillTypeSchema))),
    itemsPerPage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'itemsPerPage', 'totalResults'].includes(key)),
  ),
)

export type BillTypeSearchResult = Schema.Schema.Type<typeof BillTypeSearchResultSchema>

export const DecisionSchema = Schema.Literals([
  'All',
  'NoDecision',
  'Withdrawn',
  'Disagreed',
  'NotMoved',
  'Agreed',
])

export type Decision = Schema.Schema.Type<typeof DecisionSchema>

export const NewsArticlesSummarySchema = Schema.StructWithRest(
  Schema.Struct({
    content: Schema.optionalKey(Schema.NullOr(Schema.String)),
    displayDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['content', 'displayDate', 'id', 'title'].includes(key)),
  ),
)

export type NewsArticlesSummary = Schema.Schema.Type<typeof NewsArticlesSummarySchema>

export const NewsArticlesSummarySearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(NewsArticlesSummarySchema))),
    itemsPerPage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'itemsPerPage', 'totalResults'].includes(key)),
  ),
)

export type NewsArticlesSummarySearchResult = Schema.Schema.Type<
  typeof NewsArticlesSummarySearchResultSchema
>

export const OriginatingHouseSchema = Schema.Literals(['All', 'Commons', 'Lords'])

export type OriginatingHouse = Schema.Schema.Type<typeof OriginatingHouseSchema>

export const ProblemDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    detail: Schema.optionalKey(Schema.NullOr(Schema.String)),
    instance: Schema.optionalKey(Schema.NullOr(Schema.String)),
    status: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['detail', 'instance', 'status', 'title', 'type'].includes(key) ||
        Schema.is(Schema.toEncoded(Schema.Unknown))(value),
    ),
  ),
)

export type ProblemDetails = Schema.Schema.Type<typeof ProblemDetailsSchema>

export const PublicationTypeSearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(PublicationTypeSchema))),
    itemsPerPage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'itemsPerPage', 'totalResults'].includes(key)),
  ),
)

export type PublicationTypeSearchResult = Schema.Schema.Type<
  typeof PublicationTypeSearchResultSchema
>

export const StageReferenceSchema = Schema.StructWithRest(
  Schema.Struct({
    house: Schema.optionalKey(HouseSchema),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['house', 'id', 'name'].includes(key)),
  ),
)

export type StageReference = Schema.Schema.Type<typeof StageReferenceSchema>

export const StageReferenceSearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(StageReferenceSchema))),
    itemsPerPage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'itemsPerPage', 'totalResults'].includes(key)),
  ),
)

export type StageReferenceSearchResult = Schema.Schema.Type<typeof StageReferenceSearchResultSchema>

export const StageSummarySearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(StageSummarySchema))),
    itemsPerPage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'itemsPerPage', 'totalResults'].includes(key)),
  ),
)

export type StageSummarySearchResult = Schema.Schema.Type<typeof StageSummarySearchResultSchema>

export const getApiV1BillTypesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Category: Schema.optionalKey(BillTypeCategorySchema),
      Skip: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      Take: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BillTypeSearchResultSchema),
})

export const getApiV1BillsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      SearchTerm: Schema.optionalKey(Schema.String),
      Session: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      CurrentHouse: Schema.optionalKey(HouseSchema),
      OriginatingHouse: Schema.optionalKey(OriginatingHouseSchema),
      MemberId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      DepartmentId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      BillStage: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      BillStagesExcluded: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      IsDefeated: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      IsWithdrawn: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      BillType: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      SortOrder: Schema.optionalKey(BillSortOrderSchema),
      BillIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      Skip: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      Take: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BillSummarySearchResultSchema),
})

export const getApiV1BillsBillIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      billId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(BillSchema),
})

export const getApiV1BillsBillIdNewsArticlesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      billId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Skip: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      Take: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(NewsArticlesSummarySearchResultSchema),
})

export const getApiV1BillsBillIdPublicationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      billId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(BillPublicationListSchema),
})

export const getApiV1BillsBillIdStagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      billId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Skip: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      Take: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(StageSummarySearchResultSchema),
})

export const getApiV1BillsBillIdStagesBillStageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      billId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      billStageId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(BillStageDetailsSchema),
})

export const getApiV1BillsBillIdStagesBillStageIdAmendmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      billId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      billStageId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      SearchTerm: Schema.optionalKey(Schema.String),
      Decision: Schema.optionalKey(DecisionSchema),
      MemberId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      Skip: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      Take: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AmendmentSearchItemSearchResultSchema),
})

export const getApiV1BillsBillIdStagesBillStageIdAmendmentsAmendmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      billId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      billStageId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      amendmentId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(AmendmentDetailSchema),
})

export const getApiV1BillsBillIdStagesStageIdPublicationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      billId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      stageId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(BillStagePublicationListSchema),
})

export const getApiV1PublicationTypesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Skip: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      Take: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicationTypeSearchResultSchema),
})

export const getApiV1PublicationsPublicationIdDocumentsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      publicationId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      documentId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicationDocumentSchema),
})

export const getApiV1PublicationsPublicationIdDocumentsDocumentIdDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      publicationId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      documentId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getApiV1RssBillsIdRssHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getApiV1RssAllbillsRssHandler = defineHandler({})

export const getApiV1RssPrivatebillsRssHandler = defineHandler({})

export const getApiV1RssPublicbillsRssHandler = defineHandler({})

export const getApiV1SittingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      House: Schema.optionalKey(HouseSchema),
      DateFrom: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      DateTo: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      Skip: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      Take: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BillStageSittingSearchResultSchema),
})

export const getApiV1StagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Skip: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      Take: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(StageReferenceSearchResultSchema),
})
