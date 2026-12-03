import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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
              toStandardSchemaV1(
                Type.Object(
                  {
                    admin_fines: Type.Optional(
                      Type.Array(
                        Type.Object({
                          challenge_outcome: Type.Optional(Type.String()),
                          challenge_receipt_date: Type.Optional(Type.String({ format: 'date' })),
                          check_amount: Type.Optional(Type.Number()),
                          commission_votes: Type.Optional(
                            Type.Array(
                              Type.Object({
                                action: Type.Optional(Type.String()),
                                vote_date: Type.Optional(Type.String({ format: 'date' })),
                              }),
                            ),
                          ),
                          committee_id: Type.Optional(Type.String()),
                          doc_id: Type.Optional(Type.String()),
                          document_highlights: Type.Optional(Type.Object({})),
                          documents: Type.Optional(
                            Type.Array(
                              Type.Object({
                                category: Type.Optional(Type.String()),
                                description: Type.Optional(Type.String()),
                                document_date: Type.Optional(Type.String({ format: 'date' })),
                                document_id: Type.Optional(Type.Integer()),
                                length: Type.Optional(Type.Integer()),
                                url: Type.Optional(Type.String()),
                              }),
                            ),
                          ),
                          final_determination_amount: Type.Optional(Type.Number()),
                          final_determination_date: Type.Optional(Type.String({ format: 'date' })),
                          highlights: Type.Optional(Type.Array(Type.String())),
                          name: Type.Optional(Type.String()),
                          no: Type.Optional(Type.String()),
                          petition_court_decision_date: Type.Optional(
                            Type.String({ format: 'date' }),
                          ),
                          petition_court_filing_date: Type.Optional(
                            Type.String({ format: 'date' }),
                          ),
                          reason_to_believe_action_date: Type.Optional(
                            Type.String({ format: 'date' }),
                          ),
                          reason_to_believe_fine_amount: Type.Optional(Type.Number()),
                          report_type: Type.Optional(Type.String()),
                          report_year: Type.Optional(Type.String()),
                          treasury_referral_amount: Type.Optional(Type.Number()),
                          treasury_referral_date: Type.Optional(Type.String({ format: 'date' })),
                          url: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    adrs: Type.Optional(
                      Type.Array(
                        Type.Object({
                          close_date: Type.Optional(Type.String({ format: 'date' })),
                          commission_votes: Type.Optional(
                            Type.Array(
                              Type.Object({
                                action: Type.Optional(Type.String()),
                                vote_date: Type.Optional(Type.String({ format: 'date' })),
                              }),
                            ),
                          ),
                          dispositions: Type.Optional(
                            Type.Array(
                              Type.Object({
                                citations: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      text: Type.Optional(Type.String()),
                                      title: Type.Optional(Type.String()),
                                      type: Type.Optional(Type.String()),
                                      url: Type.Optional(Type.String()),
                                    }),
                                  ),
                                ),
                                disposition: Type.Optional(Type.String()),
                                penalty: Type.Optional(Type.Number()),
                                respondent: Type.Optional(Type.String()),
                              }),
                            ),
                          ),
                          doc_id: Type.Optional(Type.String()),
                          document_highlights: Type.Optional(Type.Object({})),
                          documents: Type.Optional(
                            Type.Array(
                              Type.Object({
                                category: Type.Optional(Type.String()),
                                description: Type.Optional(Type.String()),
                                document_date: Type.Optional(Type.String({ format: 'date' })),
                                document_id: Type.Optional(Type.Integer()),
                                length: Type.Optional(Type.Integer()),
                                url: Type.Optional(Type.String()),
                              }),
                            ),
                          ),
                          election_cycles: Type.Optional(Type.Integer()),
                          highlights: Type.Optional(Type.Array(Type.String())),
                          name: Type.Optional(Type.String()),
                          no: Type.Optional(Type.String()),
                          open_date: Type.Optional(Type.String({ format: 'date' })),
                          participants: Type.Optional(
                            Type.Array(
                              Type.Object({
                                citations: Type.Optional(Type.Object({})),
                                name: Type.Optional(Type.String()),
                                role: Type.Optional(Type.String()),
                              }),
                            ),
                          ),
                          respondents: Type.Optional(Type.Array(Type.String())),
                          subjects: Type.Optional(Type.Array(Type.String())),
                          url: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    advisory_opinions: Type.Optional(
                      Type.Array(
                        Type.Object({
                          ao_citations: Type.Optional(
                            Type.Array(
                              Type.Object({
                                name: Type.Optional(Type.String()),
                                no: Type.Optional(Type.String()),
                              }),
                            ),
                          ),
                          aos_cited_by: Type.Optional(
                            Type.Array(
                              Type.Object({
                                name: Type.Optional(Type.String()),
                                no: Type.Optional(Type.String()),
                              }),
                            ),
                          ),
                          commenter_names: Type.Optional(Type.Array(Type.String())),
                          document_highlights: Type.Optional(Type.Object({})),
                          documents: Type.Optional(
                            Type.Array(
                              Type.Object({
                                category: Type.Optional(Type.String()),
                                date: Type.Optional(Type.String({ format: 'date' })),
                                description: Type.Optional(Type.String()),
                                document_id: Type.Optional(Type.Integer()),
                                url: Type.Optional(Type.String()),
                              }),
                            ),
                          ),
                          entities: Type.Optional(
                            Type.Array(
                              Type.Object({
                                name: Type.Optional(Type.String()),
                                role: Type.Optional(Type.String()),
                                type: Type.Optional(Type.String()),
                              }),
                            ),
                          ),
                          highlights: Type.Optional(Type.Array(Type.String())),
                          is_pending: Type.Optional(Type.Boolean()),
                          issue_date: Type.Optional(Type.String({ format: 'date' })),
                          name: Type.Optional(Type.String()),
                          no: Type.Optional(Type.String()),
                          regulatory_citations: Type.Optional(
                            Type.Array(
                              Type.Object({
                                part: Type.Optional(Type.Integer()),
                                section: Type.Optional(Type.Integer()),
                                title: Type.Optional(Type.Integer()),
                              }),
                            ),
                          ),
                          representative_names: Type.Optional(Type.Array(Type.String())),
                          request_date: Type.Optional(Type.String({ format: 'date' })),
                          requestor_names: Type.Optional(Type.Array(Type.String())),
                          requestor_types: Type.Optional(Type.Array(Type.String())),
                          status: Type.Optional(Type.String()),
                          statutory_citations: Type.Optional(
                            Type.Array(
                              Type.Object({
                                section: Type.Optional(Type.String()),
                                title: Type.Optional(Type.Integer()),
                              }),
                            ),
                          ),
                          summary: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    murs: Type.Optional(
                      Type.Array(
                        Type.Object({
                          close_date: Type.Optional(Type.String({ format: 'date' })),
                          commission_votes: Type.Optional(
                            Type.Array(
                              Type.Object({
                                action: Type.Optional(Type.String()),
                                vote_date: Type.Optional(Type.String({ format: 'date' })),
                              }),
                            ),
                          ),
                          dispositions: Type.Optional(
                            Type.Array(
                              Type.Object({
                                citations: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      text: Type.Optional(Type.String()),
                                      title: Type.Optional(Type.String()),
                                      type: Type.Optional(Type.String()),
                                      url: Type.Optional(Type.String()),
                                    }),
                                  ),
                                ),
                                disposition: Type.Optional(Type.String()),
                                penalty: Type.Optional(Type.Number()),
                                respondent: Type.Optional(Type.String()),
                              }),
                            ),
                          ),
                          doc_id: Type.Optional(Type.String()),
                          document_highlights: Type.Optional(Type.Object({})),
                          documents: Type.Optional(
                            Type.Array(
                              Type.Object({
                                category: Type.Optional(Type.String()),
                                description: Type.Optional(Type.String()),
                                document_date: Type.Optional(Type.String({ format: 'date' })),
                                document_id: Type.Optional(Type.Integer()),
                                length: Type.Optional(Type.Integer()),
                                url: Type.Optional(Type.String()),
                              }),
                            ),
                          ),
                          election_cycles: Type.Optional(Type.Integer()),
                          highlights: Type.Optional(Type.Array(Type.String())),
                          mur_type: Type.Optional(
                            Type.Union([Type.Literal('current'), Type.Literal('archived')]),
                          ),
                          name: Type.Optional(Type.String()),
                          no: Type.Optional(Type.String()),
                          open_date: Type.Optional(Type.String({ format: 'date' })),
                          participants: Type.Optional(
                            Type.Array(
                              Type.Object({
                                citations: Type.Optional(Type.Object({})),
                                name: Type.Optional(Type.String()),
                                role: Type.Optional(Type.String()),
                              }),
                            ),
                          ),
                          respondents: Type.Optional(Type.Array(Type.String())),
                          subjects: Type.Optional(Type.Array(Type.String())),
                          url: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    regulations: Type.Optional(
                      Type.Array(
                        Type.Object({
                          doc_id: Type.Optional(Type.String()),
                          document_highlights: Type.Optional(Type.Object({})),
                          highlights: Type.Optional(Type.Array(Type.String())),
                          name: Type.Optional(Type.String()),
                          no: Type.Optional(Type.String()),
                          url: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    statutes: Type.Optional(
                      Type.Array(
                        Type.Object({
                          chapter: Type.Optional(Type.String()),
                          doc_id: Type.Optional(Type.String()),
                          document_highlights: Type.Optional(Type.Object({})),
                          highlights: Type.Optional(Type.Array(Type.String())),
                          name: Type.Optional(Type.String()),
                          no: Type.Optional(Type.String()),
                          title: Type.Optional(Type.String()),
                          url: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    total_admin_fines: Type.Optional(
                      Type.Integer({
                        description: 'Total number of Admin Fines matching the search criteria',
                      }),
                    ),
                    total_adrs: Type.Optional(
                      Type.Integer({
                        description: 'Total number of ADRs matching the search criteria',
                      }),
                    ),
                    total_advisory_opinions: Type.Optional(
                      Type.Integer({
                        description:
                          'Total number of Advisory Opinions matching the search criteria',
                      }),
                    ),
                    total_all: Type.Optional(
                      Type.Integer({
                        description: 'Total number of legal documents matching the search criteria',
                      }),
                    ),
                    total_murs: Type.Optional(
                      Type.Integer({
                        description: 'Total number of MURs matching the search criteria',
                      }),
                    ),
                    total_regulations: Type.Optional(
                      Type.Integer({
                        description: 'Total number of Regulations matching the search criteria',
                      }),
                    ),
                    total_statutes: Type.Optional(
                      Type.Integer({
                        description: 'Total number of Statutes matching the search criteria',
                      }),
                    ),
                  },
                  {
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
                  },
                ),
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
    toStandardSchemaV1(
      Type.Object({
        hits_returned: Type.Optional(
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
        af_report_year: Type.Optional(Type.String()),
        case_max_open_date: Type.Optional(Type.String({ format: 'date' })),
        ao_max_issue_date: Type.Optional(Type.String({ format: 'date' })),
        case_statutory_citation: Type.Optional(Type.Array(Type.String())),
        case_respondents: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        ao_min_issue_date: Type.Optional(Type.String({ format: 'date' })),
        af_max_fd_date: Type.Optional(Type.String({ format: 'date' })),
        from_hit: Type.Optional(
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
        af_fd_fine_amount: Type.Optional(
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
        type: Type.Optional(Type.String()),
        api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
        af_name: Type.Optional(Type.Array(Type.String())),
        ao_requestor_type: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal(1),
              Type.Literal(2),
              Type.Literal(3),
              Type.Literal(4),
              Type.Literal(5),
              Type.Literal(6),
              Type.Literal(7),
              Type.Literal(8),
              Type.Literal(9),
              Type.Literal(10),
              Type.Literal(11),
              Type.Literal(12),
              Type.Literal(13),
              Type.Literal(14),
              Type.Literal(15),
              Type.Literal(16),
            ]),
          ),
        ),
        ao_statutory_citation: Type.Optional(Type.Array(Type.String())),
        ao_entity_name: Type.Optional(Type.Array(Type.String())),
        mur_type: Type.Optional(Type.String()),
        ao_regulatory_citation: Type.Optional(Type.Array(Type.String())),
        af_committee_id: Type.Optional(Type.String()),
        ao_requestor: Type.Optional(Type.String()),
        case_citation_require_all: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        af_min_fd_date: Type.Optional(Type.String({ format: 'date' })),
        ao_is_pending: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        af_rtb_fine_amount: Type.Optional(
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
        case_election_cycles: Type.Optional(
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
        ao_category: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('F'),
              Type.Literal('V'),
              Type.Literal('D'),
              Type.Literal('R'),
              Type.Literal('W'),
              Type.Literal('C'),
              Type.Literal('S'),
            ]),
          ),
        ),
        ao_citation_require_all: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        case_dispositions: Type.Optional(Type.Array(Type.String())),
        af_max_rtb_date: Type.Optional(Type.String({ format: 'date' })),
        case_min_open_date: Type.Optional(Type.String({ format: 'date' })),
        case_max_close_date: Type.Optional(Type.String({ format: 'date' })),
        ao_min_request_date: Type.Optional(Type.String({ format: 'date' })),
        ao_status: Type.Optional(Type.String()),
        case_doc_category_id: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('1'),
              Type.Literal('2'),
              Type.Literal('3'),
              Type.Literal('4'),
              Type.Literal('5'),
              Type.Literal('6'),
            ]),
          ),
        ),
        af_min_rtb_date: Type.Optional(Type.String({ format: 'date' })),
        ao_name: Type.Optional(Type.Array(Type.String())),
        case_regulatory_citation: Type.Optional(Type.Array(Type.String())),
        ao_no: Type.Optional(Type.Array(Type.String())),
        case_min_close_date: Type.Optional(Type.String({ format: 'date' })),
        sort: Type.Optional(Type.String()),
        ao_max_request_date: Type.Optional(Type.String({ format: 'date' })),
        case_no: Type.Optional(Type.Array(Type.String())),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
