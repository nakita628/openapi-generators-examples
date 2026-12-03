import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const BillSchema = Type.Object(
  {
    congress: Type.Optional(Type.Integer({ examples: [119] })),
    latestAction: Type.Optional(
      Type.Object({
        actionDate: Type.Optional(Type.String({ format: 'date', examples: ['2025-11-21'] })),
        text: Type.Optional(
          Type.String({
            examples: [
              'Read twice and referred to the Committee on Agriculture, Nutrition, and Forestry.',
            ],
          }),
        ),
      }),
    ),
    number: Type.Optional(Type.String({ examples: [3281] })),
    originChamber: Type.Optional(Type.String({ examples: ['Senate'] })),
    originChamberCode: Type.Optional(Type.String({ examples: ['S'] })),
    title: Type.Optional(
      Type.String({ examples: ['A bill to repeal certain provisions relating to nutrition.'] }),
    ),
    type: Type.Optional(Type.String({ examples: ['S'] })),
    updateDate: Type.Optional(Type.String({ format: 'date', examples: ['2025-11-21'] })),
    updateDateIncludingText: Type.Optional(
      Type.String({ format: 'date', examples: ['2025-11-21'] }),
    ),
    url: Type.Optional(
      Type.String({ examples: ['http://api.congress.gov/v3/bill/119/s/3281?format=xml'] }),
    ),
  },
  { ref: 'Bill' },
)

export type Bill = Static<typeof BillSchema>

export const LawsSchema = Type.Object(
  {
    number: Type.Optional(Type.String({ examples: ['117-108'] })),
    type: Type.Optional(Type.String({ examples: ['Public Law'] })),
  },
  { ref: 'laws' },
)

export type Laws = Static<typeof LawsSchema>

export const LawSchema = Type.Object(
  {
    congress: Type.Optional(Type.Integer({ examples: [119] })),
    latestAction: Type.Optional(
      Type.Object({
        actionDate: Type.Optional(Type.String({ format: 'date', examples: ['2025-11-21'] })),
        text: Type.Optional(Type.String({ examples: ['Became Public Law No: 119-37.'] })),
      }),
    ),
    laws: Type.Optional(Type.Array(LawsSchema)),
    number: Type.Optional(Type.String({ examples: ['2808'] })),
    originChamber: Type.Optional(Type.String({ examples: ['House'] })),
    originChamberCode: Type.Optional(Type.String({ examples: ['H'] })),
    title: Type.Optional(Type.String({ examples: ['Homebuyers Privacy Protection Act'] })),
    type: Type.Optional(Type.String({ examples: ['HR'] })),
    updateDate: Type.Optional(Type.String({ format: 'date', examples: ['2025-11-21'] })),
    updateDateIncludingText: Type.Optional(
      Type.String({ format: 'date', examples: ['2025-11-21'] }),
    ),
    url: Type.Optional(
      Type.String({ examples: ['https://api.congress.gov/v3/bill/119/hr/2808?format=json'] }),
    ),
  },
  { ref: 'Law' },
)

export type Law = Static<typeof LawSchema>

export const CboCostSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        examples: [
          'As ordered reported by the House Committee on Oversight and Accountability on September 20, 2023\n',
        ],
      }),
    ),
    pubDate: Type.Optional(Type.String({ format: 'date', examples: ['2023-10-10T19:58:00Z'] })),
    title: Type.Optional(
      Type.String({
        examples: ['H.R. 4984, D.C. Robert F. Kennedy Memorial Stadium Campus Revitalization Act'],
      }),
    ),
    url: Type.Optional(Type.String({ examples: ['https://www.cbo.gov/publication/59651'] })),
  },
  { ref: 'cboCost' },
)

export type CboCost = Static<typeof CboCostSchema>

export const CommitteeReportSchema = Type.Object(
  {
    citation: Type.Optional(Type.String({ examples: ['H. Rept. 118-400'] })),
    url: Type.Optional(
      Type.String({
        examples: ['https://api.congress.gov/v3/committee-report/118/HRPT/400?format=json'],
      }),
    ),
  },
  { ref: 'committeeReport' },
)

export type CommitteeReport = Static<typeof CommitteeReportSchema>

export const SponsorSchema = Type.Object(
  {
    bioguideId: Type.Optional(Type.String({ examples: ['G000555'] })),
    firstName: Type.Optional(Type.String({ examples: ['Bill'] })),
    lastName: Type.Optional(Type.String({ examples: ['Washington'] })),
    fullName: Type.Optional(Type.String({ examples: ['Senator Bill Washington [I-NY]'] })),
    isByRequest: Type.Optional(Type.String({ examples: ['N'] })),
    middleName: Type.Optional(Type.String({ examples: ['J.'] })),
    party: Type.Optional(Type.String({ examples: ['I'] })),
    state: Type.Optional(Type.String({ examples: ['VA'] })),
    url: Type.Optional(
      Type.String({ examples: ['https://api.congress.gov/v3/member/G000555?format=json'] }),
    ),
  },
  { ref: 'Sponsor' },
)

export type Sponsor = Static<typeof SponsorSchema>

export const LawNumberSchema = Type.Object(
  {
    actions: Type.Optional(
      Type.Object({
        count: Type.Optional(Type.Integer({ examples: [1] })),
        url: Type.Optional(
          Type.String({
            examples: ['https://api.congress.gov/v3/law/118/hr/4984/actions?format=json'],
          }),
        ),
      }),
    ),
    cboCostEstimates: Type.Optional(Type.Array(CboCostSchema)),
    committeeReports: Type.Optional(Type.Array(CommitteeReportSchema)),
    committees: Type.Optional(
      Type.Object({
        count: Type.Optional(Type.Integer({ examples: [1] })),
        url: Type.Optional(
          Type.String({
            examples: ['https://api.congress.gov/v3/law/118/hr/4984/committees?format=json'],
          }),
        ),
      }),
    ),
    congress: Type.Optional(Type.Integer({ examples: [118] })),
    constitutionalAuthorityStatementText: Type.Optional(
      Type.String({
        examples: [
          '<pre>\n[Congressional Record Volume 169, Number 130 (Thursday, July 27, 2023)]\n[House]\n[Pages H4143-H4144]\nFrom the Congressional Record Online through the Government Publishing Office [<a href="https://www.gpo.gov">www.gpo.gov</a>]\nBy Mr. COMER:\nH.R. 4984.\nCongress has the power to enact this legislation pursuant\nto the following:\nArticle I, Section 8, Clause 17 of the U.S. Constitution,\nin that the legislation ``to exercise exclusive Legislation\nin all Cases\n[[Page H4144]]\nwhatsoever, over such District (not exceeding ten Miles\nsquare) as may, by Cession of particular States, and the\nAcceptance of Congress, become the Seat of the Government of\nthe United States, and to exercise like Authority over all\nPlaces purchased by the Consent of the Legislature of the\nState in which the Same shall be, for the Erection of Forts,\nMagazines, Arsenals, dock-Yards, and other needful\nBuildings.\'\'\nThe single subject of this legislation is:\nTo transfer administrative jurisdiction of the District of\nColumbia RFK Memorial Stadium campus from the Secretary of\nthe Interior to the Administrator of General Services and\nauthorize a new lease with D.C. for redevelopment.\n</pre>',
        ],
      }),
    ),
    cosponsors: Type.Optional(
      Type.Object({
        count: Type.Optional(Type.Integer({ examples: [21] })),
        url: Type.Optional(
          Type.String({
            examples: ['https://api.congress.gov/v3/law/118/hr/4984/cosponsors?format=json'],
          }),
        ),
      }),
    ),
    introducedDate: Type.Optional(Type.String({ format: 'date', examples: ['2023-07-27'] })),
    latestAction: Type.Optional(
      Type.Object({
        actionDate: Type.Optional(Type.String({ format: 'date', examples: ['2025-01-06'] })),
        text: Type.Optional(Type.String({ examples: ['Became Public Law No: 118-274.'] })),
      }),
    ),
    laws: Type.Optional(Type.Array(LawsSchema)),
    number: Type.Optional(Type.String({ examples: ['4984'] })),
    originChamber: Type.Optional(Type.String({ examples: ['House'] })),
    originChamberCode: Type.Optional(Type.String({ examples: ['H'] })),
    policyArea: Type.Optional(
      Type.Object({
        name: Type.Optional(Type.String({ examples: ['Government Operations and Politics'] })),
      }),
    ),
    sponsors: Type.Optional(Type.Array(SponsorSchema)),
    subjects: Type.Optional(
      Type.Object({
        count: Type.Optional(Type.Integer({ examples: [11] })),
        url: Type.Optional(
          Type.String({
            examples: ['https://api.congress.gov/v3/bill/118/hr/4984/subjects?format=json'],
          }),
        ),
      }),
    ),
    summaries: Type.Optional(
      Type.Object({
        count: Type.Optional(Type.Integer({ examples: [5] })),
        url: Type.Optional(
          Type.String({
            examples: ['https://api.congress.gov/v3/bill/118/hr/4984/summaries?format=json'],
          }),
        ),
      }),
    ),
    textVersions: Type.Optional(
      Type.Object({
        count: Type.Optional(Type.Integer({ examples: [6] })),
        url: Type.Optional(
          Type.String({
            examples: ['https://api.congress.gov/v3/bill/118/hr/4984/textversions?format=json'],
          }),
        ),
      }),
    ),
    title: Type.Optional(
      Type.String({
        examples: ['D.C. Robert F. Kennedy Memorial Stadium Campus Revitalization Act'],
      }),
    ),
    titles: Type.Optional(
      Type.Object({
        count: Type.Optional(Type.Integer({ examples: [9] })),
        url: Type.Optional(
          Type.String({
            examples: ['https://api.congress.gov/v3/bill/118/hr/4984/titles?format=json'],
          }),
        ),
      }),
    ),
    type: Type.Optional(Type.String({ examples: ['HR'] })),
    updateDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2025-05-27T14:16:54Z'] }),
    ),
    updateDateIncludingText: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2025-05-27T14:16:54Z'] }),
    ),
  },
  { ref: 'LawNumber' },
)

export type LawNumber = Static<typeof LawNumberSchema>

export const BillDetailSchema = Type.Object(
  {
    actions: Type.Optional(
      Type.Object({
        count: Type.Optional(Type.Integer({ examples: [1] })),
        url: Type.Optional(
          Type.String({
            examples: ['https://api.congress.gov/v3/bill/117/s/1234/actions?format=json'],
          }),
        ),
      }),
    ),
    committees: Type.Optional(
      Type.Object({
        count: Type.Optional(Type.Integer({ examples: [1] })),
        url: Type.Optional(
          Type.String({
            examples: ['https://api.congress.gov/v3/bill/117/s/1234/committees?format=json'],
          }),
        ),
      }),
    ),
    congress: Type.Optional(Type.Integer({ examples: [117] })),
    introducedDate: Type.Optional(Type.String({ format: 'date', examples: ['2019-01-01'] })),
    latestAction: Type.Optional(
      Type.Object({
        actionDate: Type.Optional(Type.String({ format: 'date', examples: ['2019-01-01'] })),
        text: Type.Optional(Type.String()),
      }),
    ),
    legislationUrl: Type.Optional(
      Type.String({ examples: ['https://www.congress.gov/bill/117th-congress/senate-bill/1234'] }),
    ),
    number: Type.Optional(Type.String({ examples: [1234] })),
    originChamber: Type.Optional(Type.String({ examples: ['Senate'] })),
    originChamberCode: Type.Optional(Type.String({ examples: ['S'] })),
    policyArea: Type.Optional(
      Type.Object({ name: Type.Optional(Type.String({ examples: ['Health'] })) }),
    ),
    relatedBills: Type.Optional(
      Type.String({
        examples: ['https://api.congress.gov/v3/bill/117/s/1234/relatedbills?format=json'],
      }),
    ),
    sponsors: Type.Optional(Type.Array(SponsorSchema)),
  },
  { ref: 'BillDetail' },
)

export type BillDetail = Static<typeof BillDetailSchema>

export const ActionsSchema = Type.Object(
  {
    actionCode: Type.Optional(Type.String({ examples: ['36000'] })),
    actionDate: Type.Optional(Type.String({ format: 'date', examples: ['2019-01-01'] })),
    sourceSystem: Type.Optional(
      Type.Object({
        code: Type.Optional(Type.Integer({ examples: [1] })),
        name: Type.Optional(Type.String({ examples: ['Library of Congress'] })),
      }),
    ),
    text: Type.Optional(Type.String({ examples: ['Became Public Law No: 117-108.'] })),
    type: Type.Optional(Type.String({ examples: ['BecameLaw'] })),
  },
  { ref: 'Actions' },
)

export type Actions = Static<typeof ActionsSchema>

export const AmendmentsSchema = Type.Object(
  {
    congress: Type.Optional(Type.Integer({ examples: [117] })),
    description: Type.Optional(
      Type.String({
        examples: [
          'Pursuant to the provisions of H. Res. 912, the amendment in the nature of a substitute consisting of the text of Rules Committee Print 117-32 is considered as adopted.',
        ],
      }),
    ),
    latestAction: Type.Optional(
      Type.Object({
        actionDate: Type.Optional(Type.String({ format: 'date', examples: ['2019-01-01'] })),
        text: Type.Optional(
          Type.String({
            examples: [
              'On agreeing to the Maloney, Carolyn B. amendment (A002) Agreed to by voice vote. ',
            ],
          }),
        ),
      }),
    ),
    number: Type.Optional(Type.String({ examples: ['173'] })),
    type: Type.Optional(Type.String({ examples: ['HAMDT'] })),
    updateDate: Type.Optional(Type.String({ format: 'date', examples: ['2022-02-18T16:38:41Z'] })),
    url: Type.Optional(
      Type.String({
        examples: ['https://api.congress.gov/v3/amendment/117/hamdt/173?format=json'],
      }),
    ),
  },
  { ref: 'Amendments' },
)

