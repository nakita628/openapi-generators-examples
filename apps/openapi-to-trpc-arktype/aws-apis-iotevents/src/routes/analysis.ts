import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeDetectorModelAnalysisResponseSchema,
  GetDetectorModelAnalysisResultsResponseSchema,
  StartDetectorModelAnalysisResponseSchema,
  StateNameSchema,
  StatesSchema,
} from '../components'

const t = initTRPC.create()

export const analysisRouter = t.router({
  getAnalysisDetectorModelsAnalysisId: t.procedure
    .input(type({ analysisId: 'string' }))
    .output(DescribeDetectorModelAnalysisResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysisDetectorModelsAnalysisIdResults: t.procedure
    .input(type({ analysisId: 'string', 'nextToken?': 'string', 'maxResults?': 'number.integer' }))
    .output(GetDetectorModelAnalysisResultsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalysisDetectorModels: t.procedure
    .input(
      type({
        detectorModelDefinition: type({
          'states?': type(StatesSchema).and(
            type('unknown').describe('Information about the states of the detector.'),
          ),
          'initialStateName?': type(StateNameSchema).and(
            type('unknown').describe(
              'The state that is entered at the creation of each detector (instance).',
            ),
          ),
        }).describe('Information that defines how a detector operates.'),
      }),
    )
    .output(StartDetectorModelAnalysisResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
