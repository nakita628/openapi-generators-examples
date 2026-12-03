import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const BillSchema = v.pipe(
  v.partial(
    v.object({
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [119] })),
      latestAction: v.partial(
        v.object({
          actionDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-11-21'] }),
          ),
          text: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'Read twice and referred to the Committee on Agriculture, Nutrition, and Forestry.',
              ],
            }),
          ),
        }),
      ),
      number: v.pipe(v.string(), v.metadata({ examples: [3281] })),
      originChamber: v.pipe(v.string(), v.metadata({ examples: ['Senate'] })),
      originChamberCode: v.pipe(v.string(), v.metadata({ examples: ['S'] })),
      title: v.pipe(
        v.string(),
        v.metadata({ examples: ['A bill to repeal certain provisions relating to nutrition.'] }),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['S'] })),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2025-11-21'] }),
      ),
      updateDateIncludingText: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2025-11-21'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({ examples: ['http://api.congress.gov/v3/bill/119/s/3281?format=xml'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'Bill' }),
)

export type Bill = v.InferOutput<typeof BillSchema>

export const LawsSchema = v.pipe(
  v.partial(
    v.object({
      number: v.pipe(v.string(), v.metadata({ examples: ['117-108'] })),
      type: v.pipe(v.string(), v.metadata({ examples: ['Public Law'] })),
    }),
  ),
  v.metadata({ ref: 'laws' }),
)

export type Laws = v.InferOutput<typeof LawsSchema>

export const LawSchema = v.pipe(
  v.partial(
    v.object({
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [119] })),
      latestAction: v.partial(
        v.object({
          actionDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-11-21'] }),
          ),
          text: v.pipe(v.string(), v.metadata({ examples: ['Became Public Law No: 119-37.'] })),
        }),
      ),
      laws: v.array(LawsSchema),
      number: v.pipe(v.string(), v.metadata({ examples: ['2808'] })),
      originChamber: v.pipe(v.string(), v.metadata({ examples: ['House'] })),
      originChamberCode: v.pipe(v.string(), v.metadata({ examples: ['H'] })),
      title: v.pipe(v.string(), v.metadata({ examples: ['Homebuyers Privacy Protection Act'] })),
      type: v.pipe(v.string(), v.metadata({ examples: ['HR'] })),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2025-11-21'] }),
      ),
      updateDateIncludingText: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2025-11-21'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({ examples: ['https://api.congress.gov/v3/bill/119/hr/2808?format=json'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'Law' }),
)

export type Law = v.InferOutput<typeof LawSchema>

export const CboCostSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'As ordered reported by the House Committee on Oversight and Accountability on September 20, 2023\n',
          ],
        }),
      ),
      pubDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2023-10-10T19:58:00Z'] }),
      ),
      title: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'H.R. 4984, D.C. Robert F. Kennedy Memorial Stadium Campus Revitalization Act',
          ],
        }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({ examples: ['https://www.cbo.gov/publication/59651'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'cboCost' }),
)

export type CboCost = v.InferOutput<typeof CboCostSchema>

export const CommitteeReportSchema = v.pipe(
  v.partial(
    v.object({
      citation: v.pipe(v.string(), v.metadata({ examples: ['H. Rept. 118-400'] })),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: ['https://api.congress.gov/v3/committee-report/118/HRPT/400?format=json'],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'committeeReport' }),
)

export type CommitteeReport = v.InferOutput<typeof CommitteeReportSchema>

export const SponsorSchema = v.pipe(
  v.partial(
    v.object({
      bioguideId: v.pipe(v.string(), v.metadata({ examples: ['G000555'] })),
      firstName: v.pipe(v.string(), v.metadata({ examples: ['Bill'] })),
      lastName: v.pipe(v.string(), v.metadata({ examples: ['Washington'] })),
      fullName: v.pipe(v.string(), v.metadata({ examples: ['Senator Bill Washington [I-NY]'] })),
      isByRequest: v.pipe(v.string(), v.metadata({ examples: ['N'] })),
      middleName: v.pipe(v.string(), v.metadata({ examples: ['J.'] })),
      party: v.pipe(v.string(), v.metadata({ examples: ['I'] })),
      state: v.pipe(v.string(), v.metadata({ examples: ['VA'] })),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({ examples: ['https://api.congress.gov/v3/member/G000555?format=json'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'Sponsor' }),
)

export type Sponsor = v.InferOutput<typeof SponsorSchema>

export const LawNumberSchema = v.pipe(
  v.partial(
    v.object({
      actions: v.partial(
        v.object({
          count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          url: v.pipe(
            v.string(),
            v.metadata({
              examples: ['https://api.congress.gov/v3/law/118/hr/4984/actions?format=json'],
            }),
          ),
        }),
      ),
      cboCostEstimates: v.array(CboCostSchema),
      committeeReports: v.array(CommitteeReportSchema),
      committees: v.partial(
        v.object({
          count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          url: v.pipe(
            v.string(),
            v.metadata({
              examples: ['https://api.congress.gov/v3/law/118/hr/4984/committees?format=json'],
            }),
          ),
        }),
      ),
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [118] })),
      constitutionalAuthorityStatementText: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            '<pre>\n[Congressional Record Volume 169, Number 130 (Thursday, July 27, 2023)]\n[House]\n[Pages H4143-H4144]\nFrom the Congressional Record Online through the Government Publishing Office [<a href="https://www.gpo.gov">www.gpo.gov</a>]\nBy Mr. COMER:\nH.R. 4984.\nCongress has the power to enact this legislation pursuant\nto the following:\nArticle I, Section 8, Clause 17 of the U.S. Constitution,\nin that the legislation ``to exercise exclusive Legislation\nin all Cases\n[[Page H4144]]\nwhatsoever, over such District (not exceeding ten Miles\nsquare) as may, by Cession of particular States, and the\nAcceptance of Congress, become the Seat of the Government of\nthe United States, and to exercise like Authority over all\nPlaces purchased by the Consent of the Legislature of the\nState in which the Same shall be, for the Erection of Forts,\nMagazines, Arsenals, dock-Yards, and other needful\nBuildings.\'\'\nThe single subject of this legislation is:\nTo transfer administrative jurisdiction of the District of\nColumbia RFK Memorial Stadium campus from the Secretary of\nthe Interior to the Administrator of General Services and\nauthorize a new lease with D.C. for redevelopment.\n</pre>',
          ],
        }),
      ),
      cosponsors: v.partial(
        v.object({
          count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [21] })),
          url: v.pipe(
            v.string(),
            v.metadata({
              examples: ['https://api.congress.gov/v3/law/118/hr/4984/cosponsors?format=json'],
            }),
          ),
        }),
      ),
      introducedDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2023-07-27'] }),
      ),
      latestAction: v.partial(
        v.object({
          actionDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-06'] }),
          ),
          text: v.pipe(v.string(), v.metadata({ examples: ['Became Public Law No: 118-274.'] })),
        }),
      ),
      laws: v.array(LawsSchema),
      number: v.pipe(v.string(), v.metadata({ examples: ['4984'] })),
      originChamber: v.pipe(v.string(), v.metadata({ examples: ['House'] })),
      originChamberCode: v.pipe(v.string(), v.metadata({ examples: ['H'] })),
      policyArea: v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.metadata({ examples: ['Government Operations and Politics'] }),
          ),
        }),
      ),
      sponsors: v.array(SponsorSchema),
      subjects: v.partial(
        v.object({
          count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [11] })),
          url: v.pipe(
            v.string(),
            v.metadata({
              examples: ['https://api.congress.gov/v3/bill/118/hr/4984/subjects?format=json'],
            }),
          ),
        }),
      ),
      summaries: v.partial(
        v.object({
          count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [5] })),
          url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.metadata({
              examples: ['https://api.congress.gov/v3/bill/118/hr/4984/summaries?format=json'],
            }),
          ),
        }),
      ),
      textVersions: v.partial(
        v.object({
          count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [6] })),
          url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.metadata({
              examples: ['https://api.congress.gov/v3/bill/118/hr/4984/textversions?format=json'],
            }),
          ),
        }),
      ),
      title: v.pipe(
        v.string(),
        v.metadata({
          examples: ['D.C. Robert F. Kennedy Memorial Stadium Campus Revitalization Act'],
        }),
      ),
      titles: v.partial(
        v.object({
          count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [9] })),
          url: v.pipe(
            v.string(),
            v.metadata({
              examples: ['https://api.congress.gov/v3/bill/118/hr/4984/titles?format=json'],
            }),
          ),
        }),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['HR'] })),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2025-05-27T14:16:54Z'] }),
      ),
      updateDateIncludingText: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2025-05-27T14:16:54Z'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'LawNumber' }),
)

export type LawNumber = v.InferOutput<typeof LawNumberSchema>

export const BillDetailSchema = v.pipe(
  v.partial(
    v.object({
      actions: v.partial(
        v.object({
          count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          url: v.pipe(
            v.string(),
            v.metadata({
              examples: ['https://api.congress.gov/v3/bill/117/s/1234/actions?format=json'],
            }),
          ),
        }),
      ),
      committees: v.partial(
        v.object({
          count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          url: v.pipe(
            v.string(),
            v.metadata({
              examples: ['https://api.congress.gov/v3/bill/117/s/1234/committees?format=json'],
            }),
          ),
        }),
      ),
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [117] })),
      introducedDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2019-01-01'] }),
      ),
      latestAction: v.partial(
        v.object({
          actionDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2019-01-01'] }),
          ),
          text: v.string(),
        }),
      ),
      legislationUrl: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({ examples: ['https://www.congress.gov/bill/117th-congress/senate-bill/1234'] }),
      ),
      number: v.pipe(v.string(), v.metadata({ examples: [1234] })),
      originChamber: v.pipe(v.string(), v.metadata({ examples: ['Senate'] })),
      originChamberCode: v.pipe(v.string(), v.metadata({ examples: ['S'] })),
      policyArea: v.partial(
        v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['Health'] })) }),
      ),
      relatedBills: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: ['https://api.congress.gov/v3/bill/117/s/1234/relatedbills?format=json'],
        }),
      ),
      sponsors: v.array(SponsorSchema),
    }),
  ),
  v.metadata({ ref: 'BillDetail' }),
)

export type BillDetail = v.InferOutput<typeof BillDetailSchema>

export const ActionsSchema = v.pipe(
  v.partial(
    v.object({
      actionCode: v.pipe(v.string(), v.metadata({ examples: ['36000'] })),
      actionDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2019-01-01'] }),
      ),
      sourceSystem: v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['Library of Congress'] })),
        }),
      ),
      text: v.pipe(v.string(), v.metadata({ examples: ['Became Public Law No: 117-108.'] })),
      type: v.pipe(v.string(), v.metadata({ examples: ['BecameLaw'] })),
    }),
  ),
  v.metadata({ ref: 'Actions' }),
)

export type Actions = v.InferOutput<typeof ActionsSchema>

export const AmendmentsSchema = v.pipe(
  v.partial(
    v.object({
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [117] })),
      description: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'Pursuant to the provisions of H. Res. 912, the amendment in the nature of a substitute consisting of the text of Rules Committee Print 117-32 is considered as adopted.',
          ],
        }),
      ),
      latestAction: v.partial(
        v.object({
          actionDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2019-01-01'] }),
          ),
          text: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'On agreeing to the Maloney, Carolyn B. amendment (A002) Agreed to by voice vote. ',
              ],
            }),
          ),
        }),
      ),
      number: v.pipe(v.string(), v.metadata({ examples: ['173'] })),
      type: v.pipe(v.string(), v.metadata({ examples: ['HAMDT'] })),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2022-02-18T16:38:41Z'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: ['https://api.congress.gov/v3/amendment/117/hamdt/173?format=json'],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'Amendments' }),
)

export type Amendments = v.InferOutput<typeof AmendmentsSchema>

export const ActivitySchema = v.pipe(
  v.partial(
    v.object({
      date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2019-01-01'] }),
      ),
      name: v.pipe(v.string(), v.metadata({ examples: ['Reported By'] })),
    }),
  ),
  v.metadata({ ref: 'Activity' }),
)

export type Activity = v.InferOutput<typeof ActivitySchema>

