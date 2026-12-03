import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const BillSchema = Schema.Struct({
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [119] }),
  ),
  latestAction: Schema.optionalKey(
    Schema.Struct({
      actionDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2025-11-21'] }),
      ),
      text: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'Read twice and referred to the Committee on Agriculture, Nutrition, and Forestry.',
          ],
        }),
      ),
    }),
  ),
  number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [3281] })),
  originChamber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Senate'] })),
  originChamberCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['S'] })),
  title: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['A bill to repeal certain provisions relating to nutrition.'],
    }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['S'] })),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2025-11-21'] }),
  ),
  updateDateIncludingText: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2025-11-21'] }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['http://api.congress.gov/v3/bill/119/s/3281?format=xml'],
    }),
  ),
})

export type Bill = Schema.Schema.Type<typeof BillSchema>

export const LawsSchema = Schema.Struct({
  number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['117-108'] })),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Public Law'] })),
})

export type Laws = Schema.Schema.Type<typeof LawsSchema>

export const LawSchema = Schema.Struct({
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [119] }),
  ),
  latestAction: Schema.optionalKey(
    Schema.Struct({
      actionDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2025-11-21'] }),
      ),
      text: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Became Public Law No: 119-37.'] }),
      ),
    }),
  ),
  laws: Schema.optionalKey(Schema.Array(LawsSchema)),
  number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2808'] })),
  originChamber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['House'] })),
  originChamberCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['H'] })),
  title: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Homebuyers Privacy Protection Act'] }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['HR'] })),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2025-11-21'] }),
  ),
  updateDateIncludingText: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2025-11-21'] }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/bill/119/hr/2808?format=json'],
    }),
  ),
})

export type Law = Schema.Schema.Type<typeof LawSchema>

export const CboCostSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'As ordered reported by the House Committee on Oversight and Accountability on September 20, 2023\n',
      ],
    }),
  ),
  pubDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2023-10-10T19:58:00Z'] }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'H.R. 4984, D.C. Robert F. Kennedy Memorial Stadium Campus Revitalization Act',
      ],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://www.cbo.gov/publication/59651'],
    }),
  ),
})

export type CboCost = Schema.Schema.Type<typeof CboCostSchema>

export const CommitteeReportSchema = Schema.Struct({
  citation: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['H. Rept. 118-400'] }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/committee-report/118/HRPT/400?format=json'],
    }),
  ),
})

export type CommitteeReport = Schema.Schema.Type<typeof CommitteeReportSchema>

export const SponsorSchema = Schema.Struct({
  bioguideId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['G000555'] })),
  firstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Bill'] })),
  lastName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Washington'] })),
  fullName: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Senator Bill Washington [I-NY]'] }),
  ),
  isByRequest: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['N'] })),
  middleName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['J.'] })),
  party: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['I'] })),
  state: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['VA'] })),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/member/G000555?format=json'],
    }),
  ),
})

export type Sponsor = Schema.Schema.Type<typeof SponsorSchema>

export const LawNumberSchema = Schema.Struct({
  actions: Schema.optionalKey(
    Schema.Struct({
      count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['https://api.congress.gov/v3/law/118/hr/4984/actions?format=json'],
        }),
      ),
    }),
  ),
  cboCostEstimates: Schema.optionalKey(Schema.Array(CboCostSchema)),
  committeeReports: Schema.optionalKey(Schema.Array(CommitteeReportSchema)),
  committees: Schema.optionalKey(
    Schema.Struct({
      count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'https://api.congress.gov/v3/law/118/hr/4984/committees?format=json',
          ],
        }),
      ),
    }),
  ),
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [118] }),
  ),
  constitutionalAuthorityStatementText: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        '<pre>\n[Congressional Record Volume 169, Number 130 (Thursday, July 27, 2023)]\n[House]\n[Pages H4143-H4144]\nFrom the Congressional Record Online through the Government Publishing Office [<a href="https://www.gpo.gov">www.gpo.gov</a>]\nBy Mr. COMER:\nH.R. 4984.\nCongress has the power to enact this legislation pursuant\nto the following:\nArticle I, Section 8, Clause 17 of the U.S. Constitution,\nin that the legislation ``to exercise exclusive Legislation\nin all Cases\n[[Page H4144]]\nwhatsoever, over such District (not exceeding ten Miles\nsquare) as may, by Cession of particular States, and the\nAcceptance of Congress, become the Seat of the Government of\nthe United States, and to exercise like Authority over all\nPlaces purchased by the Consent of the Legislature of the\nState in which the Same shall be, for the Erection of Forts,\nMagazines, Arsenals, dock-Yards, and other needful\nBuildings.\'\'\nThe single subject of this legislation is:\nTo transfer administrative jurisdiction of the District of\nColumbia RFK Memorial Stadium campus from the Secretary of\nthe Interior to the Administrator of General Services and\nauthorize a new lease with D.C. for redevelopment.\n</pre>',
      ],
    }),
  ),
  cosponsors: Schema.optionalKey(
    Schema.Struct({
      count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [21] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'https://api.congress.gov/v3/law/118/hr/4984/cosponsors?format=json',
          ],
        }),
      ),
    }),
  ),
  introducedDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2023-07-27'] }),
  ),
  latestAction: Schema.optionalKey(
    Schema.Struct({
      actionDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2025-01-06'] }),
      ),
      text: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Became Public Law No: 118-274.'] }),
      ),
    }),
  ),
  laws: Schema.optionalKey(Schema.Array(LawsSchema)),
  number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['4984'] })),
  originChamber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['House'] })),
  originChamberCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['H'] })),
  policyArea: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Government Operations and Politics'] }),
      ),
    }),
  ),
  sponsors: Schema.optionalKey(Schema.Array(SponsorSchema)),
  subjects: Schema.optionalKey(
    Schema.Struct({
      count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [11] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['https://api.congress.gov/v3/bill/118/hr/4984/subjects?format=json'],
        }),
      ),
    }),
  ),
  summaries: Schema.optionalKey(
    Schema.Struct({
      count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [5] }),
      ),
      url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          jsonSchemaExamples: [
            'https://api.congress.gov/v3/bill/118/hr/4984/summaries?format=json',
          ],
        }),
      ),
    }),
  ),
  textVersions: Schema.optionalKey(
    Schema.Struct({
      count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [6] }),
      ),
      url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          jsonSchemaExamples: [
            'https://api.congress.gov/v3/bill/118/hr/4984/textversions?format=json',
          ],
        }),
      ),
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['D.C. Robert F. Kennedy Memorial Stadium Campus Revitalization Act'],
    }),
  ),
  titles: Schema.optionalKey(
    Schema.Struct({
      count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [9] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['https://api.congress.gov/v3/bill/118/hr/4984/titles?format=json'],
        }),
      ),
    }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['HR'] })),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2025-05-27T14:16:54Z'] }),
  ),
  updateDateIncludingText: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2025-05-27T14:16:54Z'] }),
  ),
})

export type LawNumber = Schema.Schema.Type<typeof LawNumberSchema>

export const BillDetailSchema = Schema.Struct({
  actions: Schema.optionalKey(
    Schema.Struct({
      count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['https://api.congress.gov/v3/bill/117/s/1234/actions?format=json'],
        }),
      ),
    }),
  ),
  committees: Schema.optionalKey(
    Schema.Struct({
      count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'https://api.congress.gov/v3/bill/117/s/1234/committees?format=json',
          ],
        }),
      ),
    }),
  ),
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [117] }),
  ),
  introducedDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2019-01-01'] }),
  ),
  latestAction: Schema.optionalKey(
    Schema.Struct({
      actionDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2019-01-01'] }),
      ),
      text: Schema.optionalKey(Schema.String),
    }),
  ),
  legislationUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://www.congress.gov/bill/117th-congress/senate-bill/1234'],
    }),
  ),
  number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [1234] })),
  originChamber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Senate'] })),
  originChamberCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['S'] })),
  policyArea: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Health'] })),
    }),
  ),
  relatedBills: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/bill/117/s/1234/relatedbills?format=json'],
    }),
  ),
  sponsors: Schema.optionalKey(Schema.Array(SponsorSchema)),
})

export type BillDetail = Schema.Schema.Type<typeof BillDetailSchema>

export const ActionsSchema = Schema.Struct({
  actionCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['36000'] })),
  actionDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2019-01-01'] }),
  ),
  sourceSystem: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Library of Congress'] }),
      ),
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Became Public Law No: 117-108.'] }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['BecameLaw'] })),
})

export type Actions = Schema.Schema.Type<typeof ActionsSchema>

export const AmendmentsSchema = Schema.Struct({
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [117] }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'Pursuant to the provisions of H. Res. 912, the amendment in the nature of a substitute consisting of the text of Rules Committee Print 117-32 is considered as adopted.',
      ],
    }),
  ),
  latestAction: Schema.optionalKey(
    Schema.Struct({
      actionDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2019-01-01'] }),
      ),
      text: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'On agreeing to the Maloney, Carolyn B. amendment (A002) Agreed to by voice vote. ',
          ],
        }),
      ),
    }),
  ),
  number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['173'] })),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['HAMDT'] })),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-02-18T16:38:41Z'] }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/amendment/117/hamdt/173?format=json'],
    }),
  ),
})

export type Amendments = Schema.Schema.Type<typeof AmendmentsSchema>

export const ActivitySchema = Schema.Struct({
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2019-01-01'] }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Reported By'] })),
})

export type Activity = Schema.Schema.Type<typeof ActivitySchema>

export const CommitteeSchema = Schema.Struct({
  activities: Schema.optionalKey(Schema.Array(ActivitySchema)),
  chamber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['House'] })),
  name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['House Committee on the Judiciary'] }),
  ),
  systemCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['hsgo00'] })),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Standing'] })),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/committee/house/hsgo00?format=json'],
    }),
  ),
})

export type Committee = Schema.Schema.Type<typeof CommitteeSchema>

export const CoSponsorSchema = Schema.Struct({
  bioguidId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['F000450'] })),
  district: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [5] }),
  ),
  firstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Virginia'] })),
  fullName: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Rep. Foxx, Virginia [R-NC-5]'] }),
  ),
  isOriginalCosponsor: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  lastName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Foxx'] })),
  party: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['R'] })),
  sponsorshipDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2021-05-11'] }),
  ),
  state: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['NC'] })),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/member/F000450?format=json'],
    }),
  ),
})

export type CoSponsor = Schema.Schema.Type<typeof CoSponsorSchema>

export const RelationshipDetailsSchema = Schema.Struct({
  identifiedBy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['CRS'] })),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Related Bill'] })),
})

export type RelationshipDetails = Schema.Schema.Type<typeof RelationshipDetailsSchema>

export const RelatedBillsSchema = Schema.Struct({
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [117] }),
  ),
  lastestAction: Schema.optionalKey(
    Schema.Struct({
      actionDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2019-01-01'] }),
      ),
      text: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'On agreeing to the Maloney, Carolyn B. amendment (A002) Agreed to by voice vote. ',
          ],
        }),
      ),
    }),
  ),
  number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1720] }),
  ),
  relationshipDetails: Schema.optionalKey(Schema.Array(RelationshipDetailsSchema)),
})

export type RelatedBills = Schema.Schema.Type<typeof RelatedBillsSchema>

export const LegislativeSubjectsSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Congressional oversight'] }),
  ),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-02-18T16:38:41Z'] }),
  ),
})

