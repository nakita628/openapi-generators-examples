import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AfterTimeSchema,
  BeforeTimeSchema,
  CaseIdListSchema,
  DescribeCasesResponseSchema,
  DisplayIdSchema,
  IncludeCommunicationsSchema,
  IncludeResolvedCasesSchema,
  LanguageSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSupport20130415DescribeCasesRouter = t.router({
  postXAmzTargetAWSSupport20130415DescribeCases: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'caseIdList?': type(CaseIdListSchema).and(
          type('unknown').describe(
            'A list of ID numbers of the support cases you want returned. The maximum number of cases is 100.',
          ),
        ),
        'displayId?': type(DisplayIdSchema).and(
          type('unknown').describe(
            'The ID displayed for a case in the Amazon Web Services Support Center user interface.',
          ),
        ),
        'afterTime?': type(AfterTimeSchema).and(
          type('unknown').describe(
            'The start date for a filtered date search on support case communications. Case communications are available for 12 months after creation.',
          ),
        ),
        'beforeTime?': type(BeforeTimeSchema).and(
          type('unknown').describe(
            'The end date for a filtered date search on support case communications. Case communications are available for 12 months after creation.',
          ),
        ),
        'includeResolvedCases?': type(IncludeResolvedCasesSchema).and(
          type('unknown').describe(
            "Specifies whether to include resolved support cases in the <code>DescribeCases</code> response. By default, resolved cases aren't included.",
          ),
        ),
        'language?': type(LanguageSchema).and(
          type('unknown').describe(
            'The language in which Amazon Web Services Support handles the case. Amazon Web Services Support currently supports English ("en") and Japanese ("ja"). You must specify the ISO 639-1 code for the <code>language</code> parameter if you want support in that language.',
          ),
        ),
        'includeCommunications?': type(IncludeCommunicationsSchema).and(
          type('unknown').describe(
            'Specifies whether to include communications in the <code>DescribeCases</code> response. By default, communications are included.',
          ),
        ),
      }),
    )
    .output(DescribeCasesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