export const CommitteeSchema = v.pipe(
  v.partial(
    v.object({
      activities: v.array(ActivitySchema),
      chamber: v.pipe(v.string(), v.metadata({ examples: ['House'] })),
      name: v.pipe(v.string(), v.metadata({ examples: ['House Committee on the Judiciary'] })),
      systemCode: v.pipe(v.string(), v.metadata({ examples: ['hsgo00'] })),
      type: v.pipe(v.string(), v.metadata({ examples: ['Standing'] })),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: ['https://api.congress.gov/v3/committee/house/hsgo00?format=json'],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'Committee' }),
)

export type Committee = v.InferOutput<typeof CommitteeSchema>

export const CoSponsorSchema = v.pipe(
  v.partial(
    v.object({
      bioguidId: v.pipe(v.string(), v.metadata({ examples: ['F000450'] })),
      district: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [5] })),
      firstName: v.pipe(v.string(), v.metadata({ examples: ['Virginia'] })),
      fullName: v.pipe(v.string(), v.metadata({ examples: ['Rep. Foxx, Virginia [R-NC-5]'] })),
      isOriginalCosponsor: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      lastName: v.pipe(v.string(), v.metadata({ examples: ['Foxx'] })),
      party: v.pipe(v.string(), v.metadata({ examples: ['R'] })),
      sponsorshipDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2021-05-11'] }),
      ),
      state: v.pipe(v.string(), v.metadata({ examples: ['NC'] })),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({ examples: ['https://api.congress.gov/v3/member/F000450?format=json'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'CoSponsor' }),
)

export type CoSponsor = v.InferOutput<typeof CoSponsorSchema>

export const RelationshipDetailsSchema = v.pipe(
  v.partial(
    v.object({
      identifiedBy: v.pipe(v.string(), v.metadata({ examples: ['CRS'] })),
      type: v.pipe(v.string(), v.metadata({ examples: ['Related Bill'] })),
    }),
  ),
  v.metadata({ ref: 'relationshipDetails' }),
)

export type RelationshipDetails = v.InferOutput<typeof RelationshipDetailsSchema>

export const RelatedBillsSchema = v.pipe(
  v.partial(
    v.object({
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [117] })),
      lastestAction: v.partial(
        v.object({
          actionDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2019-01-01'] }),
          ),
          text: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'On agreeing to the Maloney, Carolyn B. amendment (A002) Agreed to by voice vote. ',
              ],
            }),
          ),
        }),
      ),
      number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1720] })),
      relationshipDetails: v.array(RelationshipDetailsSchema),
    }),
  ),
  v.metadata({ ref: 'RelatedBills' }),
)

export type RelatedBills = v.InferOutput<typeof RelatedBillsSchema>

export const LegislativeSubjectsSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.metadata({ examples: ['Congressional oversight'] })),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2022-02-18T16:38:41Z'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'legislativeSubjects' }),
)

export type LegislativeSubjects = v.InferOutput<typeof LegislativeSubjectsSchema>

export const PolicyAreaSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.metadata({ examples: ['Government Operations and Politics'] })),
    }),
  ),
  v.metadata({ ref: 'policyArea' }),
)

export type PolicyArea = v.InferOutput<typeof PolicyAreaSchema>

export const SubjectsSchema = v.pipe(
  v.partial(
    v.object({
      legislativeSubjects: v.array(LegislativeSubjectsSchema),
      policyArea: PolicyAreaSchema,
    }),
  ),
  v.metadata({ ref: 'Subjects' }),
)

export type Subjects = v.InferOutput<typeof SubjectsSchema>

export const BillSummariesArraySchema = v.pipe(
  v.partial(
    v.object({
      actionDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2022-02-18T16:38:41Z'] }),
      ),
      actionDesc: v.pipe(v.string(), v.metadata({ examples: ['Passed Senate'] })),
      text: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            '<p><strong>COVID-19 Medical Production Act</strong></p> <p>This bill provides additional funding for FY2021 to acquire medical supplies, vaccines, and other equipment to combat COVID-19 (i.e., coronavirus disease 2019) using authorities under the Defense Production Act of 1950. That act confers on the President a broad set of authorities to influence domestic industry to provide essential materials and goods for the national defense.</p> <p>This funding is available through FY2025. Beginning in FY2023, it may be used to meet public health needs to address any pathogen determined by the President to have the potential to create a public health emergency.</p>',
          ],
        }),
      ),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2022-02-18T16:38:41Z'] }),
      ),
      versionCode: v.pipe(v.string(), v.metadata({ examples: ['173'] })),
    }),
  ),
  v.metadata({ ref: 'billSummariesArray' }),
)

export type BillSummariesArray = v.InferOutput<typeof BillSummariesArraySchema>

export const BillSummariesSchema = v.pipe(
  v.array(BillSummariesArraySchema),
  v.metadata({ ref: 'BillSummaries' }),
)

export type BillSummaries = v.InferOutput<typeof BillSummariesSchema>

export const FormatsSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(v.string(), v.metadata({ examples: ['Formatted Text'] })),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: ['https://www.congress.gov/117/bills/hr3076/BILLS-117hr3076enr.htm'],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'formats' }),
)

export type Formats = v.InferOutput<typeof FormatsSchema>

export const TextVersionsSchema = v.pipe(
  v.partial(
    v.object({
      date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2022-02-18T16:38:41Z'] }),
      ),
      formats: v.array(FormatsSchema),
      type: v.pipe(v.string(), v.metadata({ examples: ['Enrolled Bill'] })),
    }),
  ),
  v.metadata({ ref: 'textVersions' }),
)

export type TextVersions = v.InferOutput<typeof TextVersionsSchema>

export const TextSchema = v.pipe(v.array(TextVersionsSchema), v.metadata({ ref: 'Text' }))

export type Text = v.InferOutput<typeof TextSchema>

export const TitlesArraySchema = v.pipe(
  v.partial(
    v.object({
      title: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'A bill to amend the Health and Human Services Act of 1968 to provide for the establishment of a national health care system.',
          ],
        }),
      ),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2022-02-18T16:38:41Z'] }),
      ),
      titleType: v.pipe(v.string(), v.metadata({ examples: ['Display Title'] })),
      titleTypeCode: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [45] })),
      billTextVersionCode: v.pipe(v.string(), v.metadata({ examples: ['RH'] })),
      billTextVersionName: v.pipe(v.string(), v.metadata({ examples: ['Reported in House'] })),
    }),
  ),
  v.metadata({ ref: 'titlesArray' }),
)

export type TitlesArray = v.InferOutput<typeof TitlesArraySchema>

export const TitlesSchema = v.pipe(v.array(TitlesArraySchema), v.metadata({ ref: 'Titles' }))

export type Titles = v.InferOutput<typeof TitlesSchema>

export const AmendmentSchema = v.pipe(
  v.partial(
    v.object({
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [117] })),
      description: v.pipe(
        v.string(),
        v.metadata({
          examples: ['Amendment changes the effective date of the bill to the date of enactment.'],
        }),
      ),
      latestAction: v.partial(
        v.object({
          actionDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-08-08'] }),
          ),
          actionTime: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
              ),
            ),
            v.metadata({ examples: ['12:00:00'] }),
          ),
          text: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'Amendment SA 2137 agreed to in Senate by Yea-Nay Vote. 69 - 28. Record Vote Number: 312.',
              ],
            }),
          ),
        }),
      ),
      number: v.pipe(v.string(), v.metadata({ examples: ['2137'] })),
      purpose: v.pipe(v.string(), v.metadata({ examples: ['In the nature of a substitute.'] })),
      type: v.string(),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-08-08T12:00:00Z'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: ['https://api.congress.gov/v3/amendment/117/samdt/2137?format=json'],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'Amendment' }),
)

export type Amendment = v.InferOutput<typeof AmendmentSchema>

export const AmendedBillSchema = v.pipe(
  v.partial(
    v.object({
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [117] })),
      number: v.pipe(v.string(), v.metadata({ examples: ['5'] })),
      originChamber: v.pipe(v.string(), v.metadata({ examples: ['Senate'] })),
      originChamberCode: v.pipe(v.string(), v.metadata({ examples: ['S'] })),
      title: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'A concurrent resolution setting forth the congressional budget for the United States Government for fiscal year 2021 and setting forth the appropriate budgetary levels for fiscal years 2022 through 2030.',
          ],
        }),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['SCONRES'] })),
      updateDateIncludingText: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2025-04-07'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({ examples: ['https://api.congress.gov/v3/bill/117/sconres/5?format=json'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'amendedBill' }),
)

export type AmendedBill = v.InferOutput<typeof AmendedBillSchema>

export const TextVersionSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: ['https://api.congress.gov/v3/amendment/117/samdt/4/text?format=json'],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'textVersion' }),
)

export type TextVersion = v.InferOutput<typeof TextVersionSchema>

export const AmendmentNumberSchema = v.pipe(
  v.partial(
    v.object({
      actions: v.partial(
        v.object({
          count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.metadata({
              examples: ['https://api.congress.gov/v3/amendment/117/samdt/4/actions?format=json'],
            }),
          ),
        }),
      ),
      amendedBill: AmendedBillSchema,
      chamber: v.string(),
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [117] })),
      number: v.pipe(v.string(), v.metadata({ examples: ['2137'] })),
      sponsors: v.array(SponsorSchema),
      submittedDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-02-02T05:00:00Z'] }),
      ),
      textVersions: TextVersionSchema,
      type: v.string(),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-08-08T12:00:00Z'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'AmendmentNumber' }),
)

export type AmendmentNumber = v.InferOutput<typeof AmendmentNumberSchema>

export const RecordedVoteSchema = v.pipe(
  v.partial(
    v.object({
      chamber: v.pipe(v.string(), v.metadata({ examples: ['Senate'] })),
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [117] })),
      date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-08-08T12:00:00Z'] }),
      ),
      rollNumber: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [312] })),
      sessionNumber: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: [
            'https://www.senate.gov/legislative/LIS/roll_call_votes/vote1171/vote_117_1_00312.xml',
          ],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'recordedVote' }),
)

export type RecordedVote = v.InferOutput<typeof RecordedVoteSchema>

export const SourceSystemSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      name: v.pipe(v.string(), v.metadata({ examples: ['Senate'] })),
    }),
  ),
  v.metadata({ ref: 'sourceSystem' }),
)

export type SourceSystem = v.InferOutput<typeof SourceSystemSchema>

export const AmendmentActionsSchema = v.pipe(
  v.partial(
    v.object({
      actionDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2021-08-08'] }),
      ),
      recordedVotes: v.array(RecordedVoteSchema),
      sourceSystem: SourceSystemSchema,
      text: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'Amendment SA 2137 agreed to in Senate by Yea-Nay Vote. 69 - 28. Record Vote Number: 312.',
          ],
        }),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['Floor'] })),
    }),
  ),
  v.metadata({ ref: 'amendmentActions' }),
)

export type AmendmentActions = v.InferOutput<typeof AmendmentActionsSchema>

export const AmendmentActions2Schema = v.pipe(
  v.array(AmendmentActionsSchema),
  v.metadata({ ref: 'AmendmentActions' }),
)

export type AmendmentActions2 = v.InferOutput<typeof AmendmentActions2Schema>

export const AmendmentCosponsorsSchema = v.pipe(
  v.array(CoSponsorSchema),
  v.metadata({ ref: 'AmendmentCosponsors' }),
)

export type AmendmentCosponsors = v.InferOutput<typeof AmendmentCosponsorsSchema>

export const AmendmentAmendmentsSchema = v.pipe(
  v.array(AmendmentSchema),
  v.metadata({ ref: 'AmendmentAmendments' }),
)

export type AmendmentAmendments = v.InferOutput<typeof AmendmentAmendmentsSchema>

export const AmendmentTextSchema = v.pipe(
  v.array(TextVersionsSchema),
  v.metadata({ ref: 'AmendmentText' }),
)

export type AmendmentText = v.InferOutput<typeof AmendmentTextSchema>

export const SummaryBillSchema = v.pipe(
  v.partial(
    v.object({
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [117] })),
      number: v.pipe(v.string(), v.metadata({ examples: [1234] })),
      originChamber: v.pipe(v.string(), v.metadata({ examples: ['Senate'] })),
      originChamberCode: v.pipe(v.string(), v.metadata({ examples: ['S'] })),
      title: v.pipe(v.string(), v.metadata({ examples: ['Pay Our Capitol Police Act'] })),
      type: v.pipe(v.string(), v.metadata({ examples: ['HR'] })),
      updateDateIncludingText: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2021-08-08'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({ examples: ['https://api.congress.gov/v3/bill/117/hr/1234?format=json'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'summaryBill' }),
)