export type LegislativeSubjects = Schema.Schema.Type<typeof LegislativeSubjectsSchema>

export const PolicyAreaSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Government Operations and Politics'] }),
  ),
})

export type PolicyArea = Schema.Schema.Type<typeof PolicyAreaSchema>

export const SubjectsSchema = Schema.Struct({
  legislativeSubjects: Schema.optionalKey(Schema.Array(LegislativeSubjectsSchema)),
  policyArea: Schema.optionalKey(PolicyAreaSchema),
})

export type Subjects = Schema.Schema.Type<typeof SubjectsSchema>

export const BillSummariesArraySchema = Schema.Struct({
  actionDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-02-18T16:38:41Z'] }),
  ),
  actionDesc: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Passed Senate'] })),
  text: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        '<p><strong>COVID-19 Medical Production Act</strong></p> <p>This bill provides additional funding for FY2021 to acquire medical supplies, vaccines, and other equipment to combat COVID-19 (i.e., coronavirus disease 2019) using authorities under the Defense Production Act of 1950. That act confers on the President a broad set of authorities to influence domestic industry to provide essential materials and goods for the national defense.</p> <p>This funding is available through FY2025. Beginning in FY2023, it may be used to meet public health needs to address any pathogen determined by the President to have the potential to create a public health emergency.</p>',
      ],
    }),
  ),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-02-18T16:38:41Z'] }),
  ),
  versionCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['173'] })),
})

export type BillSummariesArray = Schema.Schema.Type<typeof BillSummariesArraySchema>

export const BillSummariesSchema = Schema.Array(BillSummariesArraySchema)

export type BillSummaries = Schema.Schema.Type<typeof BillSummariesSchema>

export const FormatsSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Formatted Text'] })),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://www.congress.gov/117/bills/hr3076/BILLS-117hr3076enr.htm'],
    }),
  ),
})

export type Formats = Schema.Schema.Type<typeof FormatsSchema>

export const TextVersionsSchema = Schema.Struct({
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-02-18T16:38:41Z'] }),
  ),
  formats: Schema.optionalKey(Schema.Array(FormatsSchema)),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Enrolled Bill'] })),
})

export type TextVersions = Schema.Schema.Type<typeof TextVersionsSchema>

export const TextSchema = Schema.Array(TextVersionsSchema)

export type Text = Schema.Schema.Type<typeof TextSchema>

export const TitlesArraySchema = Schema.Struct({
  title: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'A bill to amend the Health and Human Services Act of 1968 to provide for the establishment of a national health care system.',
      ],
    }),
  ),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-02-18T16:38:41Z'] }),
  ),
  titleType: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Display Title'] })),
  titleTypeCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [45] }),
  ),
  billTextVersionCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['RH'] })),
  billTextVersionName: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Reported in House'] }),
  ),
})

export type TitlesArray = Schema.Schema.Type<typeof TitlesArraySchema>

export const TitlesSchema = Schema.Array(TitlesArraySchema)

export type Titles = Schema.Schema.Type<typeof TitlesSchema>

export const AmendmentSchema = Schema.Struct({
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [117] }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'Amendment changes the effective date of the bill to the date of enactment.',
      ],
    }),
  ),
  latestAction: Schema.optionalKey(
    Schema.Struct({
      actionDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-08-08'] }),
      ),
      actionTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
          ),
        ).annotate({ jsonSchemaExamples: ['12:00:00'] }),
      ),
      text: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'Amendment SA 2137 agreed to in Senate by Yea-Nay Vote. 69 - 28. Record Vote Number: 312.',
          ],
        }),
      ),
    }),
  ),
  number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2137'] })),
  purpose: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['In the nature of a substitute.'] }),
  ),
  type: Schema.optionalKey(Schema.String),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2021-08-08T12:00:00Z'] }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/amendment/117/samdt/2137?format=json'],
    }),
  ),
})

export type Amendment = Schema.Schema.Type<typeof AmendmentSchema>

export const AmendedBillSchema = Schema.Struct({
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [117] }),
  ),
  number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['5'] })),
  originChamber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Senate'] })),
  originChamberCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['S'] })),
  title: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'A concurrent resolution setting forth the congressional budget for the United States Government for fiscal year 2021 and setting forth the appropriate budgetary levels for fiscal years 2022 through 2030.',
      ],
    }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['SCONRES'] })),
  updateDateIncludingText: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2025-04-07'] }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/bill/117/sconres/5?format=json'],
    }),
  ),
})

export type AmendedBill = Schema.Schema.Type<typeof AmendedBillSchema>

export const TextVersionSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/amendment/117/samdt/4/text?format=json'],
    }),
  ),
})

export type TextVersion = Schema.Schema.Type<typeof TextVersionSchema>

export const AmendmentNumberSchema = Schema.Struct({
  actions: Schema.optionalKey(
    Schema.Struct({
      count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          jsonSchemaExamples: [
            'https://api.congress.gov/v3/amendment/117/samdt/4/actions?format=json',
          ],
        }),
      ),
    }),
  ),
  amendedBill: Schema.optionalKey(AmendedBillSchema),
  chamber: Schema.optionalKey(Schema.String),
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [117] }),
  ),
  number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2137'] })),
  sponsors: Schema.optionalKey(Schema.Array(SponsorSchema)),
  submittedDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2021-02-02T05:00:00Z'] }),
  ),
  textVersions: Schema.optionalKey(TextVersionSchema),
  type: Schema.optionalKey(Schema.String),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2021-08-08T12:00:00Z'] }),
  ),
})

export type AmendmentNumber = Schema.Schema.Type<typeof AmendmentNumberSchema>

export const RecordedVoteSchema = Schema.Struct({
  chamber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Senate'] })),
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [117] }),
  ),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2021-08-08T12:00:00Z'] }),
  ),
  rollNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [312] }),
  ),
  sessionNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: [
        'https://www.senate.gov/legislative/LIS/roll_call_votes/vote1171/vote_117_1_00312.xml',
      ],
    }),
  ),
})

export type RecordedVote = Schema.Schema.Type<typeof RecordedVoteSchema>

export const SourceSystemSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Senate'] })),
})

export type SourceSystem = Schema.Schema.Type<typeof SourceSystemSchema>

export const AmendmentActionsSchema = Schema.Struct({
  actionDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2021-08-08'] }),
  ),
  recordedVotes: Schema.optionalKey(Schema.Array(RecordedVoteSchema)),
  sourceSystem: Schema.optionalKey(SourceSystemSchema),
  text: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'Amendment SA 2137 agreed to in Senate by Yea-Nay Vote. 69 - 28. Record Vote Number: 312.',
      ],
    }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Floor'] })),
})

export type AmendmentActions = Schema.Schema.Type<typeof AmendmentActionsSchema>

export const AmendmentActions2Schema = Schema.Array(AmendmentActionsSchema)

export type AmendmentActions2 = Schema.Schema.Type<typeof AmendmentActions2Schema>

export const AmendmentCosponsorsSchema = Schema.Array(CoSponsorSchema)

export type AmendmentCosponsors = Schema.Schema.Type<typeof AmendmentCosponsorsSchema>

export const AmendmentAmendmentsSchema = Schema.Array(AmendmentSchema)

export type AmendmentAmendments = Schema.Schema.Type<typeof AmendmentAmendmentsSchema>

export const AmendmentTextSchema = Schema.Array(TextVersionsSchema)

export type AmendmentText = Schema.Schema.Type<typeof AmendmentTextSchema>

export const SummaryBillSchema = Schema.Struct({
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [117] }),
  ),
  number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [1234] })),
  originChamber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Senate'] })),
  originChamberCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['S'] })),
  title: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Pay Our Capitol Police Act'] }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['HR'] })),
  updateDateIncludingText: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2021-08-08'] }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/bill/117/hr/1234?format=json'],
    }),
  ),
})

export type SummaryBill = Schema.Schema.Type<typeof SummaryBillSchema>

export const SummariesArraySchema = Schema.Struct({
  actionDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-02-18T16:38:41Z'] }),
  ),
  actionDesc: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Passed Senate'] })),
  bill: Schema.optionalKey(SummaryBillSchema),
  currentChamber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Senate'] })),
  currentChamberCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['S'] })),
  lastSummaryUpdateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-02-18T16:38:41Z'] }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        '<p><strong>COVID-19 Medical Production Act</strong></p> <p>This bill provides additional funding for FY2021 to acquire medical supplies, vaccines, and other equipment to combat COVID-19 (i.e., coronavirus disease 2019) using authorities under the Defense Production Act of 1950. That act confers on the President a broad set of authorities to influence domestic industry to provide essential materials and goods for the national defense.</p> <p>This funding is available through FY2025. Beginning in FY2023, it may be used to meet public health needs to address any pathogen determined by the President to have the potential to create a public health emergency.</p>',
      ],
    }),
  ),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-02-18T16:38:41Z'] }),
  ),
  versionCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['173'] })),
})

export type SummariesArray = Schema.Schema.Type<typeof SummariesArraySchema>

export const SummariesSchema = Schema.Array(SummariesArraySchema)

export type Summaries = Schema.Schema.Type<typeof SummariesSchema>

export const SessionsSchema = Schema.Struct({
  chamber: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['House of Representatives'] }),
  ),
  number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2019-01-01'] }),
  ),
  endDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2020-01-01'] }),
  ),
})

export type Sessions = Schema.Schema.Type<typeof SessionsSchema>

export const CongressSchema = Schema.Struct({
  endYear: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2022'] })),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['117th Congress'] })),
  sessions: Schema.optionalKey(Schema.Array(SessionsSchema)),
  startYear: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2021'] })),
})

export type Congress = Schema.Schema.Type<typeof CongressSchema>

export const CongressesSchema = Schema.Array(CongressSchema)

export type Congresses = Schema.Schema.Type<typeof CongressesSchema>

export const MemberTermsSchema = Schema.Struct({
  chamber: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['House of Representatives'] }),
  ),
  startYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1991] }),
  ),
})

export type MemberTerms = Schema.Schema.Type<typeof MemberTermsSchema>

export const MembersSchema = Schema.Struct({
  bioguideId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['N000147'] })),
  depiction: Schema.optionalKey(
    Schema.Struct({
      attribution: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Congressional Pictorial Directory'] }),
      ),
      imageUrl: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          jsonSchemaExamples: [
            'https://www.congress.gov/img/member/116_dg_dc_norton_eleanor_200.jpg',
          ],
        }),
      ),
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Norton, Eleanor Holmes'] }),
  ),
  partyName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Democratic'] })),
  state: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['District of Columbia'] }),
  ),
  terms: Schema.optionalKey(
    Schema.Struct({ item: Schema.optionalKey(Schema.Array(MemberTermsSchema)) }),
  ),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2025-11-12T08:45:43Z'] }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/member/N000147?format=json'],
    }),
  ),
})

export type Members = Schema.Schema.Type<typeof MembersSchema>

export const LeadershipSchema = Schema.Struct({
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [113] }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['President Pro Tempore'] }),
  ),
})

export type Leadership = Schema.Schema.Type<typeof LeadershipSchema>

export const PartyHistorySchema = Schema.Struct({
  partyAbbreviation: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['D'] })),
  partyName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Democrat'] })),
  startYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1975] }),
  ),
})

export type PartyHistory = Schema.Schema.Type<typeof PartyHistorySchema>

