import { t } from 'elysia'

export const BillSchema = t.Object({
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 119 })),
  latestAction: t.Optional(
    t.Object({
      actionDate: t.Optional(t.Date({ example: '2025-11-21' })),
      text: t.Optional(
        t.String({
          example:
            'Read twice and referred to the Committee on Agriculture, Nutrition, and Forestry.',
        }),
      ),
    }),
  ),
  number: t.Optional(t.String({ example: 3281 })),
  originChamber: t.Optional(t.String({ example: 'Senate' })),
  originChamberCode: t.Optional(t.String({ example: 'S' })),
  title: t.Optional(
    t.String({ example: 'A bill to repeal certain provisions relating to nutrition.' }),
  ),
  type: t.Optional(t.String({ example: 'S' })),
  updateDate: t.Optional(t.Date({ example: '2025-11-21' })),
  updateDateIncludingText: t.Optional(t.Date({ example: '2025-11-21' })),
  url: t.Optional(
    t.String({ format: 'url', example: 'http://api.congress.gov/v3/bill/119/s/3281?format=xml' }),
  ),
})

export const LawsSchema = t.Object({
  number: t.Optional(t.String({ example: '117-108' })),
  type: t.Optional(t.String({ example: 'Public Law' })),
})

export const LawSchema = t.Object({
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 119 })),
  latestAction: t.Optional(
    t.Object({
      actionDate: t.Optional(t.Date({ example: '2025-11-21' })),
      text: t.Optional(t.String({ example: 'Became Public Law No: 119-37.' })),
    }),
  ),
  laws: t.Optional(t.Array(LawsSchema)),
  number: t.Optional(t.String({ example: '2808' })),
  originChamber: t.Optional(t.String({ example: 'House' })),
  originChamberCode: t.Optional(t.String({ example: 'H' })),
  title: t.Optional(t.String({ example: 'Homebuyers Privacy Protection Act' })),
  type: t.Optional(t.String({ example: 'HR' })),
  updateDate: t.Optional(t.Date({ example: '2025-11-21' })),
  updateDateIncludingText: t.Optional(t.Date({ example: '2025-11-21' })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://api.congress.gov/v3/bill/119/hr/2808?format=json',
    }),
  ),
})

export const CboCostSchema = t.Object({
  description: t.Optional(
    t.String({
      example:
        'As ordered reported by the House Committee on Oversight and Accountability on September 20, 2023\n',
    }),
  ),
  pubDate: t.Optional(t.Date({ example: '2023-10-10T19:58:00Z' })),
  title: t.Optional(
    t.String({
      example: 'H.R. 4984, D.C. Robert F. Kennedy Memorial Stadium Campus Revitalization Act',
    }),
  ),
  url: t.Optional(t.String({ format: 'url', example: 'https://www.cbo.gov/publication/59651' })),
})

export const CommitteeReportSchema = t.Object({
  citation: t.Optional(t.String({ example: 'H. Rept. 118-400' })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://api.congress.gov/v3/committee-report/118/HRPT/400?format=json',
    }),
  ),
})

export const SponsorSchema = t.Object({
  bioguideId: t.Optional(t.String({ example: 'G000555' })),
  firstName: t.Optional(t.String({ example: 'Bill' })),
  lastName: t.Optional(t.String({ example: 'Washington' })),
  fullName: t.Optional(t.String({ example: 'Senator Bill Washington [I-NY]' })),
  isByRequest: t.Optional(t.String({ example: 'N' })),
  middleName: t.Optional(t.String({ example: 'J.' })),
  party: t.Optional(t.String({ example: 'I' })),
  state: t.Optional(t.String({ example: 'VA' })),
  url: t.Optional(
    t.String({ format: 'url', example: 'https://api.congress.gov/v3/member/G000555?format=json' }),
  ),
})

export const LawNumberSchema = t.Object({
  actions: t.Optional(
    t.Object({
      count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
      url: t.Optional(
        t.String({ example: 'https://api.congress.gov/v3/law/118/hr/4984/actions?format=json' }),
      ),
    }),
  ),
  cboCostEstimates: t.Optional(t.Array(CboCostSchema)),
  committeeReports: t.Optional(t.Array(CommitteeReportSchema)),
  committees: t.Optional(
    t.Object({
      count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
      url: t.Optional(
        t.String({ example: 'https://api.congress.gov/v3/law/118/hr/4984/committees?format=json' }),
      ),
    }),
  ),
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 118 })),
  constitutionalAuthorityStatementText: t.Optional(
    t.String({
      example:
        '<pre>\n[Congressional Record Volume 169, Number 130 (Thursday, July 27, 2023)]\n[House]\n[Pages H4143-H4144]\nFrom the Congressional Record Online through the Government Publishing Office [<a href="https://www.gpo.gov">www.gpo.gov</a>]\nBy Mr. COMER:\nH.R. 4984.\nCongress has the power to enact this legislation pursuant\nto the following:\nArticle I, Section 8, Clause 17 of the U.S. Constitution,\nin that the legislation ``to exercise exclusive Legislation\nin all Cases\n[[Page H4144]]\nwhatsoever, over such District (not exceeding ten Miles\nsquare) as may, by Cession of particular States, and the\nAcceptance of Congress, become the Seat of the Government of\nthe United States, and to exercise like Authority over all\nPlaces purchased by the Consent of the Legislature of the\nState in which the Same shall be, for the Erection of Forts,\nMagazines, Arsenals, dock-Yards, and other needful\nBuildings.\'\'\nThe single subject of this legislation is:\nTo transfer administrative jurisdiction of the District of\nColumbia RFK Memorial Stadium campus from the Secretary of\nthe Interior to the Administrator of General Services and\nauthorize a new lease with D.C. for redevelopment.\n</pre>',
    }),
  ),
  cosponsors: t.Optional(
    t.Object({
      count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 21 })),
      url: t.Optional(
        t.String({ example: 'https://api.congress.gov/v3/law/118/hr/4984/cosponsors?format=json' }),
      ),
    }),
  ),
  introducedDate: t.Optional(t.Date({ example: '2023-07-27' })),
  latestAction: t.Optional(
    t.Object({
      actionDate: t.Optional(t.Date({ example: '2025-01-06' })),
      text: t.Optional(t.String({ example: 'Became Public Law No: 118-274.' })),
    }),
  ),
  laws: t.Optional(t.Array(LawsSchema)),
  number: t.Optional(t.String({ example: '4984' })),
  originChamber: t.Optional(t.String({ example: 'House' })),
  originChamberCode: t.Optional(t.String({ example: 'H' })),
  policyArea: t.Optional(
    t.Object({ name: t.Optional(t.String({ example: 'Government Operations and Politics' })) }),
  ),
  sponsors: t.Optional(t.Array(SponsorSchema)),
  subjects: t.Optional(
    t.Object({
      count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 11 })),
      url: t.Optional(
        t.String({ example: 'https://api.congress.gov/v3/bill/118/hr/4984/subjects?format=json' }),
      ),
    }),
  ),
  summaries: t.Optional(
    t.Object({
      count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 5 })),
      url: t.Optional(
        t.String({
          format: 'url',
          example: 'https://api.congress.gov/v3/bill/118/hr/4984/summaries?format=json',
        }),
      ),
    }),
  ),
  textVersions: t.Optional(
    t.Object({
      count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 6 })),
      url: t.Optional(
        t.String({
          format: 'url',
          example: 'https://api.congress.gov/v3/bill/118/hr/4984/textversions?format=json',
        }),
      ),
    }),
  ),
  title: t.Optional(
    t.String({ example: 'D.C. Robert F. Kennedy Memorial Stadium Campus Revitalization Act' }),
  ),
  titles: t.Optional(
    t.Object({
      count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 9 })),
      url: t.Optional(
        t.String({ example: 'https://api.congress.gov/v3/bill/118/hr/4984/titles?format=json' }),
      ),
    }),
  ),
  type: t.Optional(t.String({ example: 'HR' })),
  updateDate: t.Optional(t.Date({ example: '2025-05-27T14:16:54Z' })),
  updateDateIncludingText: t.Optional(t.Date({ example: '2025-05-27T14:16:54Z' })),
})

export const BillDetailSchema = t.Object({
  actions: t.Optional(
    t.Object({
      count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
      url: t.Optional(
        t.String({ example: 'https://api.congress.gov/v3/bill/117/s/1234/actions?format=json' }),
      ),
    }),
  ),
  committees: t.Optional(
    t.Object({
      count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
      url: t.Optional(
        t.String({ example: 'https://api.congress.gov/v3/bill/117/s/1234/committees?format=json' }),
      ),
    }),
  ),
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 117 })),
  introducedDate: t.Optional(t.Date({ example: '2019-01-01' })),
  latestAction: t.Optional(
    t.Object({
      actionDate: t.Optional(t.Date({ example: '2019-01-01' })),
      text: t.Optional(t.String()),
    }),
  ),
  legislationUrl: t.Optional(
    t.String({
      format: 'url',
      example: 'https://www.congress.gov/bill/117th-congress/senate-bill/1234',
    }),
  ),
  number: t.Optional(t.String({ example: 1234 })),
  originChamber: t.Optional(t.String({ example: 'Senate' })),
  originChamberCode: t.Optional(t.String({ example: 'S' })),
  policyArea: t.Optional(t.Object({ name: t.Optional(t.String({ example: 'Health' })) })),
  relatedBills: t.Optional(
    t.String({
      format: 'url',
      example: 'https://api.congress.gov/v3/bill/117/s/1234/relatedbills?format=json',
    }),
  ),
  sponsors: t.Optional(t.Array(SponsorSchema)),
})