export type Amendments = Static<typeof AmendmentsSchema>

export const ActivitySchema = Type.Object(
  {
    date: Type.Optional(Type.String({ format: 'date', examples: ['2019-01-01'] })),
    name: Type.Optional(Type.String({ examples: ['Reported By'] })),
  },
  { ref: 'Activity' },
)

export type Activity = Static<typeof ActivitySchema>

export const CommitteeSchema = Type.Object(
  {
    activities: Type.Optional(Type.Array(ActivitySchema)),
    chamber: Type.Optional(Type.String({ examples: ['House'] })),
    name: Type.Optional(Type.String({ examples: ['House Committee on the Judiciary'] })),
    systemCode: Type.Optional(Type.String({ examples: ['hsgo00'] })),
    type: Type.Optional(Type.String({ examples: ['Standing'] })),
    url: Type.Optional(
      Type.String({ examples: ['https://api.congress.gov/v3/committee/house/hsgo00?format=json'] }),
    ),
  },
  { ref: 'Committee' },
)

export type Committee = Static<typeof CommitteeSchema>

export const CoSponsorSchema = Type.Object(
  {
    bioguidId: Type.Optional(Type.String({ examples: ['F000450'] })),
    district: Type.Optional(Type.Integer({ examples: [5] })),
    firstName: Type.Optional(Type.String({ examples: ['Virginia'] })),
    fullName: Type.Optional(Type.String({ examples: ['Rep. Foxx, Virginia [R-NC-5]'] })),
    isOriginalCosponsor: Type.Optional(Type.Boolean({ examples: [true] })),
    lastName: Type.Optional(Type.String({ examples: ['Foxx'] })),
    party: Type.Optional(Type.String({ examples: ['R'] })),
    sponsorshipDate: Type.Optional(Type.String({ format: 'date', examples: ['2021-05-11'] })),
    state: Type.Optional(Type.String({ examples: ['NC'] })),
    url: Type.Optional(
      Type.String({ examples: ['https://api.congress.gov/v3/member/F000450?format=json'] }),
    ),
  },
  { ref: 'CoSponsor' },
)

export type CoSponsor = Static<typeof CoSponsorSchema>

export const RelationshipDetailsSchema = Type.Object(
  {
    identifiedBy: Type.Optional(Type.String({ examples: ['CRS'] })),
    type: Type.Optional(Type.String({ examples: ['Related Bill'] })),
  },
  { ref: 'relationshipDetails' },
)

export type RelationshipDetails = Static<typeof RelationshipDetailsSchema>

export const RelatedBillsSchema = Type.Object(
  {
    congress: Type.Optional(Type.Integer({ examples: [117] })),
    lastestAction: Type.Optional(
      Type.Object({
        actionDate: Type.Optional(Type.String({ format: 'date', examples: ['2019-01-01'] })),
        text: Type.Optional(
          Type.String({
            examples: [
              'On agreeing to the Maloney, Carolyn B. amendment (A002) Agreed to by voice vote. ',
            ],
          }),
        ),
      }),
    ),
    number: Type.Optional(Type.Integer({ examples: [1720] })),
    relationshipDetails: Type.Optional(Type.Array(RelationshipDetailsSchema)),
  },
  { ref: 'RelatedBills' },
)

export type RelatedBills = Static<typeof RelatedBillsSchema>

export const LegislativeSubjectsSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ examples: ['Congressional oversight'] })),
    updateDate: Type.Optional(Type.String({ format: 'date', examples: ['2022-02-18T16:38:41Z'] })),
  },
  { ref: 'legislativeSubjects' },
)

export type LegislativeSubjects = Static<typeof LegislativeSubjectsSchema>

export const PolicyAreaSchema = Type.Object(
  { name: Type.Optional(Type.String({ examples: ['Government Operations and Politics'] })) },
  { ref: 'policyArea' },
)

export type PolicyArea = Static<typeof PolicyAreaSchema>

export const SubjectsSchema = Type.Object(
  {
    legislativeSubjects: Type.Optional(Type.Array(LegislativeSubjectsSchema)),
    policyArea: Type.Optional(PolicyAreaSchema),
  },
  { ref: 'Subjects' },
)

export type Subjects = Static<typeof SubjectsSchema>

export const BillSummariesArraySchema = Type.Object(
  {
    actionDate: Type.Optional(Type.String({ format: 'date', examples: ['2022-02-18T16:38:41Z'] })),
    actionDesc: Type.Optional(Type.String({ examples: ['Passed Senate'] })),
    text: Type.Optional(
      Type.String({
        examples: [
          '<p><strong>COVID-19 Medical Production Act</strong></p> <p>This bill provides additional funding for FY2021 to acquire medical supplies, vaccines, and other equipment to combat COVID-19 (i.e., coronavirus disease 2019) using authorities under the Defense Production Act of 1950. That act confers on the President a broad set of authorities to influence domestic industry to provide essential materials and goods for the national defense.</p> <p>This funding is available through FY2025. Beginning in FY2023, it may be used to meet public health needs to address any pathogen determined by the President to have the potential to create a public health emergency.</p>',
        ],
      }),
    ),
    updateDate: Type.Optional(Type.String({ format: 'date', examples: ['2022-02-18T16:38:41Z'] })),
    versionCode: Type.Optional(Type.String({ examples: ['173'] })),
  },
  { ref: 'billSummariesArray' },
)

export type BillSummariesArray = Static<typeof BillSummariesArraySchema>

export const BillSummariesSchema = Type.Array(BillSummariesArraySchema, { ref: 'BillSummaries' })

export type BillSummaries = Static<typeof BillSummariesSchema>

export const FormatsSchema = Type.Object(
  {
    type: Type.Optional(Type.String({ examples: ['Formatted Text'] })),
    url: Type.Optional(
      Type.String({
        examples: ['https://www.congress.gov/117/bills/hr3076/BILLS-117hr3076enr.htm'],
      }),
    ),
  },
  { ref: 'formats' },
)

export type Formats = Static<typeof FormatsSchema>

export const TextVersionsSchema = Type.Object(
  {
    date: Type.Optional(Type.String({ format: 'date', examples: ['2022-02-18T16:38:41Z'] })),
    formats: Type.Optional(Type.Array(FormatsSchema)),
    type: Type.Optional(Type.String({ examples: ['Enrolled Bill'] })),
  },
  { ref: 'textVersions' },
)

export type TextVersions = Static<typeof TextVersionsSchema>

export const TextSchema = Type.Array(TextVersionsSchema, { ref: 'Text' })

export type Text = Static<typeof TextSchema>

export const TitlesArraySchema = Type.Object(
  {
    title: Type.Optional(
      Type.String({
        examples: [
          'A bill to amend the Health and Human Services Act of 1968 to provide for the establishment of a national health care system.',
        ],
      }),
    ),
    updateDate: Type.Optional(Type.String({ format: 'date', examples: ['2022-02-18T16:38:41Z'] })),
    titleType: Type.Optional(Type.String({ examples: ['Display Title'] })),
    titleTypeCode: Type.Optional(Type.Integer({ examples: [45] })),
    billTextVersionCode: Type.Optional(Type.String({ examples: ['RH'] })),
    billTextVersionName: Type.Optional(Type.String({ examples: ['Reported in House'] })),
  },
  { ref: 'titlesArray' },
)

export type TitlesArray = Static<typeof TitlesArraySchema>

export const TitlesSchema = Type.Array(TitlesArraySchema, { ref: 'Titles' })

export type Titles = Static<typeof TitlesSchema>

export const AmendmentSchema = Type.Object(
  {
    congress: Type.Optional(Type.Integer({ examples: [117] })),
    description: Type.Optional(
      Type.String({
        examples: ['Amendment changes the effective date of the bill to the date of enactment.'],
      }),
    ),
    latestAction: Type.Optional(
      Type.Object({
        actionDate: Type.Optional(Type.String({ format: 'date', examples: ['2021-08-08'] })),
        actionTime: Type.Optional(Type.String({ format: 'time', examples: ['12:00:00'] })),
        text: Type.Optional(
          Type.String({
            examples: [
              'Amendment SA 2137 agreed to in Senate by Yea-Nay Vote. 69 - 28. Record Vote Number: 312.',
            ],
          }),
        ),
      }),
    ),
    number: Type.Optional(Type.String({ examples: ['2137'] })),
    purpose: Type.Optional(Type.String({ examples: ['In the nature of a substitute.'] })),
    type: Type.Optional(Type.String()),
    updateDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2021-08-08T12:00:00Z'] }),
    ),
    url: Type.Optional(
      Type.String({
        examples: ['https://api.congress.gov/v3/amendment/117/samdt/2137?format=json'],
      }),
    ),
  },
  { ref: 'Amendment' },
)

export type Amendment = Static<typeof AmendmentSchema>

export const AmendedBillSchema = Type.Object(
  {
    congress: Type.Optional(Type.Integer({ examples: [117] })),
    number: Type.Optional(Type.String({ examples: ['5'] })),
    originChamber: Type.Optional(Type.String({ examples: ['Senate'] })),
    originChamberCode: Type.Optional(Type.String({ examples: ['S'] })),
    title: Type.Optional(
      Type.String({
        examples: [
          'A concurrent resolution setting forth the congressional budget for the United States Government for fiscal year 2021 and setting forth the appropriate budgetary levels for fiscal years 2022 through 2030.',
        ],
      }),
    ),
    type: Type.Optional(Type.String({ examples: ['SCONRES'] })),
    updateDateIncludingText: Type.Optional(
      Type.String({ format: 'date', examples: ['2025-04-07'] }),
    ),
    url: Type.Optional(
      Type.String({ examples: ['https://api.congress.gov/v3/bill/117/sconres/5?format=json'] }),
    ),
  },
  { ref: 'amendedBill' },
)

export type AmendedBill = Static<typeof AmendedBillSchema>

export const TextVersionSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ examples: [1] })),
    url: Type.Optional(
      Type.String({
        examples: ['https://api.congress.gov/v3/amendment/117/samdt/4/text?format=json'],
      }),
    ),
  },
  { ref: 'textVersion' },
)

export type TextVersion = Static<typeof TextVersionSchema>

export const AmendmentNumberSchema = Type.Object(
  {
    actions: Type.Optional(
      Type.Object({
        count: Type.Optional(Type.Integer({ examples: [1] })),
        url: Type.Optional(
          Type.String({
            examples: ['https://api.congress.gov/v3/amendment/117/samdt/4/actions?format=json'],
          }),
        ),
      }),
    ),
    amendedBill: Type.Optional(AmendedBillSchema),
    chamber: Type.Optional(Type.String()),
    congress: Type.Optional(Type.Integer({ examples: [117] })),
    number: Type.Optional(Type.String({ examples: ['2137'] })),
    sponsors: Type.Optional(Type.Array(SponsorSchema)),
    submittedDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2021-02-02T05:00:00Z'] }),
    ),
    textVersions: Type.Optional(TextVersionSchema),
    type: Type.Optional(Type.String()),
    updateDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2021-08-08T12:00:00Z'] }),
    ),
  },
  { ref: 'AmendmentNumber' },
)

export type AmendmentNumber = Static<typeof AmendmentNumberSchema>

export const RecordedVoteSchema = Type.Object(
  {
    chamber: Type.Optional(Type.String({ examples: ['Senate'] })),
    congress: Type.Optional(Type.Integer({ examples: [117] })),
    date: Type.Optional(Type.String({ format: 'date-time', examples: ['2021-08-08T12:00:00Z'] })),
    rollNumber: Type.Optional(Type.Integer({ examples: [312] })),
    sessionNumber: Type.Optional(Type.Integer({ examples: [1] })),
    url: Type.Optional(
      Type.String({
        examples: [
          'https://www.senate.gov/legislative/LIS/roll_call_votes/vote1171/vote_117_1_00312.xml',
        ],
      }),
    ),
  },
  { ref: 'recordedVote' },
)

export type RecordedVote = Static<typeof RecordedVoteSchema>

export const SourceSystemSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer({ examples: [0] })),
    name: Type.Optional(Type.String({ examples: ['Senate'] })),
  },
  { ref: 'sourceSystem' },
)

export type SourceSystem = Static<typeof SourceSystemSchema>

export const AmendmentActionsSchema = Type.Object(
  {
    actionDate: Type.Optional(Type.String({ format: 'date', examples: ['2021-08-08'] })),
    recordedVotes: Type.Optional(Type.Array(RecordedVoteSchema)),
    sourceSystem: Type.Optional(SourceSystemSchema),
    text: Type.Optional(
      Type.String({
        examples: [
          'Amendment SA 2137 agreed to in Senate by Yea-Nay Vote. 69 - 28. Record Vote Number: 312.',
        ],
      }),
    ),
    type: Type.Optional(Type.String({ examples: ['Floor'] })),
  },
  { ref: 'amendmentActions' },
)

export type AmendmentActions = Static<typeof AmendmentActionsSchema>

export const AmendmentActions2Schema = Type.Array(AmendmentActionsSchema, {
  ref: 'AmendmentActions',
})

export type AmendmentActions2 = Static<typeof AmendmentActions2Schema>

export const AmendmentCosponsorsSchema = Type.Array(CoSponsorSchema, { ref: 'AmendmentCosponsors' })

export type AmendmentCosponsors = Static<typeof AmendmentCosponsorsSchema>

export const AmendmentAmendmentsSchema = Type.Array(AmendmentSchema, { ref: 'AmendmentAmendments' })

export type AmendmentAmendments = Static<typeof AmendmentAmendmentsSchema>