export const MemberDetailTermsSchema = Schema.Struct({
  chamber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Senate'] })),
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [116] }),
  ),
  endYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2021] }),
  ),
  memberType: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Senator'] })),
  startYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2019] }),
  ),
  stateCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['VT'] })),
  stateName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Vermont'] })),
})

export type MemberDetailTerms = Schema.Schema.Type<typeof MemberDetailTermsSchema>

export const MemberSchema = Schema.Struct({
  bioguideId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['L000174'] })),
  birthYear: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1940'] })),
  cosponsoredLegislation: Schema.optionalKey(
    Schema.Struct({
      count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'https://api.congress.gov/v3/member/L000174/cosponsored-legislation"',
          ],
        }),
      ),
    }),
  ),
  depiction: Schema.optionalKey(
    Schema.Struct({
      attribution: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            '<a href="\\&quot;https://www.senate.gov/artandhistory/history/common/generic/Photo_Collection_of_the_Senate_Historical_Office.htm\\&quot;">Courtesy U.S. Senate Historical Office</a>',
          ],
        }),
      ),
      imageUrl: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          jsonSchemaExamples: ['https://www.congress.gov/img/member/l000174_200.jpg'],
        }),
      ),
    }),
  ),
  directOrderName: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Patrick J. Leahy'] }),
  ),
  firstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Patrick'] })),
  honorificName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Mr.'] })),
  invertedOrderName: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Leahy, Patrick J.'] }),
  ),
  lastname: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Leahy'] })),
  leadership: Schema.optionalKey(Schema.Array(LeadershipSchema)),
  partyHistory: Schema.optionalKey(Schema.Array(PartyHistorySchema)),
  sponsoredLegislation: Schema.optionalKey(
    Schema.Struct({
      count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1768] }),
      ),
      url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          jsonSchemaExamples: ['https://api.congress.gov/v3/member/L000174/sponsored-legislation'],
        }),
      ),
    }),
  ),
  state: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Vermont'] })),
  terms: Schema.optionalKey(Schema.Array(MemberDetailTermsSchema)),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-11-07T13:42:19Z'] }),
  ),
})

export type Member = Schema.Schema.Type<typeof MemberSchema>

export const LatestActionSchema = Schema.Struct({
  actionDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-06-16'] }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['Read twice and referred to the Committee on the Judiciary.'],
    }),
  ),
})

export type LatestAction = Schema.Schema.Type<typeof LatestActionSchema>

export const SponsoredLegislationSchema = Schema.Struct({
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [117] }),
  ),
  introducedDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-06-16'] }),
  ),
  latestAction: Schema.optionalKey(LatestActionSchema),
  number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['4417'] })),
  policyArea: Schema.optionalKey(PolicyAreaSchema),
  title: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['Patent Trial and Appeal Board Reform Act of 2022'],
    }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['S'] })),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/bill/117/s/4417?format=json'],
    }),
  ),
})

export type SponsoredLegislation = Schema.Schema.Type<typeof SponsoredLegislationSchema>

export const MemberSponsoredLegislationSchema = Schema.Array(SponsoredLegislationSchema)

export type MemberSponsoredLegislation = Schema.Schema.Type<typeof MemberSponsoredLegislationSchema>

export const HouseVoteSchema = Schema.Struct({
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [119] }),
  ),
  identifier: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1191202517] }),
  ),
  legislationNumber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['30'] })),
  legislationType: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['HR'] })),
  legislationUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://congress.gov/bill/119/house-bill/30'],
    }),
  ),
  result: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Passed'] })),
  rollCallNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [17] }),
  ),
  sessionNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  sourceDataURL: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['https://clerk.house.gov/evs/2025/roll017.xml'],
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2025-01-16T11:00:00-05:00'] }),
  ),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2025-04-18T08:44:47-04:00'] }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/house-vote/119/1/17'],
    }),
  ),
  voteType: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Yea-and-Nay'] })),
})

export type HouseVote = Schema.Schema.Type<typeof HouseVoteSchema>

export const HouseVoteNumberBaseSchema = Schema.Struct({
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [119] }),
  ),
  identifier: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1191202517] }),
  ),
  legislationNumber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['30'] })),
  legislationType: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['HR'] })),
  legislationUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://congress.gov/bill/119/house-bill/30'],
    }),
  ),
  result: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Passed'] })),
  rollCallNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [17] }),
  ),
  sessionNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  sourceDataURL: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['https://clerk.house.gov/evs/2025/roll017.xml'],
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2025-01-16T11:00:00-05:00'] }),
  ),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2025-04-18T08:44:47-04:00'] }),
  ),
  voteType: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Yea-and-Nay'] })),
})

export type HouseVoteNumberBase = Schema.Schema.Type<typeof HouseVoteNumberBaseSchema>

export const PartySchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Republican'] })),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['R'] })),
})

export type Party = Schema.Schema.Type<typeof PartySchema>

export const VotePartySchema = Schema.Struct({
  nayTotal: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
  ),
  notVotingTotal: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [6] }),
  ),
  presentTotal: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
  ),
  voteParty: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['R'] })),
  yeaTotal: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [213] }),
  ),
  party: Schema.optionalKey(PartySchema),
})

export type VoteParty = Schema.Schema.Type<typeof VotePartySchema>

export const HouseVoteResultsSchema = Schema.Struct({
  bioguideID: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['A000055'] })),
  firstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Robert'] })),
  lastName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Aderholt'] })),
  voteCast: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Yea'] })),
  voteParty: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['R'] })),
  voteState: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['AL'] })),
})

export type HouseVoteResults = Schema.Schema.Type<typeof HouseVoteResultsSchema>

export const HouseVoteNumberSchema = (() => {
  const M0 = HouseVoteNumberBaseSchema
  const M1 = Schema.Struct({
    votePartyTotal: Schema.optionalKey(Schema.Array(VotePartySchema)),
    voteQuestion: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['On Passage'] }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type HouseVoteNumber = Schema.Schema.Type<typeof HouseVoteNumberSchema>

export const HouseVoteMembersSchema = (() => {
  const M0 = HouseVoteNumberBaseSchema
  const M1 = Schema.Struct({
    results: Schema.optionalKey(Schema.Array(HouseVoteResultsSchema)),
    voteQuestion: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['On Passage'] }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type HouseVoteMembers = Schema.Schema.Type<typeof HouseVoteMembersSchema>

export const SubcommitteesSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Investigations and Oversight Subcommittee'] }),
  ),
  systemCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['hspw01'] })),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/committee/house/hspw01?format=json'],
    }),
  ),
})

export type Subcommittees = Schema.Schema.Type<typeof SubcommitteesSchema>

export const ParentcommitteeSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Judiciary Committee'] })),
  systemCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['hsju00'] })),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/committee/house/hsju00?format=json'],
    }),
  ),
})

export type Parentcommittee = Schema.Schema.Type<typeof ParentcommitteeSchema>

export const CommitteesSchema = Schema.Struct({
  chamber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['House'] })),
  committeeTypeCode: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Standing'] }),
  ),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2020-02-04T00:07:37Z'] }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Transportation and Infrastructure Committee'] }),
  ),
  parent: Schema.optionalKey(ParentcommitteeSchema),
  subcommittees: Schema.optionalKey(Schema.Array(SubcommitteesSchema)),
  systemCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['hspw00'] })),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/committee/house/hspw00?format=json'],
    }),
  ),
})

export type Committees = Schema.Schema.Type<typeof CommitteesSchema>

export const CommitteeHistorySchema = Schema.Struct({
  libraryOfCongressName: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Transportation and Infrastructure'] }),
  ),
  officialName: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['Committee on Transportation and Infrastructure'],
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['1995-01-04T05:00:00Z'] }),
  ),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2020-02-04T00:07:37Z'] }),
  ),
  endDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2020-03-04T05:00:00Z'] }),
  ),
})

export type CommitteeHistory = Schema.Schema.Type<typeof CommitteeHistorySchema>

export const CommitteeDetailSchema = Schema.Struct({
  bills: Schema.optionalKey(
    Schema.Struct({
      count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [25384] }),
      ),
      url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          jsonSchemaExamples: [
            'https://api.congress.gov/v3/committee/house/hspw00/bills?format=json',
          ],
        }),
      ),
    }),
  ),
  communications: Schema.optionalKey(
    Schema.Struct({
      count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [25384] }),
      ),
      url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          jsonSchemaExamples: [
            'https://api.congress.gov/v3/committee/house/hspw00/house-communication?format=json',
          ],
        }),
      ),
    }),
  ),
  history: Schema.optionalKey(Schema.Array(CommitteeHistorySchema)),
  isCurrent: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  reports: Schema.optionalKey(
    Schema.Struct({
      count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [25384] }),
      ),
      url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          jsonSchemaExamples: [
            'https://api.congress.gov/v3/committee/house/hspw00/reports?format=json',
          ],
        }),
      ),
    }),
  ),
  subcommittees: Schema.optionalKey(Schema.Array(SubcommitteesSchema)),
  systemCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['hspw00'] })),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Standing'] })),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2020-02-04T00:07:37Z'] }),
  ),
})

export type CommitteeDetail = Schema.Schema.Type<typeof CommitteeDetailSchema>

export const CommitteeBillSchema = Schema.Struct({
  actionDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-02-18T16:38:41Z'] }),
  ),
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [117] }),
  ),
  number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['117'] })),
  relationshipType: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Referred to'] }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['HCONRES'] })),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-02-18T16:38:41Z'] }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/bill/112/hconres/117?format=json'],
    }),
  ),
})

export type CommitteeBill = Schema.Schema.Type<typeof CommitteeBillSchema>

export const CommitteeReportsSchema = Schema.Struct({
  chamber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['House'] })),
  citation: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['H. Rept. 109-570'] }),
  ),
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [117] }),
  ),
  number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [570] }),
  ),
  part: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['HRPT'] })),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-02-18T16:38:41Z'] }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/bill/117hr570?format=json'],
    }),
  ),
})

export type CommitteeReports = Schema.Schema.Type<typeof CommitteeReportsSchema>

export const CommitteeBillsSchema = Schema.Struct({
  bills: Schema.optionalKey(Schema.Array(CommitteeBillSchema)),
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [27251] }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/committee/house/hspw00/bills?format=json'],
    }),
  ),
})

export type CommitteeBills = Schema.Schema.Type<typeof CommitteeBillsSchema>

export const CommitteeReports2Schema = Schema.Array(CommitteeReportsSchema)

export type CommitteeReports2 = Schema.Schema.Type<typeof CommitteeReports2Schema>

export const AssociatedBillSchema = Schema.Struct({
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [116] }),
  ),
  number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['6395'] })),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['HR'] })),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/bill/116/hr/6395?format=json'],
    }),
  ),
})

export type AssociatedBill = Schema.Schema.Type<typeof AssociatedBillSchema>

export const AssociatedNominationSchema = Schema.Struct({
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [116] }),
  ),
  number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [614] }),
  ),
  part: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['00'] })),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/nomination/116/614?format=json'],
    }),
  ),
})

export type AssociatedNomination = Schema.Schema.Type<typeof AssociatedNominationSchema>

export const AssociatedTreatySchema = Schema.Struct({
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [112] }),
  ),
  number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [8] }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/treaty/112/8?format=json'],
    }),
  ),
})

export type AssociatedTreaty = Schema.Schema.Type<typeof AssociatedTreatySchema>

