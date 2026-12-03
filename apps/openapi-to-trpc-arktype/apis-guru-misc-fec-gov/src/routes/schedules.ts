import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const schedulesRouter = t.router({
  getSchedulesScheduleA: t.procedure
    .input(
      type({
        'max_load_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'max_amount?': 'string',
        'max_image_number?': 'string',
        'contributor_occupation?': 'string[]',
        'recipient_committee_designation?': type("'' | 'A' | 'J' | 'P' | 'U' | 'B' | 'D'").array(),
        'sort_hide_null?': 'boolean',
        'is_individual?': 'boolean',
        'line_number?': 'string',
        'contributor_type?': type("'individual' | 'committee'").array(),
        'recipient_committee_type?': type(
          type.enumerated(
            '',
            'C',
            'D',
            'E',
            'H',
            'I',
            'N',
            'O',
            'P',
            'Q',
            'S',
            'U',
            'V',
            'W',
            'X',
            'Y',
            'Z',
          ),
        ).array(),
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'contributor_zip?': 'string[]',
        'contributor_city?': 'string[]',
        'last_index?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'last_contribution_receipt_amount?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'contributor_id?': 'string[]',
        'recipient_committee_org_type?': type("'' | 'C' | 'L' | 'M' | 'T' | 'V' | 'W'").array(),
        'contributor_state?': 'string[]',
        'sort?': 'string',
        'two_year_transaction_period?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).array(),
        'min_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'committee_id?': 'string[]',
        'contributor_employer?': 'string[]',
        'min_load_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        api_key: 'string',
        'last_contribution_receipt_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'min_image_number?': 'string',
        'contributor_name?': 'string[]',
        'sort_null_only?': 'boolean',
        'image_number?': 'string[]',
        'min_amount?': 'string',
        'max_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleAByEmployer: t.procedure
    .input(
      type({
        'employer?': 'string[]',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_nulls_last?': 'boolean',
        'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'sort_hide_null?': 'boolean',
        'committee_id?': 'string[]',
        api_key: 'string',
        'sort_null_only?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleAByOccupation: t.procedure
    .input(
      type({
        'occupation?': 'string[]',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_nulls_last?': 'boolean',
        'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'sort_hide_null?': 'boolean',
        'committee_id?': 'string[]',
        api_key: 'string',
        'sort_null_only?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleABySize: t.procedure
    .input(
      type({
        'sort_nulls_last?': 'boolean',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'sort_hide_null?': 'boolean',
        'committee_id?': 'string[]',
        api_key: 'string',
        'size?': type('0 | 200 | 500 | 1000 | 2000').array(),
        'sort_null_only?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleABySizeByCandidate: t.procedure
    .input(
      type({
        candidate_id: 'string[]',
        'sort_nulls_last?': 'boolean',
        cycle: type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_hide_null?': 'boolean',
        'election_full?': 'boolean',
        api_key: 'string',
        'sort_null_only?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleAByState: t.procedure
    .input(
      type({
        'hide_null?': 'boolean',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'state?': 'string[]',
        'sort_hide_null?': 'boolean',
        'sort_nulls_last?': 'boolean',
        'committee_id?': 'string[]',
        api_key: 'string',
        'sort_null_only?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleAByStateByCandidate: t.procedure
    .input(
      type({
        candidate_id: 'string[]',
        'sort_nulls_last?': 'boolean',
        cycle: type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_hide_null?': 'boolean',
        'election_full?': 'boolean',
        api_key: 'string',
        'sort_null_only?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleAByStateByCandidateTotals: t.procedure
    .input(
      type({
        candidate_id: 'string[]',
        'sort_nulls_last?': 'boolean',
        cycle: type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_hide_null?': 'boolean',
        'election_full?': 'boolean',
        api_key: 'string',
        'sort_null_only?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleAByStateTotals: t.procedure
    .input(
      type({
        'committee_type?': 'string[]',
        'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'state?': 'string[]',
        'sort_hide_null?': 'boolean',
        'sort_nulls_last?': 'boolean',
        api_key: 'string',
        'sort_null_only?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleAByZip: t.procedure
    .input(
      type({
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'zip?': 'string[]',
        'sort_hide_null?': 'boolean',
        'state?': 'string[]',
        'committee_id?': 'string[]',
        'sort_nulls_last?': 'boolean',
        api_key: 'string',
        'sort_null_only?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleAEfile: t.procedure
    .input(
      type({
        'max_amount?': 'string',
        'contributor_occupation?': 'string[]',
        'max_image_number?': 'string',
        'sort_nulls_last?': 'boolean',
        'sort_hide_null?': 'boolean',
        'line_number?': 'string',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'contributor_city?': 'string[]',
        'contributor_state?': 'string[]',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
        'committee_id?': 'string[]',
        'min_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'contributor_employer?': 'string[]',
        api_key: 'string',
        'contributor_name?': 'string[]',
        'min_image_number?': 'string',
        'sort_null_only?': 'boolean',
        'image_number?': 'string[]',
        'min_amount?': 'string',
        'max_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleASubId: t.procedure
    .input(
      type({
        'max_load_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'max_amount?': 'string',
        'max_image_number?': 'string',
        'contributor_occupation?': 'string[]',
        'recipient_committee_designation?': type("'' | 'A' | 'J' | 'P' | 'U' | 'B' | 'D'").array(),
        'sort_hide_null?': 'boolean',
        'is_individual?': 'boolean',
        'line_number?': 'string',
        'contributor_type?': type("'individual' | 'committee'").array(),
        'recipient_committee_type?': type(
          type.enumerated(
            '',
            'C',
            'D',
            'E',
            'H',
            'I',
            'N',
            'O',
            'P',
            'Q',
            'S',
            'U',
            'V',
            'W',
            'X',
            'Y',
            'Z',
          ),
        ).array(),
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'contributor_zip?': 'string[]',
        'contributor_city?': 'string[]',
        'last_index?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'last_contribution_receipt_amount?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'contributor_id?': 'string[]',
        'recipient_committee_org_type?': type("'' | 'C' | 'L' | 'M' | 'T' | 'V' | 'W'").array(),
        'contributor_state?': 'string[]',
        'sort?': 'string',
        'two_year_transaction_period?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).array(),
        'min_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'committee_id?': 'string[]',
        'contributor_employer?': 'string[]',
        'min_load_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        api_key: 'string',
        'last_contribution_receipt_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'min_image_number?': 'string',
        'contributor_name?': 'string[]',
        'sort_null_only?': 'boolean',
        'image_number?': 'string[]',
        'min_amount?': 'string',
        'max_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        sub_id: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleB: t.procedure
    .input(
      type({
        'disbursement_description?': 'string[]',
        'max_amount?': 'string',
        'max_image_number?': 'string',
        'image_number?': 'string[]',
        'sort_hide_null?': 'boolean',
        'last_disbursement_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'line_number?': 'string',
        'spender_committee_designation?': type("'' | 'A' | 'J' | 'P' | 'U' | 'B' | 'D'").array(),
        'last_disbursement_amount?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'last_index?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'spender_committee_type?': type(
          type.enumerated(
            '',
            'C',
            'D',
            'E',
            'H',
            'I',
            'N',
            'O',
            'P',
            'Q',
            'S',
            'U',
            'V',
            'W',
            'X',
            'Y',
            'Z',
          ),
        ).array(),
        'sort?': 'string',
        'two_year_transaction_period?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).array(),
        'min_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'committee_id?': 'string[]',
        api_key: 'string',
        'disbursement_purpose_category?': 'string[]',
        'recipient_name?': 'string[]',
        'recipient_state?': 'string[]',
        'recipient_city?': 'string[]',
        'min_image_number?': 'string',
        'spender_committee_org_type?': type("'' | 'C' | 'L' | 'M' | 'T' | 'V' | 'W'").array(),
        'sort_null_only?': 'boolean',
        'recipient_committee_id?': 'string[]',
        'min_amount?': 'string',
        'max_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleBByPurpose: t.procedure
    .input(
      type({
        'purpose?': 'string[]',
        'sort_nulls_last?': 'boolean',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'sort_hide_null?': 'boolean',
        'committee_id?': 'string[]',
        api_key: 'string',
        'sort_null_only?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleBByRecipient: t.procedure
    .input(
      type({
        'sort_nulls_last?': 'boolean',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'sort_hide_null?': 'boolean',
        'committee_id?': 'string[]',
        api_key: 'string',
        'recipient_name?': 'string[]',
        'sort_null_only?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleBByRecipientId: t.procedure
    .input(
      type({
        'sort_nulls_last?': 'boolean',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'sort_hide_null?': 'boolean',
        'committee_id?': 'string[]',
        api_key: 'string',
        'sort_null_only?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'recipient_id?': 'string[]',
        'sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleBEfile: t.procedure
    .input(
      type({
        'disbursement_description?': 'string[]',
        'max_amount?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_nulls_last?': 'boolean',
        'sort?': 'string',
        'sort_hide_null?': 'boolean',
        'committee_id?': 'string[]',
        'min_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        api_key: 'string',
        'recipient_state?': 'string[]',
        'recipient_city?': 'string[]',
        'sort_null_only?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'image_number?': 'string[]',
        'min_amount?': 'string',
        'max_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleBSubId: t.procedure
    .input(
      type({
        'disbursement_description?': 'string[]',
        'max_amount?': 'string',
        'max_image_number?': 'string',
        'image_number?': 'string[]',
        'sort_hide_null?': 'boolean',
        'last_disbursement_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'line_number?': 'string',
        'spender_committee_designation?': type("'' | 'A' | 'J' | 'P' | 'U' | 'B' | 'D'").array(),
        'last_disbursement_amount?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'last_index?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'spender_committee_type?': type(
          type.enumerated(
            '',
            'C',
            'D',
            'E',
            'H',
            'I',
            'N',
            'O',
            'P',
            'Q',
            'S',
            'U',
            'V',
            'W',
            'X',
            'Y',
            'Z',
          ),
        ).array(),
        'sort?': 'string',
        'two_year_transaction_period?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).array(),
        'min_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'committee_id?': 'string[]',
        api_key: 'string',
        'disbursement_purpose_category?': 'string[]',
        'recipient_name?': 'string[]',
        'recipient_state?': 'string[]',
        'recipient_city?': 'string[]',
        'min_image_number?': 'string',
        'spender_committee_org_type?': type("'' | 'C' | 'L' | 'M' | 'T' | 'V' | 'W'").array(),
        'sort_null_only?': 'boolean',
        'recipient_committee_id?': 'string[]',
        'min_amount?': 'string',
        'max_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        sub_id: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleC: t.procedure
    .input(
      type({
        'min_incurred_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'candidate_name?': 'string[]',
        'max_amount?': 'string',
        'max_image_number?': 'string',
        'sort_nulls_last?': 'boolean',
        'sort_hide_null?': 'boolean',
        'line_number?': 'string',
        'max_incurred_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'last_index?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'loan_source_name?': 'string[]',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
        'max_payment_to_date?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'min_payment_to_date?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'committee_id?': 'string[]',
        api_key: 'string',
        'min_image_number?': 'string',
        'sort_null_only?': 'boolean',
        'image_number?': 'string[]',
        'min_amount?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleCSubId: t.procedure
    .input(
      type({
        'sort_nulls_last?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_null_only?': 'boolean',
        'sort_hide_null?': 'boolean',
        'sort?': 'string',
        api_key: 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        sub_id: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleD: t.procedure
    .input(
      type({
        'creditor_debtor_name?': 'string[]',
        'max_image_number?': 'string',
        'sort_nulls_last?': 'boolean',
        'max_amount_outstanding_beginning?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'sort_hide_null?': 'boolean',
        'min_payment_period?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'max_amount_incurred?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'nature_of_debt?': 'string',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max_amount_outstanding_close?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'candidate_id?': 'string[]',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'min_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'committee_id?': 'string[]',
        'min_amount_outstanding_close?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        api_key: 'string',
        'max_payment_period?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'min_image_number?': 'string',
        'min_amount_incurred?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'sort_null_only?': 'boolean',
        'image_number?': 'string[]',
        'sort?': 'string',
        'min_amount_outstanding_beginning?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'max_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleDSubId: t.procedure
    .input(
      type({
        'sort_nulls_last?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_null_only?': 'boolean',
        'sort_hide_null?': 'boolean',
        'sort?': 'string',
        api_key: 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        sub_id: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleE: t.procedure
    .input(
      type({
        'max_dissemination_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'sort_hide_null?': 'boolean',
        'payee_name?': 'string[]',
        'q_spender?': 'string[]',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'last_index?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'min_dissemination_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'candidate_office_state?': 'string[]',
        api_key: 'string',
        'filing_form?': 'string[]',
        'sort_null_only?': 'boolean',
        'max_amount?': 'string',
        'max_image_number?': 'string',
        'min_filing_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'sort_nulls_last?': 'boolean',
        'support_oppose_indicator?': type("'S' | 'O'").array(),
        'candidate_office?': type("'' | 'H' | 'S' | 'P'").array(),
        'is_notice?': 'boolean[]',
        'line_number?': 'string',
        'last_expenditure_amount?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'last_expenditure_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'candidate_id?': 'string[]',
        'last_office_total_ytd?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'last_support_oppose_indicator?': 'string',
        'min_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'candidate_party?': 'string[]',
        'committee_id?': 'string[]',
        'min_image_number?': 'string',
        'max_filing_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'candidate_office_district?': 'string[]',
        'min_amount?': 'string',
        'image_number?': 'string[]',
        'sort?': 'string',
        'max_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'most_recent?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleEByCandidate: t.procedure
    .input(
      type({
        'office?': "'house' | 'senate' | 'president'",
        'candidate_id?': 'string[]',
        'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'district?': 'string',
        'state?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'support_oppose?': "'S' | 'O'",
        'election_full?': 'boolean',
        'committee_id?': 'string[]',
        'sort_hide_null?': 'boolean',
        'sort_nulls_last?': 'boolean',
        api_key: 'string',
        'sort_null_only?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleEEfile: t.procedure
    .input(
      type({
        'spender_name?': 'string[]',
        'min_expenditure_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'sort_nulls_last?': 'boolean',
        'max_dissemination_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'support_oppose_indicator?': type("'S' | 'O'").array(),
        'sort_hide_null?': 'boolean',
        'candidate_office?': "'' | 'H' | 'S' | 'P'",
        'is_notice?': 'boolean',
        'payee_name?': 'string[]',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'candidate_search?': 'string[]',
        'max_expenditure_amount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'min_dissemination_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'min_filed_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'candidate_id?': 'string[]',
        'candidate_office_state?': 'string[]',
        'max_filed_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'min_expenditure_amount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'committee_id?': 'string[]',
        'candidate_party?': 'string[]',
        api_key: 'string',
        'max_expenditure_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filing_form?': 'string[]',
        'sort_null_only?': 'boolean',
        'candidate_office_district?': 'string[]',
        'image_number?': 'string[]',
        'sort?': 'string',
        'most_recent?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleETotalsByCandidate: t.procedure
    .input(
      type({
        'candidate_id?': 'string[]',
        'sort_nulls_last?': 'boolean',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'sort_hide_null?': 'boolean',
        'election_full?': 'boolean',
        api_key: 'string',
        'sort_null_only?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleF: t.procedure
    .input(
      type({
        'max_amount?': 'string',
        'max_image_number?': 'string',
        'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'sort_nulls_last?': 'boolean',
        'sort_hide_null?': 'boolean',
        'line_number?': 'string',
        'payee_name?': 'string[]',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'candidate_id?': 'string[]',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'min_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'committee_id?': 'string[]',
        api_key: 'string',
        'min_amount?': 'string',
        'min_image_number?': 'string',
        'sort_null_only?': 'boolean',
        'image_number?': 'string[]',
        'sort?': 'string',
        'max_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleFSubId: t.procedure
    .input(
      type({
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        api_key: 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        sub_id: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
