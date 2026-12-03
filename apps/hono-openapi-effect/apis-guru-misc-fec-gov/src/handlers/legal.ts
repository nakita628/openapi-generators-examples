import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  admin_fines: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        challenge_outcome: Schema.optionalKey(Schema.String),
                        challenge_receipt_date: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ),
                        ),
                        check_amount: Schema.optionalKey(Schema.Number),
                        commission_votes: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              action: Schema.optionalKey(Schema.String),
                              vote_date: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                              ),
                            }),
                          ),
                        ),
                        committee_id: Schema.optionalKey(Schema.String),
                        doc_id: Schema.optionalKey(Schema.String),
                        document_highlights: Schema.optionalKey(Schema.Struct({})),
                        documents: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              category: Schema.optionalKey(Schema.String),
                              description: Schema.optionalKey(Schema.String),
                              document_date: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                              ),
                              document_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              length: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              url: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        final_determination_amount: Schema.optionalKey(Schema.Number),
                        final_determination_date: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ),
                        ),
                        highlights: Schema.optionalKey(Schema.Array(Schema.String)),
                        name: Schema.optionalKey(Schema.String),
                        no: Schema.optionalKey(Schema.String),
                        petition_court_decision_date: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ),
                        ),
                        petition_court_filing_date: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ),
                        ),
                        reason_to_believe_action_date: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ),
                        ),
                        reason_to_believe_fine_amount: Schema.optionalKey(Schema.Number),
                        report_type: Schema.optionalKey(Schema.String),
                        report_year: Schema.optionalKey(Schema.String),
                        treasury_referral_amount: Schema.optionalKey(Schema.Number),
                        treasury_referral_date: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ),
                        ),
                        url: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  adrs: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        close_date: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ),
                        ),
                        commission_votes: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              action: Schema.optionalKey(Schema.String),
                              vote_date: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                              ),
                            }),
                          ),
                        ),
                        dispositions: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              citations: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    text: Schema.optionalKey(Schema.String),
                                    title: Schema.optionalKey(Schema.String),
                                    type: Schema.optionalKey(Schema.String),
                                    url: Schema.optionalKey(Schema.String),
                                  }),
                                ),
                              ),
                              disposition: Schema.optionalKey(Schema.String),
                              penalty: Schema.optionalKey(Schema.Number),
                              respondent: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        doc_id: Schema.optionalKey(Schema.String),
                        document_highlights: Schema.optionalKey(Schema.Struct({})),
                        documents: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              category: Schema.optionalKey(Schema.String),
                              description: Schema.optionalKey(Schema.String),
                              document_date: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                              ),
                              document_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              length: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              url: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        election_cycles: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        highlights: Schema.optionalKey(Schema.Array(Schema.String)),
                        name: Schema.optionalKey(Schema.String),
                        no: Schema.optionalKey(Schema.String),
                        open_date: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ),
                        ),
                        participants: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              citations: Schema.optionalKey(Schema.Struct({})),
                              name: Schema.optionalKey(Schema.String),
                              role: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        respondents: Schema.optionalKey(Schema.Array(Schema.String)),
                        subjects: Schema.optionalKey(Schema.Array(Schema.String)),
                        url: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  advisory_opinions: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        ao_citations: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.optionalKey(Schema.String),
                              no: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        aos_cited_by: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.optionalKey(Schema.String),
                              no: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        commenter_names: Schema.optionalKey(Schema.Array(Schema.String)),
                        document_highlights: Schema.optionalKey(Schema.Struct({})),
                        documents: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              category: Schema.optionalKey(Schema.String),
                              date: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                              ),
                              description: Schema.optionalKey(Schema.String),
                              document_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              url: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        entities: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.optionalKey(Schema.String),
                              role: Schema.optionalKey(Schema.String),
                              type: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        highlights: Schema.optionalKey(Schema.Array(Schema.String)),
                        is_pending: Schema.optionalKey(Schema.Boolean),
                        issue_date: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ),
                        ),
                        name: Schema.optionalKey(Schema.String),
                        no: Schema.optionalKey(Schema.String),
                        regulatory_citations: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              part: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              section: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              title: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            }),
                          ),
                        ),
                        representative_names: Schema.optionalKey(Schema.Array(Schema.String)),
                        request_date: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ),
                        ),
                        requestor_names: Schema.optionalKey(Schema.Array(Schema.String)),
                        requestor_types: Schema.optionalKey(Schema.Array(Schema.String)),
                        status: Schema.optionalKey(Schema.String),
                        statutory_citations: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              section: Schema.optionalKey(Schema.String),
                              title: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            }),
                          ),
                        ),
                        summary: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  murs: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        close_date: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ),
                        ),
                        commission_votes: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              action: Schema.optionalKey(Schema.String),
                              vote_date: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                              ),
                            }),
                          ),
                        ),
                        dispositions: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              citations: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    text: Schema.optionalKey(Schema.String),
                                    title: Schema.optionalKey(Schema.String),
                                    type: Schema.optionalKey(Schema.String),
                                    url: Schema.optionalKey(Schema.String),
                                  }),
                                ),
                              ),
                              disposition: Schema.optionalKey(Schema.String),
                              penalty: Schema.optionalKey(Schema.Number),
                              respondent: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        doc_id: Schema.optionalKey(Schema.String),
                        document_highlights: Schema.optionalKey(Schema.Struct({})),
                        documents: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              category: Schema.optionalKey(Schema.String),
                              description: Schema.optionalKey(Schema.String),
                              document_date: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                              ),
                              document_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              length: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              url: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        election_cycles: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        highlights: Schema.optionalKey(Schema.Array(Schema.String)),
                        mur_type: Schema.optionalKey(Schema.Literals(['current', 'archived'])),
                        name: Schema.optionalKey(Schema.String),
                        no: Schema.optionalKey(Schema.String),
                        open_date: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ),
                        ),
                        participants: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              citations: Schema.optionalKey(Schema.Struct({})),
                              name: Schema.optionalKey(Schema.String),
                              role: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        respondents: Schema.optionalKey(Schema.Array(Schema.String)),
                        subjects: Schema.optionalKey(Schema.Array(Schema.String)),
                        url: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  regulations: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        doc_id: Schema.optionalKey(Schema.String),
                        document_highlights: Schema.optionalKey(Schema.Struct({})),
                        highlights: Schema.optionalKey(Schema.Array(Schema.String)),
                        name: Schema.optionalKey(Schema.String),
                        no: Schema.optionalKey(Schema.String),
                        url: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  statutes: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        chapter: Schema.optionalKey(Schema.String),
                        doc_id: Schema.optionalKey(Schema.String),
                        document_highlights: Schema.optionalKey(Schema.Struct({})),
                        highlights: Schema.optionalKey(Schema.Array(Schema.String)),
                        name: Schema.optionalKey(Schema.String),
                        no: Schema.optionalKey(Schema.String),
                        title: Schema.optionalKey(Schema.String),
                        url: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  total_admin_fines: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Total number of Admin Fines matching the search criteria',
                    }),
                  ),
                  total_adrs: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Total number of ADRs matching the search criteria',
                    }),
                  ),
                  total_advisory_opinions: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Total number of Advisory Opinions matching the search criteria',
                    }),
                  ),
                  total_all: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Total number of legal documents matching the search criteria',
                    }),
                  ),
                  total_murs: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Total number of MURs matching the search criteria',
                    }),
                  ),
                  total_regulations: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Total number of Regulations matching the search criteria',
                    }),
                  ),
                  total_statutes: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Total number of Statutes matching the search criteria',
                    }),
                  ),
                }).annotate({
                  jsonSchemaExamples: [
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        hits_returned: Schema.optionalKey(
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
        af_report_year: Schema.optionalKey(Schema.String),
        case_max_open_date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        ao_max_issue_date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        case_statutory_citation: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        case_respondents: Schema.optionalKey(Schema.String),
        q: Schema.optionalKey(Schema.String),
        ao_min_issue_date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        af_max_fd_date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        from_hit: Schema.optionalKey(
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
        af_fd_fine_amount: Schema.optionalKey(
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
        type: Schema.optionalKey(Schema.String),
        api_key: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('DEMO_KEY'))),
        af_name: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        ao_requestor_type: Schema.optionalKey(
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
                  .pipe(
                    Schema.decodeTo(
                      Schema.Literals([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]),
                    ),
                  ),
              ),
            ),
          ),
        ),
        ao_statutory_citation: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        ao_entity_name: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        mur_type: Schema.optionalKey(Schema.String),
        ao_regulatory_citation: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        af_committee_id: Schema.optionalKey(Schema.String),
        ao_requestor: Schema.optionalKey(Schema.String),
        case_citation_require_all: Schema.optionalKey(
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
        af_min_fd_date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        ao_is_pending: Schema.optionalKey(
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
        af_rtb_fine_amount: Schema.optionalKey(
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
        case_election_cycles: Schema.optionalKey(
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
        ao_category: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.Literals(['F', 'V', 'D', 'R', 'W', 'C', 'S']))),
          ),
        ),
        ao_citation_require_all: Schema.optionalKey(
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
        case_dispositions: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        af_max_rtb_date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        case_min_open_date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        case_max_close_date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        ao_min_request_date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        ao_status: Schema.optionalKey(Schema.String),
        case_doc_category_id: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.Literals(['1', '2', '3', '4', '5', '6']))),
          ),
        ),
        af_min_rtb_date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        ao_name: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        case_regulatory_citation: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        ao_no: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        case_min_close_date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        sort: Schema.optionalKey(Schema.String),
        ao_max_request_date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        case_no: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