export const AssociatedHearingTranscriptSchema = Schema.Struct({
  jacketNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [52640] }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/hearing/118/house/52640?format=json'],
    }),
  ),
})

export type AssociatedHearingTranscript = Schema.Schema.Type<
  typeof AssociatedHearingTranscriptSchema
>

export const CommitteeReportsNumberSchema = Schema.Array(
  (() => {
    const M0 = CommitteeReportsSchema
    const M1 = Schema.Struct({
      associatedBill: Schema.optionalKey(Schema.Array(AssociatedBillSchema)),
      isConferenceReport: Schema.optionalKey(
        Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
      ),
      issueDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2020-12-03T05:00:00Z'] }),
      ),
      reportType: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['H.Rept.'] })),
      sessionNumber: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
      ),
      text: Schema.optionalKey(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              jsonSchemaExamples: [
                'https://api.congress.gov/v3/committee-report/116/hrpt/617/text?format=json',
              ],
            }),
          ),
        }),
      ),
      title: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'WILLIAM M. (MAC) THORNBERRY NATIONAL DEFENSE AUTHORIZATION ACT FOR FISCAL YEAR 2021',
          ],
        }),
      ),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
)

export type CommitteeReportsNumber = Schema.Schema.Type<typeof CommitteeReportsNumberSchema>

export const CommitteereportsformatsSchema = Schema.Struct({
  isErrata: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['N'] })),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Formatted Text'] })),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: [
        'https://www.congress.gov/116/crpt/hrpt617/generated/CRPT-116hrpt617.htm',
      ],
    }),
  ),
})

export type Committeereportsformats = Schema.Schema.Type<typeof CommitteereportsformatsSchema>

export const CommitteeReportsTextSchema = Schema.Array(CommitteereportsformatsSchema)

export type CommitteeReportsText = Schema.Schema.Type<typeof CommitteeReportsTextSchema>

export const NominationTypeSchema = Schema.Struct({
  isCivilian: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  isMilitary: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
})

export type NominationType = Schema.Schema.Type<typeof NominationTypeSchema>

export const CommitteeNominationsSchema = Schema.Struct({
  citation: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PN2477'] })),
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [117] }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Nomination of xyz for the 117th Congress'] }),
  ),
  latestAction: Schema.optionalKey(LatestActionSchema),
  nominationType: Schema.optionalKey(NominationTypeSchema),
  number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2477] }),
  ),
  partNumber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['00'] })),
  receivedDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-08-03'] }),
  ),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-09-30T04:40:14Z'] }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/nomination/117/2477?format=json'],
    }),
  ),
})

export type CommitteeNominations = Schema.Schema.Type<typeof CommitteeNominationsSchema>

export const CommitteeNominations2Schema = Schema.Array(CommitteeNominationsSchema)

export type CommitteeNominations2 = Schema.Schema.Type<typeof CommitteeNominations2Schema>

export const CommitteeCommunicationSchema = Schema.Struct({
  communicationType: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['EC'] })),
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Executive Communication'] }),
      ),
    }),
  ),
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [114] }),
  ),
  number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3262] }),
  ),
  referralDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2015-10-27'] }),
  ),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2018-02-02'] }),
  ),
})

export type CommitteeCommunication = Schema.Schema.Type<typeof CommitteeCommunicationSchema>

export const CommitteeHouseCommunicationSchema = (() => {
  const M0 = CommitteeCommunicationSchema
  const M1 = Schema.Struct({
    chamber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['House'] })),
    url: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        jsonSchemaExamples: [
          'https://api.congress.gov/v3/house-communication/114/ec/3262?format=json',
        ],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CommitteeHouseCommunication = Schema.Schema.Type<
  typeof CommitteeHouseCommunicationSchema
>

export const CommitteeSenateCommunicationSchema = (() => {
  const M0 = CommitteeCommunicationSchema
  const M1 = Schema.Struct({
    chamber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Senate'] })),
    url: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        jsonSchemaExamples: [
          'https://api.congress.gov/v3/senate-communication/114/ec/7402?format=json',
        ],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CommitteeSenateCommunication = Schema.Schema.Type<
  typeof CommitteeSenateCommunicationSchema
>

export const CommitteePrintsSchema = Schema.Struct({
  chamber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['House'] })),
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [117] }),
  ),
  jacketNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [48144] }),
  ),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-08-01T21:19:33Z'] }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: [
        'https://api.congress.gov/v3/committee-print/117/house/48144?format=json',
      ],
    }),
  ),
})

export type CommitteePrints = Schema.Schema.Type<typeof CommitteePrintsSchema>

export const CommitteePrintCommitteesSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Rules Committee'] })),
  systemCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['hsru00'] })),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/committee/house/hsru00?format=json'],
    }),
  ),
})

export type CommitteePrintCommittees = Schema.Schema.Type<typeof CommitteePrintCommitteesSchema>

export const CommitteePrintSchema = Schema.Array(CommitteePrintsSchema)

export type CommitteePrint = Schema.Schema.Type<typeof CommitteePrintSchema>

export const CommitteePrintDetailSchema = Schema.Struct({
  associatedBills: Schema.optionalKey(Schema.Array(AssociatedBillSchema)),
  chamber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['House'] })),
  citation: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['117-62'] })),
  committees: Schema.optionalKey(Schema.Array(CommitteePrintCommitteesSchema)),
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [117] }),
  ),
  jacketNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [48144] }),
  ),
  text: Schema.optionalKey(
    Schema.Struct({
      count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [4] }),
      ),
      url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          jsonSchemaExamples: [
            'https://api.congress.gov/v3/committee-print/117/house/48144/text?format=json',
          ],
        }),
      ),
    }),
  ),
  number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['62'] })),
  title: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'RULES COMMITTEE PRINT 117-62 TEXT OF H.R. 5768, VIOLENT INCIDENT CLEAR- ANCE AND TECHNOLOGICAL INVESTIGATIVE METHODS ACT OF 2022',
      ],
    }),
  ),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-08-01T21:19:33Z'] }),
  ),
})

export type CommitteePrintDetail = Schema.Schema.Type<typeof CommitteePrintDetailSchema>

export const CommitteePrintTextSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Formatted Text'] })),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://www.congress.gov/117/cprt/HPRT48144/CPRT-117HPRT48144.htm'],
    }),
  ),
})

export type CommitteePrintText = Schema.Schema.Type<typeof CommitteePrintTextSchema>

export const CommitteePrintDetailTextSchema = Schema.Array(CommitteePrintTextSchema)

export type CommitteePrintDetailText = Schema.Schema.Type<typeof CommitteePrintDetailTextSchema>

export const CommitteeMeetingsSchema = Schema.Struct({
  chamber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['House'] })),
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [117] }),
  ),
  eventid: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['115522'] })),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-08-01T21:19:33Z'] }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: [
        'https://api.congress.gov/v3/committee-meeting/118/house/115522?format=json',
      ],
    }),
  ),
})

export type CommitteeMeetings = Schema.Schema.Type<typeof CommitteeMeetingsSchema>

export const CommitteeMeetingSchema = Schema.Array(CommitteeMeetingsSchema)

export type CommitteeMeeting = Schema.Schema.Type<typeof CommitteeMeetingSchema>

export const MeetingdocumentSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
  documentType: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Support Document '] }),
  ),
  format: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PDF'] })),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Hearing Notice'] })),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: [
        'https://www.congress.gov/118/meeting/house/115538/documents/HHRG-118-II24-20230324-SD001.pdf',
      ],
    }),
  ),
})

export type Meetingdocument = Schema.Schema.Type<typeof MeetingdocumentSchema>

export const RelatedItemSchema = Schema.Struct({
  bills: Schema.optionalKey(Schema.Array(AssociatedBillSchema)),
  nominations: Schema.optionalKey(Schema.Array(AssociatedNominationSchema)),
  treaties: Schema.optionalKey(Schema.Array(AssociatedTreatySchema)),
})

export type RelatedItem = Schema.Schema.Type<typeof RelatedItemSchema>

export const VideoSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'Legislative Hearing on H.R. 1246 and H.R. 1532 | Indian and Insular Affairs Subcommittee',
      ],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://www.congress.gov/event/118th-Congress/house-event/115538'],
    }),
  ),
})

export type Video = Schema.Schema.Type<typeof VideoSchema>

export const WitnessDocumentSchema = Schema.Struct({
  documentType: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Witness Statement'] }),
  ),
  format: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PDF'] })),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: [
        'https://www.congress.gov/118/meeting/house/115538/witnesses/HHRG-118-II24-Wstate-NewlandB-20230324.pdf',
      ],
    }),
  ),
})

export type WitnessDocument = Schema.Schema.Type<typeof WitnessDocumentSchema>

export const WitnessSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['The Honorable John Williams'] }),
  ),
  organization: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['United Auburn Rancheria'] }),
  ),
  position: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Vice Chairman'] })),
})

export type Witness = Schema.Schema.Type<typeof WitnessSchema>

export const CommitteeMeetingDetailSchema = Schema.Struct({
  chamber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['House'] })),
  committees: Schema.optionalKey(Schema.Array(SubcommitteesSchema)),
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [117] }),
  ),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-08-01T04:44:57Z'] }),
  ),
  eventid: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['115538'] })),
  hearingTranscript: Schema.optionalKey(Schema.Array(AssociatedHearingTranscriptSchema)),
  location: Schema.optionalKey(
    Schema.Struct({
      building: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Longworth House Office Building'] }),
      ),
      room: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1234'] })),
    }),
  ),
  meetingDocuments: Schema.optionalKey(Schema.Array(MeetingdocumentSchema)),
  meetingStatus: Schema.optionalKey(
    Schema.Literals(['Canceled', 'Draft', 'Postponed', 'Rescheduled', 'Scheduled']).annotate({
      jsonSchemaExamples: ['Scheduled'],
    }),
  ),
  relatedItems: Schema.optionalKey(Schema.Array(RelatedItemSchema)),
  title: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'Legislative hearing on: •\tH.R. 1246 (Rep. Hageman), To authorize leases of up to 99 years for land held in trust for federally recognized Indian tribes; and\r\n•\tH.R. 1532 (Rep. Hageman), To authorize any Indian Tribe to lease, sell, convey, warrant, or otherwise transfer real property to which that Indian Tribe holds fee title without the consent of the Federal Government, and for other purposes.',
      ],
    }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Hearing'] })),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-08-01T04:44:57Z'] }),
  ),
  videos: Schema.optionalKey(Schema.Array(VideoSchema)),
  witnessDocuments: Schema.optionalKey(Schema.Array(WitnessDocumentSchema)),
  witnesses: Schema.optionalKey(Schema.Array(WitnessSchema)),
})

export type CommitteeMeetingDetail = Schema.Schema.Type<typeof CommitteeMeetingDetailSchema>

export const HearingSchema = Schema.Struct({
  chamber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['House'] })),
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [117] }),
  ),
  jacketNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [48144] }),
  ),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-08-01T21:19:33Z'] }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/hearing/117/house/41365?format=json'],
    }),
  ),
})

export type Hearing = Schema.Schema.Type<typeof HearingSchema>

export const HearingsSchema = Schema.Array(HearingSchema)

export type Hearings = Schema.Schema.Type<typeof HearingsSchema>

export const AssociatedMeetingSchema = Schema.Struct({
  eventId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['115266'] })),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: [
        'https://api.congress.gov/v3/committee-meeting/117/house/115266?format=json',
      ],
    }),
  ),
})