export const ActionsSchema = t.Object({
  actionCode: t.Optional(t.String({ example: '36000' })),
  actionDate: t.Optional(t.Date({ example: '2019-01-01' })),
  sourceSystem: t.Optional(
    t.Object({
      code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
      name: t.Optional(t.String({ example: 'Library of Congress' })),
    }),
  ),
  text: t.Optional(t.String({ example: 'Became Public Law No: 117-108.' })),
  type: t.Optional(t.String({ example: 'BecameLaw' })),
})

export const AmendmentsSchema = t.Object({
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 117 })),
  description: t.Optional(
    t.String({
      example:
        'Pursuant to the provisions of H. Res. 912, the amendment in the nature of a substitute consisting of the text of Rules Committee Print 117-32 is considered as adopted.',
    }),
  ),
  latestAction: t.Optional(
    t.Object({
      actionDate: t.Optional(t.Date({ example: '2019-01-01' })),
      text: t.Optional(
        t.String({
          example:
            'On agreeing to the Maloney, Carolyn B. amendment (A002) Agreed to by voice vote. ',
        }),
      ),
    }),
  ),
  number: t.Optional(t.String({ example: '173' })),
  type: t.Optional(t.String({ example: 'HAMDT' })),
  updateDate: t.Optional(t.Date({ example: '2022-02-18T16:38:41Z' })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://api.congress.gov/v3/amendment/117/hamdt/173?format=json',
    }),
  ),
})

export const ActivitySchema = t.Object({
  date: t.Optional(t.Date({ example: '2019-01-01' })),
  name: t.Optional(t.String({ example: 'Reported By' })),
})

export const CommitteeSchema = t.Object({
  activities: t.Optional(t.Array(ActivitySchema)),
  chamber: t.Optional(t.String({ example: 'House' })),
  name: t.Optional(t.String({ example: 'House Committee on the Judiciary' })),
  systemCode: t.Optional(t.String({ example: 'hsgo00' })),
  type: t.Optional(t.String({ example: 'Standing' })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://api.congress.gov/v3/committee/house/hsgo00?format=json',
    }),
  ),
})

export const CoSponsorSchema = t.Object({
  bioguidId: t.Optional(t.String({ example: 'F000450' })),
  district: t.Optional(t.Integer({ maximum: 9007199254740991, example: 5 })),
  firstName: t.Optional(t.String({ example: 'Virginia' })),
  fullName: t.Optional(t.String({ example: 'Rep. Foxx, Virginia [R-NC-5]' })),
  isOriginalCosponsor: t.Optional(t.Boolean({ example: true })),
  lastName: t.Optional(t.String({ example: 'Foxx' })),
  party: t.Optional(t.String({ example: 'R' })),
  sponsorshipDate: t.Optional(t.Date({ example: '2021-05-11' })),
  state: t.Optional(t.String({ example: 'NC' })),
  url: t.Optional(
    t.String({ format: 'url', example: 'https://api.congress.gov/v3/member/F000450?format=json' }),
  ),
})

export const RelationshipDetailsSchema = t.Object({
  identifiedBy: t.Optional(t.String({ example: 'CRS' })),
  type: t.Optional(t.String({ example: 'Related Bill' })),
})

export const RelatedBillsSchema = t.Object({
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 117 })),
  lastestAction: t.Optional(
    t.Object({
      actionDate: t.Optional(t.Date({ example: '2019-01-01' })),
      text: t.Optional(
        t.String({
          example:
            'On agreeing to the Maloney, Carolyn B. amendment (A002) Agreed to by voice vote. ',
        }),
      ),
    }),
  ),
  number: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1720 })),
  relationshipDetails: t.Optional(t.Array(RelationshipDetailsSchema)),
})

export const LegislativeSubjectsSchema = t.Object({
  name: t.Optional(t.String({ example: 'Congressional oversight' })),
  updateDate: t.Optional(t.Date({ example: '2022-02-18T16:38:41Z' })),
})

export const PolicyAreaSchema = t.Object({
  name: t.Optional(t.String({ example: 'Government Operations and Politics' })),
})

export const SubjectsSchema = t.Object({
  legislativeSubjects: t.Optional(t.Array(LegislativeSubjectsSchema)),
  policyArea: t.Optional(PolicyAreaSchema),
})

export const BillSummariesArraySchema = t.Object({
  actionDate: t.Optional(t.Date({ example: '2022-02-18T16:38:41Z' })),
  actionDesc: t.Optional(t.String({ example: 'Passed Senate' })),
  text: t.Optional(
    t.String({
      example:
        '<p><strong>COVID-19 Medical Production Act</strong></p> <p>This bill provides additional funding for FY2021 to acquire medical supplies, vaccines, and other equipment to combat COVID-19 (i.e., coronavirus disease 2019) using authorities under the Defense Production Act of 1950. That act confers on the President a broad set of authorities to influence domestic industry to provide essential materials and goods for the national defense.</p> <p>This funding is available through FY2025. Beginning in FY2023, it may be used to meet public health needs to address any pathogen determined by the President to have the potential to create a public health emergency.</p>',
    }),
  ),
  updateDate: t.Optional(t.Date({ example: '2022-02-18T16:38:41Z' })),
  versionCode: t.Optional(t.String({ example: '173' })),
})

export const BillSummariesSchema = t.Array(BillSummariesArraySchema)

export const FormatsSchema = t.Object({
  type: t.Optional(t.String({ example: 'Formatted Text' })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://www.congress.gov/117/bills/hr3076/BILLS-117hr3076enr.htm',
    }),
  ),
})

export const TextVersionsSchema = t.Object({
  date: t.Optional(t.Date({ example: '2022-02-18T16:38:41Z' })),
  formats: t.Optional(t.Array(FormatsSchema)),
  type: t.Optional(t.String({ example: 'Enrolled Bill' })),
})

export const TextSchema = t.Array(TextVersionsSchema)

export const TitlesArraySchema = t.Object({
  title: t.Optional(
    t.String({
      example:
        'A bill to amend the Health and Human Services Act of 1968 to provide for the establishment of a national health care system.',
    }),
  ),
  updateDate: t.Optional(t.Date({ example: '2022-02-18T16:38:41Z' })),
  titleType: t.Optional(t.String({ example: 'Display Title' })),
  titleTypeCode: t.Optional(t.Integer({ maximum: 9007199254740991, example: 45 })),
  billTextVersionCode: t.Optional(t.String({ example: 'RH' })),
  billTextVersionName: t.Optional(t.String({ example: 'Reported in House' })),
})

export const TitlesSchema = t.Array(TitlesArraySchema)

export const AmendmentSchema = t.Object({
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 117 })),
  description: t.Optional(
    t.String({
      example: 'Amendment changes the effective date of the bill to the date of enactment.',
    }),
  ),
  latestAction: t.Optional(
    t.Object({
      actionDate: t.Optional(t.Date({ example: '2021-08-08' })),
      actionTime: t.Optional(t.String({ format: 'time', example: '12:00:00' })),
      text: t.Optional(
        t.String({
          example:
            'Amendment SA 2137 agreed to in Senate by Yea-Nay Vote. 69 - 28. Record Vote Number: 312.',
        }),
      ),
    }),
  ),
  number: t.Optional(t.String({ example: '2137' })),
  purpose: t.Optional(t.String({ example: 'In the nature of a substitute.' })),
  type: t.Optional(t.String()),
  updateDate: t.Optional(t.Date({ example: '2021-08-08T12:00:00Z' })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://api.congress.gov/v3/amendment/117/samdt/2137?format=json',
    }),
  ),
})

export const AmendedBillSchema = t.Object({
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 117 })),
  number: t.Optional(t.String({ example: '5' })),
  originChamber: t.Optional(t.String({ example: 'Senate' })),
  originChamberCode: t.Optional(t.String({ example: 'S' })),
  title: t.Optional(
    t.String({
      example:
        'A concurrent resolution setting forth the congressional budget for the United States Government for fiscal year 2021 and setting forth the appropriate budgetary levels for fiscal years 2022 through 2030.',
    }),
  ),
  type: t.Optional(t.String({ example: 'SCONRES' })),
  updateDateIncludingText: t.Optional(t.Date({ example: '2025-04-07' })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://api.congress.gov/v3/bill/117/sconres/5?format=json',
    }),
  ),
})

export const TextVersionSchema = t.Object({
  count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://api.congress.gov/v3/amendment/117/samdt/4/text?format=json',
    }),
  ),
})

export const AmendmentNumberSchema = t.Object({
  actions: t.Optional(
    t.Object({
      count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
      url: t.Optional(
        t.String({
          format: 'url',
          example: 'https://api.congress.gov/v3/amendment/117/samdt/4/actions?format=json',
        }),
      ),
    }),
  ),
  amendedBill: t.Optional(AmendedBillSchema),
  chamber: t.Optional(t.String()),
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 117 })),
  number: t.Optional(t.String({ example: '2137' })),
  sponsors: t.Optional(t.Array(SponsorSchema)),
  submittedDate: t.Optional(t.Date({ example: '2021-02-02T05:00:00Z' })),
  textVersions: t.Optional(TextVersionSchema),
  type: t.Optional(t.String()),
  updateDate: t.Optional(t.Date({ example: '2021-08-08T12:00:00Z' })),
})

export const RecordedVoteSchema = t.Object({
  chamber: t.Optional(t.String({ example: 'Senate' })),
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 117 })),
  date: t.Optional(t.Date({ example: '2021-08-08T12:00:00Z' })),
  rollNumber: t.Optional(t.Integer({ maximum: 9007199254740991, example: 312 })),
  sessionNumber: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  url: t.Optional(
    t.String({
      format: 'url',
      example:
        'https://www.senate.gov/legislative/LIS/roll_call_votes/vote1171/vote_117_1_00312.xml',
    }),
  ),
})

export const SourceSystemSchema = t.Object({
  code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
  name: t.Optional(t.String({ example: 'Senate' })),
})

