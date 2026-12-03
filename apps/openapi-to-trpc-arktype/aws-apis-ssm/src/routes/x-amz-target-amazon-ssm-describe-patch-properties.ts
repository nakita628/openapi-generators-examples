import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribePatchPropertiesResultSchema,
  OperatingSystemSchema,
  PatchPropertySchema,
  PatchSetSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribePatchPropertiesRouter = t.router({
  postXAmzTargetAmazonSSMDescribePatchProperties: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        OperatingSystem: type(OperatingSystemSchema).and(
          type('unknown').describe('The operating system type for which to list patches.'),
        ),
        Property: type(PatchPropertySchema).and(
          type('unknown').describe('The patch property for which you want to view patch details. '),
        ),
        'PatchSet?': type(PatchSetSchema).and(
          type('unknown').describe(
            'Indicates whether to list patches for the Windows operating system or for applications released by Microsoft. Not applicable for the Linux or macOS operating systems.',
          ),
        ),
      }),
    )
    .output(DescribePatchPropertiesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
