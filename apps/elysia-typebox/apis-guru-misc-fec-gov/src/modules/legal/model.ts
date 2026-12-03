import { t, type UnwrapSchema } from 'elysia'

export const LegalModel = {
  getLegalSearchQuery: t.Object({
    hits_returned: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    af_report_year: t.Optional(t.String()),
    case_max_open_date: t.Optional(t.Date()),
    ao_max_issue_date: t.Optional(t.Date()),
    case_statutory_citation: t.Optional(t.Array(t.String())),
    case_respondents: t.Optional(t.String()),
    q: t.Optional(t.String()),
    ao_min_issue_date: t.Optional(t.Date()),
    af_max_fd_date: t.Optional(t.Date()),
    from_hit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    af_fd_fine_amount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    type: t.Optional(t.String()),
    api_key: t.String({ default: 'DEMO_KEY' }),
    af_name: t.Optional(t.Array(t.String())),
    ao_requestor_type: t.Optional(
      t.Array(
        t.UnionEnum([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16], {
          default: undefined,
        }),
      ),
    ),
    ao_statutory_citation: t.Optional(t.Array(t.String())),
    ao_entity_name: t.Optional(t.Array(t.String())),
    mur_type: t.Optional(t.String()),
    ao_regulatory_citation: t.Optional(t.Array(t.String())),
    af_committee_id: t.Optional(t.String()),
    ao_requestor: t.Optional(t.String()),
    case_citation_require_all: t.Optional(t.Boolean()),
    af_min_fd_date: t.Optional(t.Date()),
    ao_is_pending: t.Optional(t.Boolean()),
    af_rtb_fine_amount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    case_election_cycles: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ao_category: t.Optional(
      t.Array(t.UnionEnum(['F', 'V', 'D', 'R', 'W', 'C', 'S'], { default: undefined })),
    ),
    ao_citation_require_all: t.Optional(t.Boolean()),
    case_dispositions: t.Optional(t.Array(t.String())),
    af_max_rtb_date: t.Optional(t.Date()),
    case_min_open_date: t.Optional(t.Date()),
    case_max_close_date: t.Optional(t.Date()),
    ao_min_request_date: t.Optional(t.Date()),
    ao_status: t.Optional(t.String()),
    case_doc_category_id: t.Optional(
      t.Array(t.UnionEnum(['1', '2', '3', '4', '5', '6'], { default: undefined })),
    ),
    af_min_rtb_date: t.Optional(t.Date()),
    ao_name: t.Optional(t.Array(t.String())),
    case_regulatory_citation: t.Optional(t.Array(t.String())),
    ao_no: t.Optional(t.Array(t.String())),
    case_min_close_date: t.Optional(t.Date()),
    sort: t.Optional(t.String()),
    ao_max_request_date: t.Optional(t.Date()),
    case_no: t.Optional(t.Array(t.String())),
  }),
  getLegalSearchResponsedefault: t.Object(
    {
      admin_fines: t.Optional(
        t.Array(
          t.Object({
            challenge_outcome: t.Optional(t.String()),
            challenge_receipt_date: t.Optional(t.Date()),
            check_amount: t.Optional(t.Number()),
            commission_votes: t.Optional(
              t.Array(
                t.Object({ action: t.Optional(t.String()), vote_date: t.Optional(t.Date()) }),
              ),
            ),
            committee_id: t.Optional(t.String()),
            doc_id: t.Optional(t.String()),
            document_highlights: t.Optional(t.Object({})),
            documents: t.Optional(
              t.Array(
                t.Object({
                  category: t.Optional(t.String()),
                  description: t.Optional(t.String()),
                  document_date: t.Optional(t.Date()),
                  document_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  length: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  url: t.Optional(t.String()),
                }),
              ),
            ),
            final_determination_amount: t.Optional(t.Number()),
            final_determination_date: t.Optional(t.Date()),
            highlights: t.Optional(t.Array(t.String())),
            name: t.Optional(t.String()),
            no: t.Optional(t.String()),
            petition_court_decision_date: t.Optional(t.Date()),
            petition_court_filing_date: t.Optional(t.Date()),
            reason_to_believe_action_date: t.Optional(t.Date()),
            reason_to_believe_fine_amount: t.Optional(t.Number()),
            report_type: t.Optional(t.String()),
            report_year: t.Optional(t.String()),
            treasury_referral_amount: t.Optional(t.Number()),
            treasury_referral_date: t.Optional(t.Date()),
            url: t.Optional(t.String()),
          }),
        ),
      ),
      adrs: t.Optional(
        t.Array(
          t.Object({
            close_date: t.Optional(t.Date()),
            commission_votes: t.Optional(
              t.Array(
                t.Object({ action: t.Optional(t.String()), vote_date: t.Optional(t.Date()) }),
              ),
            ),
            dispositions: t.Optional(
              t.Array(
                t.Object({
                  citations: t.Optional(
                    t.Array(
                      t.Object({
                        text: t.Optional(t.String()),
                        title: t.Optional(t.String()),
                        type: t.Optional(t.String()),
                        url: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  disposition: t.Optional(t.String()),
                  penalty: t.Optional(t.Number()),
                  respondent: t.Optional(t.String()),
                }),
              ),
            ),
            doc_id: t.Optional(t.String()),
            document_highlights: t.Optional(t.Object({})),
            documents: t.Optional(
              t.Array(
                t.Object({
                  category: t.Optional(t.String()),
                  description: t.Optional(t.String()),
                  document_date: t.Optional(t.Date()),
                  document_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  length: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  url: t.Optional(t.String()),
                }),
              ),
            ),
            election_cycles: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            highlights: t.Optional(t.Array(t.String())),
            name: t.Optional(t.String()),
            no: t.Optional(t.String()),
            open_date: t.Optional(t.Date()),
            participants: t.Optional(
              t.Array(
                t.Object({
                  citations: t.Optional(t.Object({})),
                  name: t.Optional(t.String()),
                  role: t.Optional(t.String()),
                }),
              ),
            ),
            respondents: t.Optional(t.Array(t.String())),
            subjects: t.Optional(t.Array(t.String())),
            url: t.Optional(t.String()),
          }),
        ),
      ),
      advisory_opinions: t.Optional(
        t.Array(
          t.Object({
            ao_citations: t.Optional(
              t.Array(t.Object({ name: t.Optional(t.String()), no: t.Optional(t.String()) })),
            ),
            aos_cited_by: t.Optional(
              t.Array(t.Object({ name: t.Optional(t.String()), no: t.Optional(t.String()) })),
            ),
            commenter_names: t.Optional(t.Array(t.String())),
            document_highlights: t.Optional(t.Object({})),
            documents: t.Optional(
              t.Array(
                t.Object({
                  category: t.Optional(t.String()),
                  date: t.Optional(t.Date()),
                  description: t.Optional(t.String()),
                  document_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  url: t.Optional(t.String()),
                }),
              ),
            ),
            entities: t.Optional(
              t.Array(
                t.Object({
                  name: t.Optional(t.String()),
                  role: t.Optional(t.String()),
                  type: t.Optional(t.String()),
                }),
              ),
            ),
            highlights: t.Optional(t.Array(t.String())),
            is_pending: t.Optional(t.Boolean()),
            issue_date: t.Optional(t.Date()),
            name: t.Optional(t.String()),
            no: t.Optional(t.String()),
            regulatory_citations: t.Optional(
              t.Array(
                t.Object({
                  part: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  section: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  title: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                }),
              ),
            ),
            representative_names: t.Optional(t.Array(t.String())),
            request_date: t.Optional(t.Date()),
            requestor_names: t.Optional(t.Array(t.String())),
            requestor_types: t.Optional(t.Array(t.String())),
            status: t.Optional(t.String()),
            statutory_citations: t.Optional(
              t.Array(
                t.Object({
                  section: t.Optional(t.String()),
                  title: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                }),
              ),
            ),
            summary: t.Optional(t.String()),
          }),
        ),
      ),
      murs: t.Optional(
        t.Array(
          t.Object({
            close_date: t.Optional(t.Date()),
            commission_votes: t.Optional(
              t.Array(
                t.Object({ action: t.Optional(t.String()), vote_date: t.Optional(t.Date()) }),
              ),
            ),
            dispositions: t.Optional(
              t.Array(
                t.Object({
                  citations: t.Optional(
                    t.Array(
                      t.Object({
                        text: t.Optional(t.String()),
                        title: t.Optional(t.String()),
                        type: t.Optional(t.String()),
                        url: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  disposition: t.Optional(t.String()),
                  penalty: t.Optional(t.Number()),
                  respondent: t.Optional(t.String()),
                }),
              ),
            ),
            doc_id: t.Optional(t.String()),
            document_highlights: t.Optional(t.Object({})),
            documents: t.Optional(
              t.Array(
                t.Object({
                  category: t.Optional(t.String()),
                  description: t.Optional(t.String()),
                  document_date: t.Optional(t.Date()),
                  document_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  length: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  url: t.Optional(t.String()),
                }),
              ),
            ),
            election_cycles: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            highlights: t.Optional(t.Array(t.String())),
            mur_type: t.Optional(t.UnionEnum(['current', 'archived'], { default: undefined })),
            name: t.Optional(t.String()),
            no: t.Optional(t.String()),
            open_date: t.Optional(t.Date()),
            participants: t.Optional(
              t.Array(
                t.Object({
                  citations: t.Optional(t.Object({})),
                  name: t.Optional(t.String()),
                  role: t.Optional(t.String()),
                }),
              ),
            ),
            respondents: t.Optional(t.Array(t.String())),
            subjects: t.Optional(t.Array(t.String())),
            url: t.Optional(t.String()),
          }),
        ),
      ),
      regulations: t.Optional(
        t.Array(
          t.Object({
            doc_id: t.Optional(t.String()),
            document_highlights: t.Optional(t.Object({})),
            highlights: t.Optional(t.Array(t.String())),
            name: t.Optional(t.String()),
            no: t.Optional(t.String()),
            url: t.Optional(t.String()),
          }),
        ),
      ),
      statutes: t.Optional(
        t.Array(
          t.Object({
            chapter: t.Optional(t.String()),
            doc_id: t.Optional(t.String()),
            document_highlights: t.Optional(t.Object({})),
            highlights: t.Optional(t.Array(t.String())),
            name: t.Optional(t.String()),
            no: t.Optional(t.String()),
            title: t.Optional(t.String()),
            url: t.Optional(t.String()),
          }),
        ),
      ),
      total_admin_fines: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Total number of Admin Fines matching the search criteria',
        }),
      ),
      total_adrs: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Total number of ADRs matching the search criteria',
        }),
      ),
      total_advisory_opinions: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Total number of Advisory Opinions matching the search criteria',
        }),
      ),
      total_all: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Total number of legal documents matching the search criteria',
        }),
      ),
      total_murs: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Total number of MURs matching the search criteria',
        }),
      ),
      total_regulations: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Total number of Regulations matching the search criteria',
        }),
      ),
      total_statutes: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Total number of Statutes matching the search criteria',
        }),
      ),
    },
    {
      example: {
        admin_fines: [],
        adrs: [],
        advisory_opinions: [
          {
            ao_citations: [{ name: 'Dart & Kraft', no: '1986-42' }],
            aos_cited_by: [
              { name: "Service Corporation Employees' Political Action Committee", no: '2014-11' },
            ],
            commenter_names: [],
            document_highlights: {
              '1': ["officer's willful theft, \n\n<em>embezzlement</em> or act of comparable"],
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
              { name: 'Keane, Benjamin', role: 'Counsel/Representative', type: 'Individual' },
              {
                name: 'Primerica, Inc.',
                role: 'Requestor',
                type: 'Corporation (including LLCs electing corporate status)',
              },
            ],
            highlights: ["officer's willful theft, \n\n<em>embezzlement</em> or act of comparable"],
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
            requestor_types: ['Law Firm', 'Corporation (including LLCs electing corporate status)'],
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
                category: 'Complaint, Responses, Designation of Counsel and Extensions of Time',
                description: 'Consent to Extend the Time to Institute a Civil Law Enforcement Suit',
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
              { citations: {}, name: 'Pitts, Michael David', role: 'Primary Respondent' },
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
    },
  ),
} as const

export type LegalModel = { [k in keyof typeof LegalModel]: UnwrapSchema<(typeof LegalModel)[k]> }
