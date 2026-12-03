import { Elysia } from 'elysia'
import {
  CommitteeHistorySchema,
  EFilingsSchema,
  IETotalsByCandidateSchema,
  IETotalsByCandidatePageSchema,
  OffsetInfoSchema,
  ScheduleASchema,
  ScheduleAByEmployerSchema,
  ScheduleAByEmployerPageSchema,
  ScheduleAByOccupationSchema,
  ScheduleAByOccupationPageSchema,
  ScheduleABySizeSchema,
  ScheduleABySizeCandidateSchema,
  ScheduleABySizeCandidatePageSchema,
  ScheduleABySizePageSchema,
  ScheduleAByStateSchema,
  ScheduleAByStateCandidateSchema,
  ScheduleAByStateCandidatePageSchema,
  ScheduleAByStatePageSchema,
  ScheduleAByStateRecipientTotalsSchema,
  ScheduleAByStateRecipientTotalsPageSchema,
  ScheduleAByZipSchema,
  ScheduleAByZipPageSchema,
  ScheduleAEfileSchema,
  ScheduleAEfilePageSchema,
  ScheduleAPageSchema,
  ScheduleBSchema,
  ScheduleBByPurposeSchema,
  ScheduleBByPurposePageSchema,
  ScheduleBByRecipientSchema,
  ScheduleBByRecipientIDSchema,
  ScheduleBByRecipientIDPageSchema,
  ScheduleBByRecipientPageSchema,
  ScheduleBEfileSchema,
  ScheduleBEfilePageSchema,
  ScheduleBPageSchema,
  ScheduleESchema,
  ScheduleEByCandidateSchema,
  ScheduleEByCandidatePageSchema,
  ScheduleEEfileSchema,
  ScheduleEEfilePageSchema,
  ScheduleEPageSchema,
  SeekInfoSchema,
} from '../../components/schemas'
import { SchedulesModel } from './model'