export type SummaryBill = v.InferOutput<typeof SummaryBillSchema>

export const SummariesArraySchema = v.pipe(
  v.partial(
    v.object({
      actionDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2022-02-18T16:38:41Z'] }),
      ),
      actionDesc: v.pipe(v.string(), v.metadata({ examples: ['Passed Senate'] })),
      bill: SummaryBillSchema,
      currentChamber: v.pipe(v.string(), v.metadata({ examples: ['Senate'] })),
      currentChamberCode: v.pipe(v.string(), v.metadata({ examples: ['S'] })),
      lastSummaryUpdateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2022-02-18T16:38:41Z'] }),
      ),
      text: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            '<p><strong>COVID-19 Medical Production Act</strong></p> <p>This bill provides additional funding for FY2021 to acquire medical supplies, vaccines, and other equipment to combat COVID-19 (i.e., coronavirus disease 2019) using authorities under the Defense Production Act of 1950. That act confers on the President a broad set of authorities to influence domestic industry to provide essential materials and goods for the national defense.</p> <p>This funding is available through FY2025. Beginning in FY2023, it may be used to meet public health needs to address any pathogen determined by the President to have the potential to create a public health emergency.</p>',
          ],
        }),
      ),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2022-02-18T16:38:41Z'] }),
      ),
      versionCode: v.pipe(v.string(), v.metadata({ examples: ['173'] })),
    }),
  ),
  v.metadata({ ref: 'summariesArray' }),
)

export type SummariesArray = v.InferOutput<typeof SummariesArraySchema>

export const SummariesSchema = v.pipe(
  v.array(SummariesArraySchema),
  v.metadata({ ref: 'Summaries' }),
)

export type Summaries = v.InferOutput<typeof SummariesSchema>

export const SessionsSchema = v.pipe(
  v.partial(
    v.object({
      chamber: v.pipe(v.string(), v.metadata({ examples: ['House of Representatives'] })),
      number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      startDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2019-01-01'] }),
      ),
      endDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2020-01-01'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'Sessions' }),
)

export type Sessions = v.InferOutput<typeof SessionsSchema>

export const CongressSchema = v.pipe(
  v.partial(
    v.object({
      endYear: v.pipe(v.string(), v.metadata({ examples: ['2022'] })),
      name: v.pipe(v.string(), v.metadata({ examples: ['117th Congress'] })),
      sessions: v.array(SessionsSchema),
      startYear: v.pipe(v.string(), v.metadata({ examples: ['2021'] })),
    }),
  ),
  v.metadata({ ref: 'Congress' }),
)

export type Congress = v.InferOutput<typeof CongressSchema>

export const CongressesSchema = v.pipe(v.array(CongressSchema), v.metadata({ ref: 'Congresses' }))

export type Congresses = v.InferOutput<typeof CongressesSchema>

export const MemberTermsSchema = v.pipe(
  v.partial(
    v.object({
      chamber: v.pipe(v.string(), v.metadata({ examples: ['House of Representatives'] })),
      startYear: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1991] })),
    }),
  ),
  v.metadata({ ref: 'memberTerms' }),
)

export type MemberTerms = v.InferOutput<typeof MemberTermsSchema>

export const MembersSchema = v.pipe(
  v.partial(
    v.object({
      bioguideId: v.pipe(v.string(), v.metadata({ examples: ['N000147'] })),
      depiction: v.partial(
        v.object({
          attribution: v.pipe(
            v.string(),
            v.metadata({ examples: ['Congressional Pictorial Directory'] }),
          ),
          imageUrl: v.pipe(
            v.pipe(v.string(), v.url()),
            v.metadata({
              examples: ['https://www.congress.gov/img/member/116_dg_dc_norton_eleanor_200.jpg'],
            }),
          ),
        }),
      ),
      name: v.pipe(v.string(), v.metadata({ examples: ['Norton, Eleanor Holmes'] })),
      partyName: v.pipe(v.string(), v.metadata({ examples: ['Democratic'] })),
      state: v.pipe(v.string(), v.metadata({ examples: ['District of Columbia'] })),
      terms: v.partial(v.object({ item: v.array(MemberTermsSchema) })),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2025-11-12T08:45:43Z'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({ examples: ['https://api.congress.gov/v3/member/N000147?format=json'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'Members' }),
)

export type Members = v.InferOutput<typeof MembersSchema>

export const LeadershipSchema = v.pipe(
  v.partial(
    v.object({
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [113] })),
      type: v.pipe(v.string(), v.metadata({ examples: ['President Pro Tempore'] })),
    }),
  ),
  v.metadata({ ref: 'leadership' }),
)

export type Leadership = v.InferOutput<typeof LeadershipSchema>

export const PartyHistorySchema = v.pipe(
  v.partial(
    v.object({
      partyAbbreviation: v.pipe(v.string(), v.metadata({ examples: ['D'] })),
      partyName: v.pipe(v.string(), v.metadata({ examples: ['Democrat'] })),
      startYear: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1975] })),
    }),
  ),
  v.metadata({ ref: 'partyHistory' }),
)

export type PartyHistory = v.InferOutput<typeof PartyHistorySchema>

export const MemberDetailTermsSchema = v.pipe(
  v.partial(
    v.object({
      chamber: v.pipe(v.string(), v.metadata({ examples: ['Senate'] })),
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [116] })),
      endYear: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2021] })),
      memberType: v.pipe(v.string(), v.metadata({ examples: ['Senator'] })),
      startYear: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2019] })),
      stateCode: v.pipe(v.string(), v.metadata({ examples: ['VT'] })),
      stateName: v.pipe(v.string(), v.metadata({ examples: ['Vermont'] })),
    }),
  ),
  v.metadata({ ref: 'memberDetailTerms' }),
)

export type MemberDetailTerms = v.InferOutput<typeof MemberDetailTermsSchema>

export const MemberSchema = v.pipe(
  v.partial(
    v.object({
      bioguideId: v.pipe(v.string(), v.metadata({ examples: ['L000174'] })),
      birthYear: v.pipe(v.string(), v.metadata({ examples: ['1940'] })),
      cosponsoredLegislation: v.partial(
        v.object({
          count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          url: v.pipe(
            v.string(),
            v.metadata({
              examples: ['https://api.congress.gov/v3/member/L000174/cosponsored-legislation"'],
            }),
          ),
        }),
      ),
      depiction: v.partial(
        v.object({
          attribution: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                '<a href="\\&quot;https://www.senate.gov/artandhistory/history/common/generic/Photo_Collection_of_the_Senate_Historical_Office.htm\\&quot;">Courtesy U.S. Senate Historical Office</a>',
              ],
            }),
          ),
          imageUrl: v.pipe(
            v.pipe(v.string(), v.url()),
            v.metadata({ examples: ['https://www.congress.gov/img/member/l000174_200.jpg'] }),
          ),
        }),
      ),
      directOrderName: v.pipe(v.string(), v.metadata({ examples: ['Patrick J. Leahy'] })),
      firstName: v.pipe(v.string(), v.metadata({ examples: ['Patrick'] })),
      honorificName: v.pipe(v.string(), v.metadata({ examples: ['Mr.'] })),
      invertedOrderName: v.pipe(v.string(), v.metadata({ examples: ['Leahy, Patrick J.'] })),
      lastname: v.pipe(v.string(), v.metadata({ examples: ['Leahy'] })),
      leadership: v.array(LeadershipSchema),
      partyHistory: v.array(PartyHistorySchema),
      sponsoredLegislation: v.partial(
        v.object({
          count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1768] })),
          url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.metadata({
              examples: ['https://api.congress.gov/v3/member/L000174/sponsored-legislation'],
            }),
          ),
        }),
      ),
      state: v.pipe(v.string(), v.metadata({ examples: ['Vermont'] })),
      terms: v.array(MemberDetailTermsSchema),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2022-11-07T13:42:19Z'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'Member' }),
)

export type Member = v.InferOutput<typeof MemberSchema>

export const LatestActionSchema = v.pipe(
  v.partial(
    v.object({
      actionDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2022-06-16'] }),
      ),
      text: v.pipe(
        v.string(),
        v.metadata({ examples: ['Read twice and referred to the Committee on the Judiciary.'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'latestAction' }),
)

export type LatestAction = v.InferOutput<typeof LatestActionSchema>

export const SponsoredLegislationSchema = v.pipe(
  v.partial(
    v.object({
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [117] })),
      introducedDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2022-06-16'] }),
      ),
      latestAction: LatestActionSchema,
      number: v.pipe(v.string(), v.metadata({ examples: ['4417'] })),
      policyArea: PolicyAreaSchema,
      title: v.pipe(
        v.string(),
        v.metadata({ examples: ['Patent Trial and Appeal Board Reform Act of 2022'] }),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['S'] })),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({ examples: ['https://api.congress.gov/v3/bill/117/s/4417?format=json'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'sponsoredLegislation' }),
)

export type SponsoredLegislation = v.InferOutput<typeof SponsoredLegislationSchema>

export const MemberSponsoredLegislationSchema = v.pipe(
  v.array(SponsoredLegislationSchema),
  v.metadata({ ref: 'MemberSponsoredLegislation' }),
)

export type MemberSponsoredLegislation = v.InferOutput<typeof MemberSponsoredLegislationSchema>

export const HouseVoteSchema = v.pipe(
  v.partial(
    v.object({
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [119] })),
      identifier: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1191202517] })),
      legislationNumber: v.pipe(v.string(), v.metadata({ examples: ['30'] })),
      legislationType: v.pipe(v.string(), v.metadata({ examples: ['HR'] })),
      legislationUrl: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({ examples: ['https://congress.gov/bill/119/house-bill/30'] }),
      ),
      result: v.pipe(v.string(), v.metadata({ examples: ['Passed'] })),
      rollCallNumber: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [17] })),
      sessionNumber: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      sourceDataURL: v.pipe(
        v.string(),
        v.metadata({ examples: ['https://clerk.house.gov/evs/2025/roll017.xml'] }),
      ),
      startDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2025-01-16T11:00:00-05:00'] }),
      ),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2025-04-18T08:44:47-04:00'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({ examples: ['https://api.congress.gov/v3/house-vote/119/1/17'] }),
      ),
      voteType: v.pipe(v.string(), v.metadata({ examples: ['Yea-and-Nay'] })),
    }),
  ),
  v.metadata({ ref: 'HouseVote' }),
)

export type HouseVote = v.InferOutput<typeof HouseVoteSchema>

export const HouseVoteNumberBaseSchema = v.pipe(
  v.partial(
    v.object({
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [119] })),
      identifier: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1191202517] })),
      legislationNumber: v.pipe(v.string(), v.metadata({ examples: ['30'] })),
      legislationType: v.pipe(v.string(), v.metadata({ examples: ['HR'] })),
      legislationUrl: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({ examples: ['https://congress.gov/bill/119/house-bill/30'] }),
      ),
      result: v.pipe(v.string(), v.metadata({ examples: ['Passed'] })),
      rollCallNumber: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [17] })),
      sessionNumber: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      sourceDataURL: v.pipe(
        v.string(),
        v.metadata({ examples: ['https://clerk.house.gov/evs/2025/roll017.xml'] }),
      ),
      startDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2025-01-16T11:00:00-05:00'] }),
      ),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2025-04-18T08:44:47-04:00'] }),
      ),
      voteType: v.pipe(v.string(), v.metadata({ examples: ['Yea-and-Nay'] })),
    }),
  ),
  v.metadata({ ref: 'HouseVoteNumberBase' }),
)

export type HouseVoteNumberBase = v.InferOutput<typeof HouseVoteNumberBaseSchema>

export const PartySchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.metadata({ examples: ['Republican'] })),
      type: v.pipe(v.string(), v.metadata({ examples: ['R'] })),
    }),
  ),
  v.metadata({ ref: 'party' }),
)

export type Party = v.InferOutput<typeof PartySchema>

export const VotePartySchema = v.pipe(
  v.partial(
    v.object({
      nayTotal: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      notVotingTotal: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [6] })),
      presentTotal: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      voteParty: v.pipe(v.string(), v.metadata({ examples: ['R'] })),
      yeaTotal: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [213] })),
      party: PartySchema,
    }),
  ),
  v.metadata({ ref: 'voteParty' }),
)

