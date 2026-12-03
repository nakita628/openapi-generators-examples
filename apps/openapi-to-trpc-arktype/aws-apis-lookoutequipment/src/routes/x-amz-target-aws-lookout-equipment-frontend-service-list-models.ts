import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DatasetNameSchema,
  ListModelsResponseSchema,
  ModelNameSchema,
  ModelStatusSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceListModelsRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListModels: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Status?': type(ModelStatusSchema).and(
          type('unknown').describe('The status of the ML model. '),
        ),
        'ModelNameBeginsWith?': type(ModelNameSchema).and(
          type('unknown').describe('The beginning of the name of the ML models being listed. '),
        ),
        'DatasetNameBeginsWith?': type(DatasetNameSchema).and(
          type('unknown').describe(
            'The beginning of the name of the dataset of the ML models to be listed. ',
          ),
        ),
      }),
    )
    .output(ListModelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