export const AmendmentTextSchema = Type.Array(TextVersionsSchema, { ref: 'AmendmentText' })

export type AmendmentText = Static<typeof AmendmentTextSchema>

export const SummaryBillSchema = Type.Object(
  {
    congress: Type.Optional(Type.Integer({ examples: [117] })),
    number: Type.Optional(Type.String({ examples: [1234] })),
    originChamber: Type.Optional(Type.String({ examples: ['Senate'] })),
    originChamberCode: Type.Optional(Type.String({ examples: ['S'] })),
    title: Type.Optional(Type.String({ examples: ['Pay Our Capitol Police Act'] })),
    type: Type.Optional(Type.String({ examples: ['HR'] })),
    updateDateIncludingText: Type.Optional(
      Type.String({ format: 'date', examples: ['2021-08-08'] }),
    ),
    url: Type.Optional(
      Type.String({ examples: ['https://api.congress.gov/v3/bill/117/hr/1234?format=json'] }),
    ),
  },
  { ref: 'summaryBill' },
)

export type SummaryBill = Static<typeof SummaryBillSchema>

export const SummariesArraySchema = Type.Object(
  {
    actionDate: Type.Optional(Type.String({ format: 'date', examples: ['2022-02-18T16:38:41Z'] })),
    actionDesc: Type.Optional(Type.String({ examples: ['Passed Senate'] })),
    bill: Type.Optional(SummaryBillSchema),
    currentChamber: Type.Optional(Type.String({ examples: ['Senate'] })),
    currentChamberCode: Type.Optional(Type.String({ examples: ['S'] })),
    lastSummaryUpdateDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2022-02-18T16:38:41Z'] }),
    ),
    text: Type.Optional(
      Type.String({
        examples: [
          '<p><strong>COVID-19 Medical Production Act</strong></p> <p>This bill provides additional funding for FY2021 to acquire medical supplies, vaccines, and other equipment to combat COVID-19 (i.e., coronavirus disease 2019) using authorities under the Defense Production Act of 1950. That act confers on the President a broad set of authorities to influence domestic industry to provide essential materials and goods for the national defense.</p> <p>This funding is available through FY2025. Beginning in FY2023, it may be used to meet public health needs to address any pathogen determined by the President to have the potential to create a public health emergency.</p>',
        ],
      }),
    ),
    updateDate: Type.Optional(Type.String({ format: 'date', examples: ['2022-02-18T16:38:41Z'] })),
    versionCode: Type.Optional(Type.String({ examples: ['173'] })),
  },
  { ref: 'summariesArray' },
)

export type SummariesArray = Static<typeof SummariesArraySchema>

export const SummariesSchema = Type.Array(SummariesArraySchema, { ref: 'Summaries' })

export type Summaries = Static<typeof SummariesSchema>

export const SessionsSchema = Type.Object(
  {
    chamber: Type.Optional(Type.String({ examples: ['House of Representatives'] })),
    number: Type.Optional(Type.Integer({ examples: [1] })),
    startDate: Type.Optional(Type.String({ format: 'date', examples: ['2019-01-01'] })),
    endDate: Type.Optional(Type.String({ format: 'date', examples: ['2020-01-01'] })),
  },
  { ref: 'Sessions' },
)

export type Sessions = Static<typeof SessionsSchema>

export const CongressSchema = Type.Object(
  {
    endYear: Type.Optional(Type.String({ examples: ['2022'] })),
    name: Type.Optional(Type.String({ examples: ['117th Congress'] })),
    sessions: Type.Optional(Type.Array(SessionsSchema)),
    startYear: Type.Optional(Type.String({ examples: ['2021'] })),
  },
  { ref: 'Congress' },
)

export type Congress = Static<typeof CongressSchema>

export const CongressesSchema = Type.Array(CongressSchema, { ref: 'Congresses' })

export type Congresses = Static<typeof CongressesSchema>

export const MemberTermsSchema = Type.Object(
  {
    chamber: Type.Optional(Type.String({ examples: ['House of Representatives'] })),
    startYear: Type.Optional(Type.Integer({ examples: [1991] })),
  },
  { ref: 'memberTerms' },
)

export type MemberTerms = Static<typeof MemberTermsSchema>

export const MembersSchema = Type.Object(
  {
    bioguideId: Type.Optional(Type.String({ examples: ['N000147'] })),
    depiction: Type.Optional(
      Type.Object({
        attribution: Type.Optional(
          Type.String({ examples: ['Congressional Pictorial Directory'] }),
        ),
        imageUrl: Type.Optional(
          Type.String({
            examples: ['https://www.congress.gov/img/member/116_dg_dc_norton_eleanor_200.jpg'],
          }),
        ),
      }),
    ),
    name: Type.Optional(Type.String({ examples: ['Norton, Eleanor Holmes'] })),
    partyName: Type.Optional(Type.String({ examples: ['Democratic'] })),
    state: Type.Optional(Type.String({ examples: ['District of Columbia'] })),
    terms: Type.Optional(Type.Object({ item: Type.Optional(Type.Array(MemberTermsSchema)) })),
    updateDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2025-11-12T08:45:43Z'] }),
    ),
    url: Type.Optional(
      Type.String({ examples: ['https://api.congress.gov/v3/member/N000147?format=json'] }),
    ),
  },
  { ref: 'Members' },
)

export type Members = Static<typeof MembersSchema>

export const LeadershipSchema = Type.Object(
  {
    congress: Type.Optional(Type.Integer({ examples: [113] })),
    type: Type.Optional(Type.String({ examples: ['President Pro Tempore'] })),
  },
  { ref: 'leadership' },
)

export type Leadership = Static<typeof LeadershipSchema>

export const PartyHistorySchema = Type.Object(
  {
    partyAbbreviation: Type.Optional(Type.String({ examples: ['D'] })),
    partyName: Type.Optional(Type.String({ examples: ['Democrat'] })),
    startYear: Type.Optional(Type.Integer({ examples: [1975] })),
  },
  { ref: 'partyHistory' },
)

export type PartyHistory = Static<typeof PartyHistorySchema>

export const MemberDetailTermsSchema = Type.Object(
  {
    chamber: Type.Optional(Type.String({ examples: ['Senate'] })),
    congress: Type.Optional(Type.Integer({ examples: [116] })),
    endYear: Type.Optional(Type.Integer({ examples: [2021] })),
    memberType: Type.Optional(Type.String({ examples: ['Senator'] })),
    startYear: Type.Optional(Type.Integer({ examples: [2019] })),
    stateCode: Type.Optional(Type.String({ examples: ['VT'] })),
    stateName: Type.Optional(Type.String({ examples: ['Vermont'] })),
  },
  { ref: 'memberDetailTerms' },
)

export type MemberDetailTerms = Static<typeof MemberDetailTermsSchema>

export const MemberSchema = Type.Object(
  {
    bioguideId: Type.Optional(Type.String({ examples: ['L000174'] })),
    birthYear: Type.Optional(Type.String({ examples: ['1940'] })),
    cosponsoredLegislation: Type.Optional(
      Type.Object({
        count: Type.Optional(Type.Integer({ examples: [1] })),
        url: Type.Optional(
          Type.String({
            examples: ['https://api.congress.gov/v3/member/L000174/cosponsored-legislation"'],
          }),
        ),
      }),
    ),
    depiction: Type.Optional(
      Type.Object({
        attribution: Type.Optional(
          Type.String({
            examples: [
              '<a href="\\&quot;https://www.senate.gov/artandhistory/history/common/generic/Photo_Collection_of_the_Senate_Historical_Office.htm\\&quot;">Courtesy U.S. Senate Historical Office</a>',
            ],
          }),
        ),
        imageUrl: Type.Optional(
          Type.String({ examples: ['https://www.congress.gov/img/member/l000174_200.jpg'] }),
        ),
      }),
    ),
    directOrderName: Type.Optional(Type.String({ examples: ['Patrick J. Leahy'] })),
    firstName: Type.Optional(Type.String({ examples: ['Patrick'] })),
    honorificName: Type.Optional(Type.String({ examples: ['Mr.'] })),
    invertedOrderName: Type.Optional(Type.String({ examples: ['Leahy, Patrick J.'] })),
    lastname: Type.Optional(Type.String({ examples: ['Leahy'] })),
    leadership: Type.Optional(Type.Array(LeadershipSchema)),
    partyHistory: Type.Optional(Type.Array(PartyHistorySchema)),
    sponsoredLegislation: Type.Optional(
      Type.Object({
        count: Type.Optional(Type.Integer({ examples: [1768] })),
        url: Type.Optional(
          Type.String({
            examples: ['https://api.congress.gov/v3/member/L000174/sponsored-legislation'],
          }),
        ),
      }),
    ),
    state: Type.Optional(Type.String({ examples: ['Vermont'] })),
    terms: Type.Optional(Type.Array(MemberDetailTermsSchema)),
    updateDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2022-11-07T13:42:19Z'] }),
    ),
  },
  { ref: 'Member' },
)

export type Member = Static<typeof MemberSchema>

export const LatestActionSchema = Type.Object(
  {
    actionDate: Type.Optional(Type.String({ format: 'date', examples: ['2022-06-16'] })),
    text: Type.Optional(
      Type.String({ examples: ['Read twice and referred to the Committee on the Judiciary.'] }),
    ),
  },
  { ref: 'latestAction' },
)

export type LatestAction = Static<typeof LatestActionSchema>

export const SponsoredLegislationSchema = Type.Object(
  {
    congress: Type.Optional(Type.Integer({ examples: [117] })),
    introducedDate: Type.Optional(Type.String({ format: 'date', examples: ['2022-06-16'] })),
    latestAction: Type.Optional(LatestActionSchema),
    number: Type.Optional(Type.String({ examples: ['4417'] })),
    policyArea: Type.Optional(PolicyAreaSchema),
    title: Type.Optional(
      Type.String({ examples: ['Patent Trial and Appeal Board Reform Act of 2022'] }),
    ),
    type: Type.Optional(Type.String({ examples: ['S'] })),
    url: Type.Optional(
      Type.String({ examples: ['https://api.congress.gov/v3/bill/117/s/4417?format=json'] }),
    ),
  },
  { ref: 'sponsoredLegislation' },
)

export type SponsoredLegislation = Static<typeof SponsoredLegislationSchema>

export const MemberSponsoredLegislationSchema = Type.Array(SponsoredLegislationSchema, {
  ref: 'MemberSponsoredLegislation',
})

export type MemberSponsoredLegislation = Static<typeof MemberSponsoredLegislationSchema>

export const HouseVoteSchema = Type.Object(
  {
    congress: Type.Optional(Type.Integer({ examples: [119] })),
    identifier: Type.Optional(Type.Integer({ examples: [1191202517] })),
    legislationNumber: Type.Optional(Type.String({ examples: ['30'] })),
    legislationType: Type.Optional(Type.String({ examples: ['HR'] })),
    legislationUrl: Type.Optional(
      Type.String({ examples: ['https://congress.gov/bill/119/house-bill/30'] }),
    ),
    result: Type.Optional(Type.String({ examples: ['Passed'] })),
    rollCallNumber: Type.Optional(Type.Integer({ examples: [17] })),
    sessionNumber: Type.Optional(Type.Integer({ examples: [1] })),
    sourceDataURL: Type.Optional(
      Type.String({ examples: ['https://clerk.house.gov/evs/2025/roll017.xml'] }),
    ),
    startDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2025-01-16T11:00:00-05:00'] }),
    ),
    updateDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2025-04-18T08:44:47-04:00'] }),
    ),
    url: Type.Optional(
      Type.String({ examples: ['https://api.congress.gov/v3/house-vote/119/1/17'] }),
    ),
    voteType: Type.Optional(Type.String({ examples: ['Yea-and-Nay'] })),
  },
  { ref: 'HouseVote' },
)

export type HouseVote = Static<typeof HouseVoteSchema>

export const HouseVoteNumberBaseSchema = Type.Object(
  {
    congress: Type.Optional(Type.Integer({ examples: [119] })),
    identifier: Type.Optional(Type.Integer({ examples: [1191202517] })),
    legislationNumber: Type.Optional(Type.String({ examples: ['30'] })),
    legislationType: Type.Optional(Type.String({ examples: ['HR'] })),
    legislationUrl: Type.Optional(
      Type.String({ examples: ['https://congress.gov/bill/119/house-bill/30'] }),
    ),
    result: Type.Optional(Type.String({ examples: ['Passed'] })),
    rollCallNumber: Type.Optional(Type.Integer({ examples: [17] })),
    sessionNumber: Type.Optional(Type.Integer({ examples: [1] })),
    sourceDataURL: Type.Optional(
      Type.String({ examples: ['https://clerk.house.gov/evs/2025/roll017.xml'] }),
    ),
    startDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2025-01-16T11:00:00-05:00'] }),
    ),
    updateDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2025-04-18T08:44:47-04:00'] }),
    ),
    voteType: Type.Optional(Type.String({ examples: ['Yea-and-Nay'] })),
  },
  { ref: 'HouseVoteNumberBase' },
)

export type HouseVoteNumberBase = Static<typeof HouseVoteNumberBaseSchema>

export const PartySchema = Type.Object(
  {
    name: Type.Optional(Type.String({ examples: ['Republican'] })),
    type: Type.Optional(Type.String({ examples: ['R'] })),
  },
  { ref: 'party' },
)

export type Party = Static<typeof PartySchema>

export const VotePartySchema = Type.Object(
  {
    nayTotal: Type.Optional(Type.Integer({ examples: [0] })),
    notVotingTotal: Type.Optional(Type.Integer({ examples: [6] })),
    presentTotal: Type.Optional(Type.Integer({ examples: [0] })),
    voteParty: Type.Optional(Type.String({ examples: ['R'] })),
    yeaTotal: Type.Optional(Type.Integer({ examples: [213] })),
    party: Type.Optional(PartySchema),
  },
  { ref: 'voteParty' },
)