export type VoteParty = v.InferOutput<typeof VotePartySchema>

export const HouseVoteResultsSchema = v.pipe(
  v.partial(
    v.object({
      bioguideID: v.pipe(v.string(), v.metadata({ examples: ['A000055'] })),
      firstName: v.pipe(v.string(), v.metadata({ examples: ['Robert'] })),
      lastName: v.pipe(v.string(), v.metadata({ examples: ['Aderholt'] })),
      voteCast: v.pipe(v.string(), v.metadata({ examples: ['Yea'] })),
      voteParty: v.pipe(v.string(), v.metadata({ examples: ['R'] })),
      voteState: v.pipe(v.string(), v.metadata({ examples: ['AL'] })),
    }),
  ),
  v.metadata({ ref: 'houseVoteResults' }),
)

export type HouseVoteResults = v.InferOutput<typeof HouseVoteResultsSchema>

export const HouseVoteNumberSchema = v.pipe(
  v.intersect([
    HouseVoteNumberBaseSchema,
    v.partial(
      v.object({
        votePartyTotal: v.array(VotePartySchema),
        voteQuestion: v.pipe(v.string(), v.metadata({ examples: ['On Passage'] })),
      }),
    ),
  ]),
  v.metadata({ ref: 'HouseVoteNumber' }),
)

export type HouseVoteNumber = v.InferOutput<typeof HouseVoteNumberSchema>

export const HouseVoteMembersSchema = v.pipe(
  v.intersect([
    HouseVoteNumberBaseSchema,
    v.partial(
      v.object({
        results: v.array(HouseVoteResultsSchema),
        voteQuestion: v.pipe(v.string(), v.metadata({ examples: ['On Passage'] })),
      }),
    ),
  ]),
  v.metadata({ ref: 'HouseVoteMembers' }),
)

export type HouseVoteMembers = v.InferOutput<typeof HouseVoteMembersSchema>

export const SubcommitteesSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.metadata({ examples: ['Investigations and Oversight Subcommittee'] }),
      ),
      systemCode: v.pipe(v.string(), v.metadata({ examples: ['hspw01'] })),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: ['https://api.congress.gov/v3/committee/house/hspw01?format=json'],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'subcommittees' }),
)

export type Subcommittees = v.InferOutput<typeof SubcommitteesSchema>

export const ParentcommitteeSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.metadata({ examples: ['Judiciary Committee'] })),
      systemCode: v.pipe(v.string(), v.metadata({ examples: ['hsju00'] })),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: ['https://api.congress.gov/v3/committee/house/hsju00?format=json'],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'parentcommittee' }),
)

export type Parentcommittee = v.InferOutput<typeof ParentcommitteeSchema>

export const CommitteesSchema = v.pipe(
  v.partial(
    v.object({
      chamber: v.pipe(v.string(), v.metadata({ examples: ['House'] })),
      committeeTypeCode: v.pipe(v.string(), v.metadata({ examples: ['Standing'] })),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2020-02-04T00:07:37Z'] }),
      ),
      name: v.pipe(
        v.string(),
        v.metadata({ examples: ['Transportation and Infrastructure Committee'] }),
      ),
      parent: ParentcommitteeSchema,
      subcommittees: v.array(SubcommitteesSchema),
      systemCode: v.pipe(v.string(), v.metadata({ examples: ['hspw00'] })),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: ['https://api.congress.gov/v3/committee/house/hspw00?format=json'],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'Committees' }),
)

export type Committees = v.InferOutput<typeof CommitteesSchema>

export const CommitteeHistorySchema = v.pipe(
  v.partial(
    v.object({
      libraryOfCongressName: v.pipe(
        v.string(),
        v.metadata({ examples: ['Transportation and Infrastructure'] }),
      ),
      officialName: v.pipe(
        v.string(),
        v.metadata({ examples: ['Committee on Transportation and Infrastructure'] }),
      ),
      startDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['1995-01-04T05:00:00Z'] }),
      ),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2020-02-04T00:07:37Z'] }),
      ),
      endDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2020-03-04T05:00:00Z'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'committeeHistory' }),
)

export type CommitteeHistory = v.InferOutput<typeof CommitteeHistorySchema>

export const CommitteeDetailSchema = v.pipe(
  v.partial(
    v.object({
      bills: v.partial(
        v.object({
          count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [25384] })),
          url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.metadata({
              examples: ['https://api.congress.gov/v3/committee/house/hspw00/bills?format=json'],
            }),
          ),
        }),
      ),
      communications: v.partial(
        v.object({
          count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [25384] })),
          url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.metadata({
              examples: [
                'https://api.congress.gov/v3/committee/house/hspw00/house-communication?format=json',
              ],
            }),
          ),
        }),
      ),
      history: v.array(CommitteeHistorySchema),
      isCurrent: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      reports: v.partial(
        v.object({
          count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [25384] })),
          url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.metadata({
              examples: ['https://api.congress.gov/v3/committee/house/hspw00/reports?format=json'],
            }),
          ),
        }),
      ),
      subcommittees: v.array(SubcommitteesSchema),
      systemCode: v.pipe(v.string(), v.metadata({ examples: ['hspw00'] })),
      type: v.pipe(v.string(), v.metadata({ examples: ['Standing'] })),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2020-02-04T00:07:37Z'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'CommitteeDetail' }),
)

export type CommitteeDetail = v.InferOutput<typeof CommitteeDetailSchema>

export const CommitteeBillSchema = v.pipe(
  v.partial(
    v.object({
      actionDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2022-02-18T16:38:41Z'] }),
      ),
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [117] })),
      number: v.pipe(v.string(), v.metadata({ examples: ['117'] })),
      relationshipType: v.pipe(v.string(), v.metadata({ examples: ['Referred to'] })),
      type: v.pipe(v.string(), v.metadata({ examples: ['HCONRES'] })),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2022-02-18T16:38:41Z'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({ examples: ['https://api.congress.gov/v3/bill/112/hconres/117?format=json'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'committeeBill' }),
)

export type CommitteeBill = v.InferOutput<typeof CommitteeBillSchema>

export const CommitteeReportsSchema = v.pipe(
  v.partial(
    v.object({
      chamber: v.pipe(v.string(), v.metadata({ examples: ['House'] })),
      citation: v.pipe(v.string(), v.metadata({ examples: ['H. Rept. 109-570'] })),
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [117] })),
      number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [570] })),
      part: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      type: v.pipe(v.string(), v.metadata({ examples: ['HRPT'] })),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2022-02-18T16:38:41Z'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({ examples: ['https://api.congress.gov/v3/bill/117hr570?format=json'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'committeeReports' }),
)

export type CommitteeReports = v.InferOutput<typeof CommitteeReportsSchema>

export const CommitteeBillsSchema = v.pipe(
  v.partial(
    v.object({
      bills: v.array(CommitteeBillSchema),
      count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [27251] })),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: ['https://api.congress.gov/v3/committee/house/hspw00/bills?format=json'],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'CommitteeBills' }),
)

export type CommitteeBills = v.InferOutput<typeof CommitteeBillsSchema>

export const CommitteeReports2Schema = v.pipe(
  v.array(CommitteeReportsSchema),
  v.metadata({ ref: 'CommitteeReports' }),
)

export type CommitteeReports2 = v.InferOutput<typeof CommitteeReports2Schema>

export const AssociatedBillSchema = v.pipe(
  v.partial(
    v.object({
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [116] })),
      number: v.pipe(v.string(), v.metadata({ examples: ['6395'] })),
      type: v.pipe(v.string(), v.metadata({ examples: ['HR'] })),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({ examples: ['https://api.congress.gov/v3/bill/116/hr/6395?format=json'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'associatedBill' }),
)

export type AssociatedBill = v.InferOutput<typeof AssociatedBillSchema>

export const AssociatedNominationSchema = v.pipe(
  v.partial(
    v.object({
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [116] })),
      number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [614] })),
      part: v.pipe(v.string(), v.metadata({ examples: ['00'] })),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({ examples: ['https://api.congress.gov/v3/nomination/116/614?format=json'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'associatedNomination' }),
)

export type AssociatedNomination = v.InferOutput<typeof AssociatedNominationSchema>

export const AssociatedTreatySchema = v.pipe(
  v.partial(
    v.object({
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [112] })),
      number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [8] })),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({ examples: ['https://api.congress.gov/v3/treaty/112/8?format=json'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'associatedTreaty' }),
)

export type AssociatedTreaty = v.InferOutput<typeof AssociatedTreatySchema>

export const AssociatedHearingTranscriptSchema = v.pipe(
  v.partial(
    v.object({
      jacketNumber: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [52640] })),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: ['https://api.congress.gov/v3/hearing/118/house/52640?format=json'],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'associatedHearingTranscript' }),
)

export type AssociatedHearingTranscript = v.InferOutput<typeof AssociatedHearingTranscriptSchema>

export const CommitteeReportsNumberSchema = v.pipe(
  v.array(
    v.intersect([
      CommitteeReportsSchema,
      v.partial(
        v.object({
          associatedBill: v.array(AssociatedBillSchema),
          isConferenceReport: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          issueDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2020-12-03T05:00:00Z'] }),
          ),
          reportType: v.pipe(v.string(), v.metadata({ examples: ['H.Rept.'] })),
          sessionNumber: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
          text: v.partial(
            v.object({
              count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
              url: v.pipe(
                v.pipe(v.string(), v.url()),
                v.metadata({
                  examples: [
                    'https://api.congress.gov/v3/committee-report/116/hrpt/617/text?format=json',
                  ],
                }),
              ),
            }),
          ),
          title: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'WILLIAM M. (MAC) THORNBERRY NATIONAL DEFENSE AUTHORIZATION ACT FOR FISCAL YEAR 2021',
              ],
            }),
          ),
        }),
      ),
    ]),
  ),
  v.metadata({ ref: 'CommitteeReportsNumber' }),
)

export type CommitteeReportsNumber = v.InferOutput<typeof CommitteeReportsNumberSchema>

export const CommitteereportsformatsSchema = v.pipe(
  v.partial(
    v.object({
      isErrata: v.pipe(v.string(), v.metadata({ examples: ['N'] })),
      type: v.pipe(v.string(), v.metadata({ examples: ['Formatted Text'] })),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: ['https://www.congress.gov/116/crpt/hrpt617/generated/CRPT-116hrpt617.htm'],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'committeereportsformats' }),
)

export type Committeereportsformats = v.InferOutput<typeof CommitteereportsformatsSchema>

export const CommitteeReportsTextSchema = v.pipe(
  v.array(CommitteereportsformatsSchema),
  v.metadata({ ref: 'CommitteeReportsText' }),
)

export type CommitteeReportsText = v.InferOutput<typeof CommitteeReportsTextSchema>

export const NominationTypeSchema = v.pipe(
  v.partial(
    v.object({
      isCivilian: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      isMilitary: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    }),
  ),
  v.metadata({ ref: 'nominationType' }),
)

export type NominationType = v.InferOutput<typeof NominationTypeSchema>

export const CommitteeNominationsSchema = v.pipe(
  v.partial(
    v.object({
      citation: v.pipe(v.string(), v.metadata({ examples: ['PN2477'] })),
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [117] })),
      description: v.pipe(
        v.string(),
        v.metadata({ examples: ['Nomination of xyz for the 117th Congress'] }),
      ),
      latestAction: LatestActionSchema,
      nominationType: NominationTypeSchema,
      number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2477] })),
      partNumber: v.pipe(v.string(), v.metadata({ examples: ['00'] })),
      receivedDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2022-08-03'] }),
      ),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2022-09-30T04:40:14Z'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({ examples: ['https://api.congress.gov/v3/nomination/117/2477?format=json'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'committeeNominations' }),
)

export type CommitteeNominations = v.InferOutput<typeof CommitteeNominationsSchema>

export const CommitteeNominations2Schema = v.pipe(
  v.array(CommitteeNominationsSchema),
  v.metadata({ ref: 'CommitteeNominations' }),
)

export type CommitteeNominations2 = v.InferOutput<typeof CommitteeNominations2Schema>

