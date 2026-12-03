import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const legalHandler = new Hono().get(
  '/legal/search/',
  describeRoute({
    description:
      '\nSearch legal documents by document type, or across all document types using keywords, parameter values and ranges.\n',
    responses: {
      default: {
        content: {
          'application/json': {
            schema: resolver(
              v.pipe(
                v.partial(
                  v.object({
                    admin_fines: v.array(
                      v.partial(
                        v.object({
                          challenge_outcome: v.string(),
                          challenge_receipt_date: v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ),
                          check_amount: v.number(),
                          commission_votes: v.array(
                            v.partial(
                              v.object({
                                action: v.string(),
                                vote_date: v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                              }),
                            ),
                          ),
                          committee_id: v.string(),
                          doc_id: v.string(),
                          document_highlights: v.object({}),
                          documents: v.array(
                            v.partial(
                              v.object({
                                category: v.string(),
                                description: v.string(),
                                document_date: v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                                document_id: v.pipe(v.number(), v.integer()),
                                length: v.pipe(v.number(), v.integer()),
                                url: v.string(),
                              }),
                            ),
                          ),
                          final_determination_amount: v.number(),
                          final_determination_date: v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ),
                          highlights: v.array(v.string()),
                          name: v.string(),
                          no: v.string(),
                          petition_court_decision_date: v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ),
                          petition_court_filing_date: v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ),
                          reason_to_believe_action_date: v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ),
                          reason_to_believe_fine_amount: v.number(),
                          report_type: v.string(),
                          report_year: v.string(),
                          treasury_referral_amount: v.number(),
                          treasury_referral_date: v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ),
                          url: v.string(),
                        }),
                      ),
                    ),
                    adrs: v.array(
                      v.partial(
                        v.object({
                          close_date: v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ),
                          commission_votes: v.array(
                            v.partial(
                              v.object({
                                action: v.string(),
                                vote_date: v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                              }),
                            ),
                          ),
                          dispositions: v.array(
                            v.partial(
                              v.object({
                                citations: v.array(
                                  v.partial(
                                    v.object({
                                      text: v.string(),
                                      title: v.string(),
                                      type: v.string(),
                                      url: v.string(),
                                    }),
                                  ),
                                ),
                                disposition: v.string(),
                                penalty: v.number(),
                                respondent: v.string(),
                              }),
                            ),
                          ),
                          doc_id: v.string(),
                          document_highlights: v.object({}),
                          documents: v.array(
                            v.partial(
                              v.object({
                                category: v.string(),
                                description: v.string(),
                                document_date: v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                                document_id: v.pipe(v.number(), v.integer()),
                                length: v.pipe(v.number(), v.integer()),
                                url: v.string(),
                              }),
                            ),
                          ),
                          election_cycles: v.pipe(v.number(), v.integer()),
                          highlights: v.array(v.string()),
                          name: v.string(),
                          no: v.string(),
                          open_date: v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ),
                          participants: v.array(
                            v.partial(
                              v.object({
                                citations: v.object({}),
                                name: v.string(),
                                role: v.string(),
                              }),
                            ),
                          ),
                          respondents: v.array(v.string()),
                          subjects: v.array(v.string()),
                          url: v.string(),
                        }),
                      ),
                    ),
                    advisory_opinions: v.array(
                      v.partial(
                        v.object({
                          ao_citations: v.array(
                            v.partial(v.object({ name: v.string(), no: v.string() })),
                          ),
                          aos_cited_by: v.array(
                            v.partial(v.object({ name: v.string(), no: v.string() })),
                          ),
                          commenter_names: v.array(v.string()),
                          document_highlights: v.object({}),
                          documents: v.array(
                            v.partial(
                              v.object({
                                category: v.string(),
                                date: v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                                description: v.string(),
                                document_id: v.pipe(v.number(), v.integer()),
                                url: v.string(),
                              }),
                            ),
                          ),
                          entities: v.array(
                            v.partial(
                              v.object({ name: v.string(), role: v.string(), type: v.string() }),
                            ),
                          ),
                          highlights: v.array(v.string()),
                          is_pending: v.boolean(),
                          issue_date: v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ),
                          name: v.string(),
                          no: v.string(),
                          regulatory_citations: v.array(
                            v.partial(
                              v.object({
                                part: v.pipe(v.number(), v.integer()),
                                section: v.pipe(v.number(), v.integer()),
                                title: v.pipe(v.number(), v.integer()),
                              }),
                            ),
                          ),
                          representative_names: v.array(v.string()),
                          request_date: v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ),
                          requestor_names: v.array(v.string()),
                          requestor_types: v.array(v.string()),
                          status: v.string(),
                          statutory_citations: v.array(
                            v.partial(
                              v.object({
                                section: v.string(),
                                title: v.pipe(v.number(), v.integer()),
                              }),
                            ),
                          ),
                          summary: v.string(),
                        }),
                      ),
                    ),
                    murs: v.array(
                      v.partial(
                        v.object({
                          close_date: v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ),
                          commission_votes: v.array(
                            v.partial(
                              v.object({
                                action: v.string(),
                                vote_date: v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                              }),
                            ),
                          ),
                          dispositions: v.array(
                            v.partial(
                              v.object({
                                citations: v.array(
                                  v.partial(
                                    v.object({
                                      text: v.string(),
                                      title: v.string(),
                                      type: v.string(),
                                      url: v.string(),
                                    }),
                                  ),
                                ),
                                disposition: v.string(),
                                penalty: v.number(),
                                respondent: v.string(),
                              }),
                            ),
                          ),
                          doc_id: v.string(),
                          document_highlights: v.object({}),
                          documents: v.array(
                            v.partial(
                              v.object({
                                category: v.string(),
                                description: v.string(),
                                document_date: v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                                document_id: v.pipe(v.number(), v.integer()),
                                length: v.pipe(v.number(), v.integer()),
                                url: v.string(),
                              }),
                            ),
                          ),
                          election_cycles: v.pipe(v.number(), v.integer()),
                          highlights: v.array(v.string()),
                          mur_type: v.picklist(['current', 'archived']),
                          name: v.string(),
                          no: v.string(),
                          open_date: v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ),
                          participants: v.array(
                            v.partial(
                              v.object({
                                citations: v.object({}),
                                name: v.string(),
                                role: v.string(),
                              }),
                            ),
                          ),
                          respondents: v.array(v.string()),
                          subjects: v.array(v.string()),
                          url: v.string(),
                        }),
                      ),
                    ),
                    regulations: v.array(
                      v.partial(
                        v.object({
                          doc_id: v.string(),
                          document_highlights: v.object({}),
                          highlights: v.array(v.string()),
                          name: v.string(),
                          no: v.string(),
                          url: v.string(),
                        }),
                      ),
                    ),
                    statutes: v.array(
                      v.partial(
                        v.object({
                          chapter: v.string(),
                          doc_id: v.string(),
                          document_highlights: v.object({}),
                          highlights: v.array(v.string()),
                          name: v.string(),
                          no: v.string(),
                          title: v.string(),
                          url: v.string(),
                        }),
                      ),
                    ),
                    total_admin_fines: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Total number of Admin Fines matching the search criteria'),
                    ),
                    total_adrs: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Total number of ADRs matching the search criteria'),
                    ),
                    total_advisory_opinions: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Total number of Advisory Opinions matching the search criteria',
                      ),
                    ),
                    total_all: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Total number of legal documents matching the search criteria'),
                    ),
                    total_murs: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Total number of MURs matching the search criteria'),
                    ),
                    total_regulations: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Total number of Regulations matching the search criteria'),
                    ),
                    total_statutes: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Total number of Statutes matching the search criteria'),
                    ),
                  }),
                ),
                v.metadata({
                  examples: [
                    {
                      admin_fines: [],
                      adrs: [],
                      advisory_opinions: [
                        {
                          ao_citations: [{ name: 'Dart & Kraft', no: '1986-42' }],
                          aos_cited_by: [
                            {
                              name: "Service Corporation Employees' Political Action Committee",
                              no: '2014-11',
                            },
                          ],
                          commenter_names: [],
                          document_highlights: {
                            '1': [
                              "officer's willful theft, \n\n<em>embezzlement</em> or act of comparable",
                            ],
                          },
                          documents: [
                            {
                              category: 'Draft Documents',
                              date: '2012-06-18T00:00:00',
                              description: 'Draft AO, Agenda Document',
                              document_id: 1234,
                              url: '/files/legal/some_number.pdf',
                            },
                          ],
                          entities: [
                            {
                              name: 'Keane, Benjamin',
                              role: 'Counsel/Representative',
                              type: 'Individual',
                            },
                            {
                              name: 'Primerica, Inc.',
                              role: 'Requestor',
                              type: 'Corporation (including LLCs electing corporate status)',
                            },
                          ],
                          highlights: [
                            "officer's willful theft, \n\n<em>embezzlement</em> or act of comparable",
                          ],
                          is_pending: false,
                          issue_date: '2012-06-21',
                          name: 'Primerica, Inc.',
                          no: '2012-21',
                          regulatory_citations: [
                            { part: 100, section: 5, title: 11 },
                            { part: 110, section: 3, title: 11 },
                          ],
                          representative_names: ['Doe, John'],
                          request_date: '2012-05-14',
                          requestor_names: ['Acme, Inc.'],
                          requestor_types: [
                            'Law Firm',
                            'Corporation (including LLCs electing corporate status)',
                          ],
                          status: 'Final',
                          statutory_citations: [
                            { section: '30108', title: 52 },
                            { section: '30116', title: 52 },
                          ],
                          summary: 'Disaffiliation of corporations and their SSFs.',
                        },
                      ],
                      murs: [
                        {
                          close_date: '2018-03-01T00:00:00',
                          commission_votes: [
                            {
                              action:
                                '\nThe Commission decided by a vote of 4-0 to take the following actions in MUR 7132:\n1.  Accept the conciliation agreement with Michael David Pitts, as recommended in the Memorandum to the Commission\ndated February 14, 2018.\n2.  Approve the appropriate letter.\n3.  Close the file.\n',
                              vote_date: '2018-03-01T00:00:00',
                            },
                            {
                              action:
                                '\nThe Commission decided by a vote of 4-1 to take the following actions in \nPre-MUR 596 and MUR 7132:\n1. Transfer Pre-MUR 596 to the Office of Alternative Dispute Resolution.\n2. Find reason to believe that Michael David Pitts knowingly and willfully violated 52 U.S.C. § 30102(b)(3) and\n11 C.F.R. § 102.15.\n3. Enter into pre-probable cause conciliation with Michael David Pitts prior to a finding of probable cause to believe.\n4. Approve the Conciliation Agreement for Michael David Pitts, as recommended in the First General Counsel’s Report\ndated March 6, 2017.\n5. Approve the Factual and Legal Analysis for Michael David Pitts, as recommended in the First General Counsel’s\nReport dated March 6, 2017.\n6. Approve the appropriate letter.\n',
                              vote_date: '2017-05-10T00:00:00',
                            },
                          ],
                          dispositions: [
                            {
                              citations: [
                                {
                                  text: '30102(b)(3)',
                                  title: '52',
                                  type: 'statute',
                                  url: 'https://www.govinfo.gov/link/uscode/52/30102',
                                },
                                {
                                  text: '102.15',
                                  title: '11',
                                  type: 'regulation',
                                  url: '/regulations/102-15/CURRENT',
                                },
                              ],
                              disposition: 'Approved by Commission',
                              penalty: null,
                              respondent: 'Pitts, Michael David',
                            },
                            {
                              citations: [
                                {
                                  text: '30102(b)(3)',
                                  title: '52',
                                  type: 'statute',
                                  url: 'https://www.govinfo.gov/link/uscode/52/30102',
                                },
                                {
                                  text: '102.15',
                                  title: '11',
                                  type: 'regulation',
                                  url: '/regulations/102-15/CURRENT',
                                },
                              ],
                              disposition: 'Approved Recs.',
                              penalty: null,
                              respondent: 'Pitts, Michael David',
                            },
                          ],
                          doc_id: 'mur_7132',
                          document_highlights: {},
                          documents: [
                            {
                              category: 'Conciliation Agreements',
                              description: 'Michael David Pitts',
                              document_date: '2018-03-19T00:00:00',
                              document_id: 100488383,
                              length: 181804,
                              url: '/files/legal/murs/7132/18044440286.pdf',
                            },
                            {
                              category:
                                'Complaint, Responses, Designation of Counsel and Extensions of Time',
                              description:
                                'Consent to Extend the Time to Institute a Civil Law Enforcement Suit',
                              document_date: '2017-06-12T00:00:00',
                              document_id: 100488382,
                              length: 36491,
                              url: '/files/legal/murs/7132/18044440271.pdf',
                            },
                          ],
                          election_cycles: [2014],
                          highlights: [
                            ' to carry out his  <em>embezzlement</em> scheme.  ',
                            '  is prohibited by law.  6. Pitts sought  to conceal the  <em>embezzlement</em> by under',
                            '  execute  his various  <em>embezzlements</em>. That  month, Mr.  Pitts also  transferred',
                            ' that  was used to carry out his  <em>embezzlement</em> scheme.  Pitts also  did not  ',
                            ' the  <em>embezzlement</em> by under-reporting the  transfer of payroll  deductions from',
                          ],
                          mur_type: 'current',
                          name: 'MICHAEL DAVID PITTS',
                          no: '7132',
                          open_date: '2016-09-01T00:00:00',
                          participants: [
                            {
                              citations: {},
                              name: 'Pitts, Michael David',
                              role: 'Primary Respondent',
                            },
                            { citations: {}, name: 'AMEDISYS, INC.', role: 'Complainant' },
                          ],
                          respondents: ['Pitts, Michael David', 'Evergreen Incentives LLC'],
                          subjects: ['Committees-Candidate', 'Other'],
                          url: '/legal/matter-under-review/7132/',
                        },
                      ],
                      regulations: [],
                      statutes: [],
                      total_admin_fines: null,
                      total_adrs: null,
                      total_advisory_opinions: 1,
                      total_all: 3,
                      total_murs: 2,
                      total_regulations: 0,
                      total_statutes: 0,
                    },
                  ],
                }),
              ),
            ),
          },
        },
        description: 'Legal search results',
      },
    },
    tags: ['legal'],
  }),
  validator(
    'query',
    v.object({
      hits_returned: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      af_report_year: v.optional(v.string()),
      case_max_open_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      ao_max_issue_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      case_statutory_citation: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      case_respondents: v.optional(v.string()),
      q: v.optional(v.string()),
      ao_min_issue_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      af_max_fd_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      from_hit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      af_fd_fine_amount: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      type: v.optional(v.string()),
      api_key: v.optional(v.string(), 'DEMO_KEY'),
      af_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      ao_requestor_type: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(1),
                v.literal(2),
                v.literal(3),
                v.literal(4),
                v.literal(5),
                v.literal(6),
                v.literal(7),
                v.literal(8),
                v.literal(9),
                v.literal(10),
                v.literal(11),
                v.literal(12),
                v.literal(13),
                v.literal(14),
                v.literal(15),
                v.literal(16),
              ]),
            ),
          ),
        ),
      ),
      ao_statutory_citation: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      ao_entity_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      mur_type: v.optional(v.string()),
      ao_regulatory_citation: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      af_committee_id: v.optional(v.string()),
      ao_requestor: v.optional(v.string()),
      case_citation_require_all: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      af_min_fd_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      ao_is_pending: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      af_rtb_fine_amount: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      case_election_cycles: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      ao_category: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['F', 'V', 'D', 'R', 'W', 'C', 'S'])),
        ),
      ),
      ao_citation_require_all: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      case_dispositions: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      af_max_rtb_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      case_min_open_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      case_max_close_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      ao_min_request_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      ao_status: v.optional(v.string()),
      case_doc_category_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['1', '2', '3', '4', '5', '6'])),
        ),
      ),
      af_min_rtb_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      ao_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      case_regulatory_citation: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      ao_no: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      case_min_close_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      sort: v.optional(v.string()),
      ao_max_request_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      case_no: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
