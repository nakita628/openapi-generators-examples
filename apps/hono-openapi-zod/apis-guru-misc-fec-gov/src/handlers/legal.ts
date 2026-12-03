import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z
                .object({
                  admin_fines: z
                    .array(
                      z.object({
                        challenge_outcome: z.string().exactOptional(),
                        challenge_receipt_date: z.iso.date().exactOptional(),
                        check_amount: z.number().exactOptional(),
                        commission_votes: z
                          .array(
                            z.object({
                              action: z.string().exactOptional(),
                              vote_date: z.iso.date().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                        committee_id: z.string().exactOptional(),
                        doc_id: z.string().exactOptional(),
                        document_highlights: z.object({}).exactOptional(),
                        documents: z
                          .array(
                            z.object({
                              category: z.string().exactOptional(),
                              description: z.string().exactOptional(),
                              document_date: z.iso.date().exactOptional(),
                              document_id: z.int().exactOptional(),
                              length: z.int().exactOptional(),
                              url: z.string().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                        final_determination_amount: z.number().exactOptional(),
                        final_determination_date: z.iso.date().exactOptional(),
                        highlights: z.array(z.string()).exactOptional(),
                        name: z.string().exactOptional(),
                        no: z.string().exactOptional(),
                        petition_court_decision_date: z.iso.date().exactOptional(),
                        petition_court_filing_date: z.iso.date().exactOptional(),
                        reason_to_believe_action_date: z.iso.date().exactOptional(),
                        reason_to_believe_fine_amount: z.number().exactOptional(),
                        report_type: z.string().exactOptional(),
                        report_year: z.string().exactOptional(),
                        treasury_referral_amount: z.number().exactOptional(),
                        treasury_referral_date: z.iso.date().exactOptional(),
                        url: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  adrs: z
                    .array(
                      z.object({
                        close_date: z.iso.date().exactOptional(),
                        commission_votes: z
                          .array(
                            z.object({
                              action: z.string().exactOptional(),
                              vote_date: z.iso.date().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                        dispositions: z
                          .array(
                            z.object({
                              citations: z
                                .array(
                                  z.object({
                                    text: z.string().exactOptional(),
                                    title: z.string().exactOptional(),
                                    type: z.string().exactOptional(),
                                    url: z.string().exactOptional(),
                                  }),
                                )
                                .exactOptional(),
                              disposition: z.string().exactOptional(),
                              penalty: z.number().exactOptional(),
                              respondent: z.string().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                        doc_id: z.string().exactOptional(),
                        document_highlights: z.object({}).exactOptional(),
                        documents: z
                          .array(
                            z.object({
                              category: z.string().exactOptional(),
                              description: z.string().exactOptional(),
                              document_date: z.iso.date().exactOptional(),
                              document_id: z.int().exactOptional(),
                              length: z.int().exactOptional(),
                              url: z.string().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                        election_cycles: z.int().exactOptional(),
                        highlights: z.array(z.string()).exactOptional(),
                        name: z.string().exactOptional(),
                        no: z.string().exactOptional(),
                        open_date: z.iso.date().exactOptional(),
                        participants: z
                          .array(
                            z.object({
                              citations: z.object({}).exactOptional(),
                              name: z.string().exactOptional(),
                              role: z.string().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                        respondents: z.array(z.string()).exactOptional(),
                        subjects: z.array(z.string()).exactOptional(),
                        url: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  advisory_opinions: z
                    .array(
                      z.object({
                        ao_citations: z
                          .array(
                            z.object({
                              name: z.string().exactOptional(),
                              no: z.string().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                        aos_cited_by: z
                          .array(
                            z.object({
                              name: z.string().exactOptional(),
                              no: z.string().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                        commenter_names: z.array(z.string()).exactOptional(),
                        document_highlights: z.object({}).exactOptional(),
                        documents: z
                          .array(
                            z.object({
                              category: z.string().exactOptional(),
                              date: z.iso.date().exactOptional(),
                              description: z.string().exactOptional(),
                              document_id: z.int().exactOptional(),
                              url: z.string().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                        entities: z
                          .array(
                            z.object({
                              name: z.string().exactOptional(),
                              role: z.string().exactOptional(),
                              type: z.string().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                        highlights: z.array(z.string()).exactOptional(),
                        is_pending: z.boolean().exactOptional(),
                        issue_date: z.iso.date().exactOptional(),
                        name: z.string().exactOptional(),
                        no: z.string().exactOptional(),
                        regulatory_citations: z
                          .array(
                            z.object({
                              part: z.int().exactOptional(),
                              section: z.int().exactOptional(),
                              title: z.int().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                        representative_names: z.array(z.string()).exactOptional(),
                        request_date: z.iso.date().exactOptional(),
                        requestor_names: z.array(z.string()).exactOptional(),
                        requestor_types: z.array(z.string()).exactOptional(),
                        status: z.string().exactOptional(),
                        statutory_citations: z
                          .array(
                            z.object({
                              section: z.string().exactOptional(),
                              title: z.int().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                        summary: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  murs: z
                    .array(
                      z.object({
                        close_date: z.iso.date().exactOptional(),
                        commission_votes: z
                          .array(
                            z.object({
                              action: z.string().exactOptional(),
                              vote_date: z.iso.date().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                        dispositions: z
                          .array(
                            z.object({
                              citations: z
                                .array(
                                  z.object({
                                    text: z.string().exactOptional(),
                                    title: z.string().exactOptional(),
                                    type: z.string().exactOptional(),
                                    url: z.string().exactOptional(),
                                  }),
                                )
                                .exactOptional(),
                              disposition: z.string().exactOptional(),
                              penalty: z.number().exactOptional(),
                              respondent: z.string().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                        doc_id: z.string().exactOptional(),
                        document_highlights: z.object({}).exactOptional(),
                        documents: z
                          .array(
                            z.object({
                              category: z.string().exactOptional(),
                              description: z.string().exactOptional(),
                              document_date: z.iso.date().exactOptional(),
                              document_id: z.int().exactOptional(),
                              length: z.int().exactOptional(),
                              url: z.string().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                        election_cycles: z.int().exactOptional(),
                        highlights: z.array(z.string()).exactOptional(),
                        mur_type: z.enum(['current', 'archived']).exactOptional(),
                        name: z.string().exactOptional(),
                        no: z.string().exactOptional(),
                        open_date: z.iso.date().exactOptional(),
                        participants: z
                          .array(
                            z.object({
                              citations: z.object({}).exactOptional(),
                              name: z.string().exactOptional(),
                              role: z.string().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                        respondents: z.array(z.string()).exactOptional(),
                        subjects: z.array(z.string()).exactOptional(),
                        url: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  regulations: z
                    .array(
                      z.object({
                        doc_id: z.string().exactOptional(),
                        document_highlights: z.object({}).exactOptional(),
                        highlights: z.array(z.string()).exactOptional(),
                        name: z.string().exactOptional(),
                        no: z.string().exactOptional(),
                        url: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  statutes: z
                    .array(
                      z.object({
                        chapter: z.string().exactOptional(),
                        doc_id: z.string().exactOptional(),
                        document_highlights: z.object({}).exactOptional(),
                        highlights: z.array(z.string()).exactOptional(),
                        name: z.string().exactOptional(),
                        no: z.string().exactOptional(),
                        title: z.string().exactOptional(),
                        url: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  total_admin_fines: z
                    .int()
                    .meta({
                      description: 'Total number of Admin Fines matching the search criteria',
                    })
                    .exactOptional(),
                  total_adrs: z
                    .int()
                    .meta({ description: 'Total number of ADRs matching the search criteria' })
                    .exactOptional(),
                  total_advisory_opinions: z
                    .int()
                    .meta({
                      description: 'Total number of Advisory Opinions matching the search criteria',
                    })
                    .exactOptional(),
                  total_all: z
                    .int()
                    .meta({
                      description: 'Total number of legal documents matching the search criteria',
                    })
                    .exactOptional(),
                  total_murs: z
                    .int()
                    .meta({ description: 'Total number of MURs matching the search criteria' })
                    .exactOptional(),
                  total_regulations: z
                    .int()
                    .meta({
                      description: 'Total number of Regulations matching the search criteria',
                    })
                    .exactOptional(),
                  total_statutes: z
                    .int()
                    .meta({ description: 'Total number of Statutes matching the search criteria' })
                    .exactOptional(),
                })
                .meta({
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
          },
        },
        description: 'Legal search results',
      },
    },
    tags: ['legal'],
  }),
  validator(
    'query',
    z.object({
      hits_returned: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      af_report_year: z.string().exactOptional(),
      case_max_open_date: z.iso.date().exactOptional(),
      ao_max_issue_date: z.iso.date().exactOptional(),
      case_statutory_citation: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      case_respondents: z.string().exactOptional(),
      q: z.string().exactOptional(),
      ao_min_issue_date: z.iso.date().exactOptional(),
      af_max_fd_date: z.iso.date().exactOptional(),
      from_hit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      af_fd_fine_amount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      type: z.string().exactOptional(),
      api_key: z.string().default('DEMO_KEY'),
      af_name: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      ao_requestor_type: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.union([
                z.literal(1),
                z.literal(2),
                z.literal(3),
                z.literal(4),
                z.literal(5),
                z.literal(6),
                z.literal(7),
                z.literal(8),
                z.literal(9),
                z.literal(10),
                z.literal(11),
                z.literal(12),
                z.literal(13),
                z.literal(14),
                z.literal(15),
                z.literal(16),
              ]),
            ),
          ),
        )
        .exactOptional(),
      ao_statutory_citation: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      ao_entity_name: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      mur_type: z.string().exactOptional(),
      ao_regulatory_citation: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      af_committee_id: z.string().exactOptional(),
      ao_requestor: z.string().exactOptional(),
      case_citation_require_all: z.stringbool().exactOptional(),
      af_min_fd_date: z.iso.date().exactOptional(),
      ao_is_pending: z.stringbool().exactOptional(),
      af_rtb_fine_amount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      case_election_cycles: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      ao_category: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['F', 'V', 'D', 'R', 'W', 'C', 'S'])),
        )
        .exactOptional(),
      ao_citation_require_all: z.stringbool().exactOptional(),
      case_dispositions: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      af_max_rtb_date: z.iso.date().exactOptional(),
      case_min_open_date: z.iso.date().exactOptional(),
      case_max_close_date: z.iso.date().exactOptional(),
      ao_min_request_date: z.iso.date().exactOptional(),
      ao_status: z.string().exactOptional(),
      case_doc_category_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['1', '2', '3', '4', '5', '6'])),
        )
        .exactOptional(),
      af_min_rtb_date: z.iso.date().exactOptional(),
      ao_name: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      case_regulatory_citation: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      ao_no: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      case_min_close_date: z.iso.date().exactOptional(),
      sort: z.string().exactOptional(),
      ao_max_request_date: z.iso.date().exactOptional(),
      case_no: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