export const CommitteeCommunicationSchema = v.pipe(
  v.partial(
    v.object({
      communicationType: v.partial(
        v.object({
          code: v.pipe(v.string(), v.metadata({ examples: ['EC'] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['Executive Communication'] })),
        }),
      ),
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [114] })),
      number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3262] })),
      referralDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2015-10-27'] }),
      ),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2018-02-02'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'CommitteeCommunication' }),
)

export type CommitteeCommunication = v.InferOutput<typeof CommitteeCommunicationSchema>

export const CommitteeHouseCommunicationSchema = v.pipe(
  v.intersect([
    CommitteeCommunicationSchema,
    v.partial(
      v.object({
        chamber: v.pipe(v.string(), v.metadata({ examples: ['House'] })),
        url: v.pipe(
          v.pipe(v.string(), v.url()),
          v.metadata({
            examples: ['https://api.congress.gov/v3/house-communication/114/ec/3262?format=json'],
          }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'CommitteeHouseCommunication' }),
)

export type CommitteeHouseCommunication = v.InferOutput<typeof CommitteeHouseCommunicationSchema>

export const CommitteeSenateCommunicationSchema = v.pipe(
  v.intersect([
    CommitteeCommunicationSchema,
    v.partial(
      v.object({
        chamber: v.pipe(v.string(), v.metadata({ examples: ['Senate'] })),
        url: v.pipe(
          v.pipe(v.string(), v.url()),
          v.metadata({
            examples: ['https://api.congress.gov/v3/senate-communication/114/ec/7402?format=json'],
          }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'CommitteeSenateCommunication' }),
)

export type CommitteeSenateCommunication = v.InferOutput<typeof CommitteeSenateCommunicationSchema>

export const CommitteePrintsSchema = v.pipe(
  v.partial(
    v.object({
      chamber: v.pipe(v.string(), v.metadata({ examples: ['House'] })),
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [117] })),
      jacketNumber: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [48144] })),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2022-08-01T21:19:33Z'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: ['https://api.congress.gov/v3/committee-print/117/house/48144?format=json'],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'committeePrints' }),
)

export type CommitteePrints = v.InferOutput<typeof CommitteePrintsSchema>

export const CommitteePrintCommitteesSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.metadata({ examples: ['Rules Committee'] })),
      systemCode: v.pipe(v.string(), v.metadata({ examples: ['hsru00'] })),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: ['https://api.congress.gov/v3/committee/house/hsru00?format=json'],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'committeePrintCommittees' }),
)

export type CommitteePrintCommittees = v.InferOutput<typeof CommitteePrintCommitteesSchema>

export const CommitteePrintSchema = v.pipe(
  v.array(CommitteePrintsSchema),
  v.metadata({ ref: 'CommitteePrint' }),
)

export type CommitteePrint = v.InferOutput<typeof CommitteePrintSchema>

export const CommitteePrintDetailSchema = v.pipe(
  v.partial(
    v.object({
      associatedBills: v.array(AssociatedBillSchema),
      chamber: v.pipe(v.string(), v.metadata({ examples: ['House'] })),
      citation: v.pipe(v.string(), v.metadata({ examples: ['117-62'] })),
      committees: v.array(CommitteePrintCommitteesSchema),
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [117] })),
      jacketNumber: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [48144] })),
      text: v.partial(
        v.object({
          count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [4] })),
          url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.metadata({
              examples: [
                'https://api.congress.gov/v3/committee-print/117/house/48144/text?format=json',
              ],
            }),
          ),
        }),
      ),
      number: v.pipe(v.string(), v.metadata({ examples: ['62'] })),
      title: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'RULES COMMITTEE PRINT 117-62 TEXT OF H.R. 5768, VIOLENT INCIDENT CLEAR- ANCE AND TECHNOLOGICAL INVESTIGATIVE METHODS ACT OF 2022',
          ],
        }),
      ),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2022-08-01T21:19:33Z'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'CommitteePrintDetail' }),
)

export type CommitteePrintDetail = v.InferOutput<typeof CommitteePrintDetailSchema>

export const CommitteePrintTextSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(v.string(), v.metadata({ examples: ['Formatted Text'] })),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: ['https://www.congress.gov/117/cprt/HPRT48144/CPRT-117HPRT48144.htm'],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'committeePrintText' }),
)

export type CommitteePrintText = v.InferOutput<typeof CommitteePrintTextSchema>

export const CommitteePrintDetailTextSchema = v.pipe(
  v.array(CommitteePrintTextSchema),
  v.metadata({ ref: 'CommitteePrintDetailText' }),
)

export type CommitteePrintDetailText = v.InferOutput<typeof CommitteePrintDetailTextSchema>

export const CommitteeMeetingsSchema = v.pipe(
  v.partial(
    v.object({
      chamber: v.pipe(v.string(), v.metadata({ examples: ['House'] })),
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [117] })),
      eventid: v.pipe(v.string(), v.metadata({ examples: ['115522'] })),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2022-08-01T21:19:33Z'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: ['https://api.congress.gov/v3/committee-meeting/118/house/115522?format=json'],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'committeeMeetings' }),
)

export type CommitteeMeetings = v.InferOutput<typeof CommitteeMeetingsSchema>

export const CommitteeMeetingSchema = v.pipe(
  v.array(CommitteeMeetingsSchema),
  v.metadata({ ref: 'CommitteeMeeting' }),
)

export type CommitteeMeeting = v.InferOutput<typeof CommitteeMeetingSchema>

export const MeetingdocumentSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.metadata({ examples: [''] })),
      documentType: v.pipe(v.string(), v.metadata({ examples: ['Support Document '] })),
      format: v.pipe(v.string(), v.metadata({ examples: ['PDF'] })),
      name: v.pipe(v.string(), v.metadata({ examples: ['Hearing Notice'] })),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: [
            'https://www.congress.gov/118/meeting/house/115538/documents/HHRG-118-II24-20230324-SD001.pdf',
          ],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'meetingdocument' }),
)

export type Meetingdocument = v.InferOutput<typeof MeetingdocumentSchema>

export const RelatedItemSchema = v.pipe(
  v.partial(
    v.object({
      bills: v.array(AssociatedBillSchema),
      nominations: v.array(AssociatedNominationSchema),
      treaties: v.array(AssociatedTreatySchema),
    }),
  ),
  v.metadata({ ref: 'relatedItem' }),
)

export type RelatedItem = v.InferOutput<typeof RelatedItemSchema>

export const VideoSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'Legislative Hearing on H.R. 1246 and H.R. 1532 | Indian and Insular Affairs Subcommittee',
          ],
        }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: ['https://www.congress.gov/event/118th-Congress/house-event/115538'],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'video' }),
)

export type Video = v.InferOutput<typeof VideoSchema>

export const WitnessDocumentSchema = v.pipe(
  v.partial(
    v.object({
      documentType: v.pipe(v.string(), v.metadata({ examples: ['Witness Statement'] })),
      format: v.pipe(v.string(), v.metadata({ examples: ['PDF'] })),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: [
            'https://www.congress.gov/118/meeting/house/115538/witnesses/HHRG-118-II24-Wstate-NewlandB-20230324.pdf',
          ],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'witnessDocument' }),
)

export type WitnessDocument = v.InferOutput<typeof WitnessDocumentSchema>

export const WitnessSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.metadata({ examples: ['The Honorable John Williams'] })),
      organization: v.pipe(v.string(), v.metadata({ examples: ['United Auburn Rancheria'] })),
      position: v.pipe(v.string(), v.metadata({ examples: ['Vice Chairman'] })),
    }),
  ),
  v.metadata({ ref: 'witness' }),
)

export type Witness = v.InferOutput<typeof WitnessSchema>

export const CommitteeMeetingDetailSchema = v.pipe(
  v.partial(
    v.object({
      chamber: v.pipe(v.string(), v.metadata({ examples: ['House'] })),
      committees: v.array(SubcommitteesSchema),
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [117] })),
      date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2022-08-01T04:44:57Z'] }),
      ),
      eventid: v.pipe(v.string(), v.metadata({ examples: ['115538'] })),
      hearingTranscript: v.array(AssociatedHearingTranscriptSchema),
      location: v.partial(
        v.object({
          building: v.pipe(
            v.string(),
            v.metadata({ examples: ['Longworth House Office Building'] }),
          ),
          room: v.pipe(v.string(), v.metadata({ examples: ['1234'] })),
        }),
      ),
      meetingDocuments: v.array(MeetingdocumentSchema),
      meetingStatus: v.pipe(
        v.picklist(['Canceled', 'Draft', 'Postponed', 'Rescheduled', 'Scheduled']),
        v.metadata({ examples: ['Scheduled'] }),
      ),
      relatedItems: v.array(RelatedItemSchema),
      title: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'Legislative hearing on: •\tH.R. 1246 (Rep. Hageman), To authorize leases of up to 99 years for land held in trust for federally recognized Indian tribes; and\r\n•\tH.R. 1532 (Rep. Hageman), To authorize any Indian Tribe to lease, sell, convey, warrant, or otherwise transfer real property to which that Indian Tribe holds fee title without the consent of the Federal Government, and for other purposes.',
          ],
        }),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['Hearing'] })),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2022-08-01T04:44:57Z'] }),
      ),
      videos: v.array(VideoSchema),
      witnessDocuments: v.array(WitnessDocumentSchema),
      witnesses: v.array(WitnessSchema),
    }),
  ),
  v.metadata({ ref: 'CommitteeMeetingDetail' }),
)

export type CommitteeMeetingDetail = v.InferOutput<typeof CommitteeMeetingDetailSchema>

export const HearingSchema = v.pipe(
  v.partial(
    v.object({
      chamber: v.pipe(v.string(), v.metadata({ examples: ['House'] })),
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [117] })),
      jacketNumber: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [48144] })),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2022-08-01T21:19:33Z'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: ['https://api.congress.gov/v3/hearing/117/house/41365?format=json'],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'hearing' }),
)

export type Hearing = v.InferOutput<typeof HearingSchema>

export const HearingsSchema = v.pipe(v.array(HearingSchema), v.metadata({ ref: 'Hearings' }))

export type Hearings = v.InferOutput<typeof HearingsSchema>

export const AssociatedMeetingSchema = v.pipe(
  v.partial(
    v.object({
      eventId: v.pipe(v.string(), v.metadata({ examples: ['115266'] })),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: ['https://api.congress.gov/v3/committee-meeting/117/house/115266?format=json'],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'associatedMeeting' }),
)

export type AssociatedMeeting = v.InferOutput<typeof AssociatedMeetingSchema>

export const HearingDetailSchema = v.pipe(
  v.partial(
    v.object({
      associatedMeeting: AssociatedMeetingSchema,
      chamber: v.pipe(v.string(), v.metadata({ examples: ['House'] })),
      citation: v.pipe(v.string(), v.metadata({ examples: ['H.Hrg.118'] })),
      committees: v.array(SubcommitteesSchema),
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [118] })),
      dates: v.array(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ examples: ['2022-08-01'] }),
        ),
      ),
      formats: v.array(FormatsSchema),
      jacketNumber: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [50896] })),
      libraryOfCongressidentifier: v.pipe(v.string(), v.metadata({ examples: ['LC70380'] })),
      title: v.pipe(
        v.string(),
        v.metadata({
          examples: ['FEDERAL PANDEMIC SPENDING: A PRESCRIPTION FOR WASTE, FRAUD AND ABUSE'],
        }),
      ),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2025-11-04T03:21:12Z'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'HearingDetail' }),
)

export type HearingDetail = v.InferOutput<typeof HearingDetailSchema>