export const AmendmentActionsSchema = t.Object({
  actionDate: t.Optional(t.Date({ example: '2021-08-08' })),
  recordedVotes: t.Optional(t.Array(RecordedVoteSchema)),
  sourceSystem: t.Optional(SourceSystemSchema),
  text: t.Optional(
    t.String({
      example:
        'Amendment SA 2137 agreed to in Senate by Yea-Nay Vote. 69 - 28. Record Vote Number: 312.',
    }),
  ),
  type: t.Optional(t.String({ example: 'Floor' })),
})

export const AmendmentActions2Schema = t.Array(AmendmentActionsSchema)

export const AmendmentCosponsorsSchema = t.Array(CoSponsorSchema)

export const AmendmentAmendmentsSchema = t.Array(AmendmentSchema)

export const AmendmentTextSchema = t.Array(TextVersionsSchema)

export const SummaryBillSchema = t.Object({
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 117 })),
  number: t.Optional(t.String({ example: 1234 })),
  originChamber: t.Optional(t.String({ example: 'Senate' })),
  originChamberCode: t.Optional(t.String({ example: 'S' })),
  title: t.Optional(t.String({ example: 'Pay Our Capitol Police Act' })),
  type: t.Optional(t.String({ example: 'HR' })),
  updateDateIncludingText: t.Optional(t.Date({ example: '2021-08-08' })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://api.congress.gov/v3/bill/117/hr/1234?format=json',
    }),
  ),
})

export const SummariesArraySchema = t.Object({
  actionDate: t.Optional(t.Date({ example: '2022-02-18T16:38:41Z' })),
  actionDesc: t.Optional(t.String({ example: 'Passed Senate' })),
  bill: t.Optional(SummaryBillSchema),
  currentChamber: t.Optional(t.String({ example: 'Senate' })),
  currentChamberCode: t.Optional(t.String({ example: 'S' })),
  lastSummaryUpdateDate: t.Optional(t.Date({ example: '2022-02-18T16:38:41Z' })),
  text: t.Optional(
    t.String({
      example:
        '<p><strong>COVID-19 Medical Production Act</strong></p> <p>This bill provides additional funding for FY2021 to acquire medical supplies, vaccines, and other equipment to combat COVID-19 (i.e., coronavirus disease 2019) using authorities under the Defense Production Act of 1950. That act confers on the President a broad set of authorities to influence domestic industry to provide essential materials and goods for the national defense.</p> <p>This funding is available through FY2025. Beginning in FY2023, it may be used to meet public health needs to address any pathogen determined by the President to have the potential to create a public health emergency.</p>',
    }),
  ),
  updateDate: t.Optional(t.Date({ example: '2022-02-18T16:38:41Z' })),
  versionCode: t.Optional(t.String({ example: '173' })),
})

export const SummariesSchema = t.Array(SummariesArraySchema)

export const SessionsSchema = t.Object({
  chamber: t.Optional(t.String({ example: 'House of Representatives' })),
  number: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  startDate: t.Optional(t.Date({ example: '2019-01-01' })),
  endDate: t.Optional(t.Date({ example: '2020-01-01' })),
})

export const CongressSchema = t.Object({
  endYear: t.Optional(t.String({ example: '2022' })),
  name: t.Optional(t.String({ example: '117th Congress' })),
  sessions: t.Optional(t.Array(SessionsSchema)),
  startYear: t.Optional(t.String({ example: '2021' })),
})

export const CongressesSchema = t.Array(CongressSchema)

export const MemberTermsSchema = t.Object({
  chamber: t.Optional(t.String({ example: 'House of Representatives' })),
  startYear: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1991 })),
})

export const MembersSchema = t.Object({
  bioguideId: t.Optional(t.String({ example: 'N000147' })),
  depiction: t.Optional(
    t.Object({
      attribution: t.Optional(t.String({ example: 'Congressional Pictorial Directory' })),
      imageUrl: t.Optional(
        t.String({
          format: 'url',
          example: 'https://www.congress.gov/img/member/116_dg_dc_norton_eleanor_200.jpg',
        }),
      ),
    }),
  ),
  name: t.Optional(t.String({ example: 'Norton, Eleanor Holmes' })),
  partyName: t.Optional(t.String({ example: 'Democratic' })),
  state: t.Optional(t.String({ example: 'District of Columbia' })),
  terms: t.Optional(t.Object({ item: t.Optional(t.Array(MemberTermsSchema)) })),
  updateDate: t.Optional(t.Date({ example: '2025-11-12T08:45:43Z' })),
  url: t.Optional(
    t.String({ format: 'url', example: 'https://api.congress.gov/v3/member/N000147?format=json' }),
  ),
})

export const LeadershipSchema = t.Object({
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 113 })),
  type: t.Optional(t.String({ example: 'President Pro Tempore' })),
})

export const PartyHistorySchema = t.Object({
  partyAbbreviation: t.Optional(t.String({ example: 'D' })),
  partyName: t.Optional(t.String({ example: 'Democrat' })),
  startYear: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1975 })),
})

export const MemberDetailTermsSchema = t.Object({
  chamber: t.Optional(t.String({ example: 'Senate' })),
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 116 })),
  endYear: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2021 })),
  memberType: t.Optional(t.String({ example: 'Senator' })),
  startYear: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2019 })),
  stateCode: t.Optional(t.String({ example: 'VT' })),
  stateName: t.Optional(t.String({ example: 'Vermont' })),
})

export const MemberSchema = t.Object({
  bioguideId: t.Optional(t.String({ example: 'L000174' })),
  birthYear: t.Optional(t.String({ example: '1940' })),
  cosponsoredLegislation: t.Optional(
    t.Object({
      count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
      url: t.Optional(
        t.String({
          example: 'https://api.congress.gov/v3/member/L000174/cosponsored-legislation"',
        }),
      ),
    }),
  ),
  depiction: t.Optional(
    t.Object({
      attribution: t.Optional(
        t.String({
          example:
            '<a href="\\&quot;https://www.senate.gov/artandhistory/history/common/generic/Photo_Collection_of_the_Senate_Historical_Office.htm\\&quot;">Courtesy U.S. Senate Historical Office</a>',
        }),
      ),
      imageUrl: t.Optional(
        t.String({ format: 'url', example: 'https://www.congress.gov/img/member/l000174_200.jpg' }),
      ),
    }),
  ),
  directOrderName: t.Optional(t.String({ example: 'Patrick J. Leahy' })),
  firstName: t.Optional(t.String({ example: 'Patrick' })),
  honorificName: t.Optional(t.String({ example: 'Mr.' })),
  invertedOrderName: t.Optional(t.String({ example: 'Leahy, Patrick J.' })),
  lastname: t.Optional(t.String({ example: 'Leahy' })),
  leadership: t.Optional(t.Array(LeadershipSchema)),
  partyHistory: t.Optional(t.Array(PartyHistorySchema)),
  sponsoredLegislation: t.Optional(
    t.Object({
      count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1768 })),
      url: t.Optional(
        t.String({
          format: 'url',
          example: 'https://api.congress.gov/v3/member/L000174/sponsored-legislation',
        }),
      ),
    }),
  ),
  state: t.Optional(t.String({ example: 'Vermont' })),
  terms: t.Optional(t.Array(MemberDetailTermsSchema)),
  updateDate: t.Optional(t.Date({ example: '2022-11-07T13:42:19Z' })),
})

export const LatestActionSchema = t.Object({
  actionDate: t.Optional(t.Date({ example: '2022-06-16' })),
  text: t.Optional(
    t.String({ example: 'Read twice and referred to the Committee on the Judiciary.' }),
  ),
})

export const SponsoredLegislationSchema = t.Object({
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 117 })),
  introducedDate: t.Optional(t.Date({ example: '2022-06-16' })),
  latestAction: t.Optional(LatestActionSchema),
  number: t.Optional(t.String({ example: '4417' })),
  policyArea: t.Optional(PolicyAreaSchema),
  title: t.Optional(t.String({ example: 'Patent Trial and Appeal Board Reform Act of 2022' })),
  type: t.Optional(t.String({ example: 'S' })),
  url: t.Optional(
    t.String({ format: 'url', example: 'https://api.congress.gov/v3/bill/117/s/4417?format=json' }),
  ),
})

export const MemberSponsoredLegislationSchema = t.Array(SponsoredLegislationSchema)

export const HouseVoteSchema = t.Object({
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 119 })),
  identifier: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1191202517 })),
  legislationNumber: t.Optional(t.String({ example: '30' })),
  legislationType: t.Optional(t.String({ example: 'HR' })),
  legislationUrl: t.Optional(
    t.String({ format: 'url', example: 'https://congress.gov/bill/119/house-bill/30' }),
  ),
  result: t.Optional(t.String({ example: 'Passed' })),
  rollCallNumber: t.Optional(t.Integer({ maximum: 9007199254740991, example: 17 })),
  sessionNumber: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  sourceDataURL: t.Optional(t.String({ example: 'https://clerk.house.gov/evs/2025/roll017.xml' })),
  startDate: t.Optional(t.Date({ example: '2025-01-16T11:00:00-05:00' })),
  updateDate: t.Optional(t.Date({ example: '2025-04-18T08:44:47-04:00' })),
  url: t.Optional(
    t.String({ format: 'url', example: 'https://api.congress.gov/v3/house-vote/119/1/17' }),
  ),
  voteType: t.Optional(t.String({ example: 'Yea-and-Nay' })),
})

