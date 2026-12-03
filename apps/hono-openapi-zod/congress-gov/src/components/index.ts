import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const BillSchema = z
  .object({
    congress: z
      .int()
      .meta({ examples: [119] })
      .exactOptional(),
    latestAction: z
      .object({
        actionDate: z.iso
          .date()
          .meta({ examples: ['2025-11-21'] })
          .exactOptional(),
        text: z
          .string()
          .meta({
            examples: [
              'Read twice and referred to the Committee on Agriculture, Nutrition, and Forestry.',
            ],
          })
          .exactOptional(),
      })
      .exactOptional(),
    number: z
      .string()
      .meta({ examples: [3281] })
      .exactOptional(),
    originChamber: z
      .string()
      .meta({ examples: ['Senate'] })
      .exactOptional(),
    originChamberCode: z
      .string()
      .meta({ examples: ['S'] })
      .exactOptional(),
    title: z
      .string()
      .meta({ examples: ['A bill to repeal certain provisions relating to nutrition.'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['S'] })
      .exactOptional(),
    updateDate: z.iso
      .date()
      .meta({ examples: ['2025-11-21'] })
      .exactOptional(),
    updateDateIncludingText: z.iso
      .date()
      .meta({ examples: ['2025-11-21'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['http://api.congress.gov/v3/bill/119/s/3281?format=xml'] })
      .exactOptional(),
  })
  .meta({ ref: 'Bill' })

export type Bill = z.infer<typeof BillSchema>

export const LawsSchema = z
  .object({
    number: z
      .string()
      .meta({ examples: ['117-108'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['Public Law'] })
      .exactOptional(),
  })
  .meta({ ref: 'laws' })

export type Laws = z.infer<typeof LawsSchema>

export const LawSchema = z
  .object({
    congress: z
      .int()
      .meta({ examples: [119] })
      .exactOptional(),
    latestAction: z
      .object({
        actionDate: z.iso
          .date()
          .meta({ examples: ['2025-11-21'] })
          .exactOptional(),
        text: z
          .string()
          .meta({ examples: ['Became Public Law No: 119-37.'] })
          .exactOptional(),
      })
      .exactOptional(),
    laws: z.array(LawsSchema).exactOptional(),
    number: z
      .string()
      .meta({ examples: ['2808'] })
      .exactOptional(),
    originChamber: z
      .string()
      .meta({ examples: ['House'] })
      .exactOptional(),
    originChamberCode: z
      .string()
      .meta({ examples: ['H'] })
      .exactOptional(),
    title: z
      .string()
      .meta({ examples: ['Homebuyers Privacy Protection Act'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['HR'] })
      .exactOptional(),
    updateDate: z.iso
      .date()
      .meta({ examples: ['2025-11-21'] })
      .exactOptional(),
    updateDateIncludingText: z.iso
      .date()
      .meta({ examples: ['2025-11-21'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/bill/119/hr/2808?format=json'] })
      .exactOptional(),
  })
  .meta({ ref: 'Law' })

export type Law = z.infer<typeof LawSchema>

export const CboCostSchema = z
  .object({
    description: z
      .string()
      .meta({
        examples: [
          'As ordered reported by the House Committee on Oversight and Accountability on September 20, 2023\n',
        ],
      })
      .exactOptional(),
    pubDate: z.iso
      .date()
      .meta({ examples: ['2023-10-10T19:58:00Z'] })
      .exactOptional(),
    title: z
      .string()
      .meta({
        examples: ['H.R. 4984, D.C. Robert F. Kennedy Memorial Stadium Campus Revitalization Act'],
      })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://www.cbo.gov/publication/59651'] })
      .exactOptional(),
  })
  .meta({ ref: 'cboCost' })

export type CboCost = z.infer<typeof CboCostSchema>

export const CommitteeReportSchema = z
  .object({
    citation: z
      .string()
      .meta({ examples: ['H. Rept. 118-400'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/committee-report/118/HRPT/400?format=json'] })
      .exactOptional(),
  })
  .meta({ ref: 'committeeReport' })

export type CommitteeReport = z.infer<typeof CommitteeReportSchema>

export const SponsorSchema = z
  .object({
    bioguideId: z
      .string()
      .meta({ examples: ['G000555'] })
      .exactOptional(),
    firstName: z
      .string()
      .meta({ examples: ['Bill'] })
      .exactOptional(),
    lastName: z
      .string()
      .meta({ examples: ['Washington'] })
      .exactOptional(),
    fullName: z
      .string()
      .meta({ examples: ['Senator Bill Washington [I-NY]'] })
      .exactOptional(),
    isByRequest: z
      .string()
      .meta({ examples: ['N'] })
      .exactOptional(),
    middleName: z
      .string()
      .meta({ examples: ['J.'] })
      .exactOptional(),
    party: z
      .string()
      .meta({ examples: ['I'] })
      .exactOptional(),
    state: z
      .string()
      .meta({ examples: ['VA'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/member/G000555?format=json'] })
      .exactOptional(),
  })
  .meta({ ref: 'Sponsor' })

export type Sponsor = z.infer<typeof SponsorSchema>

export const LawNumberSchema = z
  .object({
    actions: z
      .object({
        count: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['https://api.congress.gov/v3/law/118/hr/4984/actions?format=json'] })
          .exactOptional(),
      })
      .exactOptional(),
    cboCostEstimates: z.array(CboCostSchema).exactOptional(),
    committeeReports: z.array(CommitteeReportSchema).exactOptional(),
    committees: z
      .object({
        count: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        url: z
          .string()
          .meta({
            examples: ['https://api.congress.gov/v3/law/118/hr/4984/committees?format=json'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    congress: z
      .int()
      .meta({ examples: [118] })
      .exactOptional(),
    constitutionalAuthorityStatementText: z
      .string()
      .meta({
        examples: [
          '<pre>\n[Congressional Record Volume 169, Number 130 (Thursday, July 27, 2023)]\n[House]\n[Pages H4143-H4144]\nFrom the Congressional Record Online through the Government Publishing Office [<a href="https://www.gpo.gov">www.gpo.gov</a>]\nBy Mr. COMER:\nH.R. 4984.\nCongress has the power to enact this legislation pursuant\nto the following:\nArticle I, Section 8, Clause 17 of the U.S. Constitution,\nin that the legislation ``to exercise exclusive Legislation\nin all Cases\n[[Page H4144]]\nwhatsoever, over such District (not exceeding ten Miles\nsquare) as may, by Cession of particular States, and the\nAcceptance of Congress, become the Seat of the Government of\nthe United States, and to exercise like Authority over all\nPlaces purchased by the Consent of the Legislature of the\nState in which the Same shall be, for the Erection of Forts,\nMagazines, Arsenals, dock-Yards, and other needful\nBuildings.\'\'\nThe single subject of this legislation is:\nTo transfer administrative jurisdiction of the District of\nColumbia RFK Memorial Stadium campus from the Secretary of\nthe Interior to the Administrator of General Services and\nauthorize a new lease with D.C. for redevelopment.\n</pre>',
        ],
      })
      .exactOptional(),
    cosponsors: z
      .object({
        count: z
          .int()
          .meta({ examples: [21] })
          .exactOptional(),
        url: z
          .string()
          .meta({
            examples: ['https://api.congress.gov/v3/law/118/hr/4984/cosponsors?format=json'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    introducedDate: z.iso
      .date()
      .meta({ examples: ['2023-07-27'] })
      .exactOptional(),
    latestAction: z
      .object({
        actionDate: z.iso
          .date()
          .meta({ examples: ['2025-01-06'] })
          .exactOptional(),
        text: z
          .string()
          .meta({ examples: ['Became Public Law No: 118-274.'] })
          .exactOptional(),
      })
      .exactOptional(),
    laws: z.array(LawsSchema).exactOptional(),
    number: z
      .string()
      .meta({ examples: ['4984'] })
      .exactOptional(),
    originChamber: z
      .string()
      .meta({ examples: ['House'] })
      .exactOptional(),
    originChamberCode: z
      .string()
      .meta({ examples: ['H'] })
      .exactOptional(),
    policyArea: z
      .object({
        name: z
          .string()
          .meta({ examples: ['Government Operations and Politics'] })
          .exactOptional(),
      })
      .exactOptional(),
    sponsors: z.array(SponsorSchema).exactOptional(),
    subjects: z
      .object({
        count: z
          .int()
          .meta({ examples: [11] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['https://api.congress.gov/v3/bill/118/hr/4984/subjects?format=json'] })
          .exactOptional(),
      })
      .exactOptional(),
    summaries: z
      .object({
        count: z
          .int()
          .meta({ examples: [5] })
          .exactOptional(),
        url: z
          .url()
          .meta({
            examples: ['https://api.congress.gov/v3/bill/118/hr/4984/summaries?format=json'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    textVersions: z
      .object({
        count: z
          .int()
          .meta({ examples: [6] })
          .exactOptional(),
        url: z
          .url()
          .meta({
            examples: ['https://api.congress.gov/v3/bill/118/hr/4984/textversions?format=json'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    title: z
      .string()
      .meta({ examples: ['D.C. Robert F. Kennedy Memorial Stadium Campus Revitalization Act'] })
      .exactOptional(),
    titles: z
      .object({
        count: z
          .int()
          .meta({ examples: [9] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['https://api.congress.gov/v3/bill/118/hr/4984/titles?format=json'] })
          .exactOptional(),
      })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['HR'] })
      .exactOptional(),
    updateDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2025-05-27T14:16:54Z'] })
      .exactOptional(),
    updateDateIncludingText: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2025-05-27T14:16:54Z'] })
      .exactOptional(),
  })
  .meta({ ref: 'LawNumber' })

export type LawNumber = z.infer<typeof LawNumberSchema>

export const BillDetailSchema = z
  .object({
    actions: z
      .object({
        count: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['https://api.congress.gov/v3/bill/117/s/1234/actions?format=json'] })
          .exactOptional(),
      })
      .exactOptional(),
    committees: z
      .object({
        count: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        url: z
          .string()
          .meta({
            examples: ['https://api.congress.gov/v3/bill/117/s/1234/committees?format=json'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    congress: z
      .int()
      .meta({ examples: [117] })
      .exactOptional(),
    introducedDate: z.iso
      .date()
      .meta({ examples: ['2019-01-01'] })
      .exactOptional(),
    latestAction: z
      .object({
        actionDate: z.iso
          .date()
          .meta({ examples: ['2019-01-01'] })
          .exactOptional(),
        text: z.string().exactOptional(),
      })
      .exactOptional(),
    legislationUrl: z
      .url()
      .meta({ examples: ['https://www.congress.gov/bill/117th-congress/senate-bill/1234'] })
      .exactOptional(),
    number: z
      .string()
      .meta({ examples: [1234] })
      .exactOptional(),
    originChamber: z
      .string()
      .meta({ examples: ['Senate'] })
      .exactOptional(),
    originChamberCode: z
      .string()
      .meta({ examples: ['S'] })
      .exactOptional(),
    policyArea: z
      .object({
        name: z
          .string()
          .meta({ examples: ['Health'] })
          .exactOptional(),
      })
      .exactOptional(),
    relatedBills: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/bill/117/s/1234/relatedbills?format=json'] })
      .exactOptional(),
    sponsors: z.array(SponsorSchema).exactOptional(),
  })
  .meta({ ref: 'BillDetail' })

export type BillDetail = z.infer<typeof BillDetailSchema>

export const ActionsSchema = z
  .object({
    actionCode: z
      .string()
      .meta({ examples: ['36000'] })
      .exactOptional(),
    actionDate: z.iso
      .date()
      .meta({ examples: ['2019-01-01'] })
      .exactOptional(),
    sourceSystem: z
      .object({
        code: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Library of Congress'] })
          .exactOptional(),
      })
      .exactOptional(),
    text: z
      .string()
      .meta({ examples: ['Became Public Law No: 117-108.'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['BecameLaw'] })
      .exactOptional(),
  })
  .meta({ ref: 'Actions' })

export type Actions = z.infer<typeof ActionsSchema>

export const AmendmentsSchema = z
  .object({
    congress: z
      .int()
      .meta({ examples: [117] })
      .exactOptional(),
    description: z
      .string()
      .meta({
        examples: [
          'Pursuant to the provisions of H. Res. 912, the amendment in the nature of a substitute consisting of the text of Rules Committee Print 117-32 is considered as adopted.',
        ],
      })
      .exactOptional(),
    latestAction: z
      .object({
        actionDate: z.iso
          .date()
          .meta({ examples: ['2019-01-01'] })
          .exactOptional(),
        text: z
          .string()
          .meta({
            examples: [
              'On agreeing to the Maloney, Carolyn B. amendment (A002) Agreed to by voice vote. ',
            ],
          })
          .exactOptional(),
      })
      .exactOptional(),
    number: z
      .string()
      .meta({ examples: ['173'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['HAMDT'] })
      .exactOptional(),
    updateDate: z.iso
      .date()
      .meta({ examples: ['2022-02-18T16:38:41Z'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/amendment/117/hamdt/173?format=json'] })
      .exactOptional(),
  })
  .meta({ ref: 'Amendments' })

export type Amendments = z.infer<typeof AmendmentsSchema>

export const ActivitySchema = z
  .object({
    date: z.iso
      .date()
      .meta({ examples: ['2019-01-01'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Reported By'] })
      .exactOptional(),
  })
  .meta({ ref: 'Activity' })

export type Activity = z.infer<typeof ActivitySchema>

export const CommitteeSchema = z
  .object({
    activities: z.array(ActivitySchema).exactOptional(),
    chamber: z
      .string()
      .meta({ examples: ['House'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['House Committee on the Judiciary'] })
      .exactOptional(),
    systemCode: z
      .string()
      .meta({ examples: ['hsgo00'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['Standing'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/committee/house/hsgo00?format=json'] })
      .exactOptional(),
  })
  .meta({ ref: 'Committee' })

export type Committee = z.infer<typeof CommitteeSchema>

export const CoSponsorSchema = z
  .object({
    bioguidId: z
      .string()
      .meta({ examples: ['F000450'] })
      .exactOptional(),
    district: z
      .int()
      .meta({ examples: [5] })
      .exactOptional(),
    firstName: z
      .string()
      .meta({ examples: ['Virginia'] })
      .exactOptional(),
    fullName: z
      .string()
      .meta({ examples: ['Rep. Foxx, Virginia [R-NC-5]'] })
      .exactOptional(),
    isOriginalCosponsor: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    lastName: z
      .string()
      .meta({ examples: ['Foxx'] })
      .exactOptional(),
    party: z
      .string()
      .meta({ examples: ['R'] })
      .exactOptional(),
    sponsorshipDate: z.iso
      .date()
      .meta({ examples: ['2021-05-11'] })
      .exactOptional(),
    state: z
      .string()
      .meta({ examples: ['NC'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/member/F000450?format=json'] })
      .exactOptional(),
  })
  .meta({ ref: 'CoSponsor' })

export type CoSponsor = z.infer<typeof CoSponsorSchema>

export const RelationshipDetailsSchema = z
  .object({
    identifiedBy: z
      .string()
      .meta({ examples: ['CRS'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['Related Bill'] })
      .exactOptional(),
  })
  .meta({ ref: 'relationshipDetails' })

export type RelationshipDetails = z.infer<typeof RelationshipDetailsSchema>

export const RelatedBillsSchema = z
  .object({
    congress: z
      .int()
      .meta({ examples: [117] })
      .exactOptional(),
    lastestAction: z
      .object({
        actionDate: z.iso
          .date()
          .meta({ examples: ['2019-01-01'] })
          .exactOptional(),
        text: z
          .string()
          .meta({
            examples: [
              'On agreeing to the Maloney, Carolyn B. amendment (A002) Agreed to by voice vote. ',
            ],
          })
          .exactOptional(),
      })
      .exactOptional(),
    number: z
      .int()
      .meta({ examples: [1720] })
      .exactOptional(),
    relationshipDetails: z.array(RelationshipDetailsSchema).exactOptional(),
  })
  .meta({ ref: 'RelatedBills' })

export type RelatedBills = z.infer<typeof RelatedBillsSchema>

export const LegislativeSubjectsSchema = z
  .object({
    name: z
      .string()
      .meta({ examples: ['Congressional oversight'] })
      .exactOptional(),
    updateDate: z.iso
      .date()
      .meta({ examples: ['2022-02-18T16:38:41Z'] })
      .exactOptional(),
  })
  .meta({ ref: 'legislativeSubjects' })

export type LegislativeSubjects = z.infer<typeof LegislativeSubjectsSchema>

export const PolicyAreaSchema = z
  .object({
    name: z
      .string()
      .meta({ examples: ['Government Operations and Politics'] })
      .exactOptional(),
  })
  .meta({ ref: 'policyArea' })

export type PolicyArea = z.infer<typeof PolicyAreaSchema>

export const SubjectsSchema = z
  .object({
    legislativeSubjects: z.array(LegislativeSubjectsSchema).exactOptional(),
    policyArea: PolicyAreaSchema.exactOptional(),
  })
  .meta({ ref: 'Subjects' })

export type Subjects = z.infer<typeof SubjectsSchema>

export const BillSummariesArraySchema = z
  .object({
    actionDate: z.iso
      .date()
      .meta({ examples: ['2022-02-18T16:38:41Z'] })
      .exactOptional(),
    actionDesc: z
      .string()
      .meta({ examples: ['Passed Senate'] })
      .exactOptional(),
    text: z
      .string()
      .meta({
        examples: [
          '<p><strong>COVID-19 Medical Production Act</strong></p> <p>This bill provides additional funding for FY2021 to acquire medical supplies, vaccines, and other equipment to combat COVID-19 (i.e., coronavirus disease 2019) using authorities under the Defense Production Act of 1950. That act confers on the President a broad set of authorities to influence domestic industry to provide essential materials and goods for the national defense.</p> <p>This funding is available through FY2025. Beginning in FY2023, it may be used to meet public health needs to address any pathogen determined by the President to have the potential to create a public health emergency.</p>',
        ],
      })
      .exactOptional(),
    updateDate: z.iso
      .date()
      .meta({ examples: ['2022-02-18T16:38:41Z'] })
      .exactOptional(),
    versionCode: z
      .string()
      .meta({ examples: ['173'] })
      .exactOptional(),
  })
  .meta({ ref: 'billSummariesArray' })

export type BillSummariesArray = z.infer<typeof BillSummariesArraySchema>

export const BillSummariesSchema = z.array(BillSummariesArraySchema).meta({ ref: 'BillSummaries' })

export type BillSummaries = z.infer<typeof BillSummariesSchema>

export const FormatsSchema = z
  .object({
    type: z
      .string()
      .meta({ examples: ['Formatted Text'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://www.congress.gov/117/bills/hr3076/BILLS-117hr3076enr.htm'] })
      .exactOptional(),
  })
  .meta({ ref: 'formats' })

export type Formats = z.infer<typeof FormatsSchema>

export const TextVersionsSchema = z
  .object({
    date: z.iso
      .date()
      .meta({ examples: ['2022-02-18T16:38:41Z'] })
      .exactOptional(),
    formats: z.array(FormatsSchema).exactOptional(),
    type: z
      .string()
      .meta({ examples: ['Enrolled Bill'] })
      .exactOptional(),
  })
  .meta({ ref: 'textVersions' })

export type TextVersions = z.infer<typeof TextVersionsSchema>

export const TextSchema = z.array(TextVersionsSchema).meta({ ref: 'Text' })

export type Text = z.infer<typeof TextSchema>

export const TitlesArraySchema = z
  .object({
    title: z
      .string()
      .meta({
        examples: [
          'A bill to amend the Health and Human Services Act of 1968 to provide for the establishment of a national health care system.',
        ],
      })
      .exactOptional(),
    updateDate: z.iso
      .date()
      .meta({ examples: ['2022-02-18T16:38:41Z'] })
      .exactOptional(),
    titleType: z
      .string()
      .meta({ examples: ['Display Title'] })
      .exactOptional(),
    titleTypeCode: z
      .int()
      .meta({ examples: [45] })
      .exactOptional(),
    billTextVersionCode: z
      .string()
      .meta({ examples: ['RH'] })
      .exactOptional(),
    billTextVersionName: z
      .string()
      .meta({ examples: ['Reported in House'] })
      .exactOptional(),
  })
  .meta({ ref: 'titlesArray' })

export type TitlesArray = z.infer<typeof TitlesArraySchema>

export const TitlesSchema = z.array(TitlesArraySchema).meta({ ref: 'Titles' })

export type Titles = z.infer<typeof TitlesSchema>

export const AmendmentSchema = z
  .object({
    congress: z
      .int()
      .meta({ examples: [117] })
      .exactOptional(),
    description: z
      .string()
      .meta({
        examples: ['Amendment changes the effective date of the bill to the date of enactment.'],
      })
      .exactOptional(),
    latestAction: z
      .object({
        actionDate: z.iso
          .date()
          .meta({ examples: ['2021-08-08'] })
          .exactOptional(),
        actionTime: z
          .string()
          .regex(
            /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
          )
          .meta({ examples: ['12:00:00'] })
          .exactOptional(),
        text: z
          .string()
          .meta({
            examples: [
              'Amendment SA 2137 agreed to in Senate by Yea-Nay Vote. 69 - 28. Record Vote Number: 312.',
            ],
          })
          .exactOptional(),
      })
      .exactOptional(),
    number: z
      .string()
      .meta({ examples: ['2137'] })
      .exactOptional(),
    purpose: z
      .string()
      .meta({ examples: ['In the nature of a substitute.'] })
      .exactOptional(),
    type: z.string().exactOptional(),
    updateDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-08-08T12:00:00Z'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/amendment/117/samdt/2137?format=json'] })
      .exactOptional(),
  })
  .meta({ ref: 'Amendment' })

export type Amendment = z.infer<typeof AmendmentSchema>

export const AmendedBillSchema = z
  .object({
    congress: z
      .int()
      .meta({ examples: [117] })
      .exactOptional(),
    number: z
      .string()
      .meta({ examples: ['5'] })
      .exactOptional(),
    originChamber: z
      .string()
      .meta({ examples: ['Senate'] })
      .exactOptional(),
    originChamberCode: z
      .string()
      .meta({ examples: ['S'] })
      .exactOptional(),
    title: z
      .string()
      .meta({
        examples: [
          'A concurrent resolution setting forth the congressional budget for the United States Government for fiscal year 2021 and setting forth the appropriate budgetary levels for fiscal years 2022 through 2030.',
        ],
      })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['SCONRES'] })
      .exactOptional(),
    updateDateIncludingText: z.iso
      .date()
      .meta({ examples: ['2025-04-07'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/bill/117/sconres/5?format=json'] })
      .exactOptional(),
  })
  .meta({ ref: 'amendedBill' })

export type AmendedBill = z.infer<typeof AmendedBillSchema>

export const TextVersionSchema = z
  .object({
    count: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/amendment/117/samdt/4/text?format=json'] })
      .exactOptional(),
  })
  .meta({ ref: 'textVersion' })

export type TextVersion = z.infer<typeof TextVersionSchema>

export const AmendmentNumberSchema = z
  .object({
    actions: z
      .object({
        count: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        url: z
          .url()
          .meta({
            examples: ['https://api.congress.gov/v3/amendment/117/samdt/4/actions?format=json'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    amendedBill: AmendedBillSchema.exactOptional(),
    chamber: z.string().exactOptional(),
    congress: z
      .int()
      .meta({ examples: [117] })
      .exactOptional(),
    number: z
      .string()
      .meta({ examples: ['2137'] })
      .exactOptional(),
    sponsors: z.array(SponsorSchema).exactOptional(),
    submittedDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-02-02T05:00:00Z'] })
      .exactOptional(),
    textVersions: TextVersionSchema.exactOptional(),
    type: z.string().exactOptional(),
    updateDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-08-08T12:00:00Z'] })
      .exactOptional(),
  })
  .meta({ ref: 'AmendmentNumber' })

export type AmendmentNumber = z.infer<typeof AmendmentNumberSchema>

export const RecordedVoteSchema = z
  .object({
    chamber: z
      .string()
      .meta({ examples: ['Senate'] })
      .exactOptional(),
    congress: z
      .int()
      .meta({ examples: [117] })
      .exactOptional(),
    date: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-08-08T12:00:00Z'] })
      .exactOptional(),
    rollNumber: z
      .int()
      .meta({ examples: [312] })
      .exactOptional(),
    sessionNumber: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    url: z
      .url()
      .meta({
        examples: [
          'https://www.senate.gov/legislative/LIS/roll_call_votes/vote1171/vote_117_1_00312.xml',
        ],
      })
      .exactOptional(),
  })
  .meta({ ref: 'recordedVote' })

export type RecordedVote = z.infer<typeof RecordedVoteSchema>

export const SourceSystemSchema = z
  .object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Senate'] })
      .exactOptional(),
  })
  .meta({ ref: 'sourceSystem' })

export type SourceSystem = z.infer<typeof SourceSystemSchema>

export const AmendmentActionsSchema = z
  .object({
    actionDate: z.iso
      .date()
      .meta({ examples: ['2021-08-08'] })
      .exactOptional(),
    recordedVotes: z.array(RecordedVoteSchema).exactOptional(),
    sourceSystem: SourceSystemSchema.exactOptional(),
    text: z
      .string()
      .meta({
        examples: [
          'Amendment SA 2137 agreed to in Senate by Yea-Nay Vote. 69 - 28. Record Vote Number: 312.',
        ],
      })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['Floor'] })
      .exactOptional(),
  })
  .meta({ ref: 'amendmentActions' })

export type AmendmentActions = z.infer<typeof AmendmentActionsSchema>

export const AmendmentActions2Schema = z
  .array(AmendmentActionsSchema)
  .meta({ ref: 'AmendmentActions' })

export type AmendmentActions2 = z.infer<typeof AmendmentActions2Schema>

export const AmendmentCosponsorsSchema = z
  .array(CoSponsorSchema)
  .meta({ ref: 'AmendmentCosponsors' })

export type AmendmentCosponsors = z.infer<typeof AmendmentCosponsorsSchema>

export const AmendmentAmendmentsSchema = z
  .array(AmendmentSchema)
  .meta({ ref: 'AmendmentAmendments' })

export type AmendmentAmendments = z.infer<typeof AmendmentAmendmentsSchema>

export const AmendmentTextSchema = z.array(TextVersionsSchema).meta({ ref: 'AmendmentText' })

export type AmendmentText = z.infer<typeof AmendmentTextSchema>

export const SummaryBillSchema = z
  .object({
    congress: z
      .int()
      .meta({ examples: [117] })
      .exactOptional(),
    number: z
      .string()
      .meta({ examples: [1234] })
      .exactOptional(),
    originChamber: z
      .string()
      .meta({ examples: ['Senate'] })
      .exactOptional(),
    originChamberCode: z
      .string()
      .meta({ examples: ['S'] })
      .exactOptional(),
    title: z
      .string()
      .meta({ examples: ['Pay Our Capitol Police Act'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['HR'] })
      .exactOptional(),
    updateDateIncludingText: z.iso
      .date()
      .meta({ examples: ['2021-08-08'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/bill/117/hr/1234?format=json'] })
      .exactOptional(),
  })
  .meta({ ref: 'summaryBill' })

export type SummaryBill = z.infer<typeof SummaryBillSchema>

export const SummariesArraySchema = z
  .object({
    actionDate: z.iso
      .date()
      .meta({ examples: ['2022-02-18T16:38:41Z'] })
      .exactOptional(),
    actionDesc: z
      .string()
      .meta({ examples: ['Passed Senate'] })
      .exactOptional(),
    bill: SummaryBillSchema.exactOptional(),
    currentChamber: z
      .string()
      .meta({ examples: ['Senate'] })
      .exactOptional(),
    currentChamberCode: z
      .string()
      .meta({ examples: ['S'] })
      .exactOptional(),
    lastSummaryUpdateDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-02-18T16:38:41Z'] })
      .exactOptional(),
    text: z
      .string()
      .meta({
        examples: [
          '<p><strong>COVID-19 Medical Production Act</strong></p> <p>This bill provides additional funding for FY2021 to acquire medical supplies, vaccines, and other equipment to combat COVID-19 (i.e., coronavirus disease 2019) using authorities under the Defense Production Act of 1950. That act confers on the President a broad set of authorities to influence domestic industry to provide essential materials and goods for the national defense.</p> <p>This funding is available through FY2025. Beginning in FY2023, it may be used to meet public health needs to address any pathogen determined by the President to have the potential to create a public health emergency.</p>',
        ],
      })
      .exactOptional(),
    updateDate: z.iso
      .date()
      .meta({ examples: ['2022-02-18T16:38:41Z'] })
      .exactOptional(),
    versionCode: z
      .string()
      .meta({ examples: ['173'] })
      .exactOptional(),
  })
  .meta({ ref: 'summariesArray' })

export type SummariesArray = z.infer<typeof SummariesArraySchema>

export const SummariesSchema = z.array(SummariesArraySchema).meta({ ref: 'Summaries' })

export type Summaries = z.infer<typeof SummariesSchema>

export const SessionsSchema = z
  .object({
    chamber: z
      .string()
      .meta({ examples: ['House of Representatives'] })
      .exactOptional(),
    number: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    startDate: z.iso
      .date()
      .meta({ examples: ['2019-01-01'] })
      .exactOptional(),
    endDate: z.iso
      .date()
      .meta({ examples: ['2020-01-01'] })
      .exactOptional(),
  })
  .meta({ ref: 'Sessions' })

export type Sessions = z.infer<typeof SessionsSchema>

export const CongressSchema = z
  .object({
    endYear: z
      .string()
      .meta({ examples: ['2022'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['117th Congress'] })
      .exactOptional(),
    sessions: z.array(SessionsSchema).exactOptional(),
    startYear: z
      .string()
      .meta({ examples: ['2021'] })
      .exactOptional(),
  })
  .meta({ ref: 'Congress' })

export type Congress = z.infer<typeof CongressSchema>

export const CongressesSchema = z.array(CongressSchema).meta({ ref: 'Congresses' })

export type Congresses = z.infer<typeof CongressesSchema>

export const MemberTermsSchema = z
  .object({
    chamber: z
      .string()
      .meta({ examples: ['House of Representatives'] })
      .exactOptional(),
    startYear: z
      .int()
      .meta({ examples: [1991] })
      .exactOptional(),
  })
  .meta({ ref: 'memberTerms' })

export type MemberTerms = z.infer<typeof MemberTermsSchema>

export const MembersSchema = z
  .object({
    bioguideId: z
      .string()
      .meta({ examples: ['N000147'] })
      .exactOptional(),
    depiction: z
      .object({
        attribution: z
          .string()
          .meta({ examples: ['Congressional Pictorial Directory'] })
          .exactOptional(),
        imageUrl: z
          .url()
          .meta({
            examples: ['https://www.congress.gov/img/member/116_dg_dc_norton_eleanor_200.jpg'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Norton, Eleanor Holmes'] })
      .exactOptional(),
    partyName: z
      .string()
      .meta({ examples: ['Democratic'] })
      .exactOptional(),
    state: z
      .string()
      .meta({ examples: ['District of Columbia'] })
      .exactOptional(),
    terms: z.object({ item: z.array(MemberTermsSchema).exactOptional() }).exactOptional(),
    updateDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2025-11-12T08:45:43Z'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/member/N000147?format=json'] })
      .exactOptional(),
  })
  .meta({ ref: 'Members' })

export type Members = z.infer<typeof MembersSchema>

export const LeadershipSchema = z
  .object({
    congress: z
      .int()
      .meta({ examples: [113] })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['President Pro Tempore'] })
      .exactOptional(),
  })
  .meta({ ref: 'leadership' })

export type Leadership = z.infer<typeof LeadershipSchema>

export const PartyHistorySchema = z
  .object({
    partyAbbreviation: z
      .string()
      .meta({ examples: ['D'] })
      .exactOptional(),
    partyName: z
      .string()
      .meta({ examples: ['Democrat'] })
      .exactOptional(),
    startYear: z
      .int()
      .meta({ examples: [1975] })
      .exactOptional(),
  })
  .meta({ ref: 'partyHistory' })

export type PartyHistory = z.infer<typeof PartyHistorySchema>

export const MemberDetailTermsSchema = z
  .object({
    chamber: z
      .string()
      .meta({ examples: ['Senate'] })
      .exactOptional(),
    congress: z
      .int()
      .meta({ examples: [116] })
      .exactOptional(),
    endYear: z
      .int()
      .meta({ examples: [2021] })
      .exactOptional(),
    memberType: z
      .string()
      .meta({ examples: ['Senator'] })
      .exactOptional(),
    startYear: z
      .int()
      .meta({ examples: [2019] })
      .exactOptional(),
    stateCode: z
      .string()
      .meta({ examples: ['VT'] })
      .exactOptional(),
    stateName: z
      .string()
      .meta({ examples: ['Vermont'] })
      .exactOptional(),
  })
  .meta({ ref: 'memberDetailTerms' })

export type MemberDetailTerms = z.infer<typeof MemberDetailTermsSchema>

export const MemberSchema = z
  .object({
    bioguideId: z
      .string()
      .meta({ examples: ['L000174'] })
      .exactOptional(),
    birthYear: z
      .string()
      .meta({ examples: ['1940'] })
      .exactOptional(),
    cosponsoredLegislation: z
      .object({
        count: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        url: z
          .string()
          .meta({
            examples: ['https://api.congress.gov/v3/member/L000174/cosponsored-legislation"'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    depiction: z
      .object({
        attribution: z
          .string()
          .meta({
            examples: [
              '<a href="\\&quot;https://www.senate.gov/artandhistory/history/common/generic/Photo_Collection_of_the_Senate_Historical_Office.htm\\&quot;">Courtesy U.S. Senate Historical Office</a>',
            ],
          })
          .exactOptional(),
        imageUrl: z
          .url()
          .meta({ examples: ['https://www.congress.gov/img/member/l000174_200.jpg'] })
          .exactOptional(),
      })
      .exactOptional(),
    directOrderName: z
      .string()
      .meta({ examples: ['Patrick J. Leahy'] })
      .exactOptional(),
    firstName: z
      .string()
      .meta({ examples: ['Patrick'] })
      .exactOptional(),
    honorificName: z
      .string()
      .meta({ examples: ['Mr.'] })
      .exactOptional(),
    invertedOrderName: z
      .string()
      .meta({ examples: ['Leahy, Patrick J.'] })
      .exactOptional(),
    lastname: z
      .string()
      .meta({ examples: ['Leahy'] })
      .exactOptional(),
    leadership: z.array(LeadershipSchema).exactOptional(),
    partyHistory: z.array(PartyHistorySchema).exactOptional(),
    sponsoredLegislation: z
      .object({
        count: z
          .int()
          .meta({ examples: [1768] })
          .exactOptional(),
        url: z
          .url()
          .meta({ examples: ['https://api.congress.gov/v3/member/L000174/sponsored-legislation'] })
          .exactOptional(),
      })
      .exactOptional(),
    state: z
      .string()
      .meta({ examples: ['Vermont'] })
      .exactOptional(),
    terms: z.array(MemberDetailTermsSchema).exactOptional(),
    updateDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-11-07T13:42:19Z'] })
      .exactOptional(),
  })
  .meta({ ref: 'Member' })

export type Member = z.infer<typeof MemberSchema>

export const LatestActionSchema = z
  .object({
    actionDate: z.iso
      .date()
      .meta({ examples: ['2022-06-16'] })
      .exactOptional(),
    text: z
      .string()
      .meta({ examples: ['Read twice and referred to the Committee on the Judiciary.'] })
      .exactOptional(),
  })
  .meta({ ref: 'latestAction' })

export type LatestAction = z.infer<typeof LatestActionSchema>

export const SponsoredLegislationSchema = z
  .object({
    congress: z
      .int()
      .meta({ examples: [117] })
      .exactOptional(),
    introducedDate: z.iso
      .date()
      .meta({ examples: ['2022-06-16'] })
      .exactOptional(),
    latestAction: LatestActionSchema.exactOptional(),
    number: z
      .string()
      .meta({ examples: ['4417'] })
      .exactOptional(),
    policyArea: PolicyAreaSchema.exactOptional(),
    title: z
      .string()
      .meta({ examples: ['Patent Trial and Appeal Board Reform Act of 2022'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['S'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/bill/117/s/4417?format=json'] })
      .exactOptional(),
  })
  .meta({ ref: 'sponsoredLegislation' })

export type SponsoredLegislation = z.infer<typeof SponsoredLegislationSchema>

export const MemberSponsoredLegislationSchema = z
  .array(SponsoredLegislationSchema)
  .meta({ ref: 'MemberSponsoredLegislation' })

export type MemberSponsoredLegislation = z.infer<typeof MemberSponsoredLegislationSchema>

export const HouseVoteSchema = z
  .object({
    congress: z
      .int()
      .meta({ examples: [119] })
      .exactOptional(),
    identifier: z
      .int()
      .meta({ examples: [1191202517] })
      .exactOptional(),
    legislationNumber: z
      .string()
      .meta({ examples: ['30'] })
      .exactOptional(),
    legislationType: z
      .string()
      .meta({ examples: ['HR'] })
      .exactOptional(),
    legislationUrl: z
      .url()
      .meta({ examples: ['https://congress.gov/bill/119/house-bill/30'] })
      .exactOptional(),
    result: z
      .string()
      .meta({ examples: ['Passed'] })
      .exactOptional(),
    rollCallNumber: z
      .int()
      .meta({ examples: [17] })
      .exactOptional(),
    sessionNumber: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    sourceDataURL: z
      .string()
      .meta({ examples: ['https://clerk.house.gov/evs/2025/roll017.xml'] })
      .exactOptional(),
    startDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2025-01-16T11:00:00-05:00'] })
      .exactOptional(),
    updateDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2025-04-18T08:44:47-04:00'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/house-vote/119/1/17'] })
      .exactOptional(),
    voteType: z
      .string()
      .meta({ examples: ['Yea-and-Nay'] })
      .exactOptional(),
  })
  .meta({ ref: 'HouseVote' })

export type HouseVote = z.infer<typeof HouseVoteSchema>

export const HouseVoteNumberBaseSchema = z
  .object({
    congress: z
      .int()
      .meta({ examples: [119] })
      .exactOptional(),
    identifier: z
      .int()
      .meta({ examples: [1191202517] })
      .exactOptional(),
    legislationNumber: z
      .string()
      .meta({ examples: ['30'] })
      .exactOptional(),
    legislationType: z
      .string()
      .meta({ examples: ['HR'] })
      .exactOptional(),
    legislationUrl: z
      .url()
      .meta({ examples: ['https://congress.gov/bill/119/house-bill/30'] })
      .exactOptional(),
    result: z
      .string()
      .meta({ examples: ['Passed'] })
      .exactOptional(),
    rollCallNumber: z
      .int()
      .meta({ examples: [17] })
      .exactOptional(),
    sessionNumber: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    sourceDataURL: z
      .string()
      .meta({ examples: ['https://clerk.house.gov/evs/2025/roll017.xml'] })
      .exactOptional(),
    startDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2025-01-16T11:00:00-05:00'] })
      .exactOptional(),
    updateDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2025-04-18T08:44:47-04:00'] })
      .exactOptional(),
    voteType: z
      .string()
      .meta({ examples: ['Yea-and-Nay'] })
      .exactOptional(),
  })
  .meta({ ref: 'HouseVoteNumberBase' })

export type HouseVoteNumberBase = z.infer<typeof HouseVoteNumberBaseSchema>

export const PartySchema = z
  .object({
    name: z
      .string()
      .meta({ examples: ['Republican'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['R'] })
      .exactOptional(),
  })
  .meta({ ref: 'party' })

export type Party = z.infer<typeof PartySchema>

export const VotePartySchema = z
  .object({
    nayTotal: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    notVotingTotal: z
      .int()
      .meta({ examples: [6] })
      .exactOptional(),
    presentTotal: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    voteParty: z
      .string()
      .meta({ examples: ['R'] })
      .exactOptional(),
    yeaTotal: z
      .int()
      .meta({ examples: [213] })
      .exactOptional(),
    party: PartySchema.exactOptional(),
  })
  .meta({ ref: 'voteParty' })

export type VoteParty = z.infer<typeof VotePartySchema>

export const HouseVoteResultsSchema = z
  .object({
    bioguideID: z
      .string()
      .meta({ examples: ['A000055'] })
      .exactOptional(),
    firstName: z
      .string()
      .meta({ examples: ['Robert'] })
      .exactOptional(),
    lastName: z
      .string()
      .meta({ examples: ['Aderholt'] })
      .exactOptional(),
    voteCast: z
      .string()
      .meta({ examples: ['Yea'] })
      .exactOptional(),
    voteParty: z
      .string()
      .meta({ examples: ['R'] })
      .exactOptional(),
    voteState: z
      .string()
      .meta({ examples: ['AL'] })
      .exactOptional(),
  })
  .meta({ ref: 'houseVoteResults' })

export type HouseVoteResults = z.infer<typeof HouseVoteResultsSchema>

export const HouseVoteNumberSchema = z
  .intersection(
    HouseVoteNumberBaseSchema,
    z.object({
      votePartyTotal: z.array(VotePartySchema).exactOptional(),
      voteQuestion: z
        .string()
        .meta({ examples: ['On Passage'] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'HouseVoteNumber' })

export type HouseVoteNumber = z.infer<typeof HouseVoteNumberSchema>

export const HouseVoteMembersSchema = z
  .intersection(
    HouseVoteNumberBaseSchema,
    z.object({
      results: z.array(HouseVoteResultsSchema).exactOptional(),
      voteQuestion: z
        .string()
        .meta({ examples: ['On Passage'] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'HouseVoteMembers' })

export type HouseVoteMembers = z.infer<typeof HouseVoteMembersSchema>

export const SubcommitteesSchema = z
  .object({
    name: z
      .string()
      .meta({ examples: ['Investigations and Oversight Subcommittee'] })
      .exactOptional(),
    systemCode: z
      .string()
      .meta({ examples: ['hspw01'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/committee/house/hspw01?format=json'] })
      .exactOptional(),
  })
  .meta({ ref: 'subcommittees' })

export type Subcommittees = z.infer<typeof SubcommitteesSchema>

export const ParentcommitteeSchema = z
  .object({
    name: z
      .string()
      .meta({ examples: ['Judiciary Committee'] })
      .exactOptional(),
    systemCode: z
      .string()
      .meta({ examples: ['hsju00'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/committee/house/hsju00?format=json'] })
      .exactOptional(),
  })
  .meta({ ref: 'parentcommittee' })

export type Parentcommittee = z.infer<typeof ParentcommitteeSchema>

export const CommitteesSchema = z
  .object({
    chamber: z
      .string()
      .meta({ examples: ['House'] })
      .exactOptional(),
    committeeTypeCode: z
      .string()
      .meta({ examples: ['Standing'] })
      .exactOptional(),
    updateDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2020-02-04T00:07:37Z'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Transportation and Infrastructure Committee'] })
      .exactOptional(),
    parent: ParentcommitteeSchema.exactOptional(),
    subcommittees: z.array(SubcommitteesSchema).exactOptional(),
    systemCode: z
      .string()
      .meta({ examples: ['hspw00'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/committee/house/hspw00?format=json'] })
      .exactOptional(),
  })
  .meta({ ref: 'Committees' })

export type Committees = z.infer<typeof CommitteesSchema>

export const CommitteeHistorySchema = z
  .object({
    libraryOfCongressName: z
      .string()
      .meta({ examples: ['Transportation and Infrastructure'] })
      .exactOptional(),
    officialName: z
      .string()
      .meta({ examples: ['Committee on Transportation and Infrastructure'] })
      .exactOptional(),
    startDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['1995-01-04T05:00:00Z'] })
      .exactOptional(),
    updateDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2020-02-04T00:07:37Z'] })
      .exactOptional(),
    endDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2020-03-04T05:00:00Z'] })
      .exactOptional(),
  })
  .meta({ ref: 'committeeHistory' })

export type CommitteeHistory = z.infer<typeof CommitteeHistorySchema>

export const CommitteeDetailSchema = z
  .object({
    bills: z
      .object({
        count: z
          .int()
          .meta({ examples: [25384] })
          .exactOptional(),
        url: z
          .url()
          .meta({
            examples: ['https://api.congress.gov/v3/committee/house/hspw00/bills?format=json'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    communications: z
      .object({
        count: z
          .int()
          .meta({ examples: [25384] })
          .exactOptional(),
        url: z
          .url()
          .meta({
            examples: [
              'https://api.congress.gov/v3/committee/house/hspw00/house-communication?format=json',
            ],
          })
          .exactOptional(),
      })
      .exactOptional(),
    history: z.array(CommitteeHistorySchema).exactOptional(),
    isCurrent: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    reports: z
      .object({
        count: z
          .int()
          .meta({ examples: [25384] })
          .exactOptional(),
        url: z
          .url()
          .meta({
            examples: ['https://api.congress.gov/v3/committee/house/hspw00/reports?format=json'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    subcommittees: z.array(SubcommitteesSchema).exactOptional(),
    systemCode: z
      .string()
      .meta({ examples: ['hspw00'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['Standing'] })
      .exactOptional(),
    updateDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2020-02-04T00:07:37Z'] })
      .exactOptional(),
  })
  .meta({ ref: 'CommitteeDetail' })

export type CommitteeDetail = z.infer<typeof CommitteeDetailSchema>

export const CommitteeBillSchema = z
  .object({
    actionDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-02-18T16:38:41Z'] })
      .exactOptional(),
    congress: z
      .int()
      .meta({ examples: [117] })
      .exactOptional(),
    number: z
      .string()
      .meta({ examples: ['117'] })
      .exactOptional(),
    relationshipType: z
      .string()
      .meta({ examples: ['Referred to'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['HCONRES'] })
      .exactOptional(),
    updateDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-02-18T16:38:41Z'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/bill/112/hconres/117?format=json'] })
      .exactOptional(),
  })
  .meta({ ref: 'committeeBill' })

export type CommitteeBill = z.infer<typeof CommitteeBillSchema>

export const CommitteeReportsSchema = z
  .object({
    chamber: z
      .string()
      .meta({ examples: ['House'] })
      .exactOptional(),
    citation: z
      .string()
      .meta({ examples: ['H. Rept. 109-570'] })
      .exactOptional(),
    congress: z
      .int()
      .meta({ examples: [117] })
      .exactOptional(),
    number: z
      .int()
      .meta({ examples: [570] })
      .exactOptional(),
    part: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['HRPT'] })
      .exactOptional(),
    updateDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-02-18T16:38:41Z'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/bill/117hr570?format=json'] })
      .exactOptional(),
  })
  .meta({ ref: 'committeeReports' })

export type CommitteeReports = z.infer<typeof CommitteeReportsSchema>

export const CommitteeBillsSchema = z
  .object({
    bills: z.array(CommitteeBillSchema).exactOptional(),
    count: z
      .int()
      .meta({ examples: [27251] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/committee/house/hspw00/bills?format=json'] })
      .exactOptional(),
  })
  .meta({ ref: 'CommitteeBills' })

export type CommitteeBills = z.infer<typeof CommitteeBillsSchema>

export const CommitteeReports2Schema = z
  .array(CommitteeReportsSchema)
  .meta({ ref: 'CommitteeReports' })

export type CommitteeReports2 = z.infer<typeof CommitteeReports2Schema>

export const AssociatedBillSchema = z
  .object({
    congress: z
      .int()
      .meta({ examples: [116] })
      .exactOptional(),
    number: z
      .string()
      .meta({ examples: ['6395'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['HR'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/bill/116/hr/6395?format=json'] })
      .exactOptional(),
  })
  .meta({ ref: 'associatedBill' })

export type AssociatedBill = z.infer<typeof AssociatedBillSchema>

export const AssociatedNominationSchema = z
  .object({
    congress: z
      .int()
      .meta({ examples: [116] })
      .exactOptional(),
    number: z
      .int()
      .meta({ examples: [614] })
      .exactOptional(),
    part: z
      .string()
      .meta({ examples: ['00'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/nomination/116/614?format=json'] })
      .exactOptional(),
  })
  .meta({ ref: 'associatedNomination' })

export type AssociatedNomination = z.infer<typeof AssociatedNominationSchema>

export const AssociatedTreatySchema = z
  .object({
    congress: z
      .int()
      .meta({ examples: [112] })
      .exactOptional(),
    number: z
      .int()
      .meta({ examples: [8] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/treaty/112/8?format=json'] })
      .exactOptional(),
  })
  .meta({ ref: 'associatedTreaty' })

export type AssociatedTreaty = z.infer<typeof AssociatedTreatySchema>

export const AssociatedHearingTranscriptSchema = z
  .object({
    jacketNumber: z
      .int()
      .meta({ examples: [52640] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/hearing/118/house/52640?format=json'] })
      .exactOptional(),
  })
  .meta({ ref: 'associatedHearingTranscript' })

export type AssociatedHearingTranscript = z.infer<typeof AssociatedHearingTranscriptSchema>

export const CommitteeReportsNumberSchema = z
  .array(
    z.intersection(
      CommitteeReportsSchema,
      z.object({
        associatedBill: z.array(AssociatedBillSchema).exactOptional(),
        isConferenceReport: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        issueDate: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-12-03T05:00:00Z'] })
          .exactOptional(),
        reportType: z
          .string()
          .meta({ examples: ['H.Rept.'] })
          .exactOptional(),
        sessionNumber: z
          .int()
          .meta({ examples: [2] })
          .exactOptional(),
        text: z
          .object({
            count: z
              .int()
              .meta({ examples: [2] })
              .exactOptional(),
            url: z
              .url()
              .meta({
                examples: [
                  'https://api.congress.gov/v3/committee-report/116/hrpt/617/text?format=json',
                ],
              })
              .exactOptional(),
          })
          .exactOptional(),
        title: z
          .string()
          .meta({
            examples: [
              'WILLIAM M. (MAC) THORNBERRY NATIONAL DEFENSE AUTHORIZATION ACT FOR FISCAL YEAR 2021',
            ],
          })
          .exactOptional(),
      }),
    ),
  )
  .meta({ ref: 'CommitteeReportsNumber' })

export type CommitteeReportsNumber = z.infer<typeof CommitteeReportsNumberSchema>

export const CommitteereportsformatsSchema = z
  .object({
    isErrata: z
      .string()
      .meta({ examples: ['N'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['Formatted Text'] })
      .exactOptional(),
    url: z
      .url()
      .meta({
        examples: ['https://www.congress.gov/116/crpt/hrpt617/generated/CRPT-116hrpt617.htm'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'committeereportsformats' })

export type Committeereportsformats = z.infer<typeof CommitteereportsformatsSchema>

export const CommitteeReportsTextSchema = z
  .array(CommitteereportsformatsSchema)
  .meta({ ref: 'CommitteeReportsText' })

export type CommitteeReportsText = z.infer<typeof CommitteeReportsTextSchema>

export const NominationTypeSchema = z
  .object({
    isCivilian: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    isMilitary: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  })
  .meta({ ref: 'nominationType' })

export type NominationType = z.infer<typeof NominationTypeSchema>

export const CommitteeNominationsSchema = z
  .object({
    citation: z
      .string()
      .meta({ examples: ['PN2477'] })
      .exactOptional(),
    congress: z
      .int()
      .meta({ examples: [117] })
      .exactOptional(),
    description: z
      .string()
      .meta({ examples: ['Nomination of xyz for the 117th Congress'] })
      .exactOptional(),
    latestAction: LatestActionSchema.exactOptional(),
    nominationType: NominationTypeSchema.exactOptional(),
    number: z
      .int()
      .meta({ examples: [2477] })
      .exactOptional(),
    partNumber: z
      .string()
      .meta({ examples: ['00'] })
      .exactOptional(),
    receivedDate: z.iso
      .date()
      .meta({ examples: ['2022-08-03'] })
      .exactOptional(),
    updateDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-09-30T04:40:14Z'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/nomination/117/2477?format=json'] })
      .exactOptional(),
  })
  .meta({ ref: 'committeeNominations' })

export type CommitteeNominations = z.infer<typeof CommitteeNominationsSchema>

export const CommitteeNominations2Schema = z
  .array(CommitteeNominationsSchema)
  .meta({ ref: 'CommitteeNominations' })

export type CommitteeNominations2 = z.infer<typeof CommitteeNominations2Schema>

export const CommitteeCommunicationSchema = z
  .object({
    communicationType: z
      .object({
        code: z
          .string()
          .meta({ examples: ['EC'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Executive Communication'] })
          .exactOptional(),
      })
      .exactOptional(),
    congress: z
      .int()
      .meta({ examples: [114] })
      .exactOptional(),
    number: z
      .int()
      .meta({ examples: [3262] })
      .exactOptional(),
    referralDate: z.iso
      .date()
      .meta({ examples: ['2015-10-27'] })
      .exactOptional(),
    updateDate: z.iso
      .date()
      .meta({ examples: ['2018-02-02'] })
      .exactOptional(),
  })
  .meta({ ref: 'CommitteeCommunication' })

export type CommitteeCommunication = z.infer<typeof CommitteeCommunicationSchema>

export const CommitteeHouseCommunicationSchema = z
  .intersection(
    CommitteeCommunicationSchema,
    z.object({
      chamber: z
        .string()
        .meta({ examples: ['House'] })
        .exactOptional(),
      url: z
        .url()
        .meta({
          examples: ['https://api.congress.gov/v3/house-communication/114/ec/3262?format=json'],
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'CommitteeHouseCommunication' })

export type CommitteeHouseCommunication = z.infer<typeof CommitteeHouseCommunicationSchema>

export const CommitteeSenateCommunicationSchema = z
  .intersection(
    CommitteeCommunicationSchema,
    z.object({
      chamber: z
        .string()
        .meta({ examples: ['Senate'] })
        .exactOptional(),
      url: z
        .url()
        .meta({
          examples: ['https://api.congress.gov/v3/senate-communication/114/ec/7402?format=json'],
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'CommitteeSenateCommunication' })

export type CommitteeSenateCommunication = z.infer<typeof CommitteeSenateCommunicationSchema>

export const CommitteePrintsSchema = z
  .object({
    chamber: z
      .string()
      .meta({ examples: ['House'] })
      .exactOptional(),
    congress: z
      .int()
      .meta({ examples: [117] })
      .exactOptional(),
    jacketNumber: z
      .int()
      .meta({ examples: [48144] })
      .exactOptional(),
    updateDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-08-01T21:19:33Z'] })
      .exactOptional(),
    url: z
      .url()
      .meta({
        examples: ['https://api.congress.gov/v3/committee-print/117/house/48144?format=json'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'committeePrints' })

export type CommitteePrints = z.infer<typeof CommitteePrintsSchema>

export const CommitteePrintCommitteesSchema = z
  .object({
    name: z
      .string()
      .meta({ examples: ['Rules Committee'] })
      .exactOptional(),
    systemCode: z
      .string()
      .meta({ examples: ['hsru00'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/committee/house/hsru00?format=json'] })
      .exactOptional(),
  })
  .meta({ ref: 'committeePrintCommittees' })

export type CommitteePrintCommittees = z.infer<typeof CommitteePrintCommitteesSchema>

export const CommitteePrintSchema = z.array(CommitteePrintsSchema).meta({ ref: 'CommitteePrint' })

export type CommitteePrint = z.infer<typeof CommitteePrintSchema>

export const CommitteePrintDetailSchema = z
  .object({
    associatedBills: z.array(AssociatedBillSchema).exactOptional(),
    chamber: z
      .string()
      .meta({ examples: ['House'] })
      .exactOptional(),
    citation: z
      .string()
      .meta({ examples: ['117-62'] })
      .exactOptional(),
    committees: z.array(CommitteePrintCommitteesSchema).exactOptional(),
    congress: z
      .int()
      .meta({ examples: [117] })
      .exactOptional(),
    jacketNumber: z
      .int()
      .meta({ examples: [48144] })
      .exactOptional(),
    text: z
      .object({
        count: z
          .int()
          .meta({ examples: [4] })
          .exactOptional(),
        url: z
          .url()
          .meta({
            examples: [
              'https://api.congress.gov/v3/committee-print/117/house/48144/text?format=json',
            ],
          })
          .exactOptional(),
      })
      .exactOptional(),
    number: z
      .string()
      .meta({ examples: ['62'] })
      .exactOptional(),
    title: z
      .string()
      .meta({
        examples: [
          'RULES COMMITTEE PRINT 117-62 TEXT OF H.R. 5768, VIOLENT INCIDENT CLEAR- ANCE AND TECHNOLOGICAL INVESTIGATIVE METHODS ACT OF 2022',
        ],
      })
      .exactOptional(),
    updateDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-08-01T21:19:33Z'] })
      .exactOptional(),
  })
  .meta({ ref: 'CommitteePrintDetail' })

export type CommitteePrintDetail = z.infer<typeof CommitteePrintDetailSchema>

export const CommitteePrintTextSchema = z
  .object({
    type: z
      .string()
      .meta({ examples: ['Formatted Text'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://www.congress.gov/117/cprt/HPRT48144/CPRT-117HPRT48144.htm'] })
      .exactOptional(),
  })
  .meta({ ref: 'committeePrintText' })

export type CommitteePrintText = z.infer<typeof CommitteePrintTextSchema>

export const CommitteePrintDetailTextSchema = z
  .array(CommitteePrintTextSchema)
  .meta({ ref: 'CommitteePrintDetailText' })

export type CommitteePrintDetailText = z.infer<typeof CommitteePrintDetailTextSchema>

export const CommitteeMeetingsSchema = z
  .object({
    chamber: z
      .string()
      .meta({ examples: ['House'] })
      .exactOptional(),
    congress: z
      .int()
      .meta({ examples: [117] })
      .exactOptional(),
    eventid: z
      .string()
      .meta({ examples: ['115522'] })
      .exactOptional(),
    updateDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-08-01T21:19:33Z'] })
      .exactOptional(),
    url: z
      .url()
      .meta({
        examples: ['https://api.congress.gov/v3/committee-meeting/118/house/115522?format=json'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'committeeMeetings' })

export type CommitteeMeetings = z.infer<typeof CommitteeMeetingsSchema>

export const CommitteeMeetingSchema = z
  .array(CommitteeMeetingsSchema)
  .meta({ ref: 'CommitteeMeeting' })

export type CommitteeMeeting = z.infer<typeof CommitteeMeetingSchema>

export const MeetingdocumentSchema = z
  .object({
    description: z
      .string()
      .meta({ examples: [''] })
      .exactOptional(),
    documentType: z
      .string()
      .meta({ examples: ['Support Document '] })
      .exactOptional(),
    format: z
      .string()
      .meta({ examples: ['PDF'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Hearing Notice'] })
      .exactOptional(),
    url: z
      .url()
      .meta({
        examples: [
          'https://www.congress.gov/118/meeting/house/115538/documents/HHRG-118-II24-20230324-SD001.pdf',
        ],
      })
      .exactOptional(),
  })
  .meta({ ref: 'meetingdocument' })

export type Meetingdocument = z.infer<typeof MeetingdocumentSchema>

export const RelatedItemSchema = z
  .object({
    bills: z.array(AssociatedBillSchema).exactOptional(),
    nominations: z.array(AssociatedNominationSchema).exactOptional(),
    treaties: z.array(AssociatedTreatySchema).exactOptional(),
  })
  .meta({ ref: 'relatedItem' })

export type RelatedItem = z.infer<typeof RelatedItemSchema>

export const VideoSchema = z
  .object({
    name: z
      .string()
      .meta({
        examples: [
          'Legislative Hearing on H.R. 1246 and H.R. 1532 | Indian and Insular Affairs Subcommittee',
        ],
      })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://www.congress.gov/event/118th-Congress/house-event/115538'] })
      .exactOptional(),
  })
  .meta({ ref: 'video' })

export type Video = z.infer<typeof VideoSchema>

export const WitnessDocumentSchema = z
  .object({
    documentType: z
      .string()
      .meta({ examples: ['Witness Statement'] })
      .exactOptional(),
    format: z
      .string()
      .meta({ examples: ['PDF'] })
      .exactOptional(),
    url: z
      .url()
      .meta({
        examples: [
          'https://www.congress.gov/118/meeting/house/115538/witnesses/HHRG-118-II24-Wstate-NewlandB-20230324.pdf',
        ],
      })
      .exactOptional(),
  })
  .meta({ ref: 'witnessDocument' })

export type WitnessDocument = z.infer<typeof WitnessDocumentSchema>

export const WitnessSchema = z
  .object({
    name: z
      .string()
      .meta({ examples: ['The Honorable John Williams'] })
      .exactOptional(),
    organization: z
      .string()
      .meta({ examples: ['United Auburn Rancheria'] })
      .exactOptional(),
    position: z
      .string()
      .meta({ examples: ['Vice Chairman'] })
      .exactOptional(),
  })
  .meta({ ref: 'witness' })

export type Witness = z.infer<typeof WitnessSchema>

export const CommitteeMeetingDetailSchema = z
  .object({
    chamber: z
      .string()
      .meta({ examples: ['House'] })
      .exactOptional(),
    committees: z.array(SubcommitteesSchema).exactOptional(),
    congress: z
      .int()
      .meta({ examples: [117] })
      .exactOptional(),
    date: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-08-01T04:44:57Z'] })
      .exactOptional(),
    eventid: z
      .string()
      .meta({ examples: ['115538'] })
      .exactOptional(),
    hearingTranscript: z.array(AssociatedHearingTranscriptSchema).exactOptional(),
    location: z
      .object({
        building: z
          .string()
          .meta({ examples: ['Longworth House Office Building'] })
          .exactOptional(),
        room: z
          .string()
          .meta({ examples: ['1234'] })
          .exactOptional(),
      })
      .exactOptional(),
    meetingDocuments: z.array(MeetingdocumentSchema).exactOptional(),
    meetingStatus: z
      .enum(['Canceled', 'Draft', 'Postponed', 'Rescheduled', 'Scheduled'])
      .meta({ examples: ['Scheduled'] })
      .exactOptional(),
    relatedItems: z.array(RelatedItemSchema).exactOptional(),
    title: z
      .string()
      .meta({
        examples: [
          'Legislative hearing on: •\tH.R. 1246 (Rep. Hageman), To authorize leases of up to 99 years for land held in trust for federally recognized Indian tribes; and\r\n•\tH.R. 1532 (Rep. Hageman), To authorize any Indian Tribe to lease, sell, convey, warrant, or otherwise transfer real property to which that Indian Tribe holds fee title without the consent of the Federal Government, and for other purposes.',
        ],
      })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['Hearing'] })
      .exactOptional(),
    updateDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-08-01T04:44:57Z'] })
      .exactOptional(),
    videos: z.array(VideoSchema).exactOptional(),
    witnessDocuments: z.array(WitnessDocumentSchema).exactOptional(),
    witnesses: z.array(WitnessSchema).exactOptional(),
  })
  .meta({ ref: 'CommitteeMeetingDetail' })

export type CommitteeMeetingDetail = z.infer<typeof CommitteeMeetingDetailSchema>

export const HearingSchema = z
  .object({
    chamber: z
      .string()
      .meta({ examples: ['House'] })
      .exactOptional(),
    congress: z
      .int()
      .meta({ examples: [117] })
      .exactOptional(),
    jacketNumber: z
      .int()
      .meta({ examples: [48144] })
      .exactOptional(),
    updateDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-08-01T21:19:33Z'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/hearing/117/house/41365?format=json'] })
      .exactOptional(),
  })
  .meta({ ref: 'hearing' })

export type Hearing = z.infer<typeof HearingSchema>

export const HearingsSchema = z.array(HearingSchema).meta({ ref: 'Hearings' })

export type Hearings = z.infer<typeof HearingsSchema>

export const AssociatedMeetingSchema = z
  .object({
    eventId: z
      .string()
      .meta({ examples: ['115266'] })
      .exactOptional(),
    url: z
      .url()
      .meta({
        examples: ['https://api.congress.gov/v3/committee-meeting/117/house/115266?format=json'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'associatedMeeting' })

export type AssociatedMeeting = z.infer<typeof AssociatedMeetingSchema>

export const HearingDetailSchema = z
  .object({
    associatedMeeting: AssociatedMeetingSchema.exactOptional(),
    chamber: z
      .string()
      .meta({ examples: ['House'] })
      .exactOptional(),
    citation: z
      .string()
      .meta({ examples: ['H.Hrg.118'] })
      .exactOptional(),
    committees: z.array(SubcommitteesSchema).exactOptional(),
    congress: z
      .int()
      .meta({ examples: [118] })
      .exactOptional(),
    dates: z.array(z.iso.date().meta({ examples: ['2022-08-01'] })).exactOptional(),
    formats: z.array(FormatsSchema).exactOptional(),
    jacketNumber: z
      .int()
      .meta({ examples: [50896] })
      .exactOptional(),
    libraryOfCongressidentifier: z
      .string()
      .meta({ examples: ['LC70380'] })
      .exactOptional(),
    title: z
      .string()
      .meta({ examples: ['FEDERAL PANDEMIC SPENDING: A PRESCRIPTION FOR WASTE, FRAUD AND ABUSE'] })
      .exactOptional(),
    updateDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2025-11-04T03:21:12Z'] })
      .exactOptional(),
  })
  .meta({ ref: 'HearingDetail' })

export type HearingDetail = z.infer<typeof HearingDetailSchema>

export const IssuesSchema = z
  .object({
    Congress: z
      .string()
      .meta({ examples: ['117'] })
      .exactOptional(),
    Id: z
      .int()
      .meta({ examples: [26958] })
      .exactOptional(),
    Issue: z
      .string()
      .meta({ examples: ['109'] })
      .exactOptional(),
    Links: z
      .object({
        Digest: z
          .object({
            Label: z
              .string()
              .meta({ examples: ['Daily Digest'] })
              .exactOptional(),
            Ordinal: z
              .int()
              .meta({ examples: [1] })
              .exactOptional(),
            PDF: z
              .array(
                z.object({
                  Part: z
                    .string()
                    .meta({ examples: ['1'] })
                    .exactOptional(),
                  Url: z
                    .url()
                    .meta({
                      examples: [
                        'https://www.congress.gov/117/crec/2022/06/28/168/109/CREC-2022-06-28-dailydigest.pdf',
                      ],
                    })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        FullRecord: z
          .object({
            Label: z
              .string()
              .meta({ examples: ['Entire Issue'] })
              .exactOptional(),
            Ordinal: z
              .int()
              .meta({ examples: [5] })
              .exactOptional(),
            PDF: z
              .array(
                z.object({
                  Part: z
                    .string()
                    .meta({ examples: ['1'] })
                    .exactOptional(),
                  Url: z
                    .url()
                    .meta({
                      examples: [
                        'https://www.congress.gov/117/crec/2022/06/28/168/109/CREC-2022-06-28.pdf',
                      ],
                    })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        House: z
          .object({
            Label: z
              .string()
              .meta({ examples: ['House Section'] })
              .exactOptional(),
            Ordinal: z
              .int()
              .meta({ examples: [3] })
              .exactOptional(),
            PDF: z
              .array(
                z.object({
                  Part: z
                    .string()
                    .meta({ examples: ['1'] })
                    .exactOptional(),
                  Url: z
                    .url()
                    .meta({
                      examples: [
                        'https://www.congress.gov/117/crec/2022/06/28/168/109/CREC-2022-06-28-house.pdf',
                      ],
                    })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        Remarks: z
          .object({
            Label: z
              .string()
              .meta({ examples: ['Extensions of Remarks Section'] })
              .exactOptional(),
            Ordinal: z
              .int()
              .meta({ examples: [4] })
              .exactOptional(),
            PDF: z
              .array(
                z.object({
                  Part: z
                    .string()
                    .meta({ examples: ['1'] })
                    .exactOptional(),
                  Url: z
                    .url()
                    .meta({
                      examples: [
                        'https://www.congress.gov/117/crec/2022/06/28/168/109/CREC-2022-06-28-extensions.pdf',
                      ],
                    })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        Senate: z
          .object({
            Label: z
              .string()
              .meta({ examples: ['Senate Section'] })
              .exactOptional(),
            Ordinal: z
              .int()
              .meta({ examples: [2] })
              .exactOptional(),
            PDF: z
              .array(
                z.object({
                  Part: z
                    .string()
                    .meta({ examples: ['1'] })
                    .exactOptional(),
                  Url: z
                    .url()
                    .meta({
                      examples: [
                        'https://www.congress.gov/117/crec/2022/06/28/168/109/CREC-2022-06-28-senate.pdf',
                      ],
                    })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    PublishDate: z.iso
      .date()
      .meta({ examples: ['2022-02-18'] })
      .exactOptional(),
    Session: z
      .string()
      .meta({ examples: ['2'] })
      .exactOptional(),
    Volume: z
      .string()
      .meta({ examples: ['168'] })
      .exactOptional(),
  })
  .meta({ ref: 'issues' })

export type Issues = z.infer<typeof IssuesSchema>

export const CongressionalRecordSchema = z
  .object({
    IndexStart: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    Issues: z.array(IssuesSchema).exactOptional(),
  })
  .meta({ ref: 'CongressionalRecord' })

export type CongressionalRecord = z.infer<typeof CongressionalRecordSchema>

export const DailyCongressionalRecordSchema = z
  .object({
    congress: z
      .string()
      .meta({ examples: ['118'] })
      .exactOptional(),
    issueDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2023-07-11T04:00:00Z'] })
      .exactOptional(),
    issueNumber: z
      .string()
      .meta({ examples: ['118'] })
      .exactOptional(),
    sessionNumber: z
      .string()
      .meta({ examples: ['1'] })
      .exactOptional(),
    updateDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2023-07-12T11:30:30Z'] })
      .exactOptional(),
    url: z
      .url()
      .meta({
        examples: ['https://api.congress.gov/v3/daily-congressional-record/169/118?format=json'],
      })
      .exactOptional(),
    volumeNumber: z
      .string()
      .meta({ examples: ['169'] })
      .exactOptional(),
  })
  .meta({ ref: 'dailyCongressionalRecord' })

export type DailyCongressionalRecord = z.infer<typeof DailyCongressionalRecordSchema>

export const DailyCongressionalRecord2Schema = z
  .array(DailyCongressionalRecordSchema)
  .meta({ ref: 'DailyCongressionalRecord' })

export type DailyCongressionalRecord2 = z.infer<typeof DailyCongressionalRecord2Schema>

export const FullIssueSchema = z
  .object({
    articles: z
      .object({
        count: z
          .int()
          .meta({ examples: [315] })
          .exactOptional(),
        url: z
          .url()
          .meta({
            examples: [
              'https://api.congress.gov/v3/daily-congressional-record/171/1/articles?format=json',
            ],
          })
          .exactOptional(),
      })
      .exactOptional(),
    entireIssue: z
      .array(
        z.object({
          part: z
            .string()
            .meta({ examples: ['1'] })
            .exactOptional(),
          type: z
            .string()
            .meta({ examples: ['PDF'] })
            .exactOptional(),
          url: z
            .url()
            .meta({
              examples: [
                'https://www.congress.gov/119/crec/2025/01/03/171/1/CREC-2025-01-03-v171.pdf',
              ],
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    sections: z
      .array(
        z.object({
          endPage: z
            .string()
            .meta({ examples: ['D12'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['Daily Digest'] })
            .exactOptional(),
          startPage: z
            .string()
            .meta({ examples: ['D1'] })
            .exactOptional(),
          text: z
            .array(
              z.object({
                type: z
                  .string()
                  .meta({ examples: ['Formatted Text'] })
                  .exactOptional(),
                url: z
                  .url()
                  .meta({ examples: ['https://www.congress.gov/119/crec/2025/01/03/d03ja5-1.htm'] })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'fullIssue' })

export type FullIssue = z.infer<typeof FullIssueSchema>

export const DailyCongressionalRecordIssueSchema = z
  .object({
    issue: z
      .object({
        congress: z
          .int()
          .meta({ examples: [119] })
          .exactOptional(),
        fullIssue: FullIssueSchema.exactOptional(),
        issueDate: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2025-01-03T05:00:00Z'] })
          .exactOptional(),
        issueNumber: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        sessionNumber: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        updateDate: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2025-01-04T16:59:21Z'] })
          .exactOptional(),
        url: z
          .url()
          .meta({
            examples: ['https://api.congress.gov/v3/daily-congressional-record/171/1?format=json'],
          })
          .exactOptional(),
        volumeNumber: z
          .int()
          .meta({ examples: [171] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'DailyCongressionalRecordIssue' })

export type DailyCongressionalRecordIssue = z.infer<typeof DailyCongressionalRecordIssueSchema>

export const SectionArticleSchema = z
  .object({
    endPage: z
      .string()
      .meta({ examples: ['D760'] })
      .exactOptional(),
    startPage: z
      .string()
      .meta({ examples: ['D759'] })
      .exactOptional(),
    text: z
      .array(
        z.object({
          type: z
            .string()
            .meta({ examples: ['Formatted Text'] })
            .exactOptional(),
          url: z
            .url()
            .meta({
              examples: [
                'https://www.congress.gov/116/crec/2020/09/04/modified/CREC-2020-09-04-pt1-PgD759.htm',
              ],
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    title: z
      .url()
      .meta({
        examples: [
          'Daily Digest/Next Meeting of the SENATE + Next Meeting of the HOUSE OF REPRESENTATIVES + Other End Matter; Congressional Record Vol. 166, No. 153',
        ],
      })
      .exactOptional(),
  })
  .meta({ ref: 'sectionArticle' })

export type SectionArticle = z.infer<typeof SectionArticleSchema>

export const ArticleSchema = z
  .object({
    name: z
      .string()
      .meta({ examples: ['Daily Digest'] })
      .exactOptional(),
    sectionArticles: z.array(SectionArticleSchema).exactOptional(),
  })
  .meta({ ref: 'article' })

export type Article = z.infer<typeof ArticleSchema>

export const DailyCongressionalRecordArticlesSchema = z
  .object({ articles: z.array(ArticleSchema).exactOptional() })
  .meta({ ref: 'DailyCongressionalRecordArticles' })

export type DailyCongressionalRecordArticles = z.infer<
  typeof DailyCongressionalRecordArticlesSchema
>

export const BoundCongressionalRecordSchema = z
  .object({
    congress: z
      .int()
      .meta({ examples: [101] })
      .exactOptional(),
    date: z
      .string()
      .meta({ examples: ['1990-05-01'] })
      .exactOptional(),
    sessionNumber: z
      .int()
      .meta({ examples: [2] })
      .exactOptional(),
    updateDate: z.iso
      .date()
      .meta({ examples: ['2020-10-20'] })
      .exactOptional(),
    url: z
      .url()
      .meta({
        examples: ['https://api.congress.gov/v3/bound-congressional-record/1990/5/1?format=json'],
      })
      .exactOptional(),
    volumeNumber: z
      .int()
      .meta({ examples: [136] })
      .exactOptional(),
  })
  .meta({ ref: 'boundCongressionalRecord' })

export type BoundCongressionalRecord = z.infer<typeof BoundCongressionalRecordSchema>

export const BoundCongressionalRecord2Schema = z
  .object({ boundCongressionalRecord: z.array(BoundCongressionalRecordSchema).exactOptional() })
  .meta({ ref: 'BoundCongressionalRecord' })

export type BoundCongressionalRecord2 = z.infer<typeof BoundCongressionalRecord2Schema>

export const CommunicationTypeSchema = z
  .object({
    code: z
      .string()
      .meta({ examples: ['EC'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Executive Communication'] })
      .exactOptional(),
  })
  .meta({ ref: 'communicationType' })

export type CommunicationType = z.infer<typeof CommunicationTypeSchema>

export const HouseCommunicationSchema = z
  .object({
    chamber: z
      .string()
      .meta({ examples: ['House'] })
      .exactOptional(),
    communicationType: CommunicationTypeSchema.exactOptional(),
    congressNumber: z
      .int()
      .meta({ examples: [117] })
      .exactOptional(),
    number: z
      .string()
      .meta({ examples: ['2057'] })
      .exactOptional(),
    updateDate: z.iso
      .date()
      .meta({ examples: ['2021-09-01'] })
      .exactOptional(),
    url: z
      .url()
      .meta({
        examples: ['https://api.congress.gov/v3/house-communication/117/ec/2057?format=json'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'houseCommunication' })

export type HouseCommunication = z.infer<typeof HouseCommunicationSchema>

export const HouseCommunicationsSchema = z
  .object({ houseCommunications: z.array(HouseCommunicationSchema).exactOptional() })
  .meta({ ref: 'HouseCommunications' })

export type HouseCommunications = z.infer<typeof HouseCommunicationsSchema>

export const HouseCommunicationTypeNumberSchema = z
  .object({
    abstract: z
      .string()
      .meta({
        examples: [
          "A letter from the Director, Regulatory Management Division, Environmental Protection Agency, transmitting the Agency's request for applications - Technical Assistance to Brownfields Communities [EPA-I-OLEM-OBLR-22-12] received February 9, 2024, pursuant to 5 U.S.C. 801(a)(1)(A); Public Law 104–121, section 251; (110 Stat. 868); to the Committee on Energy and Commerce.",
        ],
      })
      .exactOptional(),
    chamber: z
      .string()
      .meta({ examples: ['House'] })
      .exactOptional(),
    committees: z
      .array(
        z.intersection(
          SubcommitteesSchema,
          z.object({
            referralDate: z.iso
              .date()
              .meta({ examples: ['2024-03-07'] })
              .exactOptional(),
          }),
        ),
      )
      .exactOptional(),
    communicationType: CommunicationTypeSchema.exactOptional(),
    congress: z
      .int()
      .meta({ examples: [118] })
      .exactOptional(),
    congressionalRecordDate: z.iso
      .date()
      .meta({ examples: ['2024-03-07'] })
      .exactOptional(),
    isRulemaking: z
      .string()
      .meta({ examples: ['True'] })
      .exactOptional(),
    legalAuthority: z
      .url()
      .meta({
        examples: ['5 U.S.C. 801(a)(1)(A); Public Law 104–121, section 251; (110 Stat. 868)'],
      })
      .exactOptional(),
    matchingRequirements: z
      .array(
        z.object({
          number: z
            .int()
            .meta({ examples: [8070] })
            .exactOptional(),
          url: z
            .url()
            .meta({ examples: ['https://api.congress.gov/v3/house-requirement/8070'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    number: z
      .int()
      .meta({ examples: [3324] })
      .exactOptional(),
    reportNature: z
      .string()
      .meta({
        examples: [
          "The Agency's request for applications - Technical Assistance to Brownfields Communities [EPA-I-OLEM-OBLR-22-12] received February 9, 2024.",
        ],
      })
      .exactOptional(),
    sessionNumber: z
      .int()
      .meta({ examples: [2] })
      .exactOptional(),
    submittingAgency: z
      .string()
      .meta({ examples: ['Environmental Protection Agency'] })
      .exactOptional(),
    submittingOfficial: z
      .string()
      .meta({ examples: ['Director, Regulatory Management Division'] })
      .exactOptional(),
    updateDate: z.iso
      .date()
      .meta({ examples: ['2024-09-03'] })
      .exactOptional(),
  })
  .meta({ ref: 'HouseCommunicationTypeNumber' })

export type HouseCommunicationTypeNumber = z.infer<typeof HouseCommunicationTypeNumberSchema>

export const HouseRequirementSchema = z
  .object({
    number: z
      .int()
      .meta({ examples: [8070] })
      .exactOptional(),
    updateDate: z.iso
      .date()
      .meta({ examples: ['2021-08-13'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/house-requirement/8070?format=json'] })
      .exactOptional(),
  })
  .meta({ ref: 'houseRequirement' })

export type HouseRequirement = z.infer<typeof HouseRequirementSchema>

export const HouseRequirementsSchema = z
  .object({ houseRequirements: z.array(HouseRequirementSchema).exactOptional() })
  .meta({ ref: 'HouseRequirements' })

export type HouseRequirements = z.infer<typeof HouseRequirementsSchema>

export const MatchCommunicationSchema = z
  .object({
    count: z
      .int()
      .meta({ examples: [90774] })
      .exactOptional(),
    url: z
      .url()
      .meta({
        examples: [
          'https://api.congress.gov/v3/house-requirement/8070/matching-communications?format=json',
        ],
      })
      .exactOptional(),
  })
  .meta({ ref: 'matchCommunication' })

export type MatchCommunication = z.infer<typeof MatchCommunicationSchema>

export const HouseRequirement2Schema = z
  .object({
    houseRequirement: z
      .object({
        activeRecord: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        frequency: z
          .string()
          .meta({ examples: ['[No deadline specified].'] })
          .exactOptional(),
        legalAuthority: z
          .string()
          .meta({
            examples: ['5 U.S.C. 801(a)(1)(A); Public Law 104–121, section 251; (110 Stat. 868)'],
          })
          .exactOptional(),
        matchingCommunications: MatchCommunicationSchema.exactOptional(),
        nature: z
          .string()
          .meta({ examples: ['Congressional review of agency rulemaking.'] })
          .exactOptional(),
        number: z
          .int()
          .meta({ examples: [8070] })
          .exactOptional(),
        parentAgency: z
          .string()
          .meta({ examples: ['Multiple Executive Agencies and Departments'] })
          .exactOptional(),
        submittingAgency: z
          .string()
          .meta({ examples: ['Multiple Executive Agencies and Departments'] })
          .exactOptional(),
        updateDate: z.iso
          .date()
          .meta({ examples: ['2021-08-13'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'HouseRequirement' })

export type HouseRequirement2 = z.infer<typeof HouseRequirement2Schema>

export const MatchCommunicationsSchema = z
  .object({
    chamber: z
      .string()
      .meta({ examples: ['House'] })
      .exactOptional(),
    communicationType: CommunicationTypeSchema.exactOptional(),
    congress: z
      .int()
      .meta({ examples: [112] })
      .exactOptional(),
    number: z
      .int()
      .meta({ examples: [2] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/house-communication/112/EC/2?format=json'] })
      .exactOptional(),
  })
  .meta({ ref: 'matchCommunications' })

export type MatchCommunications = z.infer<typeof MatchCommunicationsSchema>

export const MatchCommunications2Schema = z
  .object({ matchCommunications: z.array(MatchCommunicationsSchema).exactOptional() })
  .meta({ ref: 'MatchCommunications' })

export type MatchCommunications2 = z.infer<typeof MatchCommunications2Schema>

export const SenateCommunicationSchema = z
  .object({
    chamber: z
      .string()
      .meta({ examples: ['Senate'] })
      .exactOptional(),
    communicationType: CommunicationTypeSchema.exactOptional(),
    congress: z
      .int()
      .meta({ examples: [117] })
      .exactOptional(),
    number: z
      .string()
      .meta({ examples: ['1615'] })
      .exactOptional(),
    updateDate: z.iso
      .date()
      .meta({ examples: ['2021-09-01'] })
      .exactOptional(),
    url: z
      .url()
      .meta({
        examples: ['https://api.congress.gov/v3/senate-communication/117/ec/1615?format=json'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'senateCommunication' })

export type SenateCommunication = z.infer<typeof SenateCommunicationSchema>

export const SenateCommunicationsSchema = z
  .object({ senateCommunications: z.array(SenateCommunicationSchema).exactOptional() })
  .meta({ ref: 'SenateCommunications' })

export type SenateCommunications = z.infer<typeof SenateCommunicationsSchema>

export const SenateCommunicationTypeNumberSchema = z
  .object({
    abstract: z
      .string()
      .meta({
        examples: [
          "A letter from the Director, Regulatory Management Division, Environmental Protection Agency, transmitting the Agency's request for applications - Technical Assistance to Brownfields Communities [EPA-I-OLEM-OBLR-22-12] received February 9, 2024, pursuant to 5 U.S.C. 801(a)(1)(A); Public Law 104–121, section 251; (110 Stat. 868); to the Committee on Energy and Commerce.",
        ],
      })
      .exactOptional(),
    chamber: z
      .string()
      .meta({ examples: ['House'] })
      .exactOptional(),
    committees: z
      .array(
        z.intersection(
          SubcommitteesSchema,
          z.object({
            referralDate: z.iso
              .date()
              .meta({ examples: ['2024-03-07'] })
              .exactOptional(),
          }),
        ),
      )
      .exactOptional(),
    congress: z
      .int()
      .meta({ examples: [118] })
      .exactOptional(),
    congressionalRecordDate: z.iso
      .date()
      .meta({ examples: ['2024-03-07'] })
      .exactOptional(),
    number: z
      .int()
      .meta({ examples: [3324] })
      .exactOptional(),
    sessionNumber: z
      .int()
      .meta({ examples: [2] })
      .exactOptional(),
    updateDate: z.iso
      .date()
      .meta({ examples: ['2024-09-03'] })
      .exactOptional(),
  })
  .meta({ ref: 'SenateCommunicationTypeNumber' })

export type SenateCommunicationTypeNumber = z.infer<typeof SenateCommunicationTypeNumberSchema>

export const LatestNominationActionSchema = z
  .object({
    actionDate: z.iso
      .date()
      .meta({ examples: ['2022-12-07'] })
      .exactOptional(),
    text: z
      .string()
      .meta({
        examples: ['Received in the Senate and referred to the Committee on Armed Services.'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'latestNominationAction' })

export type LatestNominationAction = z.infer<typeof LatestNominationActionSchema>

export const NominationSchema = z
  .object({
    citation: z
      .string()
      .meta({ examples: ['PN2804'] })
      .exactOptional(),
    congress: z
      .int()
      .meta({ examples: [117] })
      .exactOptional(),
    description: z
      .string()
      .meta({
        examples: [
          'Mary Anne Carter, of Tennessee, to be Chairperson of the National Endowment for the Arts for a term of four years, vice Maria Rosario Jackson, resigned.',
        ],
      })
      .exactOptional(),
    latestAction: LatestNominationActionSchema.exactOptional(),
    nominationType: NominationTypeSchema.exactOptional(),
    number: z
      .int()
      .meta({ examples: [2804] })
      .exactOptional(),
    organization: z
      .string()
      .meta({ examples: ['Army'] })
      .exactOptional(),
    partNumber: z
      .string()
      .meta({ examples: ['00'] })
      .exactOptional(),
    receivedDate: z.iso
      .date()
      .meta({ examples: ['2022-12-07'] })
      .exactOptional(),
    updateDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-12-08T05:25:17Z'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/nomination/117/2804?format=json'] })
      .exactOptional(),
  })
  .meta({ ref: 'nomination' })

export type Nomination = z.infer<typeof NominationSchema>

export const NominationsSchema = z
  .object({ nominations: z.array(NominationSchema).exactOptional() })
  .meta({ ref: 'Nominations' })

export type Nominations = z.infer<typeof NominationsSchema>

export const NomineeSchema = z
  .object({
    nomineeCount: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    ordinal: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    organization: z
      .string()
      .meta({ examples: ['Federal Maritime Commission'] })
      .exactOptional(),
    positionTitle: z
      .string()
      .meta({ examples: ['Federal Maritime Commissioner'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/nomination/118/16/1?format=json'] })
      .exactOptional(),
  })
  .meta({ ref: 'nominee' })

export type Nominee = z.infer<typeof NomineeSchema>

export const Nomination2Schema = z
  .object({
    nomination: z
      .object({
        actions: z
          .object({
            count: z
              .int()
              .meta({ examples: [7] })
              .exactOptional(),
            url: z
              .url()
              .meta({
                examples: ['https://api.congress.gov/v3/nomination/118/16/actions?format=json'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        authorityDate: z.iso
          .date()
          .meta({ examples: ['2025-10-21'] })
          .exactOptional(),
        citation: z
          .string()
          .meta({ examples: ['PN16'] })
          .exactOptional(),
        committees: z
          .object({
            count: z
              .int()
              .meta({ examples: [1] })
              .exactOptional(),
            url: z
              .url()
              .meta({
                examples: ['https://api.congress.gov/v3/nomination/118/16/committees?format=json'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        congress: z
          .int()
          .meta({ examples: [118] })
          .exactOptional(),
        description: z
          .string()
          .meta({
            examples: [
              'Daniel B. Maffei, of New York, to be a Federal Maritime Commissioner for a term expiring June 30, 2027.  (Reappointment)',
            ],
          })
          .exactOptional(),
        hearings: z
          .object({
            count: z
              .int()
              .meta({ examples: [1] })
              .exactOptional(),
            url: z
              .url()
              .meta({
                examples: ['https://api.congress.gov/v3/nomination/118/16/hearings?format=json'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        latestAction: z
          .object({
            actionDate: z.iso
              .date()
              .meta({ examples: ['2024-05-14'] })
              .exactOptional(),
            text: z
              .string()
              .meta({ examples: ['Confirmed by the Senate by Voice Vote.'] })
              .exactOptional(),
          })
          .exactOptional(),
        nominationType: NominationTypeSchema.exactOptional(),
        nominees: z.array(NomineeSchema).exactOptional(),
        number: z
          .int()
          .meta({ examples: [16] })
          .exactOptional(),
        partNumber: z
          .string()
          .meta({ examples: ['00'] })
          .exactOptional(),
        receivedDate: z.iso
          .date()
          .meta({ examples: ['2023-01-03'] })
          .exactOptional(),
        updateDate: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2025-10-22T15:58:44Z'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'Nomination' })

export type Nomination2 = z.infer<typeof Nomination2Schema>

export const SenatecommitteeSchema = z
  .object({
    name: z
      .string()
      .meta({ examples: ['Armed Services Committee'] })
      .exactOptional(),
    systemCode: z
      .string()
      .meta({ examples: ['ssas00'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/committee/senate/ssas00?format=json'] })
      .exactOptional(),
  })
  .meta({ ref: 'senatecommittee' })

export type Senatecommittee = z.infer<typeof SenatecommitteeSchema>

export const NomineeActionSchema = z
  .object({
    actionCode: z
      .string()
      .meta({ examples: ['S05120'] })
      .exactOptional(),
    actionDate: z.iso
      .date()
      .meta({ examples: ['2022-08-03'] })
      .exactOptional(),
    committees: z.array(SenatecommitteeSchema).exactOptional(),
    text: z
      .string()
      .meta({
        examples: ['Received in the Senate and referred to the Committee on Armed Services'],
      })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['IntroReferral'] })
      .exactOptional(),
  })
  .meta({ ref: 'nomineeAction' })

export type NomineeAction = z.infer<typeof NomineeActionSchema>

export const NominationNomineeSchema = z
  .object({ nominees: z.array(NomineeSchema).exactOptional() })
  .meta({ ref: 'NominationNominee' })

export type NominationNominee = z.infer<typeof NominationNomineeSchema>

export const NominationActionsSchema = z
  .object({ actions: z.array(NomineeActionSchema).exactOptional() })
  .meta({ ref: 'NominationActions' })

export type NominationActions = z.infer<typeof NominationActionsSchema>

export const NominationCommitteeSchema = z
  .object({
    activities: z.array(ActivitySchema).exactOptional(),
    chamber: z
      .string()
      .meta({ examples: ['Senate'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Judiciary Committee'] })
      .exactOptional(),
    systemCode: z
      .string()
      .meta({ examples: ['ssju00'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['Standing'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/committee/senate/ssju00?format=json'] })
      .exactOptional(),
  })
  .meta({ ref: 'nominationCommittee' })

export type NominationCommittee = z.infer<typeof NominationCommitteeSchema>

export const NominationCommitteesSchema = z
  .object({ committees: z.array(NominationCommitteeSchema).exactOptional() })
  .meta({ ref: 'NominationCommittees' })

export type NominationCommittees = z.infer<typeof NominationCommitteesSchema>

export const NominationHearingSchema = z
  .object({
    chamber: z
      .string()
      .meta({ examples: ['Senate'] })
      .exactOptional(),
    citation: z
      .string()
      .meta({ examples: ['S.Hrg.118-694'] })
      .exactOptional(),
    date: z.iso
      .date()
      .meta({ examples: ['2024-02-28'] })
      .exactOptional(),
    jacketNumber: z
      .int()
      .meta({ examples: [61203] })
      .exactOptional(),
    number: z
      .int()
      .meta({ examples: [694] })
      .exactOptional(),
  })
  .meta({ ref: 'nominationHearing' })

export type NominationHearing = z.infer<typeof NominationHearingSchema>

export const NominationHearing2Schema = z
  .object({ hearings: z.array(NominationHearingSchema).exactOptional() })
  .meta({ ref: 'NominationHearing' })

export type NominationHearing2 = z.infer<typeof NominationHearing2Schema>

export const CrsreportSchema = z
  .object({
    contentType: z
      .string()
      .meta({ examples: ['Reports'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ examples: ['R43083'] })
      .exactOptional(),
    publishDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2025-02-05T11:34:25Z'] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['Active'] })
      .exactOptional(),
    title: z
      .string()
      .meta({
        examples: [
          'SBA Assistance to Small Business Startups: Client Experiences and Program Impact',
        ],
      })
      .exactOptional(),
    updateDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2025-02-07T01:36:49Z'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/crsreport/R43083'] })
      .exactOptional(),
    version: z
      .int()
      .meta({ examples: [145] })
      .exactOptional(),
  })
  .meta({ ref: 'crsreport' })

export type Crsreport = z.infer<typeof CrsreportSchema>

export const CrsReportSchema = z
  .object({ CRSReports: z.array(CrsreportSchema).exactOptional() })
  .meta({ ref: 'CrsReport' })

export type CrsReport = z.infer<typeof CrsReportSchema>

export const FormatSchema = z
  .object({
    format: z
      .string()
      .meta({ examples: ['PDF'] })
      .exactOptional(),
    url: z
      .url()
      .meta({
        examples: ['https://www.congress.gov/crs_external_products/R/PDF/R47175/R47175.1.pdf'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'format' })

export type Format = z.infer<typeof FormatSchema>

export const RelatedMaterialSchema = z
  .object({
    URL: z
      .string()
      .meta({ examples: ['https://api.congress.gov/v3/law/93/pub/344'] })
      .exactOptional(),
    congress: z
      .int()
      .meta({ examples: [93] })
      .exactOptional(),
    number: z
      .string()
      .meta({ examples: ['93-344'] })
      .exactOptional(),
    title: z
      .string()
      .meta({ examples: ['Providing for budget allocations, and for other purposes.'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['PUB'] })
      .exactOptional(),
  })
  .meta({ ref: 'relatedMaterial' })

export type RelatedMaterial = z.infer<typeof RelatedMaterialSchema>

export const AuthorSchema = z
  .object({
    author: z
      .string()
      .meta({ examples: ['Megan S. Lynch'] })
      .exactOptional(),
  })
  .meta({ ref: 'author' })

export type Author = z.infer<typeof AuthorSchema>

export const TopicSchema = z
  .object({
    topic: z
      .string()
      .meta({ examples: ['Budget & Appropriations Procedure'] })
      .exactOptional(),
  })
  .meta({ ref: 'topic' })

export type Topic = z.infer<typeof TopicSchema>

export const CrsReportDetailSchema = z
  .object({
    authors: z.array(AuthorSchema).exactOptional(),
    contentType: z
      .string()
      .meta({ examples: ['Reports'] })
      .exactOptional(),
    formats: z.array(FormatSchema).exactOptional(),
    id: z
      .string()
      .meta({ examples: ['R47175'] })
      .exactOptional(),
    publishDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-07-11T04:00:00Z'] })
      .exactOptional(),
    relatedMaterials: z.array(RelatedMaterialSchema).exactOptional(),
    status: z
      .string()
      .meta({ examples: ['Active'] })
      .exactOptional(),
    summary: z
      .string()
      .meta({
        examples: [
          'The Congressional Budget Act of 1974 directs Congress to adopt a budget resolution each spring, providing an agreement between the House and Senate on a budget plan for the upcoming fiscal year (and at least four additional years). The annual budget resolution includes certain spending and revenue levels that become enforceable through points of order once both chambers have adopted the resolution.\nCongress does not always adopt a budget resolution, however, and this may complicate the development and consideration of budgetary legislation. Congress has, therefore, developed an alternative legislative tool, typically referred to as a “deeming resolution” because it is deemed to serve in place of an annual budget resolution for the purposes of establishing enforceable budgetary levels. \nOn June 8, 2022, the House of Representatives adopted H.Res. 1151, a deeming resolution for FY2023. H.Res. 1151 provided a committee spending allocation (302(a) allocation) to the House Appropriations Committee ($1.603 trillion). It also directed the chair of the House Budget Committee to subsequently file a statement in the Congressional Record that includes committee spending allocations for all other committees, as well as aggregate spending and revenue levels. (Those levels were filed on June 21, 2022.) H.Res. 1151 specified that the levels filed in the Congressional Record be consistent with the “most recent baseline of the Congressional Budget Office,” meaning that the committee spending allocations (other than for the Appropriations Committee) and the aggregate spending and revenue levels have been set at the levels currently projected under current law. \nIn addition to providing enforceable budgetary levels within the House, H.Res. 1151 grants authority to the chair of the House Budget Committee to “adjust” the budgetary levels provided under the deeming resolution in the future under specified circumstances. In addition, the resolution states that provisions designated as “emergency” shall be effectively exempt from House budgetary rules and specifies that certain accounts may receive advance appropriations for FY2024 and FY2025. \n',
        ],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({ examples: ["Settings Budgetary Levels: The House's FY2023 Deeming Resolution"] })
      .exactOptional(),
    topics: z.array(TopicSchema).exactOptional(),
    updateDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2025-06-20T23:46:23Z'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['www.congress.gov/crs-report/R47175'] })
      .exactOptional(),
    version: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
  })
  .meta({ ref: 'CrsReportDetail' })

export type CrsReportDetail = z.infer<typeof CrsReportDetailSchema>

export const TreatySchema = z
  .object({
    congressReceived: z
      .int()
      .meta({ examples: [89] })
      .exactOptional(),
    congressConsidered: z
      .int()
      .meta({ examples: [89] })
      .exactOptional(),
    number: z
      .int()
      .meta({ examples: [3] })
      .exactOptional(),
    parts: z.object({}).exactOptional(),
    suffix: z
      .string()
      .meta({ examples: [''] })
      .exactOptional(),
    topic: z
      .string()
      .meta({ examples: ['Dispute Settlement and Arbitration'] })
      .exactOptional(),
    transmittedDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['1965-05-17T00:00:00Z'] })
      .exactOptional(),
    updateDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2024-12-11T00:18:16Z'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/treaty/89/3?format=json'] })
      .exactOptional(),
  })
  .meta({ ref: 'treaty' })

export type Treaty = z.infer<typeof TreatySchema>

export const Treaty2Schema = z
  .object({ treaties: z.array(TreatySchema).exactOptional() })
  .meta({ ref: 'Treaty' })

export type Treaty2 = z.infer<typeof Treaty2Schema>

export const TreatyDetailSchema = z
  .object({
    treaty: z
      .object({
        actions: z
          .object({
            count: z
              .int()
              .meta({ examples: [3] })
              .exactOptional(),
            url: z
              .url()
              .meta({ examples: ['https://api.congress.gov/v3/treaty/89/7/actions?format=json'] })
              .exactOptional(),
          })
          .exactOptional(),
        congressConsidered: z
          .int()
          .meta({ examples: [89] })
          .exactOptional(),
        congressReceived: z
          .int()
          .meta({ examples: [89] })
          .exactOptional(),
        countriesParties: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ examples: ['Belgium'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        inForceDate: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        indexTerms: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ examples: ['ENGLISH'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        number: z
          .int()
          .meta({ examples: [7] })
          .exactOptional(),
        oldNumber: z
          .string()
          .meta({ examples: ['G. 89-1'] })
          .exactOptional(),
        oldNumberDisplayName: z
          .string()
          .meta({ examples: ['Ex. G, 89th Congress, 1st Session'] })
          .exactOptional(),
        parts: z.object({}).exactOptional(),
        relatedDocs: z.array(z.object({})).exactOptional(),
        resolutionText: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        suffix: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        titles: z
          .array(
            z.object({
              title: z
                .string()
                .meta({
                  examples: [
                    'PROTOCOL MODIFYING CONVENTION WITH BELGIUM FOR THE AVOIDANCE OF DOUBLE TAXATION',
                  ],
                })
                .exactOptional(),
              titleType: z
                .string()
                .meta({ examples: ['Treaty - Short Title'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        topic: z
          .string()
          .meta({ examples: ['Taxation'] })
          .exactOptional(),
        transmitted: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['1965-08-05T00:00:00Z'] })
          .exactOptional(),
        updateDate: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2022-02-26T16:25:25Z'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'TreatyDetail' })

export type TreatyDetail = z.infer<typeof TreatyDetailSchema>

export const TreatyActionSchema = z
  .object({
    actionCode: z
      .string()
      .meta({ examples: ['S05291'] })
      .exactOptional(),
    actionDate: z.iso
      .date()
      .meta({ examples: ['2022-08-03'] })
      .exactOptional(),
    committee: SenatecommitteeSchema.exactOptional(),
    text: z
      .string()
      .meta({
        examples: [
          'Resolution of advice and consent to ratification agreed to as amended in Senate by Yea-Nay Vote. 95 - 1. Record Vote Number: 282.',
        ],
      })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['Floor'] })
      .exactOptional(),
  })
  .meta({ ref: 'treatyAction' })

export type TreatyAction = z.infer<typeof TreatyActionSchema>

export const TreatyActionsSchema = z
  .object({ actions: z.array(TreatyActionSchema).exactOptional() })
  .meta({ ref: 'TreatyActions' })

export type TreatyActions = z.infer<typeof TreatyActionsSchema>

export const TreatySubcommitteeSchema = z
  .object({
    activities: z
      .array(
        z.object({
          date: z.iso
            .datetime({ offset: true })
            .meta({ examples: ['1965-10-19T04:00:00Z'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['Reported By'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Foreign Relations Committee'] })
      .exactOptional(),
    systemCode: z
      .string()
      .meta({ examples: ['ssfr01'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://api.congress.gov/v3/committee/senate/ssfr01?format=json'] })
      .exactOptional(),
  })
  .meta({ ref: 'treatySubcommittee' })

export type TreatySubcommittee = z.infer<typeof TreatySubcommitteeSchema>

export const TreatyCommitteeSchema = z
  .object({
    activities: z
      .array(
        z.object({
          date: z.iso
            .datetime({ offset: true })
            .meta({ examples: ['1965-10-19T04:00:00Z'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['Reported By'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    chamber: z
      .string()
      .meta({ examples: ['Senate'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Foreign Relations Committee'] })
      .exactOptional(),
    subcommittees: z.array(TreatySubcommitteeSchema).exactOptional(),
    systemCode: z
      .string()
      .meta({ examples: ['ssfr00'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['Standing'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['https://api.congress.gov/v3/committee/senate/ssfr00?format=json'] })
      .exactOptional(),
  })
  .meta({ ref: 'treatyCommittee' })

export type TreatyCommittee = z.infer<typeof TreatyCommitteeSchema>

export const TreatyCommitteesSchema = z
  .object({ treatyCommittees: z.array(TreatyCommitteeSchema).exactOptional() })
  .meta({ ref: 'TreatyCommittees' })

export type TreatyCommittees = z.infer<typeof TreatyCommitteesSchema>

export const FormatParamsSchema = resolver(z.enum(['xml', 'json']).default('xml'))
export const OffsetParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const LimitParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const FromDateTimeParamsSchema = resolver(z.string())
export const ToDateTimeParamsSchema = resolver(z.string())
export const SortParamsSchema = resolver(z.string())
export const CongressParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32().min(1).max(119),
  ),
)
export const BillTypeParamsSchema = resolver(
  z.enum(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres']),
)
export const BillNumberParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1),
  ),
)
export const LawTypeParamsSchema = resolver(z.string())
export const LawNumberParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const AmendmentTypeParamsSchema = resolver(z.string())
export const AmendmentNumberParamsSchema = resolver(z.string())
export const CurrentMemberParamsSchema = resolver(z.stringbool().meta({ examples: [true] }))
export const BioguideIdParamsSchema = resolver(z.string())
export const StateCodeParamsSchema = resolver(z.string())
export const DistrictParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const SessionParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.union([z.literal(1), z.literal(2)]),
  ),
)
export const VoteNumberParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const HousechamberParamsSchema = resolver(z.string().default('house'))
export const SenatechamberParamsSchema = resolver(z.string().default('senate'))
export const ChamberParamsSchema = resolver(z.enum(['house', 'senate', 'joint']))
export const CommitteeCodeParamsSchema = resolver(z.string())
export const ConferenceParamsSchema = resolver(z.stringbool().meta({ examples: [true] }))
export const ReportTypeParamsSchema = resolver(z.enum(['hrpt', 'srpt', 'erpt']))
export const ReportNumberParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const CrsReportNumberParamsSchema = resolver(z.string())
export const JacketNumberParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const EventIdParamsSchema = resolver(z.string())
export const YParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const MParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const DParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const VolumeNumberParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const IssueNumberParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const YearParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const MonthParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const DayParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const CommunicationTypeParamsSchema = resolver(z.enum(['ec', 'ml', 'pm', 'pt']))
export const SenateCommunicationTypeParamsSchema = resolver(z.enum(['ec', 'pm', 'pom']))
export const CommunicationNumberParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const RequirementNumberParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const NominationNumberParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const OrdinalParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const TreatyNumberParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const TreatySuffixParamsSchema = resolver(z.string())

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', in: 'query', name: 'api_key' }