export const IssuesSchema = v.pipe(
  v.partial(
    v.object({
      Congress: v.pipe(v.string(), v.metadata({ examples: ['117'] })),
      Id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [26958] })),
      Issue: v.pipe(v.string(), v.metadata({ examples: ['109'] })),
      Links: v.partial(
        v.object({
          Digest: v.partial(
            v.object({
              Label: v.pipe(v.string(), v.metadata({ examples: ['Daily Digest'] })),
              Ordinal: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
              PDF: v.array(
                v.partial(
                  v.object({
                    Part: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
                    Url: v.pipe(
                      v.pipe(v.string(), v.url()),
                      v.metadata({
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
          FullRecord: v.partial(
            v.object({
              Label: v.pipe(v.string(), v.metadata({ examples: ['Entire Issue'] })),
              Ordinal: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [5] })),
              PDF: v.array(
                v.partial(
                  v.object({
                    Part: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
                    Url: v.pipe(
                      v.pipe(v.string(), v.url()),
                      v.metadata({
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
          House: v.partial(
            v.object({
              Label: v.pipe(v.string(), v.metadata({ examples: ['House Section'] })),
              Ordinal: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
              PDF: v.array(
                v.partial(
                  v.object({
                    Part: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
                    Url: v.pipe(
                      v.pipe(v.string(), v.url()),
                      v.metadata({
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
          Remarks: v.partial(
            v.object({
              Label: v.pipe(
                v.string(),
                v.metadata({ examples: ['Extensions of Remarks Section'] }),
              ),
              Ordinal: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [4] })),
              PDF: v.array(
                v.partial(
                  v.object({
                    Part: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
                    Url: v.pipe(
                      v.pipe(v.string(), v.url()),
                      v.metadata({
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
          Senate: v.partial(
            v.object({
              Label: v.pipe(v.string(), v.metadata({ examples: ['Senate Section'] })),
              Ordinal: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
              PDF: v.array(
                v.partial(
                  v.object({
                    Part: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
                    Url: v.pipe(
                      v.pipe(v.string(), v.url()),
                      v.metadata({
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
      PublishDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2022-02-18'] }),
      ),
      Session: v.pipe(v.string(), v.metadata({ examples: ['2'] })),
      Volume: v.pipe(v.string(), v.metadata({ examples: ['168'] })),
    }),
  ),
  v.metadata({ ref: 'issues' }),
)

export type Issues = v.InferOutput<typeof IssuesSchema>

export const CongressionalRecordSchema = v.pipe(
  v.partial(
    v.object({
      IndexStart: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      Issues: v.array(IssuesSchema),
    }),
  ),
  v.metadata({ ref: 'CongressionalRecord' }),
)

export type CongressionalRecord = v.InferOutput<typeof CongressionalRecordSchema>

export const DailyCongressionalRecordSchema = v.pipe(
  v.partial(
    v.object({
      congress: v.pipe(v.string(), v.metadata({ examples: ['118'] })),
      issueDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-07-11T04:00:00Z'] }),
      ),
      issueNumber: v.pipe(v.string(), v.metadata({ examples: ['118'] })),
      sessionNumber: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-07-12T11:30:30Z'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: ['https://api.congress.gov/v3/daily-congressional-record/169/118?format=json'],
        }),
      ),
      volumeNumber: v.pipe(v.string(), v.metadata({ examples: ['169'] })),
    }),
  ),
  v.metadata({ ref: 'dailyCongressionalRecord' }),
)

export type DailyCongressionalRecord = v.InferOutput<typeof DailyCongressionalRecordSchema>

export const DailyCongressionalRecord2Schema = v.pipe(
  v.array(DailyCongressionalRecordSchema),
  v.metadata({ ref: 'DailyCongressionalRecord' }),
)

export type DailyCongressionalRecord2 = v.InferOutput<typeof DailyCongressionalRecord2Schema>

export const FullIssueSchema = v.pipe(
  v.partial(
    v.object({
      articles: v.partial(
        v.object({
          count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [315] })),
          url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.metadata({
              examples: [
                'https://api.congress.gov/v3/daily-congressional-record/171/1/articles?format=json',
              ],
            }),
          ),
        }),
      ),
      entireIssue: v.array(
        v.partial(
          v.object({
            part: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
            type: v.pipe(v.string(), v.metadata({ examples: ['PDF'] })),
            url: v.pipe(
              v.pipe(v.string(), v.url()),
              v.metadata({
                examples: [
                  'https://www.congress.gov/119/crec/2025/01/03/171/1/CREC-2025-01-03-v171.pdf',
                ],
              }),
            ),
          }),
        ),
      ),
      sections: v.array(
        v.partial(
          v.object({
            endPage: v.pipe(v.string(), v.metadata({ examples: ['D12'] })),
            name: v.pipe(v.string(), v.metadata({ examples: ['Daily Digest'] })),
            startPage: v.pipe(v.string(), v.metadata({ examples: ['D1'] })),
            text: v.array(
              v.partial(
                v.object({
                  type: v.pipe(v.string(), v.metadata({ examples: ['Formatted Text'] })),
                  url: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.metadata({
                      examples: ['https://www.congress.gov/119/crec/2025/01/03/d03ja5-1.htm'],
                    }),
                  ),
                }),
              ),
            ),
          }),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'fullIssue' }),
)

export type FullIssue = v.InferOutput<typeof FullIssueSchema>

export const DailyCongressionalRecordIssueSchema = v.pipe(
  v.partial(
    v.object({
      issue: v.partial(
        v.object({
          congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [119] })),
          fullIssue: FullIssueSchema,
          issueDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-03T05:00:00Z'] }),
          ),
          issueNumber: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          sessionNumber: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          updateDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-04T16:59:21Z'] }),
          ),
          url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.metadata({
              examples: [
                'https://api.congress.gov/v3/daily-congressional-record/171/1?format=json',
              ],
            }),
          ),
          volumeNumber: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [171] })),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'DailyCongressionalRecordIssue' }),
)

export type DailyCongressionalRecordIssue = v.InferOutput<
  typeof DailyCongressionalRecordIssueSchema
>

export const SectionArticleSchema = v.pipe(
  v.partial(
    v.object({
      endPage: v.pipe(v.string(), v.metadata({ examples: ['D760'] })),
      startPage: v.pipe(v.string(), v.metadata({ examples: ['D759'] })),
      text: v.array(
        v.partial(
          v.object({
            type: v.pipe(v.string(), v.metadata({ examples: ['Formatted Text'] })),
            url: v.pipe(
              v.pipe(v.string(), v.url()),
              v.metadata({
                examples: [
                  'https://www.congress.gov/116/crec/2020/09/04/modified/CREC-2020-09-04-pt1-PgD759.htm',
                ],
              }),
            ),
          }),
        ),
      ),
      title: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: [
            'Daily Digest/Next Meeting of the SENATE + Next Meeting of the HOUSE OF REPRESENTATIVES + Other End Matter; Congressional Record Vol. 166, No. 153',
          ],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'sectionArticle' }),
)

export type SectionArticle = v.InferOutput<typeof SectionArticleSchema>

export const ArticleSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.metadata({ examples: ['Daily Digest'] })),
      sectionArticles: v.array(SectionArticleSchema),
    }),
  ),
  v.metadata({ ref: 'article' }),
)

export type Article = v.InferOutput<typeof ArticleSchema>

export const DailyCongressionalRecordArticlesSchema = v.pipe(
  v.partial(v.object({ articles: v.array(ArticleSchema) })),
  v.metadata({ ref: 'DailyCongressionalRecordArticles' }),
)

export type DailyCongressionalRecordArticles = v.InferOutput<
  typeof DailyCongressionalRecordArticlesSchema
>

export const BoundCongressionalRecordSchema = v.pipe(
  v.partial(
    v.object({
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [101] })),
      date: v.pipe(v.string(), v.metadata({ examples: ['1990-05-01'] })),
      sessionNumber: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2020-10-20'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: ['https://api.congress.gov/v3/bound-congressional-record/1990/5/1?format=json'],
        }),
      ),
      volumeNumber: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [136] })),
    }),
  ),
  v.metadata({ ref: 'boundCongressionalRecord' }),
)

export type BoundCongressionalRecord = v.InferOutput<typeof BoundCongressionalRecordSchema>

export const BoundCongressionalRecord2Schema = v.pipe(
  v.partial(v.object({ boundCongressionalRecord: v.array(BoundCongressionalRecordSchema) })),
  v.metadata({ ref: 'BoundCongressionalRecord' }),
)

export type BoundCongressionalRecord2 = v.InferOutput<typeof BoundCongressionalRecord2Schema>

export const CommunicationTypeSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['EC'] })),
      name: v.pipe(v.string(), v.metadata({ examples: ['Executive Communication'] })),
    }),
  ),
  v.metadata({ ref: 'communicationType' }),
)

export type CommunicationType = v.InferOutput<typeof CommunicationTypeSchema>

export const HouseCommunicationSchema = v.pipe(
  v.partial(
    v.object({
      chamber: v.pipe(v.string(), v.metadata({ examples: ['House'] })),
      communicationType: CommunicationTypeSchema,
      congressNumber: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [117] })),
      number: v.pipe(v.string(), v.metadata({ examples: ['2057'] })),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2021-09-01'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: ['https://api.congress.gov/v3/house-communication/117/ec/2057?format=json'],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'houseCommunication' }),
)

export type HouseCommunication = v.InferOutput<typeof HouseCommunicationSchema>

export const HouseCommunicationsSchema = v.pipe(
  v.partial(v.object({ houseCommunications: v.array(HouseCommunicationSchema) })),
  v.metadata({ ref: 'HouseCommunications' }),
)

export type HouseCommunications = v.InferOutput<typeof HouseCommunicationsSchema>

export const HouseCommunicationTypeNumberSchema = v.pipe(
  v.partial(
    v.object({
      abstract: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            "A letter from the Director, Regulatory Management Division, Environmental Protection Agency, transmitting the Agency's request for applications - Technical Assistance to Brownfields Communities [EPA-I-OLEM-OBLR-22-12] received February 9, 2024, pursuant to 5 U.S.C. 801(a)(1)(A); Public Law 104–121, section 251; (110 Stat. 868); to the Committee on Energy and Commerce.",
          ],
        }),
      ),
      chamber: v.pipe(v.string(), v.metadata({ examples: ['House'] })),
      committees: v.array(
        v.intersect([
          SubcommitteesSchema,
          v.partial(
            v.object({
              referralDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.metadata({ examples: ['2024-03-07'] }),
              ),
            }),
          ),
        ]),
      ),
      communicationType: CommunicationTypeSchema,
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [118] })),
      congressionalRecordDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2024-03-07'] }),
      ),
      isRulemaking: v.pipe(v.string(), v.metadata({ examples: ['True'] })),
      legalAuthority: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: ['5 U.S.C. 801(a)(1)(A); Public Law 104–121, section 251; (110 Stat. 868)'],
        }),
      ),
      matchingRequirements: v.array(
        v.partial(
          v.object({
            number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [8070] })),
            url: v.pipe(
              v.pipe(v.string(), v.url()),
              v.metadata({ examples: ['https://api.congress.gov/v3/house-requirement/8070'] }),
            ),
          }),
        ),
      ),
      number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3324] })),
      reportNature: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            "The Agency's request for applications - Technical Assistance to Brownfields Communities [EPA-I-OLEM-OBLR-22-12] received February 9, 2024.",
          ],
        }),
      ),
      sessionNumber: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
      submittingAgency: v.pipe(
        v.string(),
        v.metadata({ examples: ['Environmental Protection Agency'] }),
      ),
      submittingOfficial: v.pipe(
        v.string(),
        v.metadata({ examples: ['Director, Regulatory Management Division'] }),
      ),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2024-09-03'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'HouseCommunicationTypeNumber' }),
)

export type HouseCommunicationTypeNumber = v.InferOutput<typeof HouseCommunicationTypeNumberSchema>

export const HouseRequirementSchema = v.pipe(
  v.partial(
    v.object({
      number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [8070] })),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2021-08-13'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: ['https://api.congress.gov/v3/house-requirement/8070?format=json'],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'houseRequirement' }),
)

export type HouseRequirement = v.InferOutput<typeof HouseRequirementSchema>

export const HouseRequirementsSchema = v.pipe(
  v.partial(v.object({ houseRequirements: v.array(HouseRequirementSchema) })),
  v.metadata({ ref: 'HouseRequirements' }),
)

export type HouseRequirements = v.InferOutput<typeof HouseRequirementsSchema>

export const MatchCommunicationSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [90774] })),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: [
            'https://api.congress.gov/v3/house-requirement/8070/matching-communications?format=json',
          ],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'matchCommunication' }),
)

export type MatchCommunication = v.InferOutput<typeof MatchCommunicationSchema>