export const HouseVoteNumberBaseSchema = t.Object({
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 119 })),
  identifier: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1191202517 })),
  legislationNumber: t.Optional(t.String({ example: '30' })),
  legislationType: t.Optional(t.String({ example: 'HR' })),
  legislationUrl: t.Optional(
    t.String({ format: 'url', example: 'https://congress.gov/bill/119/house-bill/30' }),
  ),
  result: t.Optional(t.String({ example: 'Passed' })),
  rollCallNumber: t.Optional(t.Integer({ maximum: 9007199254740991, example: 17 })),
  sessionNumber: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  sourceDataURL: t.Optional(t.String({ example: 'https://clerk.house.gov/evs/2025/roll017.xml' })),
  startDate: t.Optional(t.Date({ example: '2025-01-16T11:00:00-05:00' })),
  updateDate: t.Optional(t.Date({ example: '2025-04-18T08:44:47-04:00' })),
  voteType: t.Optional(t.String({ example: 'Yea-and-Nay' })),
})

export const PartySchema = t.Object({
  name: t.Optional(t.String({ example: 'Republican' })),
  type: t.Optional(t.String({ example: 'R' })),
})

export const VotePartySchema = t.Object({
  nayTotal: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
  notVotingTotal: t.Optional(t.Integer({ maximum: 9007199254740991, example: 6 })),
  presentTotal: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
  voteParty: t.Optional(t.String({ example: 'R' })),
  yeaTotal: t.Optional(t.Integer({ maximum: 9007199254740991, example: 213 })),
  party: t.Optional(PartySchema),
})

export const HouseVoteResultsSchema = t.Object({
  bioguideID: t.Optional(t.String({ example: 'A000055' })),
  firstName: t.Optional(t.String({ example: 'Robert' })),
  lastName: t.Optional(t.String({ example: 'Aderholt' })),
  voteCast: t.Optional(t.String({ example: 'Yea' })),
  voteParty: t.Optional(t.String({ example: 'R' })),
  voteState: t.Optional(t.String({ example: 'AL' })),
})

export const HouseVoteNumberSchema = t.Intersect([
  HouseVoteNumberBaseSchema,
  t.Object({
    votePartyTotal: t.Optional(t.Array(VotePartySchema)),
    voteQuestion: t.Optional(t.String({ example: 'On Passage' })),
  }),
])

export const HouseVoteMembersSchema = t.Intersect([
  HouseVoteNumberBaseSchema,
  t.Object({
    results: t.Optional(t.Array(HouseVoteResultsSchema)),
    voteQuestion: t.Optional(t.String({ example: 'On Passage' })),
  }),
])

export const SubcommitteesSchema = t.Object({
  name: t.Optional(t.String({ example: 'Investigations and Oversight Subcommittee' })),
  systemCode: t.Optional(t.String({ example: 'hspw01' })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://api.congress.gov/v3/committee/house/hspw01?format=json',
    }),
  ),
})

export const ParentcommitteeSchema = t.Object({
  name: t.Optional(t.String({ example: 'Judiciary Committee' })),
  systemCode: t.Optional(t.String({ example: 'hsju00' })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://api.congress.gov/v3/committee/house/hsju00?format=json',
    }),
  ),
})

export const CommitteesSchema = t.Object({
  chamber: t.Optional(t.String({ example: 'House' })),
  committeeTypeCode: t.Optional(t.String({ example: 'Standing' })),
  updateDate: t.Optional(t.Date({ example: '2020-02-04T00:07:37Z' })),
  name: t.Optional(t.String({ example: 'Transportation and Infrastructure Committee' })),
  parent: t.Optional(ParentcommitteeSchema),
  subcommittees: t.Optional(t.Array(SubcommitteesSchema)),
  systemCode: t.Optional(t.String({ example: 'hspw00' })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://api.congress.gov/v3/committee/house/hspw00?format=json',
    }),
  ),
})

export const CommitteeHistorySchema = t.Object({
  libraryOfCongressName: t.Optional(t.String({ example: 'Transportation and Infrastructure' })),
  officialName: t.Optional(t.String({ example: 'Committee on Transportation and Infrastructure' })),
  startDate: t.Optional(t.Date({ example: '1995-01-04T05:00:00Z' })),
  updateDate: t.Optional(t.Date({ example: '2020-02-04T00:07:37Z' })),
  endDate: t.Optional(t.Date({ example: '2020-03-04T05:00:00Z' })),
})

export const CommitteeDetailSchema = t.Object({
  bills: t.Optional(
    t.Object({
      count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 25384 })),
      url: t.Optional(
        t.String({
          format: 'url',
          example: 'https://api.congress.gov/v3/committee/house/hspw00/bills?format=json',
        }),
      ),
    }),
  ),
  communications: t.Optional(
    t.Object({
      count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 25384 })),
      url: t.Optional(
        t.String({
          format: 'url',
          example:
            'https://api.congress.gov/v3/committee/house/hspw00/house-communication?format=json',
        }),
      ),
    }),
  ),
  history: t.Optional(t.Array(CommitteeHistorySchema)),
  isCurrent: t.Optional(t.Boolean({ example: true })),
  reports: t.Optional(
    t.Object({
      count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 25384 })),
      url: t.Optional(
        t.String({
          format: 'url',
          example: 'https://api.congress.gov/v3/committee/house/hspw00/reports?format=json',
        }),
      ),
    }),
  ),
  subcommittees: t.Optional(t.Array(SubcommitteesSchema)),
  systemCode: t.Optional(t.String({ example: 'hspw00' })),
  type: t.Optional(t.String({ example: 'Standing' })),
  updateDate: t.Optional(t.Date({ example: '2020-02-04T00:07:37Z' })),
})

export const CommitteeBillSchema = t.Object({
  actionDate: t.Optional(t.Date({ example: '2022-02-18T16:38:41Z' })),
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 117 })),
  number: t.Optional(t.String({ example: '117' })),
  relationshipType: t.Optional(t.String({ example: 'Referred to' })),
  type: t.Optional(t.String({ example: 'HCONRES' })),
  updateDate: t.Optional(t.Date({ example: '2022-02-18T16:38:41Z' })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://api.congress.gov/v3/bill/112/hconres/117?format=json',
    }),
  ),
})

export const CommitteeReportsSchema = t.Object({
  chamber: t.Optional(t.String({ example: 'House' })),
  citation: t.Optional(t.String({ example: 'H. Rept. 109-570' })),
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 117 })),
  number: t.Optional(t.Integer({ maximum: 9007199254740991, example: 570 })),
  part: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  type: t.Optional(t.String({ example: 'HRPT' })),
  updateDate: t.Optional(t.Date({ example: '2022-02-18T16:38:41Z' })),
  url: t.Optional(
    t.String({ format: 'url', example: 'https://api.congress.gov/v3/bill/117hr570?format=json' }),
  ),
})

export const CommitteeBillsSchema = t.Object({
  bills: t.Optional(t.Array(CommitteeBillSchema)),
  count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 27251 })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://api.congress.gov/v3/committee/house/hspw00/bills?format=json',
    }),
  ),
})

export const CommitteeReports2Schema = t.Array(CommitteeReportsSchema)

export const AssociatedBillSchema = t.Object({
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 116 })),
  number: t.Optional(t.String({ example: '6395' })),
  type: t.Optional(t.String({ example: 'HR' })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://api.congress.gov/v3/bill/116/hr/6395?format=json',
    }),
  ),
})

export const AssociatedNominationSchema = t.Object({
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 116 })),
  number: t.Optional(t.Integer({ maximum: 9007199254740991, example: 614 })),
  part: t.Optional(t.String({ example: '00' })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://api.congress.gov/v3/nomination/116/614?format=json',
    }),
  ),
})

export const AssociatedTreatySchema = t.Object({
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 112 })),
  number: t.Optional(t.Integer({ maximum: 9007199254740991, example: 8 })),
  url: t.Optional(
    t.String({ format: 'url', example: 'https://api.congress.gov/v3/treaty/112/8?format=json' }),
  ),
})

export const AssociatedHearingTranscriptSchema = t.Object({
  jacketNumber: t.Optional(t.Integer({ maximum: 9007199254740991, example: 52640 })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://api.congress.gov/v3/hearing/118/house/52640?format=json',
    }),
  ),
})

export const CommitteeReportsNumberSchema = t.Array(
  t.Intersect([
    CommitteeReportsSchema,
    t.Object({
      associatedBill: t.Optional(t.Array(AssociatedBillSchema)),
      isConferenceReport: t.Optional(t.Boolean({ example: true })),
      issueDate: t.Optional(t.Date({ example: '2020-12-03T05:00:00Z' })),
      reportType: t.Optional(t.String({ example: 'H.Rept.' })),
      sessionNumber: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
      text: t.Optional(
        t.Object({
          count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
          url: t.Optional(
            t.String({
              format: 'url',
              example: 'https://api.congress.gov/v3/committee-report/116/hrpt/617/text?format=json',
            }),
          ),
        }),
      ),
      title: t.Optional(
        t.String({
          example:
            'WILLIAM M. (MAC) THORNBERRY NATIONAL DEFENSE AUTHORIZATION ACT FOR FISCAL YEAR 2021',
        }),
      ),
    }),
  ]),
)

export const CommitteereportsformatsSchema = t.Object({
  isErrata: t.Optional(t.String({ example: 'N' })),
  type: t.Optional(t.String({ example: 'Formatted Text' })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://www.congress.gov/116/crpt/hrpt617/generated/CRPT-116hrpt617.htm',
    }),
  ),
})

export const CommitteeReportsTextSchema = t.Array(CommitteereportsformatsSchema)

export const NominationTypeSchema = t.Object({
  isCivilian: t.Optional(t.Boolean({ example: false })),
  isMilitary: t.Optional(t.Boolean({ example: true })),
})

export const CommitteeNominationsSchema = t.Object({
  citation: t.Optional(t.String({ example: 'PN2477' })),
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 117 })),
  description: t.Optional(t.String({ example: 'Nomination of xyz for the 117th Congress' })),
  latestAction: t.Optional(LatestActionSchema),
  nominationType: t.Optional(NominationTypeSchema),
  number: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2477 })),
  partNumber: t.Optional(t.String({ example: '00' })),
  receivedDate: t.Optional(t.Date({ example: '2022-08-03' })),
  updateDate: t.Optional(t.Date({ example: '2022-09-30T04:40:14Z' })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://api.congress.gov/v3/nomination/117/2477?format=json',
    }),
  ),
})