export type AssociatedMeeting = Schema.Schema.Type<typeof AssociatedMeetingSchema>

export const HearingDetailSchema = Schema.Struct({
  associatedMeeting: Schema.optionalKey(AssociatedMeetingSchema),
  chamber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['House'] })),
  citation: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['H.Hrg.118'] })),
  committees: Schema.optionalKey(Schema.Array(SubcommitteesSchema)),
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [118] }),
  ),
  dates: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ jsonSchemaExamples: ['2022-08-01'] }),
    ),
  ),
  formats: Schema.optionalKey(Schema.Array(FormatsSchema)),
  jacketNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [50896] }),
  ),
  libraryOfCongressidentifier: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['LC70380'] }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['FEDERAL PANDEMIC SPENDING: A PRESCRIPTION FOR WASTE, FRAUD AND ABUSE'],
    }),
  ),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2025-11-04T03:21:12Z'] }),
  ),
})

export type HearingDetail = Schema.Schema.Type<typeof HearingDetailSchema>

export const IssuesSchema = Schema.Struct({
  Congress: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['117'] })),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [26958] }),
  ),
  Issue: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['109'] })),
  Links: Schema.optionalKey(
    Schema.Struct({
      Digest: Schema.optionalKey(
        Schema.Struct({
          Label: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Daily Digest'] }),
          ),
          Ordinal: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          PDF: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                Part: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
                Url: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                    jsonSchemaExamples: [
                      'https://www.congress.gov/117/crec/2022/06/28/168/109/CREC-2022-06-28-dailydigest.pdf',
                    ],
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
      FullRecord: Schema.optionalKey(
        Schema.Struct({
          Label: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Entire Issue'] }),
          ),
          Ordinal: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [5] }),
          ),
          PDF: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                Part: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
                Url: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                    jsonSchemaExamples: [
                      'https://www.congress.gov/117/crec/2022/06/28/168/109/CREC-2022-06-28.pdf',
                    ],
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
      House: Schema.optionalKey(
        Schema.Struct({
          Label: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['House Section'] }),
          ),
          Ordinal: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3] }),
          ),
          PDF: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                Part: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
                Url: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                    jsonSchemaExamples: [
                      'https://www.congress.gov/117/crec/2022/06/28/168/109/CREC-2022-06-28-house.pdf',
                    ],
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
      Remarks: Schema.optionalKey(
        Schema.Struct({
          Label: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Extensions of Remarks Section'] }),
          ),
          Ordinal: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [4] }),
          ),
          PDF: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                Part: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
                Url: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                    jsonSchemaExamples: [
                      'https://www.congress.gov/117/crec/2022/06/28/168/109/CREC-2022-06-28-extensions.pdf',
                    ],
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
      Senate: Schema.optionalKey(
        Schema.Struct({
          Label: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Senate Section'] }),
          ),
          Ordinal: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
          ),
          PDF: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                Part: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
                Url: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                    jsonSchemaExamples: [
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
  PublishDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-02-18'] }),
  ),
  Session: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2'] })),
  Volume: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['168'] })),
})

export type Issues = Schema.Schema.Type<typeof IssuesSchema>

export const CongressionalRecordSchema = Schema.Struct({
  IndexStart: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  Issues: Schema.optionalKey(Schema.Array(IssuesSchema)),
})

export type CongressionalRecord = Schema.Schema.Type<typeof CongressionalRecordSchema>

export const DailyCongressionalRecordSchema = Schema.Struct({
  congress: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['118'] })),
  issueDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2023-07-11T04:00:00Z'] }),
  ),
  issueNumber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['118'] })),
  sessionNumber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2023-07-12T11:30:30Z'] }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: [
        'https://api.congress.gov/v3/daily-congressional-record/169/118?format=json',
      ],
    }),
  ),
  volumeNumber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['169'] })),
})

export type DailyCongressionalRecord = Schema.Schema.Type<typeof DailyCongressionalRecordSchema>

export const DailyCongressionalRecord2Schema = Schema.Array(DailyCongressionalRecordSchema)

export type DailyCongressionalRecord2 = Schema.Schema.Type<typeof DailyCongressionalRecord2Schema>

export const FullIssueSchema = Schema.Struct({
  articles: Schema.optionalKey(
    Schema.Struct({
      count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [315] }),
      ),
      url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          jsonSchemaExamples: [
            'https://api.congress.gov/v3/daily-congressional-record/171/1/articles?format=json',
          ],
        }),
      ),
    }),
  ),
  entireIssue: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        part: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
        type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PDF'] })),
        url: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            jsonSchemaExamples: [
              'https://www.congress.gov/119/crec/2025/01/03/171/1/CREC-2025-01-03-v171.pdf',
            ],
          }),
        ),
      }),
    ),
  ),
  sections: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        endPage: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['D12'] })),
        name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Daily Digest'] })),
        startPage: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['D1'] })),
        text: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Formatted Text'] }),
              ),
              url: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  jsonSchemaExamples: ['https://www.congress.gov/119/crec/2025/01/03/d03ja5-1.htm'],
                }),
              ),
            }),
          ),
        ),
      }),
    ),
  ),
})

export type FullIssue = Schema.Schema.Type<typeof FullIssueSchema>

export const DailyCongressionalRecordIssueSchema = Schema.Struct({
  issue: Schema.optionalKey(
    Schema.Struct({
      congress: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [119] }),
      ),
      fullIssue: Schema.optionalKey(FullIssueSchema),
      issueDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2025-01-03T05:00:00Z'] }),
      ),
      issueNumber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
      sessionNumber: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      updateDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2025-01-04T16:59:21Z'] }),
      ),
      url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          jsonSchemaExamples: [
            'https://api.congress.gov/v3/daily-congressional-record/171/1?format=json',
          ],
        }),
      ),
      volumeNumber: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [171] }),
      ),
    }),
  ),
})

export type DailyCongressionalRecordIssue = Schema.Schema.Type<
  typeof DailyCongressionalRecordIssueSchema
>

export const SectionArticleSchema = Schema.Struct({
  endPage: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['D760'] })),
  startPage: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['D759'] })),
  text: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        type: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Formatted Text'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            jsonSchemaExamples: [
              'https://www.congress.gov/116/crec/2020/09/04/modified/CREC-2020-09-04-pt1-PgD759.htm',
            ],
          }),
        ),
      }),
    ),
  ),
  title: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: [
        'Daily Digest/Next Meeting of the SENATE + Next Meeting of the HOUSE OF REPRESENTATIVES + Other End Matter; Congressional Record Vol. 166, No. 153',
      ],
    }),
  ),
})

export type SectionArticle = Schema.Schema.Type<typeof SectionArticleSchema>

export const ArticleSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Daily Digest'] })),
  sectionArticles: Schema.optionalKey(Schema.Array(SectionArticleSchema)),
})

export type Article = Schema.Schema.Type<typeof ArticleSchema>

export const DailyCongressionalRecordArticlesSchema = Schema.Struct({
  articles: Schema.optionalKey(Schema.Array(ArticleSchema)),
})

export type DailyCongressionalRecordArticles = Schema.Schema.Type<
  typeof DailyCongressionalRecordArticlesSchema
>

export const BoundCongressionalRecordSchema = Schema.Struct({
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [101] }),
  ),
  date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1990-05-01'] })),
  sessionNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
  ),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2020-10-20'] }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: [
        'https://api.congress.gov/v3/bound-congressional-record/1990/5/1?format=json',
      ],
    }),
  ),
  volumeNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [136] }),
  ),
})

export type BoundCongressionalRecord = Schema.Schema.Type<typeof BoundCongressionalRecordSchema>

export const BoundCongressionalRecord2Schema = Schema.Struct({
  boundCongressionalRecord: Schema.optionalKey(Schema.Array(BoundCongressionalRecordSchema)),
})

export type BoundCongressionalRecord2 = Schema.Schema.Type<typeof BoundCongressionalRecord2Schema>

export const CommunicationTypeSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['EC'] })),
  name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Executive Communication'] }),
  ),
})

export type CommunicationType = Schema.Schema.Type<typeof CommunicationTypeSchema>

export const HouseCommunicationSchema = Schema.Struct({
  chamber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['House'] })),
  communicationType: Schema.optionalKey(CommunicationTypeSchema),
  congressNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [117] }),
  ),
  number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2057'] })),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2021-09-01'] }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: [
        'https://api.congress.gov/v3/house-communication/117/ec/2057?format=json',
      ],
    }),
  ),
})

export type HouseCommunication = Schema.Schema.Type<typeof HouseCommunicationSchema>

export const HouseCommunicationsSchema = Schema.Struct({
  houseCommunications: Schema.optionalKey(Schema.Array(HouseCommunicationSchema)),
})

export type HouseCommunications = Schema.Schema.Type<typeof HouseCommunicationsSchema>

export const HouseCommunicationTypeNumberSchema = Schema.Struct({
  abstract: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        "A letter from the Director, Regulatory Management Division, Environmental Protection Agency, transmitting the Agency's request for applications - Technical Assistance to Brownfields Communities [EPA-I-OLEM-OBLR-22-12] received February 9, 2024, pursuant to 5 U.S.C. 801(a)(1)(A); Public Law 104–121, section 251; (110 Stat. 868); to the Committee on Energy and Commerce.",
      ],
    }),
  ),
  chamber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['House'] })),
  committees: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = SubcommitteesSchema
        const M1 = Schema.Struct({
          referralDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2024-03-07'] }),
          ),
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
  ),
  communicationType: Schema.optionalKey(CommunicationTypeSchema),
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [118] }),
  ),
  congressionalRecordDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2024-03-07'] }),
  ),
  isRulemaking: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['True'] })),
  legalAuthority: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: [
        '5 U.S.C. 801(a)(1)(A); Public Law 104–121, section 251; (110 Stat. 868)',
      ],
    }),
  ),
  matchingRequirements: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        number: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [8070] }),
        ),
        url: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            jsonSchemaExamples: ['https://api.congress.gov/v3/house-requirement/8070'],
          }),
        ),
      }),
    ),
  ),
  number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3324] }),
  ),
  reportNature: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        "The Agency's request for applications - Technical Assistance to Brownfields Communities [EPA-I-OLEM-OBLR-22-12] received February 9, 2024.",
      ],
    }),
  ),
  sessionNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
  ),
  submittingAgency: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Environmental Protection Agency'] }),
  ),
  submittingOfficial: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Director, Regulatory Management Division'] }),
  ),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2024-09-03'] }),
  ),
})

export type HouseCommunicationTypeNumber = Schema.Schema.Type<
  typeof HouseCommunicationTypeNumberSchema
>

export const HouseRequirementSchema = Schema.Struct({
  number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [8070] }),
  ),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2021-08-13'] }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/house-requirement/8070?format=json'],
    }),
  ),
})

export type HouseRequirement = Schema.Schema.Type<typeof HouseRequirementSchema>

export const HouseRequirementsSchema = Schema.Struct({
  houseRequirements: Schema.optionalKey(Schema.Array(HouseRequirementSchema)),
})

export type HouseRequirements = Schema.Schema.Type<typeof HouseRequirementsSchema>

export const MatchCommunicationSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [90774] }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: [
        'https://api.congress.gov/v3/house-requirement/8070/matching-communications?format=json',
      ],
    }),
  ),
})