export const HouseRequirement2Schema = v.pipe(
  v.partial(
    v.object({
      houseRequirement: v.partial(
        v.object({
          activeRecord: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          frequency: v.pipe(v.string(), v.metadata({ examples: ['[No deadline specified].'] })),
          legalAuthority: v.pipe(
            v.string(),
            v.metadata({
              examples: ['5 U.S.C. 801(a)(1)(A); Public Law 104–121, section 251; (110 Stat. 868)'],
            }),
          ),
          matchingCommunications: MatchCommunicationSchema,
          nature: v.pipe(
            v.string(),
            v.metadata({ examples: ['Congressional review of agency rulemaking.'] }),
          ),
          number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [8070] })),
          parentAgency: v.pipe(
            v.string(),
            v.metadata({ examples: ['Multiple Executive Agencies and Departments'] }),
          ),
          submittingAgency: v.pipe(
            v.string(),
            v.metadata({ examples: ['Multiple Executive Agencies and Departments'] }),
          ),
          updateDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-08-13'] }),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'HouseRequirement' }),
)

export type HouseRequirement2 = v.InferOutput<typeof HouseRequirement2Schema>

export const MatchCommunicationsSchema = v.pipe(
  v.partial(
    v.object({
      chamber: v.pipe(v.string(), v.metadata({ examples: ['House'] })),
      communicationType: CommunicationTypeSchema,
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [112] })),
      number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: ['https://api.congress.gov/v3/house-communication/112/EC/2?format=json'],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'matchCommunications' }),
)

export type MatchCommunications = v.InferOutput<typeof MatchCommunicationsSchema>

export const MatchCommunications2Schema = v.pipe(
  v.partial(v.object({ matchCommunications: v.array(MatchCommunicationsSchema) })),
  v.metadata({ ref: 'MatchCommunications' }),
)

export type MatchCommunications2 = v.InferOutput<typeof MatchCommunications2Schema>

export const SenateCommunicationSchema = v.pipe(
  v.partial(
    v.object({
      chamber: v.pipe(v.string(), v.metadata({ examples: ['Senate'] })),
      communicationType: CommunicationTypeSchema,
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [117] })),
      number: v.pipe(v.string(), v.metadata({ examples: ['1615'] })),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2021-09-01'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: ['https://api.congress.gov/v3/senate-communication/117/ec/1615?format=json'],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'senateCommunication' }),
)

export type SenateCommunication = v.InferOutput<typeof SenateCommunicationSchema>

export const SenateCommunicationsSchema = v.pipe(
  v.partial(v.object({ senateCommunications: v.array(SenateCommunicationSchema) })),
  v.metadata({ ref: 'SenateCommunications' }),
)

export type SenateCommunications = v.InferOutput<typeof SenateCommunicationsSchema>

export const SenateCommunicationTypeNumberSchema = v.pipe(
  v.partial(
    v.object({
      abstract: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            "A letter from the Director, Regulatory Management Division, Environmental Protection Agency, transmitting the Agency's request for applications - Technical Assistance to Brownfields Communities [EPA-I-OLEM-OBLR-22-12] received February 9, 2024, pursuant to 5 U.S.C. 801(a)(1)(A); Public Law 104–121, section 251; (110 Stat. 868); to the Committee on Energy and Commerce.",
          ],
        }),
      ),
      chamber: v.pipe(v.string(), v.metadata({ examples: ['House'] })),
      committees: v.array(
        v.intersect([
          SubcommitteesSchema,
          v.partial(
            v.object({
              referralDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.metadata({ examples: ['2024-03-07'] }),
              ),
            }),
          ),
        ]),
      ),
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [118] })),
      congressionalRecordDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2024-03-07'] }),
      ),
      number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3324] })),
      sessionNumber: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2024-09-03'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'SenateCommunicationTypeNumber' }),
)

export type SenateCommunicationTypeNumber = v.InferOutput<
  typeof SenateCommunicationTypeNumberSchema
>

export const LatestNominationActionSchema = v.pipe(
  v.partial(
    v.object({
      actionDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2022-12-07'] }),
      ),
      text: v.pipe(
        v.string(),
        v.metadata({
          examples: ['Received in the Senate and referred to the Committee on Armed Services.'],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'latestNominationAction' }),
)

export type LatestNominationAction = v.InferOutput<typeof LatestNominationActionSchema>

export const NominationSchema = v.pipe(
  v.partial(
    v.object({
      citation: v.pipe(v.string(), v.metadata({ examples: ['PN2804'] })),
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [117] })),
      description: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'Mary Anne Carter, of Tennessee, to be Chairperson of the National Endowment for the Arts for a term of four years, vice Maria Rosario Jackson, resigned.',
          ],
        }),
      ),
      latestAction: LatestNominationActionSchema,
      nominationType: NominationTypeSchema,
      number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2804] })),
      organization: v.pipe(v.string(), v.metadata({ examples: ['Army'] })),
      partNumber: v.pipe(v.string(), v.metadata({ examples: ['00'] })),
      receivedDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2022-12-07'] }),
      ),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2022-12-08T05:25:17Z'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({ examples: ['https://api.congress.gov/v3/nomination/117/2804?format=json'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'nomination' }),
)

export type Nomination = v.InferOutput<typeof NominationSchema>

export const NominationsSchema = v.pipe(
  v.partial(v.object({ nominations: v.array(NominationSchema) })),
  v.metadata({ ref: 'Nominations' }),
)

export type Nominations = v.InferOutput<typeof NominationsSchema>

export const NomineeSchema = v.pipe(
  v.partial(
    v.object({
      nomineeCount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      ordinal: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      organization: v.pipe(v.string(), v.metadata({ examples: ['Federal Maritime Commission'] })),
      positionTitle: v.pipe(
        v.string(),
        v.metadata({ examples: ['Federal Maritime Commissioner'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({ examples: ['https://api.congress.gov/v3/nomination/118/16/1?format=json'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'nominee' }),
)

export type Nominee = v.InferOutput<typeof NomineeSchema>

export const Nomination2Schema = v.pipe(
  v.partial(
    v.object({
      nomination: v.partial(
        v.object({
          actions: v.partial(
            v.object({
              count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [7] })),
              url: v.pipe(
                v.pipe(v.string(), v.url()),
                v.metadata({
                  examples: ['https://api.congress.gov/v3/nomination/118/16/actions?format=json'],
                }),
              ),
            }),
          ),
          authorityDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-10-21'] }),
          ),
          citation: v.pipe(v.string(), v.metadata({ examples: ['PN16'] })),
          committees: v.partial(
            v.object({
              count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
              url: v.pipe(
                v.pipe(v.string(), v.url()),
                v.metadata({
                  examples: [
                    'https://api.congress.gov/v3/nomination/118/16/committees?format=json',
                  ],
                }),
              ),
            }),
          ),
          congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [118] })),
          description: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'Daniel B. Maffei, of New York, to be a Federal Maritime Commissioner for a term expiring June 30, 2027.  (Reappointment)',
              ],
            }),
          ),
          hearings: v.partial(
            v.object({
              count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
              url: v.pipe(
                v.pipe(v.string(), v.url()),
                v.metadata({
                  examples: ['https://api.congress.gov/v3/nomination/118/16/hearings?format=json'],
                }),
              ),
            }),
          ),
          latestAction: v.partial(
            v.object({
              actionDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.metadata({ examples: ['2024-05-14'] }),
              ),
              text: v.pipe(
                v.string(),
                v.metadata({ examples: ['Confirmed by the Senate by Voice Vote.'] }),
              ),
            }),
          ),
          nominationType: NominationTypeSchema,
          nominees: v.array(NomineeSchema),
          number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [16] })),
          partNumber: v.pipe(v.string(), v.metadata({ examples: ['00'] })),
          receivedDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2023-01-03'] }),
          ),
          updateDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2025-10-22T15:58:44Z'] }),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'Nomination' }),
)

export type Nomination2 = v.InferOutput<typeof Nomination2Schema>

export const SenatecommitteeSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.metadata({ examples: ['Armed Services Committee'] })),
      systemCode: v.pipe(v.string(), v.metadata({ examples: ['ssas00'] })),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: ['https://api.congress.gov/v3/committee/senate/ssas00?format=json'],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'senatecommittee' }),
)

export type Senatecommittee = v.InferOutput<typeof SenatecommitteeSchema>

export const NomineeActionSchema = v.pipe(
  v.partial(
    v.object({
      actionCode: v.pipe(v.string(), v.metadata({ examples: ['S05120'] })),
      actionDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2022-08-03'] }),
      ),
      committees: v.array(SenatecommitteeSchema),
      text: v.pipe(
        v.string(),
        v.metadata({
          examples: ['Received in the Senate and referred to the Committee on Armed Services'],
        }),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['IntroReferral'] })),
    }),
  ),
  v.metadata({ ref: 'nomineeAction' }),
)

export type NomineeAction = v.InferOutput<typeof NomineeActionSchema>

export const NominationNomineeSchema = v.pipe(
  v.partial(v.object({ nominees: v.array(NomineeSchema) })),
  v.metadata({ ref: 'NominationNominee' }),
)

export type NominationNominee = v.InferOutput<typeof NominationNomineeSchema>

export const NominationActionsSchema = v.pipe(
  v.partial(v.object({ actions: v.array(NomineeActionSchema) })),
  v.metadata({ ref: 'NominationActions' }),
)

export type NominationActions = v.InferOutput<typeof NominationActionsSchema>

export const NominationCommitteeSchema = v.pipe(
  v.partial(
    v.object({
      activities: v.array(ActivitySchema),
      chamber: v.pipe(v.string(), v.metadata({ examples: ['Senate'] })),
      name: v.pipe(v.string(), v.metadata({ examples: ['Judiciary Committee'] })),
      systemCode: v.pipe(v.string(), v.metadata({ examples: ['ssju00'] })),
      type: v.pipe(v.string(), v.metadata({ examples: ['Standing'] })),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: ['https://api.congress.gov/v3/committee/senate/ssju00?format=json'],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'nominationCommittee' }),
)

export type NominationCommittee = v.InferOutput<typeof NominationCommitteeSchema>

export const NominationCommitteesSchema = v.pipe(
  v.partial(v.object({ committees: v.array(NominationCommitteeSchema) })),
  v.metadata({ ref: 'NominationCommittees' }),
)

export type NominationCommittees = v.InferOutput<typeof NominationCommitteesSchema>

export const NominationHearingSchema = v.pipe(
  v.partial(
    v.object({
      chamber: v.pipe(v.string(), v.metadata({ examples: ['Senate'] })),
      citation: v.pipe(v.string(), v.metadata({ examples: ['S.Hrg.118-694'] })),
      date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2024-02-28'] }),
      ),
      jacketNumber: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [61203] })),
      number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [694] })),
    }),
  ),
  v.metadata({ ref: 'nominationHearing' }),
)

export type NominationHearing = v.InferOutput<typeof NominationHearingSchema>

export const NominationHearing2Schema = v.pipe(
  v.partial(v.object({ hearings: v.array(NominationHearingSchema) })),
  v.metadata({ ref: 'NominationHearing' }),
)

export type NominationHearing2 = v.InferOutput<typeof NominationHearing2Schema>

export const CrsreportSchema = v.pipe(
  v.partial(
    v.object({
      contentType: v.pipe(v.string(), v.metadata({ examples: ['Reports'] })),
      id: v.pipe(v.string(), v.metadata({ examples: ['R43083'] })),
      publishDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2025-02-05T11:34:25Z'] }),
      ),
      status: v.pipe(v.string(), v.metadata({ examples: ['Active'] })),
      title: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'SBA Assistance to Small Business Startups: Client Experiences and Program Impact',
          ],
        }),
      ),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2025-02-07T01:36:49Z'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({ examples: ['https://api.congress.gov/v3/crsreport/R43083'] }),
      ),
      version: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [145] })),
    }),
  ),
  v.metadata({ ref: 'crsreport' }),
)

export type Crsreport = v.InferOutput<typeof CrsreportSchema>

export const CrsReportSchema = v.pipe(
  v.partial(v.object({ CRSReports: v.array(CrsreportSchema) })),
  v.metadata({ ref: 'CrsReport' }),
)

export type CrsReport = v.InferOutput<typeof CrsReportSchema>

