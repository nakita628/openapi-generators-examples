import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AfterTimeSchema,
  BeforeTimeSchema,
  CaseIdSchema,
  DescribeCommunicationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSupport20130415DescribeCommunicationsRouter = t.router({
  postXAmzTargetAWSSupport20130415DescribeCommunications: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        caseId: type(CaseIdSchema).and(
          type('unknown').describe(
            'The support case ID requested or returned in the call. The case ID is an alphanumeric string formatted as shown in this example: case-<i>12345678910-2013-c4c1d2bf33c5cf47</i> ',
          ),
        ),
        'beforeTime?': type(BeforeTimeSchema).and(
          type('unknown').describe(
            'The end date for a filtered date search on support case communications. Case communications are available for 12 months after creation.',
          ),
        ),
        'afterTime?': type(AfterTimeSchema).and(
          type('unknown').describe(
            'The start date for a filtered date search on support case communications. Case communications are available for 12 months after creation.',
          ),
        ),
      }),
    )
    .output(DescribeCommunicationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
