import { Elysia } from 'elysia'
import {
  CommitteeTotalsSchema,
  CommitteeTotalsPageSchema,
  EntityReceiptDisbursementTotalsSchema,
  EntityReceiptDisbursementTotalsPageSchema,
  OffsetInfoSchema,
} from '../../components/schemas'
import { TotalsModel } from './model'

export const totals = new Elysia()
  .model({
    CommitteeTotals: CommitteeTotalsSchema,
    CommitteeTotalsPage: CommitteeTotalsPageSchema,
    EntityReceiptDisbursementTotals: EntityReceiptDisbursementTotalsSchema,
    EntityReceiptDisbursementTotalsPage: EntityReceiptDisbursementTotalsPageSchema,
    OffsetInfo: OffsetInfoSchema,
  })
  .get('/totals/by_entity', ({ query }) => { throw new Error('Not implemented') }, {
    query: TotalsModel.getTotalsBy_entityQuery,
    response: { default: 'EntityReceiptDisbursementTotalsPage' },
    detail: {
      tags: ['financial'],
      description:
        '\nProvides cumulative receipt totals by entity type, over a two year cycle. Totals are adjusted to avoid double counting.\n\nThis is [the sql](https://github.com/fecgov/openFEC/blob/develop/data/migrations/V41__large_aggregates.sql) that creates these calculations.\n',
      operationId: 'getTotalsBy_entity',
    },
  })
  .get('/totals/:entity_type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TotalsModel.getTotalsByEntity_typeParams,
    query: TotalsModel.getTotalsByEntity_typeQuery,
    response: { default: 'CommitteeTotalsPage' },
    detail: {
      tags: ['financial'],
      description:
        "\nThis endpoint provides information about a committee's Form 3, Form 3X, or Form 3P financial reports,\nwhich are aggregated by two-year period. We refer to two-year periods as a `cycle`.\n\nThe cycle is named after the even-numbered year and includes the year before it. To obtain\ntotals from 2013 and 2014, you would use 2014. In odd-numbered years, the current cycle\nis the next year — for example, in 2015, the current cycle is 2016.\n\nFor presidential and Senate candidates, multiple two-year cycles exist between elections.\n\n",
      operationId: 'getTotalsByEntity_type',
    },
  })