export type VoteParty = Static<typeof VotePartySchema>

export const HouseVoteResultsSchema = Type.Object(
  {
    bioguideID: Type.Optional(Type.String({ examples: ['A000055'] })),
    firstName: Type.Optional(Type.String({ examples: ['Robert'] })),
    lastName: Type.Optional(Type.String({ examples: ['Aderholt'] })),
    voteCast: Type.Optional(Type.String({ examples: ['Yea'] })),
    voteParty: Type.Optional(Type.String({ examples: ['R'] })),
    voteState: Type.Optional(Type.String({ examples: ['AL'] })),
  },
  { ref: 'houseVoteResults' },
)

export type HouseVoteResults = Static<typeof HouseVoteResultsSchema>

export const HouseVoteNumberSchema = Type.Intersect(
  [
    HouseVoteNumberBaseSchema,
    Type.Object({
      votePartyTotal: Type.Optional(Type.Array(VotePartySchema)),
      voteQuestion: Type.Optional(Type.String({ examples: ['On Passage'] })),
    }),
  ],
  { ref: 'HouseVoteNumber' },
)

export type HouseVoteNumber = Static<typeof HouseVoteNumberSchema>

export const HouseVoteMembersSchema = Type.Intersect(
  [
    HouseVoteNumberBaseSchema,
    Type.Object({
      results: Type.Optional(Type.Array(HouseVoteResultsSchema)),
      voteQuestion: Type.Optional(Type.String({ examples: ['On Passage'] })),
    }),
  ],
  { ref: 'HouseVoteMembers' },
)

export type HouseVoteMembers = Static<typeof HouseVoteMembersSchema>

export const SubcommitteesSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ examples: ['Investigations and Oversight Subcommittee'] })),
    systemCode: Type.Optional(Type.String({ examples: ['hspw01'] })),
    url: Type.Optional(
      Type.String({ examples: ['https://api.congress.gov/v3/committee/house/hspw01?format=json'] }),
    ),
  },
  { ref: 'subcommittees' },
)

export type Subcommittees = Static<typeof SubcommitteesSchema>

export const ParentcommitteeSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ examples: ['Judiciary Committee'] })),
    systemCode: Type.Optional(Type.String({ examples: ['hsju00'] })),
    url: Type.Optional(
      Type.String({ examples: ['https://api.congress.gov/v3/committee/house/hsju00?format=json'] }),
    ),
  },
  { ref: 'parentcommittee' },
)

export type Parentcommittee = Static<typeof ParentcommitteeSchema>

export const CommitteesSchema = Type.Object(
  {
    chamber: Type.Optional(Type.String({ examples: ['House'] })),
    committeeTypeCode: Type.Optional(Type.String({ examples: ['Standing'] })),
    updateDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2020-02-04T00:07:37Z'] }),
    ),
    name: Type.Optional(Type.String({ examples: ['Transportation and Infrastructure Committee'] })),
    parent: Type.Optional(ParentcommitteeSchema),
    subcommittees: Type.Optional(Type.Array(SubcommitteesSchema)),
    systemCode: Type.Optional(Type.String({ examples: ['hspw00'] })),
    url: Type.Optional(
      Type.String({ examples: ['https://api.congress.gov/v3/committee/house/hspw00?format=json'] }),
    ),
  },
  { ref: 'Committees' },
)

export type Committees = Static<typeof CommitteesSchema>

export const CommitteeHistorySchema = Type.Object(
  {
    libraryOfCongressName: Type.Optional(
      Type.String({ examples: ['Transportation and Infrastructure'] }),
    ),
    officialName: Type.Optional(
      Type.String({ examples: ['Committee on Transportation and Infrastructure'] }),
    ),
    startDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['1995-01-04T05:00:00Z'] }),
    ),
    updateDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2020-02-04T00:07:37Z'] }),
    ),
    endDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2020-03-04T05:00:00Z'] }),
    ),
  },
  { ref: 'committeeHistory' },
)

export type CommitteeHistory = Static<typeof CommitteeHistorySchema>

export const CommitteeDetailSchema = Type.Object(
  {
    bills: Type.Optional(
      Type.Object({
        count: Type.Optional(Type.Integer({ examples: [25384] })),
        url: Type.Optional(
          Type.String({
            examples: ['https://api.congress.gov/v3/committee/house/hspw00/bills?format=json'],
          }),
        ),
      }),
    ),
    communications: Type.Optional(
      Type.Object({
        count: Type.Optional(Type.Integer({ examples: [25384] })),
        url: Type.Optional(
          Type.String({
            examples: [
              'https://api.congress.gov/v3/committee/house/hspw00/house-communication?format=json',
            ],
          }),
        ),
      }),
    ),
    history: Type.Optional(Type.Array(CommitteeHistorySchema)),
    isCurrent: Type.Optional(Type.Boolean({ examples: [true] })),
    reports: Type.Optional(
      Type.Object({
        count: Type.Optional(Type.Integer({ examples: [25384] })),
        url: Type.Optional(
          Type.String({
            examples: ['https://api.congress.gov/v3/committee/house/hspw00/reports?format=json'],
          }),
        ),
      }),
    ),
    subcommittees: Type.Optional(Type.Array(SubcommitteesSchema)),
    systemCode: Type.Optional(Type.String({ examples: ['hspw00'] })),
    type: Type.Optional(Type.String({ examples: ['Standing'] })),
    updateDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2020-02-04T00:07:37Z'] }),
    ),
  },
  { ref: 'CommitteeDetail' },
)

export type CommitteeDetail = Static<typeof CommitteeDetailSchema>

export const CommitteeBillSchema = Type.Object(
  {
    actionDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2022-02-18T16:38:41Z'] }),
    ),
    congress: Type.Optional(Type.Integer({ examples: [117] })),
    number: Type.Optional(Type.String({ examples: ['117'] })),
    relationshipType: Type.Optional(Type.String({ examples: ['Referred to'] })),
    type: Type.Optional(Type.String({ examples: ['HCONRES'] })),
    updateDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2022-02-18T16:38:41Z'] }),
    ),
    url: Type.Optional(
      Type.String({ examples: ['https://api.congress.gov/v3/bill/112/hconres/117?format=json'] }),
    ),
  },
  { ref: 'committeeBill' },
)

export type CommitteeBill = Static<typeof CommitteeBillSchema>

export const CommitteeReportsSchema = Type.Object(
  {
    chamber: Type.Optional(Type.String({ examples: ['House'] })),
    citation: Type.Optional(Type.String({ examples: ['H. Rept. 109-570'] })),
    congress: Type.Optional(Type.Integer({ examples: [117] })),
    number: Type.Optional(Type.Integer({ examples: [570] })),
    part: Type.Optional(Type.Integer({ examples: [1] })),
    type: Type.Optional(Type.String({ examples: ['HRPT'] })),
    updateDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2022-02-18T16:38:41Z'] }),
    ),
    url: Type.Optional(
      Type.String({ examples: ['https://api.congress.gov/v3/bill/117hr570?format=json'] }),
    ),
  },
  { ref: 'committeeReports' },
)

export type CommitteeReports = Static<typeof CommitteeReportsSchema>

export const CommitteeBillsSchema = Type.Object(
  {
    bills: Type.Optional(Type.Array(CommitteeBillSchema)),
    count: Type.Optional(Type.Integer({ examples: [27251] })),
    url: Type.Optional(
      Type.String({
        examples: ['https://api.congress.gov/v3/committee/house/hspw00/bills?format=json'],
      }),
    ),
  },
  { ref: 'CommitteeBills' },
)

export type CommitteeBills = Static<typeof CommitteeBillsSchema>

export const CommitteeReports2Schema = Type.Array(CommitteeReportsSchema, {
  ref: 'CommitteeReports',
})

export type CommitteeReports2 = Static<typeof CommitteeReports2Schema>

export const AssociatedBillSchema = Type.Object(
  {
    congress: Type.Optional(Type.Integer({ examples: [116] })),
    number: Type.Optional(Type.String({ examples: ['6395'] })),
    type: Type.Optional(Type.String({ examples: ['HR'] })),
    url: Type.Optional(
      Type.String({ examples: ['https://api.congress.gov/v3/bill/116/hr/6395?format=json'] }),
    ),
  },
  { ref: 'associatedBill' },
)

export type AssociatedBill = Static<typeof AssociatedBillSchema>

export const AssociatedNominationSchema = Type.Object(
  {
    congress: Type.Optional(Type.Integer({ examples: [116] })),
    number: Type.Optional(Type.Integer({ examples: [614] })),
    part: Type.Optional(Type.String({ examples: ['00'] })),
    url: Type.Optional(
      Type.String({ examples: ['https://api.congress.gov/v3/nomination/116/614?format=json'] }),
    ),
  },
  { ref: 'associatedNomination' },
)

export type AssociatedNomination = Static<typeof AssociatedNominationSchema>

export const AssociatedTreatySchema = Type.Object(
  {
    congress: Type.Optional(Type.Integer({ examples: [112] })),
    number: Type.Optional(Type.Integer({ examples: [8] })),
    url: Type.Optional(
      Type.String({ examples: ['https://api.congress.gov/v3/treaty/112/8?format=json'] }),
    ),
  },
  { ref: 'associatedTreaty' },
)

export type AssociatedTreaty = Static<typeof AssociatedTreatySchema>

export const AssociatedHearingTranscriptSchema = Type.Object(
  {
    jacketNumber: Type.Optional(Type.Integer({ examples: [52640] })),
    url: Type.Optional(
      Type.String({
        examples: ['https://api.congress.gov/v3/hearing/118/house/52640?format=json'],
      }),
    ),
  },
  { ref: 'associatedHearingTranscript' },
)

export type AssociatedHearingTranscript = Static<typeof AssociatedHearingTranscriptSchema>

export const CommitteeReportsNumberSchema = Type.Array(
  Type.Intersect([
    CommitteeReportsSchema,
    Type.Object({
      associatedBill: Type.Optional(Type.Array(AssociatedBillSchema)),
      isConferenceReport: Type.Optional(Type.Boolean({ examples: [true] })),
      issueDate: Type.Optional(
        Type.String({ format: 'date-time', examples: ['2020-12-03T05:00:00Z'] }),
      ),
      reportType: Type.Optional(Type.String({ examples: ['H.Rept.'] })),
      sessionNumber: Type.Optional(Type.Integer({ examples: [2] })),
      text: Type.Optional(
        Type.Object({
          count: Type.Optional(Type.Integer({ examples: [2] })),
          url: Type.Optional(
            Type.String({
              examples: [
                'https://api.congress.gov/v3/committee-report/116/hrpt/617/text?format=json',
              ],
            }),
          ),
        }),
      ),
      title: Type.Optional(
        Type.String({
          examples: [
            'WILLIAM M. (MAC) THORNBERRY NATIONAL DEFENSE AUTHORIZATION ACT FOR FISCAL YEAR 2021',
          ],
        }),
      ),
    }),
  ]),
  { ref: 'CommitteeReportsNumber' },
)

export type CommitteeReportsNumber = Static<typeof CommitteeReportsNumberSchema>

export const CommitteereportsformatsSchema = Type.Object(
  {
    isErrata: Type.Optional(Type.String({ examples: ['N'] })),
    type: Type.Optional(Type.String({ examples: ['Formatted Text'] })),
    url: Type.Optional(
      Type.String({
        examples: ['https://www.congress.gov/116/crpt/hrpt617/generated/CRPT-116hrpt617.htm'],
      }),
    ),
  },
  { ref: 'committeereportsformats' },
)

export type Committeereportsformats = Static<typeof CommitteereportsformatsSchema>

export const CommitteeReportsTextSchema = Type.Array(CommitteereportsformatsSchema, {
  ref: 'CommitteeReportsText',
})

export type CommitteeReportsText = Static<typeof CommitteeReportsTextSchema>

export const NominationTypeSchema = Type.Object(
  {
    isCivilian: Type.Optional(Type.Boolean({ examples: [false] })),
    isMilitary: Type.Optional(Type.Boolean({ examples: [true] })),
  },
  { ref: 'nominationType' },
)

export type NominationType = Static<typeof NominationTypeSchema>

export const CommitteeNominationsSchema = Type.Object(
  {
    citation: Type.Optional(Type.String({ examples: ['PN2477'] })),
    congress: Type.Optional(Type.Integer({ examples: [117] })),
    description: Type.Optional(
      Type.String({ examples: ['Nomination of xyz for the 117th Congress'] }),
    ),
    latestAction: Type.Optional(LatestActionSchema),
    nominationType: Type.Optional(NominationTypeSchema),
    number: Type.Optional(Type.Integer({ examples: [2477] })),
    partNumber: Type.Optional(Type.String({ examples: ['00'] })),
    receivedDate: Type.Optional(Type.String({ format: 'date', examples: ['2022-08-03'] })),
    updateDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2022-09-30T04:40:14Z'] }),
    ),
    url: Type.Optional(
      Type.String({ examples: ['https://api.congress.gov/v3/nomination/117/2477?format=json'] }),
    ),
  },
  { ref: 'committeeNominations' },
)

export type CommitteeNominations = Static<typeof CommitteeNominationsSchema>

export const CommitteeNominations2Schema = Type.Array(CommitteeNominationsSchema, {
  ref: 'CommitteeNominations',
})

export type CommitteeNominations2 = Static<typeof CommitteeNominations2Schema>

