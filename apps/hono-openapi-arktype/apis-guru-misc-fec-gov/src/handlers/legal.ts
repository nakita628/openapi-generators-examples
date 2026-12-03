import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                'admin_fines?': type(
                  type({
                    'challenge_outcome?': 'string',
                    'challenge_receipt_date?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                    'check_amount?': 'number',
                    'commission_votes?': type(
                      type({
                        'action?': 'string',
                        'vote_date?': type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      }),
                    ).array(),
                    'committee_id?': 'string',
                    'doc_id?': 'string',
                    'document_highlights?': type({}),
                    'documents?': type(
                      type({
                        'category?': 'string',
                        'description?': 'string',
                        'document_date?': type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                        'document_id?': 'number.integer',
                        'length?': 'number.integer',
                        'url?': 'string',
                      }),
                    ).array(),
                    'final_determination_amount?': 'number',
                    'final_determination_date?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                    'highlights?': 'string[]',
                    'name?': 'string',
                    'no?': 'string',
                    'petition_court_decision_date?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                    'petition_court_filing_date?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                    'reason_to_believe_action_date?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                    'reason_to_believe_fine_amount?': 'number',
                    'report_type?': 'string',
                    'report_year?': 'string',
                    'treasury_referral_amount?': 'number',
                    'treasury_referral_date?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                    'url?': 'string',
                  }),
                ).array(),
                'adrs?': type(
                  type({
                    'close_date?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                    'commission_votes?': type(
                      type({
                        'action?': 'string',
                        'vote_date?': type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      }),
                    ).array(),
                    'dispositions?': type(
                      type({
                        'citations?': type(
                          type({
                            'text?': 'string',
                            'title?': 'string',
                            'type?': 'string',
                            'url?': 'string',
                          }),
                        ).array(),
                        'disposition?': 'string',
                        'penalty?': 'number',
                        'respondent?': 'string',
                      }),
                    ).array(),
                    'doc_id?': 'string',
                    'document_highlights?': type({}),
                    'documents?': type(
                      type({
                        'category?': 'string',
                        'description?': 'string',
                        'document_date?': type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                        'document_id?': 'number.integer',
                        'length?': 'number.integer',
                        'url?': 'string',
                      }),
                    ).array(),
                    'election_cycles?': 'number.integer',
                    'highlights?': 'string[]',
                    'name?': 'string',
                    'no?': 'string',
                    'open_date?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                    'participants?': type(
                      type({ 'citations?': type({}), 'name?': 'string', 'role?': 'string' }),
                    ).array(),
                    'respondents?': 'string[]',
                    'subjects?': 'string[]',
                    'url?': 'string',
                  }),
                ).array(),
                'advisory_opinions?': type(
                  type({
                    'ao_citations?': type(type({ 'name?': 'string', 'no?': 'string' })).array(),
                    'aos_cited_by?': type(type({ 'name?': 'string', 'no?': 'string' })).array(),
                    'commenter_names?': 'string[]',
                    'document_highlights?': type({}),
                    'documents?': type(
                      type({
                        'category?': 'string',
                        'date?': type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                        'description?': 'string',
                        'document_id?': 'number.integer',
                        'url?': 'string',
                      }),
                    ).array(),
                    'entities?': type(
                      type({ 'name?': 'string', 'role?': 'string', 'type?': 'string' }),
                    ).array(),
                    'highlights?': 'string[]',
                    'is_pending?': 'boolean',
                    'issue_date?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                    'name?': 'string',
                    'no?': 'string',
                    'regulatory_citations?': type(
                      type({
                        'part?': 'number.integer',
                        'section?': 'number.integer',
                        'title?': 'number.integer',
                      }),
                    ).array(),
                    'representative_names?': 'string[]',
                    'request_date?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                    'requestor_names?': 'string[]',
                    'requestor_types?': 'string[]',
                    'status?': 'string',
                    'statutory_citations?': type(
                      type({ 'section?': 'string', 'title?': 'number.integer' }),
                    ).array(),
                    'summary?': 'string',
                  }),
                ).array(),
                'murs?': type(
                  type({
                    'close_date?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                    'commission_votes?': type(
                      type({
                        'action?': 'string',
                        'vote_date?': type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      }),
                    ).array(),
                    'dispositions?': type(
                      type({
                        'citations?': type(
                          type({
                            'text?': 'string',
                            'title?': 'string',
                            'type?': 'string',
                            'url?': 'string',
                          }),
                        ).array(),
                        'disposition?': 'string',
                        'penalty?': 'number',
                        'respondent?': 'string',
                      }),
                    ).array(),
                    'doc_id?': 'string',
                    'document_highlights?': type({}),
                    'documents?': type(
                      type({
                        'category?': 'string',
                        'description?': 'string',
                        'document_date?': type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                        'document_id?': 'number.integer',
                        'length?': 'number.integer',
                        'url?': 'string',
                      }),
                    ).array(),
                    'election_cycles?': 'number.integer',
                    'highlights?': 'string[]',
                    'mur_type?': "'current' | 'archived'",
                    'name?': 'string',
                    'no?': 'string',
                    'open_date?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                    'participants?': type(
                      type({ 'citations?': type({}), 'name?': 'string', 'role?': 'string' }),
                    ).array(),
                    'respondents?': 'string[]',
                    'subjects?': 'string[]',
                    'url?': 'string',
                  }),
                ).array(),
                'regulations?': type(
                  type({
                    'doc_id?': 'string',
                    'document_highlights?': type({}),
                    'highlights?': 'string[]',
                    'name?': 'string',
                    'no?': 'string',
                    'url?': 'string',
                  }),
                ).array(),
                'statutes?': type(
                  type({
                    'chapter?': 'string',
                    'doc_id?': 'string',
                    'document_highlights?': type({}),
                    'highlights?': 'string[]',
                    'name?': 'string',
                    'no?': 'string',
                    'title?': 'string',
                    'url?': 'string',
                  }),
                ).array(),
                'total_admin_fines?': type('number.integer').describe(
                  'Total number of Admin Fines matching the search criteria',
                ),
                'total_adrs?': type('number.integer').describe(
                  'Total number of ADRs matching the search criteria',
                ),
                'total_advisory_opinions?': type('number.integer').describe(
                  'Total number of Advisory Opinions matching the search criteria',
                ),
                'total_all?': type('number.integer').describe(
                  'Total number of legal documents matching the search criteria',
                ),
                'total_murs?': type('number.integer').describe(
                  'Total number of MURs matching the search criteria',
                ),
                'total_regulations?': type('number.integer').describe(
                  'Total number of Regulations matching the search criteria',
                ),
                'total_statutes?': type('number.integer').describe(
                  'Total number of Statutes matching the search criteria',
                ),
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
    type({
      'hits_returned?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'af_report_year?': 'string',
      'case_max_open_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'ao_max_issue_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'case_statutory_citation?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'case_respondents?': 'string',
      'q?': 'string',
      'ao_min_issue_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'af_max_fd_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'from_hit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'af_fd_fine_amount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'type?': 'string',
      api_key: 'string',
      'af_name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ao_requestor_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .pipe(type.enumerated(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16)),
        ).array(),
      ),
      'ao_statutory_citation?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ao_entity_name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'mur_type?': 'string',
      'ao_regulatory_citation?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'af_committee_id?': 'string',
      'ao_requestor?': 'string',
      'case_citation_require_all?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'af_min_fd_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'ao_is_pending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'af_rtb_fine_amount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'case_election_cycles?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'ao_category?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'F' | 'V' | 'D' | 'R' | 'W' | 'C' | 'S'").array(),
      ),
      'ao_citation_require_all?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'case_dispositions?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'af_max_rtb_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'case_min_open_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'case_max_close_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'ao_min_request_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'ao_status?': 'string',
      'case_doc_category_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'1' | '2' | '3' | '4' | '5' | '6'").array(),
      ),
      'af_min_rtb_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'ao_name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'case_regulatory_citation?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ao_no?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'case_min_close_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'sort?': 'string',
      'ao_max_request_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'case_no?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