export const CommitteeNominations2Schema = t.Array(CommitteeNominationsSchema)

export const CommitteeCommunicationSchema = t.Object({
  communicationType: t.Optional(
    t.Object({
      code: t.Optional(t.String({ example: 'EC' })),
      name: t.Optional(t.String({ example: 'Executive Communication' })),
    }),
  ),
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 114 })),
  number: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3262 })),
  referralDate: t.Optional(t.Date({ example: '2015-10-27' })),
  updateDate: t.Optional(t.Date({ example: '2018-02-02' })),
})

export const CommitteeHouseCommunicationSchema = t.Intersect([
  CommitteeCommunicationSchema,
  t.Object({
    chamber: t.Optional(t.String({ example: 'House' })),
    url: t.Optional(
      t.String({
        format: 'url',
        example: 'https://api.congress.gov/v3/house-communication/114/ec/3262?format=json',
      }),
    ),
  }),
])

export const CommitteeSenateCommunicationSchema = t.Intersect([
  CommitteeCommunicationSchema,
  t.Object({
    chamber: t.Optional(t.String({ example: 'Senate' })),
    url: t.Optional(
      t.String({
        format: 'url',
        example: 'https://api.congress.gov/v3/senate-communication/114/ec/7402?format=json',
      }),
    ),
  }),
])

export const CommitteePrintsSchema = t.Object({
  chamber: t.Optional(t.String({ example: 'House' })),
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 117 })),
  jacketNumber: t.Optional(t.Integer({ maximum: 9007199254740991, example: 48144 })),
  updateDate: t.Optional(t.Date({ example: '2022-08-01T21:19:33Z' })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://api.congress.gov/v3/committee-print/117/house/48144?format=json',
    }),
  ),
})

export const CommitteePrintCommitteesSchema = t.Object({
  name: t.Optional(t.String({ example: 'Rules Committee' })),
  systemCode: t.Optional(t.String({ example: 'hsru00' })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://api.congress.gov/v3/committee/house/hsru00?format=json',
    }),
  ),
})

export const CommitteePrintSchema = t.Array(CommitteePrintsSchema)

export const CommitteePrintDetailSchema = t.Object({
  associatedBills: t.Optional(t.Array(AssociatedBillSchema)),
  chamber: t.Optional(t.String({ example: 'House' })),
  citation: t.Optional(t.String({ example: '117-62' })),
  committees: t.Optional(t.Array(CommitteePrintCommitteesSchema)),
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 117 })),
  jacketNumber: t.Optional(t.Integer({ maximum: 9007199254740991, example: 48144 })),
  text: t.Optional(
    t.Object({
      count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
      url: t.Optional(
        t.String({
          format: 'url',
          example: 'https://api.congress.gov/v3/committee-print/117/house/48144/text?format=json',
        }),
      ),
    }),
  ),
  number: t.Optional(t.String({ example: '62' })),
  title: t.Optional(
    t.String({
      example:
        'RULES COMMITTEE PRINT 117-62 TEXT OF H.R. 5768, VIOLENT INCIDENT CLEAR- ANCE AND TECHNOLOGICAL INVESTIGATIVE METHODS ACT OF 2022',
    }),
  ),
  updateDate: t.Optional(t.Date({ example: '2022-08-01T21:19:33Z' })),
})

export const CommitteePrintTextSchema = t.Object({
  type: t.Optional(t.String({ example: 'Formatted Text' })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://www.congress.gov/117/cprt/HPRT48144/CPRT-117HPRT48144.htm',
    }),
  ),
})

export const CommitteePrintDetailTextSchema = t.Array(CommitteePrintTextSchema)

export const CommitteeMeetingsSchema = t.Object({
  chamber: t.Optional(t.String({ example: 'House' })),
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 117 })),
  eventid: t.Optional(t.String({ example: '115522' })),
  updateDate: t.Optional(t.Date({ example: '2022-08-01T21:19:33Z' })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://api.congress.gov/v3/committee-meeting/118/house/115522?format=json',
    }),
  ),
})

export const CommitteeMeetingSchema = t.Array(CommitteeMeetingsSchema)

export const MeetingdocumentSchema = t.Object({
  description: t.Optional(t.String({ example: '' })),
  documentType: t.Optional(t.String({ example: 'Support Document ' })),
  format: t.Optional(t.String({ example: 'PDF' })),
  name: t.Optional(t.String({ example: 'Hearing Notice' })),
  url: t.Optional(
    t.String({
      format: 'url',
      example:
        'https://www.congress.gov/118/meeting/house/115538/documents/HHRG-118-II24-20230324-SD001.pdf',
    }),
  ),
})

export const RelatedItemSchema = t.Object({
  bills: t.Optional(t.Array(AssociatedBillSchema)),
  nominations: t.Optional(t.Array(AssociatedNominationSchema)),
  treaties: t.Optional(t.Array(AssociatedTreatySchema)),
})

export const VideoSchema = t.Object({
  name: t.Optional(
    t.String({
      example:
        'Legislative Hearing on H.R. 1246 and H.R. 1532 | Indian and Insular Affairs Subcommittee',
    }),
  ),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://www.congress.gov/event/118th-Congress/house-event/115538',
    }),
  ),
})

export const WitnessDocumentSchema = t.Object({
  documentType: t.Optional(t.String({ example: 'Witness Statement' })),
  format: t.Optional(t.String({ example: 'PDF' })),
  url: t.Optional(
    t.String({
      format: 'url',
      example:
        'https://www.congress.gov/118/meeting/house/115538/witnesses/HHRG-118-II24-Wstate-NewlandB-20230324.pdf',
    }),
  ),
})

export const WitnessSchema = t.Object({
  name: t.Optional(t.String({ example: 'The Honorable John Williams' })),
  organization: t.Optional(t.String({ example: 'United Auburn Rancheria' })),
  position: t.Optional(t.String({ example: 'Vice Chairman' })),
})

export const CommitteeMeetingDetailSchema = t.Object({
  chamber: t.Optional(t.String({ example: 'House' })),
  committees: t.Optional(t.Array(SubcommitteesSchema)),
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 117 })),
  date: t.Optional(t.Date({ example: '2022-08-01T04:44:57Z' })),
  eventid: t.Optional(t.String({ example: '115538' })),
  hearingTranscript: t.Optional(t.Array(AssociatedHearingTranscriptSchema)),
  location: t.Optional(
    t.Object({
      building: t.Optional(t.String({ example: 'Longworth House Office Building' })),
      room: t.Optional(t.String({ example: '1234' })),
    }),
  ),
  meetingDocuments: t.Optional(t.Array(MeetingdocumentSchema)),
  meetingStatus: t.Optional(
    t.UnionEnum(['Canceled', 'Draft', 'Postponed', 'Rescheduled', 'Scheduled'], {
      example: 'Scheduled',
      default: undefined,
    }),
  ),
  relatedItems: t.Optional(t.Array(RelatedItemSchema)),
  title: t.Optional(
    t.String({
      example:
        'Legislative hearing on: •\tH.R. 1246 (Rep. Hageman), To authorize leases of up to 99 years for land held in trust for federally recognized Indian tribes; and\r\n•\tH.R. 1532 (Rep. Hageman), To authorize any Indian Tribe to lease, sell, convey, warrant, or otherwise transfer real property to which that Indian Tribe holds fee title without the consent of the Federal Government, and for other purposes.',
    }),
  ),
  type: t.Optional(t.String({ example: 'Hearing' })),
  updateDate: t.Optional(t.Date({ example: '2022-08-01T04:44:57Z' })),
  videos: t.Optional(t.Array(VideoSchema)),
  witnessDocuments: t.Optional(t.Array(WitnessDocumentSchema)),
  witnesses: t.Optional(t.Array(WitnessSchema)),
})

export const HearingSchema = t.Object({
  chamber: t.Optional(t.String({ example: 'House' })),
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 117 })),
  jacketNumber: t.Optional(t.Integer({ maximum: 9007199254740991, example: 48144 })),
  updateDate: t.Optional(t.Date({ example: '2022-08-01T21:19:33Z' })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://api.congress.gov/v3/hearing/117/house/41365?format=json',
    }),
  ),
})

export const HearingsSchema = t.Array(HearingSchema)

export const AssociatedMeetingSchema = t.Object({
  eventId: t.Optional(t.String({ example: '115266' })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://api.congress.gov/v3/committee-meeting/117/house/115266?format=json',
    }),
  ),
})

export const HearingDetailSchema = t.Object({
  associatedMeeting: t.Optional(AssociatedMeetingSchema),
  chamber: t.Optional(t.String({ example: 'House' })),
  citation: t.Optional(t.String({ example: 'H.Hrg.118' })),
  committees: t.Optional(t.Array(SubcommitteesSchema)),
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 118 })),
  dates: t.Optional(t.Array(t.Date({ example: '2022-08-01' }))),
  formats: t.Optional(t.Array(FormatsSchema)),
  jacketNumber: t.Optional(t.Integer({ maximum: 9007199254740991, example: 50896 })),
  libraryOfCongressidentifier: t.Optional(t.String({ example: 'LC70380' })),
  title: t.Optional(
    t.String({ example: 'FEDERAL PANDEMIC SPENDING: A PRESCRIPTION FOR WASTE, FRAUD AND ABUSE' }),
  ),
  updateDate: t.Optional(t.Date({ example: '2025-11-04T03:21:12Z' })),
})

