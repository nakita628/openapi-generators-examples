import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CustomKeyStoreIdTypeSchema,
  CustomKeyStoreNameTypeSchema,
  DescribeCustomKeyStoresResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceDescribeCustomKeyStoresRouter = t.router({
  postXAmzTargetTrentServiceDescribeCustomKeyStores: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'Marker?': 'string',
        'CustomKeyStoreId?': type(CustomKeyStoreIdTypeSchema).and(
          type('unknown').describe(
            '<p>Gets only information about the specified custom key store. Enter the key store ID.</p> <p>By default, this operation gets information about all custom key stores in the account and Region. To limit the output to a particular custom key store, provide either the <code>CustomKeyStoreId</code> or <code>CustomKeyStoreName</code> parameter, but not both.</p>',
          ),
        ),
        'CustomKeyStoreName?': type(CustomKeyStoreNameTypeSchema).and(
          type('unknown').describe(
            '<p>Gets only information about the specified custom key store. Enter the friendly name of the custom key store.</p> <p>By default, this operation gets information about all custom key stores in the account and Region. To limit the output to a particular custom key store, provide either the <code>CustomKeyStoreId</code> or <code>CustomKeyStoreName</code> parameter, but not both.</p>',
          ),
        ),
      }),
    )
    .output(DescribeCustomKeyStoresResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