export const CommitteeCommunicationSchema = Type.Object(
  {
    communicationType: Type.Optional(
      Type.Object({
        code: Type.Optional(Type.String({ examples: ['EC'] })),
        name: Type.Optional(Type.String({ examples: ['Executive Communication'] })),
      }),
    ),
    congress: Type.Optional(Type.Integer({ examples: [114] })),
    number: Type.Optional(Type.Integer({ examples: [3262] })),
    referralDate: Type.Optional(Type.String({ format: 'date', examples: ['2015-10-27'] })),
    updateDate: Type.Optional(Type.String({ format: 'date', examples: ['2018-02-02'] })),
  },
  { ref: 'CommitteeCommunication' },
)

export type CommitteeCommunication = Static<typeof CommitteeCommunicationSchema>

export const CommitteeHouseCommunicationSchema = Type.Intersect(
  [
    CommitteeCommunicationSchema,
    Type.Object({
      chamber: Type.Optional(Type.String({ examples: ['House'] })),
      url: Type.Optional(
        Type.String({
          examples: ['https://api.congress.gov/v3/house-communication/114/ec/3262?format=json'],
        }),
      ),
    }),
  ],
  { ref: 'CommitteeHouseCommunication' },
)

export type CommitteeHouseCommunication = Static<typeof CommitteeHouseCommunicationSchema>

export const CommitteeSenateCommunicationSchema = Type.Intersect(
  [
    CommitteeCommunicationSchema,
    Type.Object({
      chamber: Type.Optional(Type.String({ examples: ['Senate'] })),
      url: Type.Optional(
        Type.String({
          examples: ['https://api.congress.gov/v3/senate-communication/114/ec/7402?format=json'],
        }),
      ),
    }),
  ],
  { ref: 'CommitteeSenateCommunication' },
)

export type CommitteeSenateCommunication = Static<typeof CommitteeSenateCommunicationSchema>

export const CommitteePrintsSchema = Type.Object(
  {
    chamber: Type.Optional(Type.String({ examples: ['House'] })),
    congress: Type.Optional(Type.Integer({ examples: [117] })),
    jacketNumber: Type.Optional(Type.Integer({ examples: [48144] })),
    updateDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2022-08-01T21:19:33Z'] }),
    ),
    url: Type.Optional(
      Type.String({
        examples: ['https://api.congress.gov/v3/committee-print/117/house/48144?format=json'],
      }),
    ),
  },
  { ref: 'committeePrints' },
)

export type CommitteePrints = Static<typeof CommitteePrintsSchema>

export const CommitteePrintCommitteesSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ examples: ['Rules Committee'] })),
    systemCode: Type.Optional(Type.String({ examples: ['hsru00'] })),
    url: Type.Optional(
      Type.String({ examples: ['https://api.congress.gov/v3/committee/house/hsru00?format=json'] }),
    ),
  },
  { ref: 'committeePrintCommittees' },
)

export type CommitteePrintCommittees = Static<typeof CommitteePrintCommitteesSchema>

export const CommitteePrintSchema = Type.Array(CommitteePrintsSchema, { ref: 'CommitteePrint' })

export type CommitteePrint = Static<typeof CommitteePrintSchema>

export const CommitteePrintDetailSchema = Type.Object(
  {
    associatedBills: Type.Optional(Type.Array(AssociatedBillSchema)),
    chamber: Type.Optional(Type.String({ examples: ['House'] })),
    citation: Type.Optional(Type.String({ examples: ['117-62'] })),
    committees: Type.Optional(Type.Array(CommitteePrintCommitteesSchema)),
    congress: Type.Optional(Type.Integer({ examples: [117] })),
    jacketNumber: Type.Optional(Type.Integer({ examples: [48144] })),
    text: Type.Optional(
      Type.Object({
        count: Type.Optional(Type.Integer({ examples: [4] })),
        url: Type.Optional(
          Type.String({
            examples: [
              'https://api.congress.gov/v3/committee-print/117/house/48144/text?format=json',
            ],
          }),
        ),
      }),
    ),
    number: Type.Optional(Type.String({ examples: ['62'] })),
    title: Type.Optional(
      Type.String({
        examples: [
          'RULES COMMITTEE PRINT 117-62 TEXT OF H.R. 5768, VIOLENT INCIDENT CLEAR- ANCE AND TECHNOLOGICAL INVESTIGATIVE METHODS ACT OF 2022',
        ],
      }),
    ),
    updateDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2022-08-01T21:19:33Z'] }),
    ),
  },
  { ref: 'CommitteePrintDetail' },
)

export type CommitteePrintDetail = Static<typeof CommitteePrintDetailSchema>

export const CommitteePrintTextSchema = Type.Object(
  {
    type: Type.Optional(Type.String({ examples: ['Formatted Text'] })),
    url: Type.Optional(
      Type.String({
        examples: ['https://www.congress.gov/117/cprt/HPRT48144/CPRT-117HPRT48144.htm'],
      }),
    ),
  },
  { ref: 'committeePrintText' },
)

export type CommitteePrintText = Static<typeof CommitteePrintTextSchema>

export const CommitteePrintDetailTextSchema = Type.Array(CommitteePrintTextSchema, {
  ref: 'CommitteePrintDetailText',
})

export type CommitteePrintDetailText = Static<typeof CommitteePrintDetailTextSchema>

export const CommitteeMeetingsSchema = Type.Object(
  {
    chamber: Type.Optional(Type.String({ examples: ['House'] })),
    congress: Type.Optional(Type.Integer({ examples: [117] })),
    eventid: Type.Optional(Type.String({ examples: ['115522'] })),
    updateDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2022-08-01T21:19:33Z'] }),
    ),
    url: Type.Optional(
      Type.String({
        examples: ['https://api.congress.gov/v3/committee-meeting/118/house/115522?format=json'],
      }),
    ),
  },
  { ref: 'committeeMeetings' },
)

export type CommitteeMeetings = Static<typeof CommitteeMeetingsSchema>

export const CommitteeMeetingSchema = Type.Array(CommitteeMeetingsSchema, {
  ref: 'CommitteeMeeting',
})

export type CommitteeMeeting = Static<typeof CommitteeMeetingSchema>

export const MeetingdocumentSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ examples: [''] })),
    documentType: Type.Optional(Type.String({ examples: ['Support Document '] })),
    format: Type.Optional(Type.String({ examples: ['PDF'] })),
    name: Type.Optional(Type.String({ examples: ['Hearing Notice'] })),
    url: Type.Optional(
      Type.String({
        examples: [
          'https://www.congress.gov/118/meeting/house/115538/documents/HHRG-118-II24-20230324-SD001.pdf',
        ],
      }),
    ),
  },
  { ref: 'meetingdocument' },
)

export type Meetingdocument = Static<typeof MeetingdocumentSchema>

export const RelatedItemSchema = Type.Object(
  {
    bills: Type.Optional(Type.Array(AssociatedBillSchema)),
    nominations: Type.Optional(Type.Array(AssociatedNominationSchema)),
    treaties: Type.Optional(Type.Array(AssociatedTreatySchema)),
  },
  { ref: 'relatedItem' },
)

export type RelatedItem = Static<typeof RelatedItemSchema>

export const VideoSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        examples: [
          'Legislative Hearing on H.R. 1246 and H.R. 1532 | Indian and Insular Affairs Subcommittee',
        ],
      }),
    ),
    url: Type.Optional(
      Type.String({
        examples: ['https://www.congress.gov/event/118th-Congress/house-event/115538'],
      }),
    ),
  },
  { ref: 'video' },
)

export type Video = Static<typeof VideoSchema>

export const WitnessDocumentSchema = Type.Object(
  {
    documentType: Type.Optional(Type.String({ examples: ['Witness Statement'] })),
    format: Type.Optional(Type.String({ examples: ['PDF'] })),
    url: Type.Optional(
      Type.String({
        examples: [
          'https://www.congress.gov/118/meeting/house/115538/witnesses/HHRG-118-II24-Wstate-NewlandB-20230324.pdf',
        ],
      }),
    ),
  },
  { ref: 'witnessDocument' },
)

export type WitnessDocument = Static<typeof WitnessDocumentSchema>

export const WitnessSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ examples: ['The Honorable John Williams'] })),
    organization: Type.Optional(Type.String({ examples: ['United Auburn Rancheria'] })),
    position: Type.Optional(Type.String({ examples: ['Vice Chairman'] })),
  },
  { ref: 'witness' },
)

export type Witness = Static<typeof WitnessSchema>

export const CommitteeMeetingDetailSchema = Type.Object(
  {
    chamber: Type.Optional(Type.String({ examples: ['House'] })),
    committees: Type.Optional(Type.Array(SubcommitteesSchema)),
    congress: Type.Optional(Type.Integer({ examples: [117] })),
    date: Type.Optional(Type.String({ format: 'date-time', examples: ['2022-08-01T04:44:57Z'] })),
    eventid: Type.Optional(Type.String({ examples: ['115538'] })),
    hearingTranscript: Type.Optional(Type.Array(AssociatedHearingTranscriptSchema)),
    location: Type.Optional(
      Type.Object({
        building: Type.Optional(Type.String({ examples: ['Longworth House Office Building'] })),
        room: Type.Optional(Type.String({ examples: ['1234'] })),
      }),
    ),
    meetingDocuments: Type.Optional(Type.Array(MeetingdocumentSchema)),
    meetingStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('Canceled'),
          Type.Literal('Draft'),
          Type.Literal('Postponed'),
          Type.Literal('Rescheduled'),
          Type.Literal('Scheduled'),
        ],
        { examples: ['Scheduled'] },
      ),
    ),
    relatedItems: Type.Optional(Type.Array(RelatedItemSchema)),
    title: Type.Optional(
      Type.String({
        examples: [
          'Legislative hearing on: •\tH.R. 1246 (Rep. Hageman), To authorize leases of up to 99 years for land held in trust for federally recognized Indian tribes; and\r\n•\tH.R. 1532 (Rep. Hageman), To authorize any Indian Tribe to lease, sell, convey, warrant, or otherwise transfer real property to which that Indian Tribe holds fee title without the consent of the Federal Government, and for other purposes.',
        ],
      }),
    ),
    type: Type.Optional(Type.String({ examples: ['Hearing'] })),
    updateDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2022-08-01T04:44:57Z'] }),
    ),
    videos: Type.Optional(Type.Array(VideoSchema)),
    witnessDocuments: Type.Optional(Type.Array(WitnessDocumentSchema)),
    witnesses: Type.Optional(Type.Array(WitnessSchema)),
  },
  { ref: 'CommitteeMeetingDetail' },
)

export type CommitteeMeetingDetail = Static<typeof CommitteeMeetingDetailSchema>

export const HearingSchema = Type.Object(
  {
    chamber: Type.Optional(Type.String({ examples: ['House'] })),
    congress: Type.Optional(Type.Integer({ examples: [117] })),
    jacketNumber: Type.Optional(Type.Integer({ examples: [48144] })),
    updateDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2022-08-01T21:19:33Z'] }),
    ),
    url: Type.Optional(
      Type.String({
        examples: ['https://api.congress.gov/v3/hearing/117/house/41365?format=json'],
      }),
    ),
  },
  { ref: 'hearing' },
)

export type Hearing = Static<typeof HearingSchema>

export const HearingsSchema = Type.Array(HearingSchema, { ref: 'Hearings' })

export type Hearings = Static<typeof HearingsSchema>

export const AssociatedMeetingSchema = Type.Object(
  {
    eventId: Type.Optional(Type.String({ examples: ['115266'] })),
    url: Type.Optional(
      Type.String({
        examples: ['https://api.congress.gov/v3/committee-meeting/117/house/115266?format=json'],
      }),
    ),
  },
  { ref: 'associatedMeeting' },
)

export type AssociatedMeeting = Static<typeof AssociatedMeetingSchema>

export const HearingDetailSchema = Type.Object(
  {
    associatedMeeting: Type.Optional(AssociatedMeetingSchema),
    chamber: Type.Optional(Type.String({ examples: ['House'] })),
    citation: Type.Optional(Type.String({ examples: ['H.Hrg.118'] })),
    committees: Type.Optional(Type.Array(SubcommitteesSchema)),
    congress: Type.Optional(Type.Integer({ examples: [118] })),
    dates: Type.Optional(Type.Array(Type.String({ format: 'date', examples: ['2022-08-01'] }))),
    formats: Type.Optional(Type.Array(FormatsSchema)),
    jacketNumber: Type.Optional(Type.Integer({ examples: [50896] })),
    libraryOfCongressidentifier: Type.Optional(Type.String({ examples: ['LC70380'] })),
    title: Type.Optional(
      Type.String({
        examples: ['FEDERAL PANDEMIC SPENDING: A PRESCRIPTION FOR WASTE, FRAUD AND ABUSE'],
      }),
    ),
    updateDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2025-11-04T03:21:12Z'] }),
    ),
  },
  { ref: 'HearingDetail' },
)

export type HearingDetail = Static<typeof HearingDetailSchema>

