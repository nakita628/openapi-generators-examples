import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SitePcMetaRecordSchema } from '../components'

const t = initTRPC.create()

export const sitePcMetaRecordsRouter = t.router({
  getSitePcMetaRecords: t.procedure
    .input(
      type({
        'limit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ).describe('The number of resources to be returned.'),
        'offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            "Determines your position in the list for pagination. To ensure that the next page is retrieved correctly, always set 'offset' to the value of 'next_offset' obtained in the previous iteration of the API call.",
          ),
      }),
    )
    .output(
      type({
        list: type(
          type({
            site_pc_meta_record: SitePcMetaRecordSchema.describe(
              'Resource object representing site_pc_meta_record',
            ),
          }),
        ).array(),
        'next_offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