export const IssuesSchema = t.Object({
  Congress: t.Optional(t.String({ example: '117' })),
  Id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 26958 })),
  Issue: t.Optional(t.String({ example: '109' })),
  Links: t.Optional(
    t.Object({
      Digest: t.Optional(
        t.Object({
          Label: t.Optional(t.String({ example: 'Daily Digest' })),
          Ordinal: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
          PDF: t.Optional(
            t.Array(
              t.Object({
                Part: t.Optional(t.String({ example: '1' })),
                Url: t.Optional(
                  t.String({
                    format: 'url',
                    example:
                      'https://www.congress.gov/117/crec/2022/06/28/168/109/CREC-2022-06-28-dailydigest.pdf',
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
      FullRecord: t.Optional(
        t.Object({
          Label: t.Optional(t.String({ example: 'Entire Issue' })),
          Ordinal: t.Optional(t.Integer({ maximum: 9007199254740991, example: 5 })),
          PDF: t.Optional(
            t.Array(
              t.Object({
                Part: t.Optional(t.String({ example: '1' })),
                Url: t.Optional(
                  t.String({
                    format: 'url',
                    example:
                      'https://www.congress.gov/117/crec/2022/06/28/168/109/CREC-2022-06-28.pdf',
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
      House: t.Optional(
        t.Object({
          Label: t.Optional(t.String({ example: 'House Section' })),
          Ordinal: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3 })),
          PDF: t.Optional(
            t.Array(
              t.Object({
                Part: t.Optional(t.String({ example: '1' })),
                Url: t.Optional(
                  t.String({
                    format: 'url',
                    example:
                      'https://www.congress.gov/117/crec/2022/06/28/168/109/CREC-2022-06-28-house.pdf',
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
      Remarks: t.Optional(
        t.Object({
          Label: t.Optional(t.String({ example: 'Extensions of Remarks Section' })),
          Ordinal: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
          PDF: t.Optional(
            t.Array(
              t.Object({
                Part: t.Optional(t.String({ example: '1' })),
                Url: t.Optional(
                  t.String({
                    format: 'url',
                    example:
                      'https://www.congress.gov/117/crec/2022/06/28/168/109/CREC-2022-06-28-extensions.pdf',
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
      Senate: t.Optional(
        t.Object({
          Label: t.Optional(t.String({ example: 'Senate Section' })),
          Ordinal: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
          PDF: t.Optional(
            t.Array(
              t.Object({
                Part: t.Optional(t.String({ example: '1' })),
                Url: t.Optional(
                  t.String({
                    format: 'url',
                    example:
                      'https://www.congress.gov/117/crec/2022/06/28/168/109/CREC-2022-06-28-senate.pdf',
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
    }),
  ),
  PublishDate: t.Optional(t.Date({ example: '2022-02-18' })),
  Session: t.Optional(t.String({ example: '2' })),
  Volume: t.Optional(t.String({ example: '168' })),
})

export const CongressionalRecordSchema = t.Object({
  IndexStart: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  Issues: t.Optional(t.Array(IssuesSchema)),
})

export const DailyCongressionalRecordSchema = t.Object({
  congress: t.Optional(t.String({ example: '118' })),
  issueDate: t.Optional(t.Date({ example: '2023-07-11T04:00:00Z' })),
  issueNumber: t.Optional(t.String({ example: '118' })),
  sessionNumber: t.Optional(t.String({ example: '1' })),
  updateDate: t.Optional(t.Date({ example: '2023-07-12T11:30:30Z' })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://api.congress.gov/v3/daily-congressional-record/169/118?format=json',
    }),
  ),
  volumeNumber: t.Optional(t.String({ example: '169' })),
})

export const DailyCongressionalRecord2Schema = t.Array(DailyCongressionalRecordSchema)

export const FullIssueSchema = t.Object({
  articles: t.Optional(
    t.Object({
      count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 315 })),
      url: t.Optional(
        t.String({
          format: 'url',
          example:
            'https://api.congress.gov/v3/daily-congressional-record/171/1/articles?format=json',
        }),
      ),
    }),
  ),
  entireIssue: t.Optional(
    t.Array(
      t.Object({
        part: t.Optional(t.String({ example: '1' })),
        type: t.Optional(t.String({ example: 'PDF' })),
        url: t.Optional(
          t.String({
            format: 'url',
            example: 'https://www.congress.gov/119/crec/2025/01/03/171/1/CREC-2025-01-03-v171.pdf',
          }),
        ),
      }),
    ),
  ),
  sections: t.Optional(
    t.Array(
      t.Object({
        endPage: t.Optional(t.String({ example: 'D12' })),
        name: t.Optional(t.String({ example: 'Daily Digest' })),
        startPage: t.Optional(t.String({ example: 'D1' })),
        text: t.Optional(
          t.Array(
            t.Object({
              type: t.Optional(t.String({ example: 'Formatted Text' })),
              url: t.Optional(
                t.String({
                  format: 'url',
                  example: 'https://www.congress.gov/119/crec/2025/01/03/d03ja5-1.htm',
                }),
              ),
            }),
          ),
        ),
      }),
    ),
  ),
})

export const DailyCongressionalRecordIssueSchema = t.Object({
  issue: t.Optional(
    t.Object({
      congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 119 })),
      fullIssue: t.Optional(FullIssueSchema),
      issueDate: t.Optional(t.Date({ example: '2025-01-03T05:00:00Z' })),
      issueNumber: t.Optional(t.String({ example: '1' })),
      sessionNumber: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
      updateDate: t.Optional(t.Date({ example: '2025-01-04T16:59:21Z' })),
      url: t.Optional(
        t.String({
          format: 'url',
          example: 'https://api.congress.gov/v3/daily-congressional-record/171/1?format=json',
        }),
      ),
      volumeNumber: t.Optional(t.Integer({ maximum: 9007199254740991, example: 171 })),
    }),
  ),
})

export const SectionArticleSchema = t.Object({
  endPage: t.Optional(t.String({ example: 'D760' })),
  startPage: t.Optional(t.String({ example: 'D759' })),
  text: t.Optional(
    t.Array(
      t.Object({
        type: t.Optional(t.String({ example: 'Formatted Text' })),
        url: t.Optional(
          t.String({
            format: 'url',
            example:
              'https://www.congress.gov/116/crec/2020/09/04/modified/CREC-2020-09-04-pt1-PgD759.htm',
          }),
        ),
      }),
    ),
  ),
  title: t.Optional(
    t.String({
      format: 'url',
      example:
        'Daily Digest/Next Meeting of the SENATE + Next Meeting of the HOUSE OF REPRESENTATIVES + Other End Matter; Congressional Record Vol. 166, No. 153',
    }),
  ),
})

export const ArticleSchema = t.Object({
  name: t.Optional(t.String({ example: 'Daily Digest' })),
  sectionArticles: t.Optional(t.Array(SectionArticleSchema)),
})

export const DailyCongressionalRecordArticlesSchema = t.Object({
  articles: t.Optional(t.Array(ArticleSchema)),
})

export const BoundCongressionalRecordSchema = t.Object({
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 101 })),
  date: t.Optional(t.String({ example: '1990-05-01' })),
  sessionNumber: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
  updateDate: t.Optional(t.Date({ example: '2020-10-20' })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://api.congress.gov/v3/bound-congressional-record/1990/5/1?format=json',
    }),
  ),
  volumeNumber: t.Optional(t.Integer({ maximum: 9007199254740991, example: 136 })),
})

export const BoundCongressionalRecord2Schema = t.Object({
  boundCongressionalRecord: t.Optional(t.Array(BoundCongressionalRecordSchema)),
})

export const CommunicationTypeSchema = t.Object({
  code: t.Optional(t.String({ example: 'EC' })),
  name: t.Optional(t.String({ example: 'Executive Communication' })),
})

export const HouseCommunicationSchema = t.Object({
  chamber: t.Optional(t.String({ example: 'House' })),
  communicationType: t.Optional(CommunicationTypeSchema),
  congressNumber: t.Optional(t.Integer({ maximum: 9007199254740991, example: 117 })),
  number: t.Optional(t.String({ example: '2057' })),
  updateDate: t.Optional(t.Date({ example: '2021-09-01' })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://api.congress.gov/v3/house-communication/117/ec/2057?format=json',
    }),
  ),
})

export const HouseCommunicationsSchema = t.Object({
  houseCommunications: t.Optional(t.Array(HouseCommunicationSchema)),
})

export const HouseCommunicationTypeNumberSchema = t.Object({
  abstract: t.Optional(
    t.String({
      example:
        "A letter from the Director, Regulatory Management Division, Environmental Protection Agency, transmitting the Agency's request for applications - Technical Assistance to Brownfields Communities [EPA-I-OLEM-OBLR-22-12] received February 9, 2024, pursuant to 5 U.S.C. 801(a)(1)(A); Public Law 104–121, section 251; (110 Stat. 868); to the Committee on Energy and Commerce.",
    }),
  ),
  chamber: t.Optional(t.String({ example: 'House' })),
  committees: t.Optional(
    t.Array(
      t.Intersect([
        SubcommitteesSchema,
        t.Object({ referralDate: t.Optional(t.Date({ example: '2024-03-07' })) }),
      ]),
    ),
  ),
  communicationType: t.Optional(CommunicationTypeSchema),
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 118 })),
  congressionalRecordDate: t.Optional(t.Date({ example: '2024-03-07' })),
  isRulemaking: t.Optional(t.String({ example: 'True' })),
  legalAuthority: t.Optional(
    t.String({
      format: 'url',
      example: '5 U.S.C. 801(a)(1)(A); Public Law 104–121, section 251; (110 Stat. 868)',
    }),
  ),
  matchingRequirements: t.Optional(
    t.Array(
      t.Object({
        number: t.Optional(t.Integer({ maximum: 9007199254740991, example: 8070 })),
        url: t.Optional(
          t.String({
            format: 'url',
            example: 'https://api.congress.gov/v3/house-requirement/8070',
          }),
        ),
      }),
    ),
  ),
  number: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3324 })),
  reportNature: t.Optional(
    t.String({
      example:
        "The Agency's request for applications - Technical Assistance to Brownfields Communities [EPA-I-OLEM-OBLR-22-12] received February 9, 2024.",
    }),
  ),
  sessionNumber: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
  submittingAgency: t.Optional(t.String({ example: 'Environmental Protection Agency' })),
  submittingOfficial: t.Optional(t.String({ example: 'Director, Regulatory Management Division' })),
  updateDate: t.Optional(t.Date({ example: '2024-09-03' })),
})

export const HouseRequirementSchema = t.Object({
  number: t.Optional(t.Integer({ maximum: 9007199254740991, example: 8070 })),
  updateDate: t.Optional(t.Date({ example: '2021-08-13' })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://api.congress.gov/v3/house-requirement/8070?format=json',
    }),
  ),
})

export const HouseRequirementsSchema = t.Object({
  houseRequirements: t.Optional(t.Array(HouseRequirementSchema)),
})

export const MatchCommunicationSchema = t.Object({
  count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 90774 })),
  url: t.Optional(
    t.String({
      format: 'url',
      example:
        'https://api.congress.gov/v3/house-requirement/8070/matching-communications?format=json',
    }),
  ),
})

export const HouseRequirement2Schema = t.Object({
  houseRequirement: t.Optional(
    t.Object({
      activeRecord: t.Optional(t.Boolean({ example: true })),
      frequency: t.Optional(t.String({ example: '[No deadline specified].' })),
      legalAuthority: t.Optional(
        t.String({
          example: '5 U.S.C. 801(a)(1)(A); Public Law 104–121, section 251; (110 Stat. 868)',
        }),
      ),
      matchingCommunications: t.Optional(MatchCommunicationSchema),
      nature: t.Optional(t.String({ example: 'Congressional review of agency rulemaking.' })),
      number: t.Optional(t.Integer({ maximum: 9007199254740991, example: 8070 })),
      parentAgency: t.Optional(
        t.String({ example: 'Multiple Executive Agencies and Departments' }),
      ),
      submittingAgency: t.Optional(
        t.String({ example: 'Multiple Executive Agencies and Departments' }),
      ),
      updateDate: t.Optional(t.Date({ example: '2021-08-13' })),
    }),
  ),
})

export const MatchCommunicationsSchema = t.Object({
  chamber: t.Optional(t.String({ example: 'House' })),
  communicationType: t.Optional(CommunicationTypeSchema),
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 112 })),
  number: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://api.congress.gov/v3/house-communication/112/EC/2?format=json',
    }),
  ),
})

export const MatchCommunications2Schema = t.Object({
  matchCommunications: t.Optional(t.Array(MatchCommunicationsSchema)),
})

export const SenateCommunicationSchema = t.Object({
  chamber: t.Optional(t.String({ example: 'Senate' })),
  communicationType: t.Optional(CommunicationTypeSchema),
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 117 })),
  number: t.Optional(t.String({ example: '1615' })),
  updateDate: t.Optional(t.Date({ example: '2021-09-01' })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://api.congress.gov/v3/senate-communication/117/ec/1615?format=json',
    }),
  ),
})

export const SenateCommunicationsSchema = t.Object({
  senateCommunications: t.Optional(t.Array(SenateCommunicationSchema)),
})

export const SenateCommunicationTypeNumberSchema = t.Object({
  abstract: t.Optional(
    t.String({
      example:
        "A letter from the Director, Regulatory Management Division, Environmental Protection Agency, transmitting the Agency's request for applications - Technical Assistance to Brownfields Communities [EPA-I-OLEM-OBLR-22-12] received February 9, 2024, pursuant to 5 U.S.C. 801(a)(1)(A); Public Law 104–121, section 251; (110 Stat. 868); to the Committee on Energy and Commerce.",
    }),
  ),
  chamber: t.Optional(t.String({ example: 'House' })),
  committees: t.Optional(
    t.Array(
      t.Intersect([
        SubcommitteesSchema,
        t.Object({ referralDate: t.Optional(t.Date({ example: '2024-03-07' })) }),
      ]),
    ),
  ),
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 118 })),
  congressionalRecordDate: t.Optional(t.Date({ example: '2024-03-07' })),
  number: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3324 })),
  sessionNumber: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
  updateDate: t.Optional(t.Date({ example: '2024-09-03' })),
})

export const LatestNominationActionSchema = t.Object({
  actionDate: t.Optional(t.Date({ example: '2022-12-07' })),
  text: t.Optional(
    t.String({
      example: 'Received in the Senate and referred to the Committee on Armed Services.',
    }),
  ),
})

export const NominationSchema = t.Object({
  citation: t.Optional(t.String({ example: 'PN2804' })),
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 117 })),
  description: t.Optional(
    t.String({
      example:
        'Mary Anne Carter, of Tennessee, to be Chairperson of the National Endowment for the Arts for a term of four years, vice Maria Rosario Jackson, resigned.',
    }),
  ),
  latestAction: t.Optional(LatestNominationActionSchema),
  nominationType: t.Optional(NominationTypeSchema),
  number: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2804 })),
  organization: t.Optional(t.String({ example: 'Army' })),
  partNumber: t.Optional(t.String({ example: '00' })),
  receivedDate: t.Optional(t.Date({ example: '2022-12-07' })),
  updateDate: t.Optional(t.Date({ example: '2022-12-08T05:25:17Z' })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://api.congress.gov/v3/nomination/117/2804?format=json',
    }),
  ),
})

