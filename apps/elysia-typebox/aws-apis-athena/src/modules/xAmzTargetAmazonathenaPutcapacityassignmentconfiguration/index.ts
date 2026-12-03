import { Elysia } from 'elysia'
import {
  CapacityAssignmentSchema,
  CapacityAssignmentsListSchema,
  CapacityReservationNameSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  PutCapacityAssignmentConfigurationInputSchema,
  PutCapacityAssignmentConfigurationOutputSchema,
  WorkGroupNameSchema,
  WorkGroupNamesListSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaPutcapacityassignmentconfigurationModel } from './model'

export const xAmzTargetAmazonathenaPutcapacityassignmentconfiguration = new Elysia()
  .model({
    CapacityAssignment: CapacityAssignmentSchema,
    CapacityAssignmentsList: CapacityAssignmentsListSchema,
    CapacityReservationName: CapacityReservationNameSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    PutCapacityAssignmentConfigurationInput: PutCapacityAssignmentConfigurationInputSchema,
    PutCapacityAssignmentConfigurationOutput: PutCapacityAssignmentConfigurationOutputSchema,
    WorkGroupName: WorkGroupNameSchema,
    WorkGroupNamesList: WorkGroupNamesListSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonAthena.PutCapacityAssignmentConfiguration',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonathenaPutcapacityassignmentconfigurationModel.PutCapacityAssignmentConfigurationHeaders,
      body: 'PutCapacityAssignmentConfigurationInput',
      response: {
        200: 'PutCapacityAssignmentConfigurationOutput',
        480: 'InvalidRequestException',
        481: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Puts a new capacity assignment configuration for a specified capacity reservation. If a capacity assignment configuration already exists for the capacity reservation, replaces the existing capacity assignment configuration.',
        operationId: 'PutCapacityAssignmentConfiguration',
      },
    },
  )
