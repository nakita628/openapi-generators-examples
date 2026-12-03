import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ControlIdSchema,
  DescribeHomeRegionControlsResultSchema,
  HomeRegionSchema,
  TargetSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubMultiAccountServiceDescribeHomeRegionControlsRouter =
  t.router({
    postXAmzTargetAWSMigrationHubMultiAccountServiceDescribeHomeRegionControls: t.procedure
      .input(
        type({
          'MaxResults?': 'string',
          'NextToken?': 'string',
          'ControlId?': type(ControlIdSchema).and(
            type('unknown').describe(
              'The <code>ControlID</code> is a unique identifier string of your <code>HomeRegionControl</code> object.',
            ),
          ),
          'HomeRegion?': type(HomeRegionSchema).and(
            type('unknown').describe("The name of the home region you'd like to view."),
          ),
          'Target?': type(TargetSchema).and(
            type('unknown').describe(
              'The target parameter specifies the identifier to which the home region is applied, which is always of type <code>ACCOUNT</code>. It applies the home region to the current <code>ACCOUNT</code>.',
            ),
          ),
        }),
      )
      .output(DescribeHomeRegionControlsResultSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
