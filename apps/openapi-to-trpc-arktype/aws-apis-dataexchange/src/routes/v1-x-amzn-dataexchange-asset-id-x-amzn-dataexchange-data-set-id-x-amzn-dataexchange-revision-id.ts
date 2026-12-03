import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SendApiAssetResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const v1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionIdRouter =
  t.router({
    postV1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionId: t.procedure
      .input(
        type({
          'QueryStringParameters?': type({ '[string]': StringSchema }),
          'Body?': type('string').describe('The request body.'),
          'x-amzn-dataexchange-header-?': type({ '[string]': StringSchema }).describe(
            'Any header value prefixed with x-amzn-dataexchange-header- will have that stripped before sending the Asset API request. Use this when you want to override a header that AWS Data Exchange uses. Alternatively, you can use the header without a prefix to the HTTP request.',
          ),
        }),
      )
      .output(SendApiAssetResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