export type MatchCommunication = Schema.Schema.Type<typeof MatchCommunicationSchema>

export const HouseRequirement2Schema = Schema.Struct({
  houseRequirement: Schema.optionalKey(
    Schema.Struct({
      activeRecord: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      frequency: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['[No deadline specified].'] }),
      ),
      legalAuthority: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            '5 U.S.C. 801(a)(1)(A); Public Law 104–121, section 251; (110 Stat. 868)',
          ],
        }),
      ),
      matchingCommunications: Schema.optionalKey(MatchCommunicationSchema),
      nature: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['Congressional review of agency rulemaking.'],
        }),
      ),
      number: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [8070] }),
      ),
      parentAgency: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['Multiple Executive Agencies and Departments'],
        }),
      ),
      submittingAgency: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['Multiple Executive Agencies and Departments'],
        }),
      ),
      updateDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-08-13'] }),
      ),
    }),
  ),
})

export type HouseRequirement2 = Schema.Schema.Type<typeof HouseRequirement2Schema>

export const MatchCommunicationsSchema = Schema.Struct({
  chamber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['House'] })),
  communicationType: Schema.optionalKey(CommunicationTypeSchema),
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [112] }),
  ),
  number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/house-communication/112/EC/2?format=json'],
    }),
  ),
})

export type MatchCommunications = Schema.Schema.Type<typeof MatchCommunicationsSchema>

export const MatchCommunications2Schema = Schema.Struct({
  matchCommunications: Schema.optionalKey(Schema.Array(MatchCommunicationsSchema)),
})

export type MatchCommunications2 = Schema.Schema.Type<typeof MatchCommunications2Schema>

export const SenateCommunicationSchema = Schema.Struct({
  chamber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Senate'] })),
  communicationType: Schema.optionalKey(CommunicationTypeSchema),
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [117] }),
  ),
  number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1615'] })),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2021-09-01'] }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: [
        'https://api.congress.gov/v3/senate-communication/117/ec/1615?format=json',
      ],
    }),
  ),
})

export type SenateCommunication = Schema.Schema.Type<typeof SenateCommunicationSchema>

export const SenateCommunicationsSchema = Schema.Struct({
  senateCommunications: Schema.optionalKey(Schema.Array(SenateCommunicationSchema)),
})

export type SenateCommunications = Schema.Schema.Type<typeof SenateCommunicationsSchema>

export const SenateCommunicationTypeNumberSchema = Schema.Struct({
  abstract: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        "A letter from the Director, Regulatory Management Division, Environmental Protection Agency, transmitting the Agency's request for applications - Technical Assistance to Brownfields Communities [EPA-I-OLEM-OBLR-22-12] received February 9, 2024, pursuant to 5 U.S.C. 801(a)(1)(A); Public Law 104–121, section 251; (110 Stat. 868); to the Committee on Energy and Commerce.",
      ],
    }),
  ),
  chamber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['House'] })),
  committees: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = SubcommitteesSchema
        const M1 = Schema.Struct({
          referralDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2024-03-07'] }),
          ),
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
  ),
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [118] }),
  ),
  congressionalRecordDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2024-03-07'] }),
  ),
  number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3324] }),
  ),
  sessionNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
  ),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2024-09-03'] }),
  ),
})

export type SenateCommunicationTypeNumber = Schema.Schema.Type<
  typeof SenateCommunicationTypeNumberSchema
>

export const LatestNominationActionSchema = Schema.Struct({
  actionDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-12-07'] }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'Received in the Senate and referred to the Committee on Armed Services.',
      ],
    }),
  ),
})

export type LatestNominationAction = Schema.Schema.Type<typeof LatestNominationActionSchema>

export const NominationSchema = Schema.Struct({
  citation: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PN2804'] })),
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [117] }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'Mary Anne Carter, of Tennessee, to be Chairperson of the National Endowment for the Arts for a term of four years, vice Maria Rosario Jackson, resigned.',
      ],
    }),
  ),
  latestAction: Schema.optionalKey(LatestNominationActionSchema),
  nominationType: Schema.optionalKey(NominationTypeSchema),
  number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2804] }),
  ),
  organization: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Army'] })),
  partNumber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['00'] })),
  receivedDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-12-07'] }),
  ),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-12-08T05:25:17Z'] }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/nomination/117/2804?format=json'],
    }),
  ),
})

export type Nomination = Schema.Schema.Type<typeof NominationSchema>

export const NominationsSchema = Schema.Struct({
  nominations: Schema.optionalKey(Schema.Array(NominationSchema)),
})

export type Nominations = Schema.Schema.Type<typeof NominationsSchema>

export const NomineeSchema = Schema.Struct({
  nomineeCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  ordinal: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  organization: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Federal Maritime Commission'] }),
  ),
  positionTitle: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Federal Maritime Commissioner'] }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/nomination/118/16/1?format=json'],
    }),
  ),
})

export type Nominee = Schema.Schema.Type<typeof NomineeSchema>

export const Nomination2Schema = Schema.Struct({
  nomination: Schema.optionalKey(
    Schema.Struct({
      actions: Schema.optionalKey(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [7] }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              jsonSchemaExamples: [
                'https://api.congress.gov/v3/nomination/118/16/actions?format=json',
              ],
            }),
          ),
        }),
      ),
      authorityDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2025-10-21'] }),
      ),
      citation: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PN16'] })),
      committees: Schema.optionalKey(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              jsonSchemaExamples: [
                'https://api.congress.gov/v3/nomination/118/16/committees?format=json',
              ],
            }),
          ),
        }),
      ),
      congress: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [118] }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'Daniel B. Maffei, of New York, to be a Federal Maritime Commissioner for a term expiring June 30, 2027.  (Reappointment)',
          ],
        }),
      ),
      hearings: Schema.optionalKey(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              jsonSchemaExamples: [
                'https://api.congress.gov/v3/nomination/118/16/hearings?format=json',
              ],
            }),
          ),
        }),
      ),
      latestAction: Schema.optionalKey(
        Schema.Struct({
          actionDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2024-05-14'] }),
          ),
          text: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['Confirmed by the Senate by Voice Vote.'],
            }),
          ),
        }),
      ),
      nominationType: Schema.optionalKey(NominationTypeSchema),
      nominees: Schema.optionalKey(Schema.Array(NomineeSchema)),
      number: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [16] }),
      ),
      partNumber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['00'] })),
      receivedDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2023-01-03'] }),
      ),
      updateDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2025-10-22T15:58:44Z'] }),
      ),
    }),
  ),
})

export type Nomination2 = Schema.Schema.Type<typeof Nomination2Schema>

export const SenatecommitteeSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Armed Services Committee'] }),
  ),
  systemCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ssas00'] })),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/committee/senate/ssas00?format=json'],
    }),
  ),
})

export type Senatecommittee = Schema.Schema.Type<typeof SenatecommitteeSchema>

export const NomineeActionSchema = Schema.Struct({
  actionCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['S05120'] })),
  actionDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-08-03'] }),
  ),
  committees: Schema.optionalKey(Schema.Array(SenatecommitteeSchema)),
  text: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'Received in the Senate and referred to the Committee on Armed Services',
      ],
    }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['IntroReferral'] })),
})

export type NomineeAction = Schema.Schema.Type<typeof NomineeActionSchema>

export const NominationNomineeSchema = Schema.Struct({
  nominees: Schema.optionalKey(Schema.Array(NomineeSchema)),
})

export type NominationNominee = Schema.Schema.Type<typeof NominationNomineeSchema>

export const NominationActionsSchema = Schema.Struct({
  actions: Schema.optionalKey(Schema.Array(NomineeActionSchema)),
})

export type NominationActions = Schema.Schema.Type<typeof NominationActionsSchema>

export const NominationCommitteeSchema = Schema.Struct({
  activities: Schema.optionalKey(Schema.Array(ActivitySchema)),
  chamber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Senate'] })),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Judiciary Committee'] })),
  systemCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ssju00'] })),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Standing'] })),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/committee/senate/ssju00?format=json'],
    }),
  ),
})

export type NominationCommittee = Schema.Schema.Type<typeof NominationCommitteeSchema>

export const NominationCommitteesSchema = Schema.Struct({
  committees: Schema.optionalKey(Schema.Array(NominationCommitteeSchema)),
})

export type NominationCommittees = Schema.Schema.Type<typeof NominationCommitteesSchema>

export const NominationHearingSchema = Schema.Struct({
  chamber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Senate'] })),
  citation: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['S.Hrg.118-694'] })),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2024-02-28'] }),
  ),
  jacketNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [61203] }),
  ),
  number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [694] }),
  ),
})

export type NominationHearing = Schema.Schema.Type<typeof NominationHearingSchema>

export const NominationHearing2Schema = Schema.Struct({
  hearings: Schema.optionalKey(Schema.Array(NominationHearingSchema)),
})

export type NominationHearing2 = Schema.Schema.Type<typeof NominationHearing2Schema>

export const CrsreportSchema = Schema.Struct({
  contentType: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Reports'] })),
  id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['R43083'] })),
  publishDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2025-02-05T11:34:25Z'] }),
  ),
  status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Active'] })),
  title: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'SBA Assistance to Small Business Startups: Client Experiences and Program Impact',
      ],
    }),
  ),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2025-02-07T01:36:49Z'] }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/crsreport/R43083'],
    }),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [145] }),
  ),
})

export type Crsreport = Schema.Schema.Type<typeof CrsreportSchema>

export const CrsReportSchema = Schema.Struct({
  CRSReports: Schema.optionalKey(Schema.Array(CrsreportSchema)),
})

export type CrsReport = Schema.Schema.Type<typeof CrsReportSchema>

export const FormatSchema = Schema.Struct({
  format: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PDF'] })),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: [
        'https://www.congress.gov/crs_external_products/R/PDF/R47175/R47175.1.pdf',
      ],
    }),
  ),
})

export type Format = Schema.Schema.Type<typeof FormatSchema>

export const RelatedMaterialSchema = Schema.Struct({
  URL: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['https://api.congress.gov/v3/law/93/pub/344'] }),
  ),
  congress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [93] }),
  ),
  number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['93-344'] })),
  title: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['Providing for budget allocations, and for other purposes.'],
    }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PUB'] })),
})

export type RelatedMaterial = Schema.Schema.Type<typeof RelatedMaterialSchema>

export const AuthorSchema = Schema.Struct({
  author: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Megan S. Lynch'] })),
})

export type Author = Schema.Schema.Type<typeof AuthorSchema>

export const TopicSchema = Schema.Struct({
  topic: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Budget & Appropriations Procedure'] }),
  ),
})

export type Topic = Schema.Schema.Type<typeof TopicSchema>

