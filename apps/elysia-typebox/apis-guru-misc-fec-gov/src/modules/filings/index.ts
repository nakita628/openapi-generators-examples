import { Elysia } from 'elysia'
import { FilingsSchema, FilingsPageSchema, OffsetInfoSchema } from '../../components/schemas'
import { FilingsModel } from './model'

export const filings = new Elysia()
  .model({ Filings: FilingsSchema, FilingsPage: FilingsPageSchema, OffsetInfo: OffsetInfoSchema })
  .get('/filings', ({ query }) => { throw new Error('Not implemented') }, {
    query: FilingsModel.getFilingsQuery,
    response: { default: 'FilingsPage' },
    detail: {
      tags: ['filings'],
      description:
        '\nAll official records and reports filed by or delivered to the FEC.\n\nNote: because the filings data includes many records, counts for large\nresult sets are approximate; you will want to page through the records until no records are returned.\n',
      operationId: 'getFilings',
    },
  })