export const FormatSchema = v.pipe(
  v.partial(
    v.object({
      format: v.pipe(v.string(), v.metadata({ examples: ['PDF'] })),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: ['https://www.congress.gov/crs_external_products/R/PDF/R47175/R47175.1.pdf'],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'format' }),
)

export type Format = v.InferOutput<typeof FormatSchema>

export const RelatedMaterialSchema = v.pipe(
  v.partial(
    v.object({
      URL: v.pipe(
        v.string(),
        v.metadata({ examples: ['https://api.congress.gov/v3/law/93/pub/344'] }),
      ),
      congress: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [93] })),
      number: v.pipe(v.string(), v.metadata({ examples: ['93-344'] })),
      title: v.pipe(
        v.string(),
        v.metadata({ examples: ['Providing for budget allocations, and for other purposes.'] }),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['PUB'] })),
    }),
  ),
  v.metadata({ ref: 'relatedMaterial' }),
)

export type RelatedMaterial = v.InferOutput<typeof RelatedMaterialSchema>

export const AuthorSchema = v.pipe(
  v.partial(v.object({ author: v.pipe(v.string(), v.metadata({ examples: ['Megan S. Lynch'] })) })),
  v.metadata({ ref: 'author' }),
)

export type Author = v.InferOutput<typeof AuthorSchema>

export const TopicSchema = v.pipe(
  v.partial(
    v.object({
      topic: v.pipe(v.string(), v.metadata({ examples: ['Budget & Appropriations Procedure'] })),
    }),
  ),
  v.metadata({ ref: 'topic' }),
)

export type Topic = v.InferOutput<typeof TopicSchema>

export const CrsReportDetailSchema = v.pipe(
  v.partial(
    v.object({
      authors: v.array(AuthorSchema),
      contentType: v.pipe(v.string(), v.metadata({ examples: ['Reports'] })),
      formats: v.array(FormatSchema),
      id: v.pipe(v.string(), v.metadata({ examples: ['R47175'] })),
      publishDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2022-07-11T04:00:00Z'] }),
      ),
      relatedMaterials: v.array(RelatedMaterialSchema),
      status: v.pipe(v.string(), v.metadata({ examples: ['Active'] })),
      summary: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'The Congressional Budget Act of 1974 directs Congress to adopt a budget resolution each spring, providing an agreement between the House and Senate on a budget plan for the upcoming fiscal year (and at least four additional years). The annual budget resolution includes certain spending and revenue levels that become enforceable through points of order once both chambers have adopted the resolution.\nCongress does not always adopt a budget resolution, however, and this may complicate the development and consideration of budgetary legislation. Congress has, therefore, developed an alternative legislative tool, typically referred to as a “deeming resolution” because it is deemed to serve in place of an annual budget resolution for the purposes of establishing enforceable budgetary levels. \nOn June 8, 2022, the House of Representatives adopted H.Res. 1151, a deeming resolution for FY2023. H.Res. 1151 provided a committee spending allocation (302(a) allocation) to the House Appropriations Committee ($1.603 trillion). It also directed the chair of the House Budget Committee to subsequently file a statement in the Congressional Record that includes committee spending allocations for all other committees, as well as aggregate spending and revenue levels. (Those levels were filed on June 21, 2022.) H.Res. 1151 specified that the levels filed in the Congressional Record be consistent with the “most recent baseline of the Congressional Budget Office,” meaning that the committee spending allocations (other than for the Appropriations Committee) and the aggregate spending and revenue levels have been set at the levels currently projected under current law. \nIn addition to providing enforceable budgetary levels within the House, H.Res. 1151 grants authority to the chair of the House Budget Committee to “adjust” the budgetary levels provided under the deeming resolution in the future under specified circumstances. In addition, the resolution states that provisions designated as “emergency” shall be effectively exempt from House budgetary rules and specifies that certain accounts may receive advance appropriations for FY2024 and FY2025. \n',
          ],
        }),
      ),
      title: v.pipe(
        v.string(),
        v.metadata({
          examples: ["Settings Budgetary Levels: The House's FY2023 Deeming Resolution"],
        }),
      ),
      topics: v.array(TopicSchema),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2025-06-20T23:46:23Z'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({ examples: ['www.congress.gov/crs-report/R47175'] }),
      ),
      version: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
  v.metadata({ ref: 'CrsReportDetail' }),
)

export type CrsReportDetail = v.InferOutput<typeof CrsReportDetailSchema>

export const TreatySchema = v.pipe(
  v.partial(
    v.object({
      congressReceived: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [89] })),
      congressConsidered: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [89] })),
      number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
      parts: v.object({}),
      suffix: v.pipe(v.string(), v.metadata({ examples: [''] })),
      topic: v.pipe(v.string(), v.metadata({ examples: ['Dispute Settlement and Arbitration'] })),
      transmittedDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['1965-05-17T00:00:00Z'] }),
      ),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2024-12-11T00:18:16Z'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({ examples: ['https://api.congress.gov/v3/treaty/89/3?format=json'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'treaty' }),
)

export type Treaty = v.InferOutput<typeof TreatySchema>

export const Treaty2Schema = v.pipe(
  v.partial(v.object({ treaties: v.array(TreatySchema) })),
  v.metadata({ ref: 'Treaty' }),
)

export type Treaty2 = v.InferOutput<typeof Treaty2Schema>

export const TreatyDetailSchema = v.pipe(
  v.partial(
    v.object({
      treaty: v.partial(
        v.object({
          actions: v.partial(
            v.object({
              count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
              url: v.pipe(
                v.pipe(v.string(), v.url()),
                v.metadata({
                  examples: ['https://api.congress.gov/v3/treaty/89/7/actions?format=json'],
                }),
              ),
            }),
          ),
          congressConsidered: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.metadata({ examples: [89] }),
          ),
          congressReceived: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [89] })),
          countriesParties: v.array(
            v.partial(
              v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['Belgium'] })) }),
            ),
          ),
          inForceDate: v.pipe(v.string(), v.metadata({ examples: [''] })),
          indexTerms: v.array(
            v.partial(
              v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['ENGLISH'] })) }),
            ),
          ),
          number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [7] })),
          oldNumber: v.pipe(v.string(), v.metadata({ examples: ['G. 89-1'] })),
          oldNumberDisplayName: v.pipe(
            v.string(),
            v.metadata({ examples: ['Ex. G, 89th Congress, 1st Session'] }),
          ),
          parts: v.object({}),
          relatedDocs: v.array(v.object({})),
          resolutionText: v.pipe(v.string(), v.metadata({ examples: [''] })),
          suffix: v.pipe(v.string(), v.metadata({ examples: [''] })),
          titles: v.array(
            v.partial(
              v.object({
                title: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'PROTOCOL MODIFYING CONVENTION WITH BELGIUM FOR THE AVOIDANCE OF DOUBLE TAXATION',
                    ],
                  }),
                ),
                titleType: v.pipe(v.string(), v.metadata({ examples: ['Treaty - Short Title'] })),
              }),
            ),
          ),
          topic: v.pipe(v.string(), v.metadata({ examples: ['Taxation'] })),
          transmitted: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['1965-08-05T00:00:00Z'] }),
          ),
          updateDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2022-02-26T16:25:25Z'] }),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'TreatyDetail' }),
)

export type TreatyDetail = v.InferOutput<typeof TreatyDetailSchema>

export const TreatyActionSchema = v.pipe(
  v.partial(
    v.object({
      actionCode: v.pipe(v.string(), v.metadata({ examples: ['S05291'] })),
      actionDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2022-08-03'] }),
      ),
      committee: SenatecommitteeSchema,
      text: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'Resolution of advice and consent to ratification agreed to as amended in Senate by Yea-Nay Vote. 95 - 1. Record Vote Number: 282.',
          ],
        }),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['Floor'] })),
    }),
  ),
  v.metadata({ ref: 'treatyAction' }),
)

export type TreatyAction = v.InferOutput<typeof TreatyActionSchema>

export const TreatyActionsSchema = v.pipe(
  v.partial(v.object({ actions: v.array(TreatyActionSchema) })),
  v.metadata({ ref: 'TreatyActions' }),
)

export type TreatyActions = v.InferOutput<typeof TreatyActionsSchema>

export const TreatySubcommitteeSchema = v.pipe(
  v.partial(
    v.object({
      activities: v.array(
        v.partial(
          v.object({
            date: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.metadata({ examples: ['1965-10-19T04:00:00Z'] }),
            ),
            name: v.pipe(v.string(), v.metadata({ examples: ['Reported By'] })),
          }),
        ),
      ),
      name: v.pipe(v.string(), v.metadata({ examples: ['Foreign Relations Committee'] })),
      systemCode: v.pipe(v.string(), v.metadata({ examples: ['ssfr01'] })),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: ['https://api.congress.gov/v3/committee/senate/ssfr01?format=json'],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'treatySubcommittee' }),
)

export type TreatySubcommittee = v.InferOutput<typeof TreatySubcommitteeSchema>

export const TreatyCommitteeSchema = v.pipe(
  v.partial(
    v.object({
      activities: v.array(
        v.partial(
          v.object({
            date: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.metadata({ examples: ['1965-10-19T04:00:00Z'] }),
            ),
            name: v.pipe(v.string(), v.metadata({ examples: ['Reported By'] })),
          }),
        ),
      ),
      chamber: v.pipe(v.string(), v.metadata({ examples: ['Senate'] })),
      name: v.pipe(v.string(), v.metadata({ examples: ['Foreign Relations Committee'] })),
      subcommittees: v.array(TreatySubcommitteeSchema),
      systemCode: v.pipe(v.string(), v.metadata({ examples: ['ssfr00'] })),
      type: v.pipe(v.string(), v.metadata({ examples: ['Standing'] })),
      url: v.pipe(
        v.string(),
        v.metadata({
          examples: ['https://api.congress.gov/v3/committee/senate/ssfr00?format=json'],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'treatyCommittee' }),
)

export type TreatyCommittee = v.InferOutput<typeof TreatyCommitteeSchema>

export const TreatyCommitteesSchema = v.pipe(
  v.partial(v.object({ treatyCommittees: v.array(TreatyCommitteeSchema) })),
  v.metadata({ ref: 'TreatyCommittees' }),
)

export type TreatyCommittees = v.InferOutput<typeof TreatyCommitteesSchema>

export const FormatParamsSchema = resolver(v.optional(v.picklist(['xml', 'json']), 'xml'))
export const OffsetParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const LimitParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const FromDateTimeParamsSchema = resolver(v.string())
export const ToDateTimeParamsSchema = resolver(v.string())
export const SortParamsSchema = resolver(v.string())
export const CongressParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
    v.minValue(1),
    v.maxValue(119),
  ),
)
export const BillTypeParamsSchema = resolver(
  v.picklist(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres']),
)
export const BillNumberParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: 1 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(1),
  ),
)
export const LawTypeParamsSchema = resolver(v.string())
export const LawNumberParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const AmendmentTypeParamsSchema = resolver(v.string())
export const AmendmentNumberParamsSchema = resolver(v.string())
export const CurrentMemberParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    v.metadata({ examples: [true] }),
  ),
)
export const BioguideIdParamsSchema = resolver(v.string())
export const StateCodeParamsSchema = resolver(v.string())
export const DistrictParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const SessionParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', enum: [1, 2] }),
    v.transform((input) => Number(input)),
    v.union([v.literal(1), v.literal(2)]),
  ),
)
export const VoteNumberParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const HousechamberParamsSchema = resolver(v.optional(v.string(), 'house'))
export const SenatechamberParamsSchema = resolver(v.optional(v.string(), 'senate'))
export const ChamberParamsSchema = resolver(v.picklist(['house', 'senate', 'joint']))
export const CommitteeCodeParamsSchema = resolver(v.string())
export const ConferenceParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    v.metadata({ examples: [true] }),
  ),
)
export const ReportTypeParamsSchema = resolver(v.picklist(['hrpt', 'srpt', 'erpt']))
export const ReportNumberParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const CrsReportNumberParamsSchema = resolver(v.string())
export const JacketNumberParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const EventIdParamsSchema = resolver(v.string())
export const YParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const MParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const DParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const VolumeNumberParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const IssueNumberParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const YearParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const MonthParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const DayParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const CommunicationTypeParamsSchema = resolver(v.picklist(['ec', 'ml', 'pm', 'pt']))
export const SenateCommunicationTypeParamsSchema = resolver(v.picklist(['ec', 'pm', 'pom']))
export const CommunicationNumberParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const RequirementNumberParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const NominationNumberParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const OrdinalParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const TreatyNumberParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const TreatySuffixParamsSchema = resolver(v.string())

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', in: 'query', name: 'api_key' }