export const CrsReportDetailSchema = Schema.Struct({
  authors: Schema.optionalKey(Schema.Array(AuthorSchema)),
  contentType: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Reports'] })),
  formats: Schema.optionalKey(Schema.Array(FormatSchema)),
  id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['R47175'] })),
  publishDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-07-11T04:00:00Z'] }),
  ),
  relatedMaterials: Schema.optionalKey(Schema.Array(RelatedMaterialSchema)),
  status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Active'] })),
  summary: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'The Congressional Budget Act of 1974 directs Congress to adopt a budget resolution each spring, providing an agreement between the House and Senate on a budget plan for the upcoming fiscal year (and at least four additional years). The annual budget resolution includes certain spending and revenue levels that become enforceable through points of order once both chambers have adopted the resolution.\nCongress does not always adopt a budget resolution, however, and this may complicate the development and consideration of budgetary legislation. Congress has, therefore, developed an alternative legislative tool, typically referred to as a “deeming resolution” because it is deemed to serve in place of an annual budget resolution for the purposes of establishing enforceable budgetary levels. \nOn June 8, 2022, the House of Representatives adopted H.Res. 1151, a deeming resolution for FY2023. H.Res. 1151 provided a committee spending allocation (302(a) allocation) to the House Appropriations Committee ($1.603 trillion). It also directed the chair of the House Budget Committee to subsequently file a statement in the Congressional Record that includes committee spending allocations for all other committees, as well as aggregate spending and revenue levels. (Those levels were filed on June 21, 2022.) H.Res. 1151 specified that the levels filed in the Congressional Record be consistent with the “most recent baseline of the Congressional Budget Office,” meaning that the committee spending allocations (other than for the Appropriations Committee) and the aggregate spending and revenue levels have been set at the levels currently projected under current law. \nIn addition to providing enforceable budgetary levels within the House, H.Res. 1151 grants authority to the chair of the House Budget Committee to “adjust” the budgetary levels provided under the deeming resolution in the future under specified circumstances. In addition, the resolution states that provisions designated as “emergency” shall be effectively exempt from House budgetary rules and specifies that certain accounts may receive advance appropriations for FY2024 and FY2025. \n',
      ],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ["Settings Budgetary Levels: The House's FY2023 Deeming Resolution"],
    }),
  ),
  topics: Schema.optionalKey(Schema.Array(TopicSchema)),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2025-06-20T23:46:23Z'] }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['www.congress.gov/crs-report/R47175'],
    }),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
})

export type CrsReportDetail = Schema.Schema.Type<typeof CrsReportDetailSchema>

export const TreatySchema = Schema.Struct({
  congressReceived: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [89] }),
  ),
  congressConsidered: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [89] }),
  ),
  number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3] }),
  ),
  parts: Schema.optionalKey(Schema.Struct({})),
  suffix: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
  topic: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Dispute Settlement and Arbitration'] }),
  ),
  transmittedDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['1965-05-17T00:00:00Z'] }),
  ),
  updateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2024-12-11T00:18:16Z'] }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/treaty/89/3?format=json'],
    }),
  ),
})

export type Treaty = Schema.Schema.Type<typeof TreatySchema>

export const Treaty2Schema = Schema.Struct({
  treaties: Schema.optionalKey(Schema.Array(TreatySchema)),
})

export type Treaty2 = Schema.Schema.Type<typeof Treaty2Schema>

export const TreatyDetailSchema = Schema.Struct({
  treaty: Schema.optionalKey(
    Schema.Struct({
      actions: Schema.optionalKey(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3] }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              jsonSchemaExamples: ['https://api.congress.gov/v3/treaty/89/7/actions?format=json'],
            }),
          ),
        }),
      ),
      congressConsidered: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [89] }),
      ),
      congressReceived: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [89] }),
      ),
      countriesParties: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Belgium'] })),
          }),
        ),
      ),
      inForceDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
      indexTerms: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ENGLISH'] })),
          }),
        ),
      ),
      number: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [7] }),
      ),
      oldNumber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['G. 89-1'] })),
      oldNumberDisplayName: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Ex. G, 89th Congress, 1st Session'] }),
      ),
      parts: Schema.optionalKey(Schema.Struct({})),
      relatedDocs: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      resolutionText: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
      suffix: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
      titles: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            title: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: [
                  'PROTOCOL MODIFYING CONVENTION WITH BELGIUM FOR THE AVOIDANCE OF DOUBLE TAXATION',
                ],
              }),
            ),
            titleType: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Treaty - Short Title'] }),
            ),
          }),
        ),
      ),
      topic: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Taxation'] })),
      transmitted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['1965-08-05T00:00:00Z'] }),
      ),
      updateDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2022-02-26T16:25:25Z'] }),
      ),
    }),
  ),
})

export type TreatyDetail = Schema.Schema.Type<typeof TreatyDetailSchema>

export const TreatyActionSchema = Schema.Struct({
  actionCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['S05291'] })),
  actionDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-08-03'] }),
  ),
  committee: Schema.optionalKey(SenatecommitteeSchema),
  text: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'Resolution of advice and consent to ratification agreed to as amended in Senate by Yea-Nay Vote. 95 - 1. Record Vote Number: 282.',
      ],
    }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Floor'] })),
})

export type TreatyAction = Schema.Schema.Type<typeof TreatyActionSchema>

export const TreatyActionsSchema = Schema.Struct({
  actions: Schema.optionalKey(Schema.Array(TreatyActionSchema)),
})

export type TreatyActions = Schema.Schema.Type<typeof TreatyActionsSchema>

export const TreatySubcommitteeSchema = Schema.Struct({
  activities: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['1965-10-19T04:00:00Z'] }),
        ),
        name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Reported By'] })),
      }),
    ),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Foreign Relations Committee'] }),
  ),
  systemCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ssfr01'] })),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/committee/senate/ssfr01?format=json'],
    }),
  ),
})

export type TreatySubcommittee = Schema.Schema.Type<typeof TreatySubcommitteeSchema>

export const TreatyCommitteeSchema = Schema.Struct({
  activities: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['1965-10-19T04:00:00Z'] }),
        ),
        name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Reported By'] })),
      }),
    ),
  ),
  chamber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Senate'] })),
  name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Foreign Relations Committee'] }),
  ),
  subcommittees: Schema.optionalKey(Schema.Array(TreatySubcommitteeSchema)),
  systemCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ssfr00'] })),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Standing'] })),
  url: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['https://api.congress.gov/v3/committee/senate/ssfr00?format=json'],
    }),
  ),
})

export type TreatyCommittee = Schema.Schema.Type<typeof TreatyCommitteeSchema>

export const TreatyCommitteesSchema = Schema.Struct({
  treatyCommittees: Schema.optionalKey(Schema.Array(TreatyCommitteeSchema)),
})

export type TreatyCommittees = Schema.Schema.Type<typeof TreatyCommitteesSchema>

export const FormatParamsSchema = Schema.Literals(['xml', 'json']).pipe(
  Schema.withDecodingDefaultType(Effect.succeed('xml')),
)
export const OffsetParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const LimitParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const FromDateTimeParamsSchema = Schema.String
export const ToDateTimeParamsSchema = Schema.String
export const SortParamsSchema = Schema.String
export const CongressParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119))
export const BillTypeParamsSchema = Schema.Literals([
  'hr',
  's',
  'hjres',
  'sjres',
  'hconres',
  'sconres',
  'hres',
  'sres',
])
export const BillNumberParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
export const LawTypeParamsSchema = Schema.String
export const LawNumberParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const AmendmentTypeParamsSchema = Schema.String
export const AmendmentNumberParamsSchema = Schema.String
export const CurrentMemberParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
)
  .pipe(
    Schema.decodeTo(
      Schema.Boolean,
      SchemaTransformation.transform({
        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
        encode: (output) => (output ? 'true' : 'false'),
      }),
    ),
  )
  .annotate({ jsonSchemaExamples: [true] })
export const BioguideIdParamsSchema = Schema.String
export const StateCodeParamsSchema = Schema.String
export const DistrictParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const SessionParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .pipe(Schema.decodeTo(Schema.Literals([1, 2])))
export const VoteNumberParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const HousechamberParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('house')),
)
export const SenatechamberParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('senate')),
)
export const ChamberParamsSchema = Schema.Literals(['house', 'senate', 'joint'])
export const CommitteeCodeParamsSchema = Schema.String
export const ConferenceParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
)
  .pipe(
    Schema.decodeTo(
      Schema.Boolean,
      SchemaTransformation.transform({
        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
        encode: (output) => (output ? 'true' : 'false'),
      }),
    ),
  )
  .annotate({ jsonSchemaExamples: [true] })
export const ReportTypeParamsSchema = Schema.Literals(['hrpt', 'srpt', 'erpt'])
export const ReportNumberParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const CrsReportNumberParamsSchema = Schema.String
export const JacketNumberParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const EventIdParamsSchema = Schema.String
export const YParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const MParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const DParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const VolumeNumberParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const IssueNumberParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const YearParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const MonthParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const DayParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const CommunicationTypeParamsSchema = Schema.Literals(['ec', 'ml', 'pm', 'pt'])
export const SenateCommunicationTypeParamsSchema = Schema.Literals(['ec', 'pm', 'pom'])
export const CommunicationNumberParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const RequirementNumberParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const NominationNumberParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const OrdinalParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const TreatyNumberParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const TreatySuffixParamsSchema = Schema.String

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', in: 'query', name: 'api_key' }

export const getBillHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BillSchema),
})

export const getBillCongressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BillSchema),
})

export const getBillCongressBillTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      billType: Schema.Literals([
        'hr',
        's',
        'hjres',
        'sjres',
        'hconres',
        'sconres',
        'hres',
        'sres',
      ]),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BillSchema),
})

export const getBillCongressBillTypeBillNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      billType: Schema.Literals([
        'hr',
        's',
        'hjres',
        'sjres',
        'hconres',
        'sconres',
        'hres',
        'sres',
      ]),
      billNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BillDetailSchema),
})

export const getBillCongressBillTypeBillNumberActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      billType: Schema.Literals([
        'hr',
        's',
        'hjres',
        'sjres',
        'hconres',
        'sconres',
        'hres',
        'sres',
      ]),
      billNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActionsSchema),
})

export const getBillCongressBillTypeBillNumberAmendmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      billType: Schema.Literals([
        'hr',
        's',
        'hjres',
        'sjres',
        'hconres',
        'sconres',
        'hres',
        'sres',
      ]),
      billNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AmendmentsSchema),
})

export const getBillCongressBillTypeBillNumberCommitteesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      billType: Schema.Literals([
        'hr',
        's',
        'hjres',
        'sjres',
        'hconres',
        'sconres',
        'hres',
        'sres',
      ]),
      billNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommitteeSchema),
})

export const getBillCongressBillTypeBillNumberCosponsorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      billType: Schema.Literals([
        'hr',
        's',
        'hjres',
        'sjres',
        'hconres',
        'sconres',
        'hres',
        'sres',
      ]),
      billNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CoSponsorSchema),
})

export const getBillCongressBillTypeBillNumberRelatedbillsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      billType: Schema.Literals([
        'hr',
        's',
        'hjres',
        'sjres',
        'hconres',
        'sconres',
        'hres',
        'sres',
      ]),
      billNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RelatedBillsSchema),
})

export const getBillCongressBillTypeBillNumberSubjectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      billType: Schema.Literals([
        'hr',
        's',
        'hjres',
        'sjres',
        'hconres',
        'sconres',
        'hres',
        'sres',
      ]),
      billNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubjectsSchema),
})

export const getBillCongressBillTypeBillNumberSummariesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      billType: Schema.Literals([
        'hr',
        's',
        'hjres',
        'sjres',
        'hconres',
        'sconres',
        'hres',
        'sres',
      ]),
      billNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BillSummariesSchema),
})

export const getBillCongressBillTypeBillNumberTextHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      billType: Schema.Literals([
        'hr',
        's',
        'hjres',
        'sjres',
        'hconres',
        'sconres',
        'hres',
        'sres',
      ]),
      billNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TextSchema),
})