export const NominationsSchema = t.Object({ nominations: t.Optional(t.Array(NominationSchema)) })

export const NomineeSchema = t.Object({
  nomineeCount: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  ordinal: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  organization: t.Optional(t.String({ example: 'Federal Maritime Commission' })),
  positionTitle: t.Optional(t.String({ example: 'Federal Maritime Commissioner' })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://api.congress.gov/v3/nomination/118/16/1?format=json',
    }),
  ),
})

export const Nomination2Schema = t.Object({
  nomination: t.Optional(
    t.Object({
      actions: t.Optional(
        t.Object({
          count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 7 })),
          url: t.Optional(
            t.String({
              format: 'url',
              example: 'https://api.congress.gov/v3/nomination/118/16/actions?format=json',
            }),
          ),
        }),
      ),
      authorityDate: t.Optional(t.Date({ example: '2025-10-21' })),
      citation: t.Optional(t.String({ example: 'PN16' })),
      committees: t.Optional(
        t.Object({
          count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
          url: t.Optional(
            t.String({
              format: 'url',
              example: 'https://api.congress.gov/v3/nomination/118/16/committees?format=json',
            }),
          ),
        }),
      ),
      congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 118 })),
      description: t.Optional(
        t.String({
          example:
            'Daniel B. Maffei, of New York, to be a Federal Maritime Commissioner for a term expiring June 30, 2027.  (Reappointment)',
        }),
      ),
      hearings: t.Optional(
        t.Object({
          count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
          url: t.Optional(
            t.String({
              format: 'url',
              example: 'https://api.congress.gov/v3/nomination/118/16/hearings?format=json',
            }),
          ),
        }),
      ),
      latestAction: t.Optional(
        t.Object({
          actionDate: t.Optional(t.Date({ example: '2024-05-14' })),
          text: t.Optional(t.String({ example: 'Confirmed by the Senate by Voice Vote.' })),
        }),
      ),
      nominationType: t.Optional(NominationTypeSchema),
      nominees: t.Optional(t.Array(NomineeSchema)),
      number: t.Optional(t.Integer({ maximum: 9007199254740991, example: 16 })),
      partNumber: t.Optional(t.String({ example: '00' })),
      receivedDate: t.Optional(t.Date({ example: '2023-01-03' })),
      updateDate: t.Optional(t.Date({ example: '2025-10-22T15:58:44Z' })),
    }),
  ),
})

export const SenatecommitteeSchema = t.Object({
  name: t.Optional(t.String({ example: 'Armed Services Committee' })),
  systemCode: t.Optional(t.String({ example: 'ssas00' })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://api.congress.gov/v3/committee/senate/ssas00?format=json',
    }),
  ),
})

export const NomineeActionSchema = t.Object({
  actionCode: t.Optional(t.String({ example: 'S05120' })),
  actionDate: t.Optional(t.Date({ example: '2022-08-03' })),
  committees: t.Optional(t.Array(SenatecommitteeSchema)),
  text: t.Optional(
    t.String({ example: 'Received in the Senate and referred to the Committee on Armed Services' }),
  ),
  type: t.Optional(t.String({ example: 'IntroReferral' })),
})

export const NominationNomineeSchema = t.Object({ nominees: t.Optional(t.Array(NomineeSchema)) })

export const NominationActionsSchema = t.Object({
  actions: t.Optional(t.Array(NomineeActionSchema)),
})

export const NominationCommitteeSchema = t.Object({
  activities: t.Optional(t.Array(ActivitySchema)),
  chamber: t.Optional(t.String({ example: 'Senate' })),
  name: t.Optional(t.String({ example: 'Judiciary Committee' })),
  systemCode: t.Optional(t.String({ example: 'ssju00' })),
  type: t.Optional(t.String({ example: 'Standing' })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://api.congress.gov/v3/committee/senate/ssju00?format=json',
    }),
  ),
})

export const NominationCommitteesSchema = t.Object({
  committees: t.Optional(t.Array(NominationCommitteeSchema)),
})

export const NominationHearingSchema = t.Object({
  chamber: t.Optional(t.String({ example: 'Senate' })),
  citation: t.Optional(t.String({ example: 'S.Hrg.118-694' })),
  date: t.Optional(t.Date({ example: '2024-02-28' })),
  jacketNumber: t.Optional(t.Integer({ maximum: 9007199254740991, example: 61203 })),
  number: t.Optional(t.Integer({ maximum: 9007199254740991, example: 694 })),
})