export const IssuesSchema = Type.Object(
  {
    Congress: Type.Optional(Type.String({ examples: ['117'] })),
    Id: Type.Optional(Type.Integer({ examples: [26958] })),
    Issue: Type.Optional(Type.String({ examples: ['109'] })),
    Links: Type.Optional(
      Type.Object({
        Digest: Type.Optional(
          Type.Object({
            Label: Type.Optional(Type.String({ examples: ['Daily Digest'] })),
            Ordinal: Type.Optional(Type.Integer({ examples: [1] })),
            PDF: Type.Optional(
              Type.Array(
                Type.Object({
                  Part: Type.Optional(Type.String({ examples: ['1'] })),
                  Url: Type.Optional(
                    Type.String({
                      examples: [
                        'https://www.congress.gov/117/crec/2022/06/28/168/109/CREC-2022-06-28-dailydigest.pdf',
                      ],
                    }),
                  ),
                }),
              ),
            ),
          }),
        ),
        FullRecord: Type.Optional(
          Type.Object({
            Label: Type.Optional(Type.String({ examples: ['Entire Issue'] })),
            Ordinal: Type.Optional(Type.Integer({ examples: [5] })),
            PDF: Type.Optional(
              Type.Array(
                Type.Object({
                  Part: Type.Optional(Type.String({ examples: ['1'] })),
                  Url: Type.Optional(
                    Type.String({
                      examples: [
                        'https://www.congress.gov/117/crec/2022/06/28/168/109/CREC-2022-06-28.pdf',
                      ],
                    }),
                  ),
                }),
              ),
            ),
          }),
        ),
        House: Type.Optional(
          Type.Object({
            Label: Type.Optional(Type.String({ examples: ['House Section'] })),
            Ordinal: Type.Optional(Type.Integer({ examples: [3] })),
            PDF: Type.Optional(
              Type.Array(
                Type.Object({
                  Part: Type.Optional(Type.String({ examples: ['1'] })),
                  Url: Type.Optional(
                    Type.String({
                      examples: [
                        'https://www.congress.gov/117/crec/2022/06/28/168/109/CREC-2022-06-28-house.pdf',
                      ],
                    }),
                  ),
                }),
              ),
            ),
          }),
        ),
        Remarks: Type.Optional(
          Type.Object({
            Label: Type.Optional(Type.String({ examples: ['Extensions of Remarks Section'] })),
            Ordinal: Type.Optional(Type.Integer({ examples: [4] })),
            PDF: Type.Optional(
              Type.Array(
                Type.Object({
                  Part: Type.Optional(Type.String({ examples: ['1'] })),
                  Url: Type.Optional(
                    Type.String({
                      examples: [
                        'https://www.congress.gov/117/crec/2022/06/28/168/109/CREC-2022-06-28-extensions.pdf',
                      ],
                    }),
                  ),
                }),
              ),
            ),
          }),
        ),
        Senate: Type.Optional(
          Type.Object({
            Label: Type.Optional(Type.String({ examples: ['Senate Section'] })),
            Ordinal: Type.Optional(Type.Integer({ examples: [2] })),
            PDF: Type.Optional(
              Type.Array(
                Type.Object({
                  Part: Type.Optional(Type.String({ examples: ['1'] })),
                  Url: Type.Optional(
                    Type.String({
                      examples: [
                        'https://www.congress.gov/117/crec/2022/06/28/168/109/CREC-2022-06-28-senate.pdf',
                      ],
                    }),
                  ),
                }),
              ),
            ),
          }),
        ),
      }),
    ),
    PublishDate: Type.Optional(Type.String({ format: 'date', examples: ['2022-02-18'] })),
    Session: Type.Optional(Type.String({ examples: ['2'] })),
    Volume: Type.Optional(Type.String({ examples: ['168'] })),
  },
  { ref: 'issues' },
)

export type Issues = Static<typeof IssuesSchema>

export const CongressionalRecordSchema = Type.Object(
  {
    IndexStart: Type.Optional(Type.Integer({ examples: [1] })),
    Issues: Type.Optional(Type.Array(IssuesSchema)),
  },
  { ref: 'CongressionalRecord' },
)

export type CongressionalRecord = Static<typeof CongressionalRecordSchema>

export const DailyCongressionalRecordSchema = Type.Object(
  {
    congress: Type.Optional(Type.String({ examples: ['118'] })),
    issueDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2023-07-11T04:00:00Z'] }),
    ),
    issueNumber: Type.Optional(Type.String({ examples: ['118'] })),
    sessionNumber: Type.Optional(Type.String({ examples: ['1'] })),
    updateDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2023-07-12T11:30:30Z'] }),
    ),
    url: Type.Optional(
      Type.String({
        examples: ['https://api.congress.gov/v3/daily-congressional-record/169/118?format=json'],
      }),
    ),
    volumeNumber: Type.Optional(Type.String({ examples: ['169'] })),
  },
  { ref: 'dailyCongressionalRecord' },
)

export type DailyCongressionalRecord = Static<typeof DailyCongressionalRecordSchema>

export const DailyCongressionalRecord2Schema = Type.Array(DailyCongressionalRecordSchema, {
  ref: 'DailyCongressionalRecord',
})

export type DailyCongressionalRecord2 = Static<typeof DailyCongressionalRecord2Schema>

export const FullIssueSchema = Type.Object(
  {
    articles: Type.Optional(
      Type.Object({
        count: Type.Optional(Type.Integer({ examples: [315] })),
        url: Type.Optional(
          Type.String({
            examples: [
              'https://api.congress.gov/v3/daily-congressional-record/171/1/articles?format=json',
            ],
          }),
        ),
      }),
    ),
    entireIssue: Type.Optional(
      Type.Array(
        Type.Object({
          part: Type.Optional(Type.String({ examples: ['1'] })),
          type: Type.Optional(Type.String({ examples: ['PDF'] })),
          url: Type.Optional(
            Type.String({
              examples: [
                'https://www.congress.gov/119/crec/2025/01/03/171/1/CREC-2025-01-03-v171.pdf',
              ],
            }),
          ),
        }),
      ),
    ),
    sections: Type.Optional(
      Type.Array(
        Type.Object({
          endPage: Type.Optional(Type.String({ examples: ['D12'] })),
          name: Type.Optional(Type.String({ examples: ['Daily Digest'] })),
          startPage: Type.Optional(Type.String({ examples: ['D1'] })),
          text: Type.Optional(
            Type.Array(
              Type.Object({
                type: Type.Optional(Type.String({ examples: ['Formatted Text'] })),
                url: Type.Optional(
                  Type.String({
                    examples: ['https://www.congress.gov/119/crec/2025/01/03/d03ja5-1.htm'],
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
    ),
  },
  { ref: 'fullIssue' },
)

export type FullIssue = Static<typeof FullIssueSchema>

export const DailyCongressionalRecordIssueSchema = Type.Object(
  {
    issue: Type.Optional(
      Type.Object({
        congress: Type.Optional(Type.Integer({ examples: [119] })),
        fullIssue: Type.Optional(FullIssueSchema),
        issueDate: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2025-01-03T05:00:00Z'] }),
        ),
        issueNumber: Type.Optional(Type.String({ examples: ['1'] })),
        sessionNumber: Type.Optional(Type.Integer({ examples: [1] })),
        updateDate: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2025-01-04T16:59:21Z'] }),
        ),
        url: Type.Optional(
          Type.String({
            examples: ['https://api.congress.gov/v3/daily-congressional-record/171/1?format=json'],
          }),
        ),
        volumeNumber: Type.Optional(Type.Integer({ examples: [171] })),
      }),
    ),
  },
  { ref: 'DailyCongressionalRecordIssue' },
)

export type DailyCongressionalRecordIssue = Static<typeof DailyCongressionalRecordIssueSchema>

export const SectionArticleSchema = Type.Object(
  {
    endPage: Type.Optional(Type.String({ examples: ['D760'] })),
    startPage: Type.Optional(Type.String({ examples: ['D759'] })),
    text: Type.Optional(
      Type.Array(
        Type.Object({
          type: Type.Optional(Type.String({ examples: ['Formatted Text'] })),
          url: Type.Optional(
            Type.String({
              examples: [
                'https://www.congress.gov/116/crec/2020/09/04/modified/CREC-2020-09-04-pt1-PgD759.htm',
              ],
            }),
          ),
        }),
      ),
    ),
    title: Type.Optional(
      Type.String({
        examples: [
          'Daily Digest/Next Meeting of the SENATE + Next Meeting of the HOUSE OF REPRESENTATIVES + Other End Matter; Congressional Record Vol. 166, No. 153',
        ],
      }),
    ),
  },
  { ref: 'sectionArticle' },
)

export type SectionArticle = Static<typeof SectionArticleSchema>

export const ArticleSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ examples: ['Daily Digest'] })),
    sectionArticles: Type.Optional(Type.Array(SectionArticleSchema)),
  },
  { ref: 'article' },
)

export type Article = Static<typeof ArticleSchema>

export const DailyCongressionalRecordArticlesSchema = Type.Object(
  { articles: Type.Optional(Type.Array(ArticleSchema)) },
  { ref: 'DailyCongressionalRecordArticles' },
)

export type DailyCongressionalRecordArticles = Static<typeof DailyCongressionalRecordArticlesSchema>

export const BoundCongressionalRecordSchema = Type.Object(
  {
    congress: Type.Optional(Type.Integer({ examples: [101] })),
    date: Type.Optional(Type.String({ examples: ['1990-05-01'] })),
    sessionNumber: Type.Optional(Type.Integer({ examples: [2] })),
    updateDate: Type.Optional(Type.String({ format: 'date', examples: ['2020-10-20'] })),
    url: Type.Optional(
      Type.String({
        examples: ['https://api.congress.gov/v3/bound-congressional-record/1990/5/1?format=json'],
      }),
    ),
    volumeNumber: Type.Optional(Type.Integer({ examples: [136] })),
  },
  { ref: 'boundCongressionalRecord' },
)

export type BoundCongressionalRecord = Static<typeof BoundCongressionalRecordSchema>

export const BoundCongressionalRecord2Schema = Type.Object(
  { boundCongressionalRecord: Type.Optional(Type.Array(BoundCongressionalRecordSchema)) },
  { ref: 'BoundCongressionalRecord' },
)

export type BoundCongressionalRecord2 = Static<typeof BoundCongressionalRecord2Schema>

export const CommunicationTypeSchema = Type.Object(
  {
    code: Type.Optional(Type.String({ examples: ['EC'] })),
    name: Type.Optional(Type.String({ examples: ['Executive Communication'] })),
  },
  { ref: 'communicationType' },
)

export type CommunicationType = Static<typeof CommunicationTypeSchema>

export const HouseCommunicationSchema = Type.Object(
  {
    chamber: Type.Optional(Type.String({ examples: ['House'] })),
    communicationType: Type.Optional(CommunicationTypeSchema),
    congressNumber: Type.Optional(Type.Integer({ examples: [117] })),
    number: Type.Optional(Type.String({ examples: ['2057'] })),
    updateDate: Type.Optional(Type.String({ format: 'date', examples: ['2021-09-01'] })),
    url: Type.Optional(
      Type.String({
        examples: ['https://api.congress.gov/v3/house-communication/117/ec/2057?format=json'],
      }),
    ),
  },
  { ref: 'houseCommunication' },
)

export type HouseCommunication = Static<typeof HouseCommunicationSchema>

export const HouseCommunicationsSchema = Type.Object(
  { houseCommunications: Type.Optional(Type.Array(HouseCommunicationSchema)) },
  { ref: 'HouseCommunications' },
)

export type HouseCommunications = Static<typeof HouseCommunicationsSchema>

export const HouseCommunicationTypeNumberSchema = Type.Object(
  {
    abstract: Type.Optional(
      Type.String({
        examples: [
          "A letter from the Director, Regulatory Management Division, Environmental Protection Agency, transmitting the Agency's request for applications - Technical Assistance to Brownfields Communities [EPA-I-OLEM-OBLR-22-12] received February 9, 2024, pursuant to 5 U.S.C. 801(a)(1)(A); Public Law 104–121, section 251; (110 Stat. 868); to the Committee on Energy and Commerce.",
        ],
      }),
    ),
    chamber: Type.Optional(Type.String({ examples: ['House'] })),
    committees: Type.Optional(
      Type.Array(
        Type.Intersect([
          SubcommitteesSchema,
          Type.Object({
            referralDate: Type.Optional(Type.String({ format: 'date', examples: ['2024-03-07'] })),
          }),
        ]),
      ),
    ),
    communicationType: Type.Optional(CommunicationTypeSchema),
    congress: Type.Optional(Type.Integer({ examples: [118] })),
    congressionalRecordDate: Type.Optional(
      Type.String({ format: 'date', examples: ['2024-03-07'] }),
    ),
    isRulemaking: Type.Optional(Type.String({ examples: ['True'] })),
    legalAuthority: Type.Optional(
      Type.String({
        examples: ['5 U.S.C. 801(a)(1)(A); Public Law 104–121, section 251; (110 Stat. 868)'],
      }),
    ),
    matchingRequirements: Type.Optional(
      Type.Array(
        Type.Object({
          number: Type.Optional(Type.Integer({ examples: [8070] })),
          url: Type.Optional(
            Type.String({ examples: ['https://api.congress.gov/v3/house-requirement/8070'] }),
          ),
        }),
      ),
    ),
    number: Type.Optional(Type.Integer({ examples: [3324] })),
    reportNature: Type.Optional(
      Type.String({
        examples: [
          "The Agency's request for applications - Technical Assistance to Brownfields Communities [EPA-I-OLEM-OBLR-22-12] received February 9, 2024.",
        ],
      }),
    ),
    sessionNumber: Type.Optional(Type.Integer({ examples: [2] })),
    submittingAgency: Type.Optional(Type.String({ examples: ['Environmental Protection Agency'] })),
    submittingOfficial: Type.Optional(
      Type.String({ examples: ['Director, Regulatory Management Division'] }),
    ),
    updateDate: Type.Optional(Type.String({ format: 'date', examples: ['2024-09-03'] })),
  },
  { ref: 'HouseCommunicationTypeNumber' },
)

export type HouseCommunicationTypeNumber = Static<typeof HouseCommunicationTypeNumberSchema>

export const HouseRequirementSchema = Type.Object(
  {
    number: Type.Optional(Type.Integer({ examples: [8070] })),
    updateDate: Type.Optional(Type.String({ format: 'date', examples: ['2021-08-13'] })),
    url: Type.Optional(
      Type.String({ examples: ['https://api.congress.gov/v3/house-requirement/8070?format=json'] }),
    ),
  },
  { ref: 'houseRequirement' },
)

export type HouseRequirement = Static<typeof HouseRequirementSchema>

export const HouseRequirementsSchema = Type.Object(
  { houseRequirements: Type.Optional(Type.Array(HouseRequirementSchema)) },
  { ref: 'HouseRequirements' },
)

export type HouseRequirements = Static<typeof HouseRequirementsSchema>

export const MatchCommunicationSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ examples: [90774] })),
    url: Type.Optional(
      Type.String({
        examples: [
          'https://api.congress.gov/v3/house-requirement/8070/matching-communications?format=json',
        ],
      }),
    ),
  },
  { ref: 'matchCommunication' },
)