export const getBillCongressBillTypeBillNumberTitlesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      billType: Schema.Literals([
        'hr',
        's',
        'hjres',
        'sjres',
        'hconres',
        'sconres',
        'hres',
        'sres',
      ]),
      billNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TitlesSchema),
})

export const getLawCongressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LawSchema),
})

export const getLawCongressLawTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      lawType: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LawSchema),
})

export const getLawCongressLawTypeLawNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      lawType: Schema.String,
      lawNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LawNumberSchema),
})

export const getAmendmentHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AmendmentSchema),
})

export const getAmendmentCongressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AmendmentSchema),
})

export const getAmendmentCongressAmendmentTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      amendmentType: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AmendmentSchema),
})

export const getAmendmentCongressAmendmentTypeAmendmentNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      amendmentType: Schema.String,
      amendmentNumber: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AmendmentNumberSchema),
})

export const getAmendmentCongressAmendmentTypeAmendmentNumberActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      amendmentType: Schema.String,
      amendmentNumber: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AmendmentActionsSchema),
})

export const getAmendmentCongressAmendmentTypeAmendmentNumberCosponsorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      amendmentType: Schema.String,
      amendmentNumber: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AmendmentCosponsorsSchema),
})

export const getAmendmentCongressAmendmentTypeAmendmentNumberAmendmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      amendmentType: Schema.String,
      amendmentNumber: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AmendmentAmendmentsSchema),
})

export const getAmendmentCongressAmendmentTypeAmendmentNumberTextHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      amendmentType: Schema.String,
      amendmentNumber: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AmendmentTextSchema),
})

export const getSummariesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SummariesSchema),
})

export const getSummariesCongressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SummariesSchema),
})

export const getSummariesCongressBillTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      billType: Schema.Literals([
        'hr',
        's',
        'hjres',
        'sjres',
        'hconres',
        'sconres',
        'hres',
        'sres',
      ]),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SummariesSchema),
})

export const getCongressHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CongressesSchema),
})

export const getCongressCongressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CongressesSchema),
})

export const getCongressCurrentHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CongressesSchema),
})

export const getMemberHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
      currentMember: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [true] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MembersSchema),
})

export const getMemberBioguideIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bioguideId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MemberSchema),
})

export const getMemberBioguideIdSponsoredLegislationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bioguideId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MemberSponsoredLegislationSchema),
})

export const getMemberBioguideIdCosponsoredLegislationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bioguideId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MemberSponsoredLegislationSchema),
})

export const getMemberCongressCongressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      currentMember: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [true] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MembersSchema),
})

export const getMemberStateCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ stateCode: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      currentMember: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [true] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MembersSchema),
})

export const getMemberStateCodeDistrictHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      stateCode: Schema.String,
      district: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      currentMember: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [true] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MembersSchema),
})

export const getMemberCongressCongressStateCodeDistrictHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      stateCode: Schema.String,
      district: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      currentMember: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [true] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MembersSchema),
})

export const getHouseVoteHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(HouseVoteSchema),
})

export const getHouseVoteCongressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(HouseVoteSchema),
})

export const getHouseVoteCongressSessionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      session: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([1, 2]))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(HouseVoteSchema),
})

export const getHouseVoteCongressSessionVoteNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      session: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([1, 2]))),
      voteNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(HouseVoteNumberSchema),
})

export const getHouseVoteCongressSessionVoteNumberMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      session: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([1, 2]))),
      voteNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(HouseVoteMembersSchema),
})

export const getCommitteeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommitteesSchema),
})

export const getCommitteeChamberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ chamber: Schema.Literals(['house', 'senate', 'joint']) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommitteesSchema),
})

export const getCommitteeCongressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommitteesSchema),
})

export const getCommitteeCongressChamberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      chamber: Schema.Literals(['house', 'senate', 'joint']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommitteesSchema),
})

export const getCommitteeChamberCommitteeCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      chamber: Schema.Literals(['house', 'senate', 'joint']),
      committeeCode: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommitteeDetailSchema),
})

export const getCommitteeCongressChamberCommitteeCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      chamber: Schema.Literals(['house', 'senate', 'joint']),
      committeeCode: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommitteeDetailSchema),
})

export const getCommitteeChamberCommitteeCodeBillsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      chamber: Schema.Literals(['house', 'senate', 'joint']),
      committeeCode: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommitteeBillsSchema),
})

export const getCommitteeChamberCommitteeCodeReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      chamber: Schema.Literals(['house', 'senate', 'joint']),
      committeeCode: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommitteeReportsSchema),
})

export const getCommitteeChamberCommitteeCodeNominationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      chamber: Schema.Literals(['house', 'senate', 'joint']),
      committeeCode: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommitteeNominationsSchema),
})

export const getCommitteeChamberCommitteeCodeHouseCommunicationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      chamber: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('house'))),
      committeeCode: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommitteeHouseCommunicationSchema),
})

export const getCommitteeChamberCommitteeCodeSenateCommunicationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      chamber: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('senate'))),
      committeeCode: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommitteeSenateCommunicationSchema),
})

export const getCommitteeReportHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      conference: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [true] }),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommitteeReportsSchema),
})

export const getCommitteeReportCongressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      conference: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [true] }),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommitteeReportsSchema),
})

export const getCommitteeReportCongressReportTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      reportType: Schema.Literals(['hrpt', 'srpt', 'erpt']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      conference: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [true] }),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommitteeReportsSchema),
})

export const getCommitteeReportCongressReportTypeReportNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      reportType: Schema.Literals(['hrpt', 'srpt', 'erpt']),
      reportNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommitteeReportsNumberSchema),
})

export const getCommitteeReportCongressReportTypeReportNumberTextHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      reportType: Schema.Literals(['hrpt', 'srpt', 'erpt']),
      reportNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommitteeReportsTextSchema),
})

export const getCommitteePrintHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommitteePrintSchema),
})

export const getCommitteePrintCongressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommitteePrintSchema),
})

export const getCommitteePrintCongressChamberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      chamber: Schema.Literals(['house', 'senate', 'joint']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommitteePrintSchema),
})

export const getCommitteePrintCongressChamberJacketNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      chamber: Schema.Literals(['house', 'senate', 'joint']),
      jacketNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommitteePrintDetailSchema),
})

export const getCommitteePrintCongressChamberJacketNumberTextHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      chamber: Schema.Literals(['house', 'senate', 'joint']),
      jacketNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommitteePrintDetailTextSchema),
})

export const getCommitteeMeetingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommitteeMeetingSchema),
})

export const getCommitteeMeetingCongressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommitteeMeetingSchema),
})

export const getCommitteeMeetingCongressChamberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      chamber: Schema.Literals(['house', 'senate', 'joint']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommitteeMeetingSchema),
})

export const getCommitteeMeetingCongressChamberEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      chamber: Schema.Literals(['house', 'senate', 'joint']),
      eventId: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommitteeMeetingDetailSchema),
})

export const getHearingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(HearingsSchema),
})

export const getHearingCongressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(HearingsSchema),
})

export const getHearingCongressChamberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      chamber: Schema.Literals(['house', 'senate', 'joint']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(HearingsSchema),
})

export const getHearingCongressChamberJacketNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      chamber: Schema.Literals(['house', 'senate', 'joint']),
      jacketNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(HearingDetailSchema),
})

export const getCongressionalRecordHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      y: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      m: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      d: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CongressionalRecordSchema),
})

export const getDailyCongressionalRecordHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DailyCongressionalRecordSchema),
})

export const getDailyCongressionalRecordVolumeNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      volumeNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DailyCongressionalRecordSchema),
})

export const getDailyCongressionalRecordVolumeNumberIssueNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      volumeNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      issueNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DailyCongressionalRecordIssueSchema),
})

export const getDailyCongressionalRecordVolumeNumberIssueNumberArticlesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      volumeNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      issueNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DailyCongressionalRecordArticlesSchema),
})

export const getBoundCongressionalRecordHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BoundCongressionalRecordSchema),
})

export const getBoundCongressionalRecordYearHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BoundCongressionalRecordSchema),
})

export const getBoundCongressionalRecordYearMonthHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BoundCongressionalRecordSchema),
})

export const getBoundCongressionalRecordYearMonthDayHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      day: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BoundCongressionalRecordSchema),
})

export const getHouseCommunicationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(HouseCommunicationsSchema),
})

export const getHouseCommunicationCongressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(HouseCommunicationsSchema),
})

export const getHouseCommunicationCongressCommunicationTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      communicationType: Schema.Literals(['ec', 'ml', 'pm', 'pt']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(HouseCommunicationsSchema),
})

export const getHouseCommunicationCongressCommunicationTypeCommunicationNumberHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(119),
          ),
        communicationType: Schema.Literals(['ec', 'ml', 'pm', 'pt']),
        communicationNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        format: Schema.Literals(['xml', 'json']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('xml')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(HouseCommunicationTypeNumberSchema),
  })

export const getHouseRequirementHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(HouseRequirementsSchema),
})

export const getHouseRequirementRequirementNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      requirementNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(HouseRequirementSchema),
})

export const getHouseRequirementRequirementNumberMatchingCommunicationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      requirementNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MatchCommunicationsSchema),
})

export const getSenateCommunicationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SenateCommunicationsSchema),
})

export const getSenateCommunicationCongressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SenateCommunicationsSchema),
})

export const getSenateCommunicationCongressCommunicationTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      communicationType: Schema.Literals(['ec', 'pm', 'pom']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SenateCommunicationsSchema),
})

export const getSenateCommunicationCongressCommunicationTypeCommunicationNumberHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(119),
          ),
        communicationType: Schema.Literals(['ec', 'pm', 'pom']),
        communicationNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        format: Schema.Literals(['xml', 'json']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('xml')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(SenateCommunicationTypeNumberSchema),
  })

export const getNominationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(NominationsSchema),
})

export const getNominationCongressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(NominationsSchema),
})

export const getNominationCongressNominationNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      nominationNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(NominationSchema),
})

export const getNominationCongressNominationNumberOrdinalHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      nominationNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      ordinal: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(NominationNomineeSchema),
})

export const getNominationCongressNominationNumberActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      nominationNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(NominationActionsSchema),
})

export const getNominationCongressNominationNumberCommitteesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      nominationNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(NominationCommitteesSchema),
})

export const getNominationCongressNominationNumberHearingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      nominationNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(NominationHearingSchema),
})

export const getCrsreportHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CrsReportSchema),
})

export const getCrsreportReportNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ reportNumber: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CrsReportDetailSchema),
})

export const getTreatyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TreatySchema),
})

export const getTreatyCongressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDateTime: Schema.optionalKey(Schema.String),
      toDateTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TreatySchema),
})

export const getTreatyCongressTreatyNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      treatyNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TreatyDetailSchema),
})

export const getTreatyCongressTreatyNumberTreatySuffixHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      treatyNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      treatySuffix: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TreatyDetailSchema),
})

export const getTreatyCongressTreatyNumberActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      treatyNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TreatyActionsSchema),
})

export const getTreatyCongressTreatyNumberTreatySuffixActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      treatyNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      treatySuffix: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TreatyActionsSchema),
})

export const getTreatyCongressTreatyNumberCommitteesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(119)),
      treatyNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TreatyCommitteesSchema),
})