export const NominationHearing2Schema = t.Object({
  hearings: t.Optional(t.Array(NominationHearingSchema)),
})

export const CrsreportSchema = t.Object({
  contentType: t.Optional(t.String({ example: 'Reports' })),
  id: t.Optional(t.String({ example: 'R43083' })),
  publishDate: t.Optional(t.Date({ example: '2025-02-05T11:34:25Z' })),
  status: t.Optional(t.String({ example: 'Active' })),
  title: t.Optional(
    t.String({
      example: 'SBA Assistance to Small Business Startups: Client Experiences and Program Impact',
    }),
  ),
  updateDate: t.Optional(t.Date({ example: '2025-02-07T01:36:49Z' })),
  url: t.Optional(
    t.String({ format: 'url', example: 'https://api.congress.gov/v3/crsreport/R43083' }),
  ),
  version: t.Optional(t.Integer({ maximum: 9007199254740991, example: 145 })),
})

export const CrsReportSchema = t.Object({ CRSReports: t.Optional(t.Array(CrsreportSchema)) })

export const FormatSchema = t.Object({
  format: t.Optional(t.String({ example: 'PDF' })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://www.congress.gov/crs_external_products/R/PDF/R47175/R47175.1.pdf',
    }),
  ),
})

export const RelatedMaterialSchema = t.Object({
  URL: t.Optional(t.String({ example: 'https://api.congress.gov/v3/law/93/pub/344' })),
  congress: t.Optional(t.Integer({ maximum: 9007199254740991, example: 93 })),
  number: t.Optional(t.String({ example: '93-344' })),
  title: t.Optional(
    t.String({ example: 'Providing for budget allocations, and for other purposes.' }),
  ),
  type: t.Optional(t.String({ example: 'PUB' })),
})

export const AuthorSchema = t.Object({
  author: t.Optional(t.String({ example: 'Megan S. Lynch' })),
})

export const TopicSchema = t.Object({
  topic: t.Optional(t.String({ example: 'Budget & Appropriations Procedure' })),
})

export const CrsReportDetailSchema = t.Object({
  authors: t.Optional(t.Array(AuthorSchema)),
  contentType: t.Optional(t.String({ example: 'Reports' })),
  formats: t.Optional(t.Array(FormatSchema)),
  id: t.Optional(t.String({ example: 'R47175' })),
  publishDate: t.Optional(t.Date({ example: '2022-07-11T04:00:00Z' })),
  relatedMaterials: t.Optional(t.Array(RelatedMaterialSchema)),
  status: t.Optional(t.String({ example: 'Active' })),
  summary: t.Optional(
    t.String({
      example:
        'The Congressional Budget Act of 1974 directs Congress to adopt a budget resolution each spring, providing an agreement between the House and Senate on a budget plan for the upcoming fiscal year (and at least four additional years). The annual budget resolution includes certain spending and revenue levels that become enforceable through points of order once both chambers have adopted the resolution.\nCongress does not always adopt a budget resolution, however, and this may complicate the development and consideration of budgetary legislation. Congress has, therefore, developed an alternative legislative tool, typically referred to as a “deeming resolution” because it is deemed to serve in place of an annual budget resolution for the purposes of establishing enforceable budgetary levels. \nOn June 8, 2022, the House of Representatives adopted H.Res. 1151, a deeming resolution for FY2023. H.Res. 1151 provided a committee spending allocation (302(a) allocation) to the House Appropriations Committee ($1.603 trillion). It also directed the chair of the House Budget Committee to subsequently file a statement in the Congressional Record that includes committee spending allocations for all other committees, as well as aggregate spending and revenue levels. (Those levels were filed on June 21, 2022.) H.Res. 1151 specified that the levels filed in the Congressional Record be consistent with the “most recent baseline of the Congressional Budget Office,” meaning that the committee spending allocations (other than for the Appropriations Committee) and the aggregate spending and revenue levels have been set at the levels currently projected under current law. \nIn addition to providing enforceable budgetary levels within the House, H.Res. 1151 grants authority to the chair of the House Budget Committee to “adjust” the budgetary levels provided under the deeming resolution in the future under specified circumstances. In addition, the resolution states that provisions designated as “emergency” shall be effectively exempt from House budgetary rules and specifies that certain accounts may receive advance appropriations for FY2024 and FY2025. \n',
    }),
  ),
  title: t.Optional(
    t.String({ example: "Settings Budgetary Levels: The House's FY2023 Deeming Resolution" }),
  ),
  topics: t.Optional(t.Array(TopicSchema)),
  updateDate: t.Optional(t.Date({ example: '2025-06-20T23:46:23Z' })),
  url: t.Optional(t.String({ format: 'url', example: 'www.congress.gov/crs-report/R47175' })),
  version: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
})

export const TreatySchema = t.Object({
  congressReceived: t.Optional(t.Integer({ maximum: 9007199254740991, example: 89 })),
  congressConsidered: t.Optional(t.Integer({ maximum: 9007199254740991, example: 89 })),
  number: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3 })),
  parts: t.Optional(t.Object({})),
  suffix: t.Optional(t.String({ example: '' })),
  topic: t.Optional(t.String({ example: 'Dispute Settlement and Arbitration' })),
  transmittedDate: t.Optional(t.Date({ example: '1965-05-17T00:00:00Z' })),
  updateDate: t.Optional(t.Date({ example: '2024-12-11T00:18:16Z' })),
  url: t.Optional(
    t.String({ format: 'url', example: 'https://api.congress.gov/v3/treaty/89/3?format=json' }),
  ),
})

export const Treaty2Schema = t.Object({ treaties: t.Optional(t.Array(TreatySchema)) })

export const TreatyDetailSchema = t.Object({
  treaty: t.Optional(
    t.Object({
      actions: t.Optional(
        t.Object({
          count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3 })),
          url: t.Optional(
            t.String({
              format: 'url',
              example: 'https://api.congress.gov/v3/treaty/89/7/actions?format=json',
            }),
          ),
        }),
      ),
      congressConsidered: t.Optional(t.Integer({ maximum: 9007199254740991, example: 89 })),
      congressReceived: t.Optional(t.Integer({ maximum: 9007199254740991, example: 89 })),
      countriesParties: t.Optional(
        t.Array(t.Object({ name: t.Optional(t.String({ example: 'Belgium' })) })),
      ),
      inForceDate: t.Optional(t.String({ example: '' })),
      indexTerms: t.Optional(
        t.Array(t.Object({ name: t.Optional(t.String({ example: 'ENGLISH' })) })),
      ),
      number: t.Optional(t.Integer({ maximum: 9007199254740991, example: 7 })),
      oldNumber: t.Optional(t.String({ example: 'G. 89-1' })),
      oldNumberDisplayName: t.Optional(t.String({ example: 'Ex. G, 89th Congress, 1st Session' })),
      parts: t.Optional(t.Object({})),
      relatedDocs: t.Optional(t.Array(t.Object({}))),
      resolutionText: t.Optional(t.String({ example: '' })),
      suffix: t.Optional(t.String({ example: '' })),
      titles: t.Optional(
        t.Array(
          t.Object({
            title: t.Optional(
              t.String({
                example:
                  'PROTOCOL MODIFYING CONVENTION WITH BELGIUM FOR THE AVOIDANCE OF DOUBLE TAXATION',
              }),
            ),
            titleType: t.Optional(t.String({ example: 'Treaty - Short Title' })),
          }),
        ),
      ),
      topic: t.Optional(t.String({ example: 'Taxation' })),
      transmitted: t.Optional(t.Date({ example: '1965-08-05T00:00:00Z' })),
      updateDate: t.Optional(t.Date({ example: '2022-02-26T16:25:25Z' })),
    }),
  ),
})

export const TreatyActionSchema = t.Object({
  actionCode: t.Optional(t.String({ example: 'S05291' })),
  actionDate: t.Optional(t.Date({ example: '2022-08-03' })),
  committee: t.Optional(SenatecommitteeSchema),
  text: t.Optional(
    t.String({
      example:
        'Resolution of advice and consent to ratification agreed to as amended in Senate by Yea-Nay Vote. 95 - 1. Record Vote Number: 282.',
    }),
  ),
  type: t.Optional(t.String({ example: 'Floor' })),
})

export const TreatyActionsSchema = t.Object({ actions: t.Optional(t.Array(TreatyActionSchema)) })

export const TreatySubcommitteeSchema = t.Object({
  activities: t.Optional(
    t.Array(
      t.Object({
        date: t.Optional(t.Date({ example: '1965-10-19T04:00:00Z' })),
        name: t.Optional(t.String({ example: 'Reported By' })),
      }),
    ),
  ),
  name: t.Optional(t.String({ example: 'Foreign Relations Committee' })),
  systemCode: t.Optional(t.String({ example: 'ssfr01' })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://api.congress.gov/v3/committee/senate/ssfr01?format=json',
    }),
  ),
})

export const TreatyCommitteeSchema = t.Object({
  activities: t.Optional(
    t.Array(
      t.Object({
        date: t.Optional(t.Date({ example: '1965-10-19T04:00:00Z' })),
        name: t.Optional(t.String({ example: 'Reported By' })),
      }),
    ),
  ),
  chamber: t.Optional(t.String({ example: 'Senate' })),
  name: t.Optional(t.String({ example: 'Foreign Relations Committee' })),
  subcommittees: t.Optional(t.Array(TreatySubcommitteeSchema)),
  systemCode: t.Optional(t.String({ example: 'ssfr00' })),
  type: t.Optional(t.String({ example: 'Standing' })),
  url: t.Optional(
    t.String({ example: 'https://api.congress.gov/v3/committee/senate/ssfr00?format=json' }),
  ),
})

export const TreatyCommitteesSchema = t.Object({
  treatyCommittees: t.Optional(t.Array(TreatyCommitteeSchema)),
})