export type MatchCommunication = Static<typeof MatchCommunicationSchema>

export const HouseRequirement2Schema = Type.Object(
  {
    houseRequirement: Type.Optional(
      Type.Object({
        activeRecord: Type.Optional(Type.Boolean({ examples: [true] })),
        frequency: Type.Optional(Type.String({ examples: ['[No deadline specified].'] })),
        legalAuthority: Type.Optional(
          Type.String({
            examples: ['5 U.S.C. 801(a)(1)(A); Public Law 104–121, section 251; (110 Stat. 868)'],
          }),
        ),
        matchingCommunications: Type.Optional(MatchCommunicationSchema),
        nature: Type.Optional(
          Type.String({ examples: ['Congressional review of agency rulemaking.'] }),
        ),
        number: Type.Optional(Type.Integer({ examples: [8070] })),
        parentAgency: Type.Optional(
          Type.String({ examples: ['Multiple Executive Agencies and Departments'] }),
        ),
        submittingAgency: Type.Optional(
          Type.String({ examples: ['Multiple Executive Agencies and Departments'] }),
        ),
        updateDate: Type.Optional(Type.String({ format: 'date', examples: ['2021-08-13'] })),
      }),
    ),
  },
  { ref: 'HouseRequirement' },
)

export type HouseRequirement2 = Static<typeof HouseRequirement2Schema>

export const MatchCommunicationsSchema = Type.Object(
  {
    chamber: Type.Optional(Type.String({ examples: ['House'] })),
    communicationType: Type.Optional(CommunicationTypeSchema),
    congress: Type.Optional(Type.Integer({ examples: [112] })),
    number: Type.Optional(Type.Integer({ examples: [2] })),
    url: Type.Optional(
      Type.String({
        examples: ['https://api.congress.gov/v3/house-communication/112/EC/2?format=json'],
      }),
    ),
  },
  { ref: 'matchCommunications' },
)

export type MatchCommunications = Static<typeof MatchCommunicationsSchema>

export const MatchCommunications2Schema = Type.Object(
  { matchCommunications: Type.Optional(Type.Array(MatchCommunicationsSchema)) },
  { ref: 'MatchCommunications' },
)

export type MatchCommunications2 = Static<typeof MatchCommunications2Schema>

export const SenateCommunicationSchema = Type.Object(
  {
    chamber: Type.Optional(Type.String({ examples: ['Senate'] })),
    communicationType: Type.Optional(CommunicationTypeSchema),
    congress: Type.Optional(Type.Integer({ examples: [117] })),
    number: Type.Optional(Type.String({ examples: ['1615'] })),
    updateDate: Type.Optional(Type.String({ format: 'date', examples: ['2021-09-01'] })),
    url: Type.Optional(
      Type.String({
        examples: ['https://api.congress.gov/v3/senate-communication/117/ec/1615?format=json'],
      }),
    ),
  },
  { ref: 'senateCommunication' },
)

export type SenateCommunication = Static<typeof SenateCommunicationSchema>

export const SenateCommunicationsSchema = Type.Object(
  { senateCommunications: Type.Optional(Type.Array(SenateCommunicationSchema)) },
  { ref: 'SenateCommunications' },
)

export type SenateCommunications = Static<typeof SenateCommunicationsSchema>

export const SenateCommunicationTypeNumberSchema = Type.Object(
  {
    abstract: Type.Optional(
      Type.String({
        examples: [
          "A letter from the Director, Regulatory Management Division, Environmental Protection Agency, transmitting the Agency's request for applications - Technical Assistance to Brownfields Communities [EPA-I-OLEM-OBLR-22-12] received February 9, 2024, pursuant to 5 U.S.C. 801(a)(1)(A); Public Law 104–121, section 251; (110 Stat. 868); to the Committee on Energy and Commerce.",
        ],
      }),
    ),
    chamber: Type.Optional(Type.String({ examples: ['House'] })),
    committees: Type.Optional(
      Type.Array(
        Type.Intersect([
          SubcommitteesSchema,
          Type.Object({
            referralDate: Type.Optional(Type.String({ format: 'date', examples: ['2024-03-07'] })),
          }),
        ]),
      ),
    ),
    congress: Type.Optional(Type.Integer({ examples: [118] })),
    congressionalRecordDate: Type.Optional(
      Type.String({ format: 'date', examples: ['2024-03-07'] }),
    ),
    number: Type.Optional(Type.Integer({ examples: [3324] })),
    sessionNumber: Type.Optional(Type.Integer({ examples: [2] })),
    updateDate: Type.Optional(Type.String({ format: 'date', examples: ['2024-09-03'] })),
  },
  { ref: 'SenateCommunicationTypeNumber' },
)

export type SenateCommunicationTypeNumber = Static<typeof SenateCommunicationTypeNumberSchema>

export const LatestNominationActionSchema = Type.Object(
  {
    actionDate: Type.Optional(Type.String({ format: 'date', examples: ['2022-12-07'] })),
    text: Type.Optional(
      Type.String({
        examples: ['Received in the Senate and referred to the Committee on Armed Services.'],
      }),
    ),
  },
  { ref: 'latestNominationAction' },
)

export type LatestNominationAction = Static<typeof LatestNominationActionSchema>

export const NominationSchema = Type.Object(
  {
    citation: Type.Optional(Type.String({ examples: ['PN2804'] })),
    congress: Type.Optional(Type.Integer({ examples: [117] })),
    description: Type.Optional(
      Type.String({
        examples: [
          'Mary Anne Carter, of Tennessee, to be Chairperson of the National Endowment for the Arts for a term of four years, vice Maria Rosario Jackson, resigned.',
        ],
      }),
    ),
    latestAction: Type.Optional(LatestNominationActionSchema),
    nominationType: Type.Optional(NominationTypeSchema),
    number: Type.Optional(Type.Integer({ examples: [2804] })),
    organization: Type.Optional(Type.String({ examples: ['Army'] })),
    partNumber: Type.Optional(Type.String({ examples: ['00'] })),
    receivedDate: Type.Optional(Type.String({ format: 'date', examples: ['2022-12-07'] })),
    updateDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2022-12-08T05:25:17Z'] }),
    ),
    url: Type.Optional(
      Type.String({ examples: ['https://api.congress.gov/v3/nomination/117/2804?format=json'] }),
    ),
  },
  { ref: 'nomination' },
)

export type Nomination = Static<typeof NominationSchema>

export const NominationsSchema = Type.Object(
  { nominations: Type.Optional(Type.Array(NominationSchema)) },
  { ref: 'Nominations' },
)

export type Nominations = Static<typeof NominationsSchema>

export const NomineeSchema = Type.Object(
  {
    nomineeCount: Type.Optional(Type.Integer({ examples: [1] })),
    ordinal: Type.Optional(Type.Integer({ examples: [1] })),
    organization: Type.Optional(Type.String({ examples: ['Federal Maritime Commission'] })),
    positionTitle: Type.Optional(Type.String({ examples: ['Federal Maritime Commissioner'] })),
    url: Type.Optional(
      Type.String({ examples: ['https://api.congress.gov/v3/nomination/118/16/1?format=json'] }),
    ),
  },
  { ref: 'nominee' },
)

export type Nominee = Static<typeof NomineeSchema>

export const Nomination2Schema = Type.Object(
  {
    nomination: Type.Optional(
      Type.Object({
        actions: Type.Optional(
          Type.Object({
            count: Type.Optional(Type.Integer({ examples: [7] })),
            url: Type.Optional(
              Type.String({
                examples: ['https://api.congress.gov/v3/nomination/118/16/actions?format=json'],
              }),
            ),
          }),
        ),
        authorityDate: Type.Optional(Type.String({ format: 'date', examples: ['2025-10-21'] })),
        citation: Type.Optional(Type.String({ examples: ['PN16'] })),
        committees: Type.Optional(
          Type.Object({
            count: Type.Optional(Type.Integer({ examples: [1] })),
            url: Type.Optional(
              Type.String({
                examples: ['https://api.congress.gov/v3/nomination/118/16/committees?format=json'],
              }),
            ),
          }),
        ),
        congress: Type.Optional(Type.Integer({ examples: [118] })),
        description: Type.Optional(
          Type.String({
            examples: [
              'Daniel B. Maffei, of New York, to be a Federal Maritime Commissioner for a term expiring June 30, 2027.  (Reappointment)',
            ],
          }),
        ),
        hearings: Type.Optional(
          Type.Object({
            count: Type.Optional(Type.Integer({ examples: [1] })),
            url: Type.Optional(
              Type.String({
                examples: ['https://api.congress.gov/v3/nomination/118/16/hearings?format=json'],
              }),
            ),
          }),
        ),
        latestAction: Type.Optional(
          Type.Object({
            actionDate: Type.Optional(Type.String({ format: 'date', examples: ['2024-05-14'] })),
            text: Type.Optional(
              Type.String({ examples: ['Confirmed by the Senate by Voice Vote.'] }),
            ),
          }),
        ),
        nominationType: Type.Optional(NominationTypeSchema),
        nominees: Type.Optional(Type.Array(NomineeSchema)),
        number: Type.Optional(Type.Integer({ examples: [16] })),
        partNumber: Type.Optional(Type.String({ examples: ['00'] })),
        receivedDate: Type.Optional(Type.String({ format: 'date', examples: ['2023-01-03'] })),
        updateDate: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2025-10-22T15:58:44Z'] }),
        ),
      }),
    ),
  },
  { ref: 'Nomination' },
)

export type Nomination2 = Static<typeof Nomination2Schema>

export const SenatecommitteeSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ examples: ['Armed Services Committee'] })),
    systemCode: Type.Optional(Type.String({ examples: ['ssas00'] })),
    url: Type.Optional(
      Type.String({
        examples: ['https://api.congress.gov/v3/committee/senate/ssas00?format=json'],
      }),
    ),
  },
  { ref: 'senatecommittee' },
)

export type Senatecommittee = Static<typeof SenatecommitteeSchema>

export const NomineeActionSchema = Type.Object(
  {
    actionCode: Type.Optional(Type.String({ examples: ['S05120'] })),
    actionDate: Type.Optional(Type.String({ format: 'date', examples: ['2022-08-03'] })),
    committees: Type.Optional(Type.Array(SenatecommitteeSchema)),
    text: Type.Optional(
      Type.String({
        examples: ['Received in the Senate and referred to the Committee on Armed Services'],
      }),
    ),
    type: Type.Optional(Type.String({ examples: ['IntroReferral'] })),
  },
  { ref: 'nomineeAction' },
)

export type NomineeAction = Static<typeof NomineeActionSchema>

export const NominationNomineeSchema = Type.Object(
  { nominees: Type.Optional(Type.Array(NomineeSchema)) },
  { ref: 'NominationNominee' },
)

export type NominationNominee = Static<typeof NominationNomineeSchema>

export const NominationActionsSchema = Type.Object(
  { actions: Type.Optional(Type.Array(NomineeActionSchema)) },
  { ref: 'NominationActions' },
)

export type NominationActions = Static<typeof NominationActionsSchema>

export const NominationCommitteeSchema = Type.Object(
  {
    activities: Type.Optional(Type.Array(ActivitySchema)),
    chamber: Type.Optional(Type.String({ examples: ['Senate'] })),
    name: Type.Optional(Type.String({ examples: ['Judiciary Committee'] })),
    systemCode: Type.Optional(Type.String({ examples: ['ssju00'] })),
    type: Type.Optional(Type.String({ examples: ['Standing'] })),
    url: Type.Optional(
      Type.String({
        examples: ['https://api.congress.gov/v3/committee/senate/ssju00?format=json'],
      }),
    ),
  },
  { ref: 'nominationCommittee' },
)

export type NominationCommittee = Static<typeof NominationCommitteeSchema>

export const NominationCommitteesSchema = Type.Object(
  { committees: Type.Optional(Type.Array(NominationCommitteeSchema)) },
  { ref: 'NominationCommittees' },
)

export type NominationCommittees = Static<typeof NominationCommitteesSchema>

export const NominationHearingSchema = Type.Object(
  {
    chamber: Type.Optional(Type.String({ examples: ['Senate'] })),
    citation: Type.Optional(Type.String({ examples: ['S.Hrg.118-694'] })),
    date: Type.Optional(Type.String({ format: 'date', examples: ['2024-02-28'] })),
    jacketNumber: Type.Optional(Type.Integer({ examples: [61203] })),
    number: Type.Optional(Type.Integer({ examples: [694] })),
  },
  { ref: 'nominationHearing' },
)

export type NominationHearing = Static<typeof NominationHearingSchema>

export const NominationHearing2Schema = Type.Object(
  { hearings: Type.Optional(Type.Array(NominationHearingSchema)) },
  { ref: 'NominationHearing' },
)

export type NominationHearing2 = Static<typeof NominationHearing2Schema>

