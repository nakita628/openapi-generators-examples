import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EquipmentSchema,
  FaultCodeSchema,
  LabelGroupNameSchema,
  ListLabelsResponseSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceListLabelsRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListLabels: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        LabelGroupName: type(LabelGroupNameSchema).and(
          type('unknown').describe(' Retruns the name of the label group. '),
        ),
        'IntervalStartTime?': type(TimestampSchema).and(
          type('unknown').describe(
            ' Returns all the labels with a end time equal to or later than the start time given. ',
          ),
        ),
        'IntervalEndTime?': type(TimestampSchema).and(
          type('unknown').describe(
            ' Returns all labels with a start time earlier than the end time given. ',
          ),
        ),
        'FaultCode?': type(FaultCodeSchema).and(
          type('unknown').describe(' Returns labels with a particular fault code. '),
        ),
        'Equipment?': type(EquipmentSchema).and(
          type('unknown').describe(
            ' Lists the labels that pertain to a particular piece of equipment. ',
          ),
        ),
      }),
    )
    .output(ListLabelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