export const schedules = new Elysia()
  .model({
    CommitteeHistory: CommitteeHistorySchema,
    EFilings: EFilingsSchema,
    IETotalsByCandidate: IETotalsByCandidateSchema,
    IETotalsByCandidatePage: IETotalsByCandidatePageSchema,
    OffsetInfo: OffsetInfoSchema,
    ScheduleA: ScheduleASchema,
    ScheduleAByEmployer: ScheduleAByEmployerSchema,
    ScheduleAByEmployerPage: ScheduleAByEmployerPageSchema,
    ScheduleAByOccupation: ScheduleAByOccupationSchema,
    ScheduleAByOccupationPage: ScheduleAByOccupationPageSchema,
    ScheduleABySize: ScheduleABySizeSchema,
    ScheduleABySizeCandidate: ScheduleABySizeCandidateSchema,
    ScheduleABySizeCandidatePage: ScheduleABySizeCandidatePageSchema,
    ScheduleABySizePage: ScheduleABySizePageSchema,
    ScheduleAByState: ScheduleAByStateSchema,
    ScheduleAByStateCandidate: ScheduleAByStateCandidateSchema,
    ScheduleAByStateCandidatePage: ScheduleAByStateCandidatePageSchema,
    ScheduleAByStatePage: ScheduleAByStatePageSchema,
    ScheduleAByStateRecipientTotals: ScheduleAByStateRecipientTotalsSchema,
    ScheduleAByStateRecipientTotalsPage: ScheduleAByStateRecipientTotalsPageSchema,
    ScheduleAByZip: ScheduleAByZipSchema,
    ScheduleAByZipPage: ScheduleAByZipPageSchema,
    ScheduleAEfile: ScheduleAEfileSchema,
    ScheduleAEfilePage: ScheduleAEfilePageSchema,
    ScheduleAPage: ScheduleAPageSchema,
    ScheduleB: ScheduleBSchema,
    ScheduleBByPurpose: ScheduleBByPurposeSchema,
    ScheduleBByPurposePage: ScheduleBByPurposePageSchema,
    ScheduleBByRecipient: ScheduleBByRecipientSchema,
    ScheduleBByRecipientID: ScheduleBByRecipientIDSchema,
    ScheduleBByRecipientIDPage: ScheduleBByRecipientIDPageSchema,
    ScheduleBByRecipientPage: ScheduleBByRecipientPageSchema,
    ScheduleBEfile: ScheduleBEfileSchema,
    ScheduleBEfilePage: ScheduleBEfilePageSchema,
    ScheduleBPage: ScheduleBPageSchema,
    ScheduleE: ScheduleESchema,
    ScheduleEByCandidate: ScheduleEByCandidateSchema,
    ScheduleEByCandidatePage: ScheduleEByCandidatePageSchema,
    ScheduleEEfile: ScheduleEEfileSchema,
    ScheduleEEfilePage: ScheduleEEfilePageSchema,
    ScheduleEPage: ScheduleEPageSchema,
    SeekInfo: SeekInfoSchema,
  })
  .get('/schedules/schedule_a', ({ query }) => { throw new Error('Not implemented') }, {
    query: SchedulesModel.getSchedulesSchedule_aQuery,
    response: { default: 'ScheduleAPage' },
    detail: {
      tags: ['receipts'],
      description:
        '\nThis description is for both ​`/schedules​/schedule_a​/` and ​ `/schedules​/schedule_a​/{sub_id}​/`.\n\nThis endpoint provides itemized receipts. Schedule A records describe itemized receipts, including contributions from individuals. If you are interested in contributions from an individual, use the `/schedules/schedule_a/` endpoint. For a more complete description of all Schedule A records visit [About receipts data](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/about-receipts-data/). If you are interested in our "is_individual" methodology visit our [methodology page](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/methodology/).\n\n​The `/schedules​/schedule_a​/` endpoint is not paginated by page number. This endpoint uses keyset pagination to improve query performance and these indices are required to properly page through this large dataset. To request the next page, you should append the values found in the `last_indexes` object from pagination to the URL of your last request as additional parameters. \nFor example, when sorting by `contribution_receipt_date`, you might receive a page of results with the two scenarios of following pagination information:\n\ncase #1:\n```\npagination: {\n    pages: 2152643,\n    per_page: 20,\n    count: 43052850,\n    last_indexes: {\n        last_index: "230880619",\n        last_contribution_receipt_date: "2014-01-01"\n    }\n}\n```\n<br/>\ncase #2 (results which include contribution_receipt_date = NULL):\n\n```\npagination: {\n    pages: 2152644,\n    per_page: 20,\n    count: 43052850,\n    last_indexes: {\n        last_index: "230880639",\n        sort_null_only: True\n    }\n}\n```\nTo fetch the next page of sorted results, append `last_index=230880619` and `last_contribution_receipt_date=2014-01-01` to the URL and when reaching `contribution_receipt_date=NULL`, append `last_index=230880639` and `sort_null_only=True`. We strongly advise paging through these results using sort indices. The default sort is acending by `contribution_receipt_date` (`deprecated`, will be descending). If you do not page using sort indices, some transactions may be unintentionally filtered out.\n\nCalls to ​`/schedules​/schedule_a​/` may return many records. For large result sets, the record counts found in the pagination object are approximate; you will need to page through the records until no records are returned.\n\nTo avoid throwing the "out of range" exception on the last page, one recommandation is to use total count and `per_page` to control the traverse loop of results.\n\n​The `/schedules​/schedule_a​/{sub_id}​/` endpoint returns a single transaction, but it does include a pagination object class. Please ignore the information in that object class.\n\n',
      operationId: 'getSchedulesSchedule_a',
    },
  })
  .get('/schedules/schedule_a/by_employer', ({ query }) => { throw new Error('Not implemented') }, {
    query: SchedulesModel.getSchedulesSchedule_aBy_employerQuery,
    response: { default: 'ScheduleAByEmployerPage' },
    detail: {
      tags: ['receipts'],
      description:
        '\nThis endpoint provides itemized individual contributions received by a committee, aggregated by the contributor’s employer name. If you are interested in our “is_individual” methodology, review the [methodology page](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/methodology). Unitemized individual contributions are not included.\n',
      operationId: 'getSchedulesSchedule_aBy_employer',
    },
  })
  .get('/schedules/schedule_a/by_occupation', ({ query }) => { throw new Error('Not implemented') }, {
    query: SchedulesModel.getSchedulesSchedule_aBy_occupationQuery,
    response: { default: 'ScheduleAByOccupationPage' },
    detail: {
      tags: ['receipts'],
      description:
        '\nThis endpoint provides itemized individual contributions received by a committee, aggregated by the contributor’s occupation. If you are interested in our “is_individual” methodology, review the [methodology page](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/methodology). Unitemized individual contributions are not included.\n',
      operationId: 'getSchedulesSchedule_aBy_occupation',
    },
  })
  .get('/schedules/schedule_a/by_size', ({ query }) => { throw new Error('Not implemented') }, {
    query: SchedulesModel.getSchedulesSchedule_aBy_sizeQuery,
    response: { default: 'ScheduleABySizePage' },
    detail: {
      tags: ['receipts'],
      description:
        '\nThis endpoint provides individual contributions received by a committee, aggregated by size:\n\n```\n - $200 and under\n - $200.01 - $499.99\n - $500 - $999.99\n - $1000 - $1999.99\n - $2000 +\n```\n\nThe $200.00 and under category includes contributions of $200 or less combined with unitemized individual contributions.\n',
      operationId: 'getSchedulesSchedule_aBy_size',
    },
  })
  .get('/schedules/schedule_a/by_size/by_candidate', ({ query }) => { throw new Error('Not implemented') }, {
    query: SchedulesModel.getSchedulesSchedule_aBy_sizeBy_candidateQuery,
    response: { default: 'ScheduleABySizeCandidatePage' },
    detail: {
      tags: ['receipts'],
      description:
        '\nThis endpoint provides itemized individual contributions received by a committee, aggregated by size of contribution and candidate. If you are interested in our “is_individual” methodology, review the [methodology page](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/methodology). Unitemized individual contributions are not included.\n',
      operationId: 'getSchedulesSchedule_aBy_sizeBy_candidate',
    },
  })
  .get('/schedules/schedule_a/by_state', ({ query }) => { throw new Error('Not implemented') }, {
    query: SchedulesModel.getSchedulesSchedule_aBy_stateQuery,
    response: { default: 'ScheduleAByStatePage' },
    detail: {
      tags: ['receipts'],
      description:
        '\nThis endpoint provides itemized individual contributions received by a committee, aggregated by the contributor’s state. If you are interested in our “is_individual” methodology, review the [methodology page](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/methodology). Unitemized individual contributions are not included.\n',
      operationId: 'getSchedulesSchedule_aBy_state',
    },
  })
  .get('/schedules/schedule_a/by_state/by_candidate', ({ query }) => { throw new Error('Not implemented') }, {
    query: SchedulesModel.getSchedulesSchedule_aBy_stateBy_candidateQuery,
    response: { default: 'ScheduleAByStateCandidatePage' },
    detail: {
      tags: ['receipts'],
      description:
        '\nThis endpoint provides itemized individual contributions received by a committee, aggregated by contributor’s state and candidate. If you are interested in our “is_individual” methodology, review the [methodology page](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/methodology). Unitemized individual contributions are not included.\n',
      operationId: 'getSchedulesSchedule_aBy_stateBy_candidate',
    },
  })
  .get('/schedules/schedule_a/by_state/by_candidate/totals', ({ query }) => { throw new Error('Not implemented') }, {
    query: SchedulesModel.getSchedulesSchedule_aBy_stateBy_candidateTotalsQuery,
    response: { default: 'ScheduleAByStateCandidatePage' },
    detail: {
      tags: ['receipts'],
      description:
        '\nItemized individual contributions aggregated by contributor’s state, candidate, committee type and cycle. If you are interested in our “is_individual” methodology, review the [methodology page](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/methodology). Unitemized individual contributions are not included.\n\n',
      operationId: 'getSchedulesSchedule_aBy_stateBy_candidateTotals',
    },
  })
  .get('/schedules/schedule_a/by_state/totals', ({ query }) => { throw new Error('Not implemented') }, {
    query: SchedulesModel.getSchedulesSchedule_aBy_stateTotalsQuery,
    response: { default: 'ScheduleAByStateRecipientTotalsPage' },
    detail: {
      tags: ['receipts'],
      description:
        '\nThis endpoint provides itemized individual contributions received by a committee, aggregated by contributor’s state, committee type and cycle. If you are interested in our “is_individual” methodology, review the [methodology page](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/methodology). Unitemized individual contributions are not included.\n',
      operationId: 'getSchedulesSchedule_aBy_stateTotals',
    },
  })
  .get('/schedules/schedule_a/by_zip', ({ query }) => { throw new Error('Not implemented') }, {
    query: SchedulesModel.getSchedulesSchedule_aBy_zipQuery,
    response: { default: 'ScheduleAByZipPage' },
    detail: {
      tags: ['receipts'],
      description:
        '\nThis endpoint provides itemized individual contributions received by a committee, aggregated by the contributor’s ZIP code. If you are interested in our “is_individual” methodology, review the [methodology page](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/methodology). Unitemized individual contributions are not included.\n',
      operationId: 'getSchedulesSchedule_aBy_zip',
    },
  })
  .get('/schedules/schedule_a/efile', ({ query }) => { throw new Error('Not implemented') }, {
    query: SchedulesModel.getSchedulesSchedule_aEfileQuery,
    response: { default: 'ScheduleAEfilePage' },
    detail: {
      tags: ['receipts'],
      description:
        "\nEfiling endpoints provide real-time campaign finance data received from electronic filers. Efiling endpoints only contain the most recent four months of data and don't contain the processed and coded data that you can find on other endpoints.\n",
      operationId: 'getSchedulesSchedule_aEfile',
    },
  })
  .get('/schedules/schedule_a/:sub_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SchedulesModel.getSchedulesSchedule_aBySub_idParams,
    query: SchedulesModel.getSchedulesSchedule_aBySub_idQuery,
    response: { default: 'ScheduleAPage' },
    detail: {
      tags: ['receipts'],
      description:
        '\nThis description is for both ​`/schedules​/schedule_a​/` and ​ `/schedules​/schedule_a​/{sub_id}​/`.\n\nThis endpoint provides itemized receipts. Schedule A records describe itemized receipts, including contributions from individuals. If you are interested in contributions from an individual, use the `/schedules/schedule_a/` endpoint. For a more complete description of all Schedule A records visit [About receipts data](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/about-receipts-data/). If you are interested in our "is_individual" methodology visit our [methodology page](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/methodology/).\n\n​The `/schedules​/schedule_a​/` endpoint is not paginated by page number. This endpoint uses keyset pagination to improve query performance and these indices are required to properly page through this large dataset. To request the next page, you should append the values found in the `last_indexes` object from pagination to the URL of your last request as additional parameters. \nFor example, when sorting by `contribution_receipt_date`, you might receive a page of results with the two scenarios of following pagination information:\n\ncase #1:\n```\npagination: {\n    pages: 2152643,\n    per_page: 20,\n    count: 43052850,\n    last_indexes: {\n        last_index: "230880619",\n        last_contribution_receipt_date: "2014-01-01"\n    }\n}\n```\n<br/>\ncase #2 (results which include contribution_receipt_date = NULL):\n\n```\npagination: {\n    pages: 2152644,\n    per_page: 20,\n    count: 43052850,\n    last_indexes: {\n        last_index: "230880639",\n        sort_null_only: True\n    }\n}\n```\nTo fetch the next page of sorted results, append `last_index=230880619` and `last_contribution_receipt_date=2014-01-01` to the URL and when reaching `contribution_receipt_date=NULL`, append `last_index=230880639` and `sort_null_only=True`. We strongly advise paging through these results using sort indices. The default sort is acending by `contribution_receipt_date` (`deprecated`, will be descending). If you do not page using sort indices, some transactions may be unintentionally filtered out.\n\nCalls to ​`/schedules​/schedule_a​/` may return many records. For large result sets, the record counts found in the pagination object are approximate; you will need to page through the records until no records are returned.\n\nTo avoid throwing the "out of range" exception on the last page, one recommandation is to use total count and `per_page` to control the traverse loop of results.\n\n​The `/schedules​/schedule_a​/{sub_id}​/` endpoint returns a single transaction, but it does include a pagination object class. Please ignore the information in that object class.\n\n',
      operationId: 'getSchedulesSchedule_aBySub_id',
    },
  })
  .get('/schedules/schedule_b', ({ query }) => { throw new Error('Not implemented') }, {
    query: SchedulesModel.getSchedulesSchedule_bQuery,
    response: { default: 'ScheduleBPage' },
    detail: {
      tags: ['disbursements'],
      description:
        '\nSchedule B filings describe itemized disbursements. This data\nexplains how committees and other filers spend their money. These figures are\nreported as part of forms F3, F3X and F3P.\n\nThe data is divided in two-year periods, called `two_year_transaction_period`, which\nis derived from the `report_year` submitted of the corresponding form. If no value is supplied, the results will\ndefault to the most recent two-year period that is named after the ending,\neven-numbered year.\n\nDue to the large quantity of Schedule B filings, this endpoint is not paginated by\npage number. Instead, you can request the next page of results by adding the values in\nthe `last_indexes` object from `pagination` to the URL of your last request. For\nexample, when sorting by `disbursement_date`, you might receive a page of\nresults with the following pagination information:\n\n```\npagination: {\n    pages: 965191,\n    per_page: 20,\n    count: 19303814,\n    last_indexes: {\n        last_index: "230906248",\n        last_disbursement_date: "2014-07-04"\n    }\n}\n```\n\nTo fetch the next page of sorted results, append `last_index=230906248` and\n`last_disbursement_date=2014-07-04` to the URL.  We strongly advise paging through\nthese results by using the sort indices (defaults to sort by disbursement date, e.g.\n`last_disbursement_date`), otherwise some resources may be unintentionally filtered out.\nThis resource uses keyset pagination to improve query performance\nand these indices are required to properly page through this large dataset.\n\nNote: because the Schedule B data includes many records, counts for\nlarge result sets are approximate; you will want to page through the records until no records are returned.\n',
      operationId: 'getSchedulesSchedule_b',
    },
  })
  .get('/schedules/schedule_b/by_purpose', ({ query }) => { throw new Error('Not implemented') }, {
    query: SchedulesModel.getSchedulesSchedule_bBy_purposeQuery,
    response: { default: 'ScheduleBByPurposePage' },
    detail: {
      tags: ['disbursements'],
      description:
        '\nSchedule B disbursements aggregated by disbursement purpose category. To avoid double counting,\nmemoed items are not included.\nPurpose is a combination of transaction codes, category codes and disbursement description.\nInspect the `disbursement_purpose` sql function within the migrations for more details.\n',
      operationId: 'getSchedulesSchedule_bBy_purpose',
    },
  })
  .get('/schedules/schedule_b/by_recipient', ({ query }) => { throw new Error('Not implemented') }, {
    query: SchedulesModel.getSchedulesSchedule_bBy_recipientQuery,
    response: { default: 'ScheduleBByRecipientPage' },
    detail: {
      tags: ['disbursements'],
      description:
        '\nSchedule B disbursements aggregated by recipient name. To avoid double counting,\nmemoed items are not included.\n',
      operationId: 'getSchedulesSchedule_bBy_recipient',
    },
  })
  .get('/schedules/schedule_b/by_recipient_id', ({ query }) => { throw new Error('Not implemented') }, {
    query: SchedulesModel.getSchedulesSchedule_bBy_recipient_idQuery,
    response: { default: 'ScheduleBByRecipientIDPage' },
    detail: {
      tags: ['disbursements'],
      description:
        '\nSchedule B disbursements aggregated by recipient committee ID, if applicable.\nTo avoid double counting, memoed items are not included.\n',
      operationId: 'getSchedulesSchedule_bBy_recipient_id',
    },
  })
  .get('/schedules/schedule_b/efile', ({ query }) => { throw new Error('Not implemented') }, {
    query: SchedulesModel.getSchedulesSchedule_bEfileQuery,
    response: { default: 'ScheduleBEfilePage' },
    detail: {
      tags: ['disbursements'],
      description:
        "\nEfiling endpoints provide real-time campaign finance data received from electronic filers. Efiling endpoints only contain the most recent four months of data and don't contain the processed and coded data that you can find on other endpoints.\n",
      operationId: 'getSchedulesSchedule_bEfile',
    },
  })
  .get('/schedules/schedule_b/:sub_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SchedulesModel.getSchedulesSchedule_bBySub_idParams,
    query: SchedulesModel.getSchedulesSchedule_bBySub_idQuery,
    response: { default: 'ScheduleBPage' },
    detail: {
      tags: ['disbursements'],
      description:
        '\nSchedule B filings describe itemized disbursements. This data\nexplains how committees and other filers spend their money. These figures are\nreported as part of forms F3, F3X and F3P.\n\nThe data is divided in two-year periods, called `two_year_transaction_period`, which\nis derived from the `report_year` submitted of the corresponding form. If no value is supplied, the results will\ndefault to the most recent two-year period that is named after the ending,\neven-numbered year.\n\nDue to the large quantity of Schedule B filings, this endpoint is not paginated by\npage number. Instead, you can request the next page of results by adding the values in\nthe `last_indexes` object from `pagination` to the URL of your last request. For\nexample, when sorting by `disbursement_date`, you might receive a page of\nresults with the following pagination information:\n\n```\npagination: {\n    pages: 965191,\n    per_page: 20,\n    count: 19303814,\n    last_indexes: {\n        last_index: "230906248",\n        last_disbursement_date: "2014-07-04"\n    }\n}\n```\n\nTo fetch the next page of sorted results, append `last_index=230906248` and\n`last_disbursement_date=2014-07-04` to the URL.  We strongly advise paging through\nthese results by using the sort indices (defaults to sort by disbursement date, e.g.\n`last_disbursement_date`), otherwise some resources may be unintentionally filtered out.\nThis resource uses keyset pagination to improve query performance\nand these indices are required to properly page through this large dataset.\n\nNote: because the Schedule B data includes many records, counts for\nlarge result sets are approximate; you will want to page through the records until no records are returned.\n',
      operationId: 'getSchedulesSchedule_bBySub_id',
    },
  })
  .get('/schedules/schedule_c', ({ query }) => { throw new Error('Not implemented') }, {
    query: SchedulesModel.getSchedulesSchedule_cQuery,
    response: { default: SchedulesModel.getSchedulesSchedule_cResponsedefault },
    detail: {
      tags: ['loans'],
      description:
        '\nSchedule C shows all loans, endorsements and loan guarantees a committee\nreceives or makes.\n\nThe committee continues to report the loan until it is repaid.\n',
      operationId: 'getSchedulesSchedule_c',
    },
  })
  .get('/schedules/schedule_c/:sub_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SchedulesModel.getSchedulesSchedule_cBySub_idParams,
    query: SchedulesModel.getSchedulesSchedule_cBySub_idQuery,
    response: { default: SchedulesModel.getSchedulesSchedule_cBySub_idResponsedefault },
    detail: {
      tags: ['loans'],
      description:
        '\nSchedule C shows all loans, endorsements and loan guarantees a committee\nreceives or makes.\n\nThe committee continues to report the loan until it is repaid.\n',
      operationId: 'getSchedulesSchedule_cBySub_id',
    },
  })
  .get('/schedules/schedule_d', ({ query }) => { throw new Error('Not implemented') }, {
    query: SchedulesModel.getSchedulesSchedule_dQuery,
    response: { default: SchedulesModel.getSchedulesSchedule_dResponsedefault },
    detail: {
      tags: ['debts'],
      description:
        '\nSchedule D, it shows debts and obligations owed to or by the committee that are\nrequired to be disclosed.\n\n\n',
      operationId: 'getSchedulesSchedule_d',
    },
  })
  .get('/schedules/schedule_d/:sub_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SchedulesModel.getSchedulesSchedule_dBySub_idParams,
    query: SchedulesModel.getSchedulesSchedule_dBySub_idQuery,
    response: { default: SchedulesModel.getSchedulesSchedule_dBySub_idResponsedefault },
    detail: {
      tags: ['debts'],
      description:
        '\nSchedule D, it shows debts and obligations owed to or by the committee that are\nrequired to be disclosed.\n\n\n',
      operationId: 'getSchedulesSchedule_dBySub_id',
    },
  })
  .get('/schedules/schedule_e', ({ query }) => { throw new Error('Not implemented') }, {
    query: SchedulesModel.getSchedulesSchedule_eQuery,
    response: { default: 'ScheduleEPage' },
    detail: {
      tags: ['independent expenditures'],
      description:
        '\nSchedule E covers the line item expenditures for independent expenditures. For example, if a super PAC\nbought ads on TV to oppose a federal candidate, each ad purchase would be recorded here with\nthe expenditure amount, name and id of the candidate, and whether the ad supported or opposed the candidate.\n\nAn independent expenditure is an expenditure for a communication "expressly advocating the election or\ndefeat of a clearly identified candidate that is not made in cooperation, consultation, or concert with,\nor at the request or suggestion of, a candidate, a candidate’s authorized committee, or their agents, or\na political party or its agents."\n\nAggregates by candidate do not include 24 and 48 hour reports. This ensures we don\'t double count expenditures\nand the totals are more accurate. You can still find the information from 24 and 48 hour reports in\n`/schedule/schedule_e/`.\n\nDue to the large quantity of Schedule E filings, this endpoint is not paginated by\npage number. Instead, you can request the next page of results by adding the values in\nthe `last_indexes` object from `pagination` to the URL of your last request. For\nexample, when sorting by `expenditure_amount`, you might receive a page of\nresults with the following pagination information:\n\n```\n "pagination": {\n    "count": 152623,\n    "last_indexes": {\n      "last_index": "3023037",\n      "last_expenditure_amount": -17348.5\n    },\n    "per_page": 20,\n    "pages": 7632\n  }\n}\n```\n\nTo fetch the next page of sorted results, append `last_index=3023037` and\n`last_expenditure_amount=` to the URL.  We strongly advise paging through\nthese results by using the sort indices (defaults to sort by disbursement date,\ne.g. `last_disbursement_date`), otherwise some resources may be unintentionally\nfiltered out.  This resource uses keyset pagination to improve query performance\nand these indices are required to properly page through this large dataset.\n\nNote: because the Schedule E data includes many records, counts for\nlarge result sets are approximate; you will want to page through the records until no records are returned.\n',
      operationId: 'getSchedulesSchedule_e',
    },
  })
  .get('/schedules/schedule_e/by_candidate', ({ query }) => { throw new Error('Not implemented') }, {
    query: SchedulesModel.getSchedulesSchedule_eBy_candidateQuery,
    response: { default: 'ScheduleEByCandidatePage' },
    detail: {
      tags: ['independent expenditures'],
      description:
        '\nSchedule E receipts aggregated by recipient candidate. To avoid double\ncounting, memoed items are not included.\n',
      operationId: 'getSchedulesSchedule_eBy_candidate',
    },
  })
  .get('/schedules/schedule_e/efile', ({ query }) => { throw new Error('Not implemented') }, {
    query: SchedulesModel.getSchedulesSchedule_eEfileQuery,
    response: { default: 'ScheduleEEfilePage' },
    detail: {
      tags: ['independent expenditures'],
      description:
        "\nEfiling endpoints provide real-time campaign finance data received from electronic filers. Efiling endpoints only contain the most recent four months of data and don't contain the processed and coded data that you can find on other endpoints.\n",
      operationId: 'getSchedulesSchedule_eEfile',
    },
  })
  .get('/schedules/schedule_e/totals/by_candidate', ({ query }) => { throw new Error('Not implemented') }, {
    query: SchedulesModel.getSchedulesSchedule_eTotalsBy_candidateQuery,
    response: { default: 'IETotalsByCandidatePage' },
    detail: {
      tags: ['independent expenditures'],
      description:
        '\nTotal independent expenditure on supported or opposed candidates by cycle or candidate election year.\n',
      operationId: 'getSchedulesSchedule_eTotalsBy_candidate',
    },
  })
  .get('/schedules/schedule_f', ({ query }) => { throw new Error('Not implemented') }, {
    query: SchedulesModel.getSchedulesSchedule_fQuery,
    response: { default: SchedulesModel.getSchedulesSchedule_fResponsedefault },
    detail: {
      tags: ['party-coordinated expenditures'],
      description:
        '\nSchedule F, it shows all special expenditures a national or state party committee\nmakes in connection with the general election campaigns of federal candidates.\n\nThese coordinated party expenditures do not count against the contribution limits but are subject to other limits,\nthese limits are detailed in Chapter 7 of the FEC Campaign Guide for Political Party Committees.\n',
      operationId: 'getSchedulesSchedule_f',
    },
  })
  .get('/schedules/schedule_f/:sub_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SchedulesModel.getSchedulesSchedule_fBySub_idParams,
    query: SchedulesModel.getSchedulesSchedule_fBySub_idQuery,
    response: { default: SchedulesModel.getSchedulesSchedule_fBySub_idResponsedefault },
    detail: {
      tags: ['party-coordinated expenditures'],
      description:
        '\nSchedule F, it shows all special expenditures a national or state party committee\nmakes in connection with the general election campaigns of federal candidates.\n\nThese coordinated party expenditures do not count against the contribution limits but are subject to other limits,\nthese limits are detailed in Chapter 7 of the FEC Campaign Guide for Political Party Committees.\n',
      operationId: 'getSchedulesSchedule_fBySub_id',
    },
  })