export const CrsreportSchema = Type.Object(
  {
    contentType: Type.Optional(Type.String({ examples: ['Reports'] })),
    id: Type.Optional(Type.String({ examples: ['R43083'] })),
    publishDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2025-02-05T11:34:25Z'] }),
    ),
    status: Type.Optional(Type.String({ examples: ['Active'] })),
    title: Type.Optional(
      Type.String({
        examples: [
          'SBA Assistance to Small Business Startups: Client Experiences and Program Impact',
        ],
      }),
    ),
    updateDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2025-02-07T01:36:49Z'] }),
    ),
    url: Type.Optional(Type.String({ examples: ['https://api.congress.gov/v3/crsreport/R43083'] })),
    version: Type.Optional(Type.Integer({ examples: [145] })),
  },
  { ref: 'crsreport' },
)

export type Crsreport = Static<typeof CrsreportSchema>

export const CrsReportSchema = Type.Object(
  { CRSReports: Type.Optional(Type.Array(CrsreportSchema)) },
  { ref: 'CrsReport' },
)

export type CrsReport = Static<typeof CrsReportSchema>

export const FormatSchema = Type.Object(
  {
    format: Type.Optional(Type.String({ examples: ['PDF'] })),
    url: Type.Optional(
      Type.String({
        examples: ['https://www.congress.gov/crs_external_products/R/PDF/R47175/R47175.1.pdf'],
      }),
    ),
  },
  { ref: 'format' },
)

export type Format = Static<typeof FormatSchema>

export const RelatedMaterialSchema = Type.Object(
  {
    URL: Type.Optional(Type.String({ examples: ['https://api.congress.gov/v3/law/93/pub/344'] })),
    congress: Type.Optional(Type.Integer({ examples: [93] })),
    number: Type.Optional(Type.String({ examples: ['93-344'] })),
    title: Type.Optional(
      Type.String({ examples: ['Providing for budget allocations, and for other purposes.'] }),
    ),
    type: Type.Optional(Type.String({ examples: ['PUB'] })),
  },
  { ref: 'relatedMaterial' },
)

export type RelatedMaterial = Static<typeof RelatedMaterialSchema>

export const AuthorSchema = Type.Object(
  { author: Type.Optional(Type.String({ examples: ['Megan S. Lynch'] })) },
  { ref: 'author' },
)

export type Author = Static<typeof AuthorSchema>

export const TopicSchema = Type.Object(
  { topic: Type.Optional(Type.String({ examples: ['Budget & Appropriations Procedure'] })) },
  { ref: 'topic' },
)

export type Topic = Static<typeof TopicSchema>

export const CrsReportDetailSchema = Type.Object(
  {
    authors: Type.Optional(Type.Array(AuthorSchema)),
    contentType: Type.Optional(Type.String({ examples: ['Reports'] })),
    formats: Type.Optional(Type.Array(FormatSchema)),
    id: Type.Optional(Type.String({ examples: ['R47175'] })),
    publishDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2022-07-11T04:00:00Z'] }),
    ),
    relatedMaterials: Type.Optional(Type.Array(RelatedMaterialSchema)),
    status: Type.Optional(Type.String({ examples: ['Active'] })),
    summary: Type.Optional(
      Type.String({
        examples: [
          'The Congressional Budget Act of 1974 directs Congress to adopt a budget resolution each spring, providing an agreement between the House and Senate on a budget plan for the upcoming fiscal year (and at least four additional years). The annual budget resolution includes certain spending and revenue levels that become enforceable through points of order once both chambers have adopted the resolution.\nCongress does not always adopt a budget resolution, however, and this may complicate the development and consideration of budgetary legislation. Congress has, therefore, developed an alternative legislative tool, typically referred to as a “deeming resolution” because it is deemed to serve in place of an annual budget resolution for the purposes of establishing enforceable budgetary levels. \nOn June 8, 2022, the House of Representatives adopted H.Res. 1151, a deeming resolution for FY2023. H.Res. 1151 provided a committee spending allocation (302(a) allocation) to the House Appropriations Committee ($1.603 trillion). It also directed the chair of the House Budget Committee to subsequently file a statement in the Congressional Record that includes committee spending allocations for all other committees, as well as aggregate spending and revenue levels. (Those levels were filed on June 21, 2022.) H.Res. 1151 specified that the levels filed in the Congressional Record be consistent with the “most recent baseline of the Congressional Budget Office,” meaning that the committee spending allocations (other than for the Appropriations Committee) and the aggregate spending and revenue levels have been set at the levels currently projected under current law. \nIn addition to providing enforceable budgetary levels within the House, H.Res. 1151 grants authority to the chair of the House Budget Committee to “adjust” the budgetary levels provided under the deeming resolution in the future under specified circumstances. In addition, the resolution states that provisions designated as “emergency” shall be effectively exempt from House budgetary rules and specifies that certain accounts may receive advance appropriations for FY2024 and FY2025. \n',
        ],
      }),
    ),
    title: Type.Optional(
      Type.String({
        examples: ["Settings Budgetary Levels: The House's FY2023 Deeming Resolution"],
      }),
    ),
    topics: Type.Optional(Type.Array(TopicSchema)),
    updateDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2025-06-20T23:46:23Z'] }),
    ),
    url: Type.Optional(Type.String({ examples: ['www.congress.gov/crs-report/R47175'] })),
    version: Type.Optional(Type.Integer({ examples: [1] })),
  },
  { ref: 'CrsReportDetail' },
)

export type CrsReportDetail = Static<typeof CrsReportDetailSchema>

export const TreatySchema = Type.Object(
  {
    congressReceived: Type.Optional(Type.Integer({ examples: [89] })),
    congressConsidered: Type.Optional(Type.Integer({ examples: [89] })),
    number: Type.Optional(Type.Integer({ examples: [3] })),
    parts: Type.Optional(Type.Object({})),
    suffix: Type.Optional(Type.String({ examples: [''] })),
    topic: Type.Optional(Type.String({ examples: ['Dispute Settlement and Arbitration'] })),
    transmittedDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['1965-05-17T00:00:00Z'] }),
    ),
    updateDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2024-12-11T00:18:16Z'] }),
    ),
    url: Type.Optional(
      Type.String({ examples: ['https://api.congress.gov/v3/treaty/89/3?format=json'] }),
    ),
  },
  { ref: 'treaty' },
)

export type Treaty = Static<typeof TreatySchema>

export const Treaty2Schema = Type.Object(
  { treaties: Type.Optional(Type.Array(TreatySchema)) },
  { ref: 'Treaty' },
)

export type Treaty2 = Static<typeof Treaty2Schema>

export const TreatyDetailSchema = Type.Object(
  {
    treaty: Type.Optional(
      Type.Object({
        actions: Type.Optional(
          Type.Object({
            count: Type.Optional(Type.Integer({ examples: [3] })),
            url: Type.Optional(
              Type.String({
                examples: ['https://api.congress.gov/v3/treaty/89/7/actions?format=json'],
              }),
            ),
          }),
        ),
        congressConsidered: Type.Optional(Type.Integer({ examples: [89] })),
        congressReceived: Type.Optional(Type.Integer({ examples: [89] })),
        countriesParties: Type.Optional(
          Type.Array(Type.Object({ name: Type.Optional(Type.String({ examples: ['Belgium'] })) })),
        ),
        inForceDate: Type.Optional(Type.String({ examples: [''] })),
        indexTerms: Type.Optional(
          Type.Array(Type.Object({ name: Type.Optional(Type.String({ examples: ['ENGLISH'] })) })),
        ),
        number: Type.Optional(Type.Integer({ examples: [7] })),
        oldNumber: Type.Optional(Type.String({ examples: ['G. 89-1'] })),
        oldNumberDisplayName: Type.Optional(
          Type.String({ examples: ['Ex. G, 89th Congress, 1st Session'] }),
        ),
        parts: Type.Optional(Type.Object({})),
        relatedDocs: Type.Optional(Type.Array(Type.Object({}))),
        resolutionText: Type.Optional(Type.String({ examples: [''] })),
        suffix: Type.Optional(Type.String({ examples: [''] })),
        titles: Type.Optional(
          Type.Array(
            Type.Object({
              title: Type.Optional(
                Type.String({
                  examples: [
                    'PROTOCOL MODIFYING CONVENTION WITH BELGIUM FOR THE AVOIDANCE OF DOUBLE TAXATION',
                  ],
                }),
              ),
              titleType: Type.Optional(Type.String({ examples: ['Treaty - Short Title'] })),
            }),
          ),
        ),
        topic: Type.Optional(Type.String({ examples: ['Taxation'] })),
        transmitted: Type.Optional(
          Type.String({ format: 'date-time', examples: ['1965-08-05T00:00:00Z'] }),
        ),
        updateDate: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2022-02-26T16:25:25Z'] }),
        ),
      }),
    ),
  },
  { ref: 'TreatyDetail' },
)

export type TreatyDetail = Static<typeof TreatyDetailSchema>

export const TreatyActionSchema = Type.Object(
  {
    actionCode: Type.Optional(Type.String({ examples: ['S05291'] })),
    actionDate: Type.Optional(Type.String({ format: 'date', examples: ['2022-08-03'] })),
    committee: Type.Optional(SenatecommitteeSchema),
    text: Type.Optional(
      Type.String({
        examples: [
          'Resolution of advice and consent to ratification agreed to as amended in Senate by Yea-Nay Vote. 95 - 1. Record Vote Number: 282.',
        ],
      }),
    ),
    type: Type.Optional(Type.String({ examples: ['Floor'] })),
  },
  { ref: 'treatyAction' },
)

export type TreatyAction = Static<typeof TreatyActionSchema>

export const TreatyActionsSchema = Type.Object(
  { actions: Type.Optional(Type.Array(TreatyActionSchema)) },
  { ref: 'TreatyActions' },
)

export type TreatyActions = Static<typeof TreatyActionsSchema>

export const TreatySubcommitteeSchema = Type.Object(
  {
    activities: Type.Optional(
      Type.Array(
        Type.Object({
          date: Type.Optional(
            Type.String({ format: 'date-time', examples: ['1965-10-19T04:00:00Z'] }),
          ),
          name: Type.Optional(Type.String({ examples: ['Reported By'] })),
        }),
      ),
    ),
    name: Type.Optional(Type.String({ examples: ['Foreign Relations Committee'] })),
    systemCode: Type.Optional(Type.String({ examples: ['ssfr01'] })),
    url: Type.Optional(
      Type.String({
        examples: ['https://api.congress.gov/v3/committee/senate/ssfr01?format=json'],
      }),
    ),
  },
  { ref: 'treatySubcommittee' },
)

export type TreatySubcommittee = Static<typeof TreatySubcommitteeSchema>

export const TreatyCommitteeSchema = Type.Object(
  {
    activities: Type.Optional(
      Type.Array(
        Type.Object({
          date: Type.Optional(
            Type.String({ format: 'date-time', examples: ['1965-10-19T04:00:00Z'] }),
          ),
          name: Type.Optional(Type.String({ examples: ['Reported By'] })),
        }),
      ),
    ),
    chamber: Type.Optional(Type.String({ examples: ['Senate'] })),
    name: Type.Optional(Type.String({ examples: ['Foreign Relations Committee'] })),
    subcommittees: Type.Optional(Type.Array(TreatySubcommitteeSchema)),
    systemCode: Type.Optional(Type.String({ examples: ['ssfr00'] })),
    type: Type.Optional(Type.String({ examples: ['Standing'] })),
    url: Type.Optional(
      Type.String({
        examples: ['https://api.congress.gov/v3/committee/senate/ssfr00?format=json'],
      }),
    ),
  },
  { ref: 'treatyCommittee' },
)

export type TreatyCommittee = Static<typeof TreatyCommitteeSchema>

export const TreatyCommitteesSchema = Type.Object(
  { treatyCommittees: Type.Optional(Type.Array(TreatyCommitteeSchema)) },
  { ref: 'TreatyCommittees' },
)

export type TreatyCommittees = Static<typeof TreatyCommitteesSchema>

export const FormatParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' })),
  ),
)
export const OffsetParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const FromDateTimeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ToDateTimeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SortParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CongressParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 1,
          () => 'must be >= 1',
        ),
        (value) => Number(value) <= 119,
        () => 'must be <= 119',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const BillTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('hr'),
      Type.Literal('s'),
      Type.Literal('hjres'),
      Type.Literal('sjres'),
      Type.Literal('hconres'),
      Type.Literal('sconres'),
      Type.Literal('hres'),
      Type.Literal('sres'),
    ]),
  ),
)
export const BillNumberParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
        (value) => Number(value) >= 1,
        () => 'must be >= 1',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const LawTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LawNumberParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const AmendmentTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AmendmentNumberParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CurrentMemberParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const BioguideIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StateCodeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DistrictParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const SessionParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal(1), Type.Literal(2)])),
)
export const VoteNumberParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const HousechamberParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'house' }))),
)
export const SenatechamberParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'senate' }))),
)
export const ChamberParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('house'), Type.Literal('senate'), Type.Literal('joint')]),
  ),
)
export const CommitteeCodeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ConferenceParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const ReportTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('hrpt'), Type.Literal('srpt'), Type.Literal('erpt')]),
  ),
)
export const ReportNumberParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const CrsReportNumberParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const JacketNumberParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const EventIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const YParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const MParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const DParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const VolumeNumberParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const IssueNumberParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const YearParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const MonthParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const DayParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const CommunicationTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('ec'), Type.Literal('ml'), Type.Literal('pm'), Type.Literal('pt')]),
  ),
)
export const SenateCommunicationTypeParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('ec'), Type.Literal('pm'), Type.Literal('pom')])),
)
export const CommunicationNumberParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const RequirementNumberParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const NominationNumberParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const OrdinalParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const TreatyNumberParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const TreatySuffixParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', in: 'query', name: 'api_key' }
