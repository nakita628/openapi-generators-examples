import { Elysia } from 'elysia'
import {
  CapacityAssignmentSchema,
  CapacityAssignmentConfigurationSchema,
  CapacityAssignmentsListSchema,
  CapacityReservationNameSchema,
  GetCapacityAssignmentConfigurationInputSchema,
  GetCapacityAssignmentConfigurationOutputSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  WorkGroupNameSchema,
  WorkGroupNamesListSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaGetcapacityassignmentconfigurationModel } from './model'

export const xAmzTargetAmazonathenaGetcapacityassignmentconfiguration = new Elysia()
  .model({
    CapacityAssignment: CapacityAssignmentSchema,
    CapacityAssignmentConfiguration: CapacityAssignmentConfigurationSchema,
    CapacityAssignmentsList: CapacityAssignmentsListSchema,
    CapacityReservationName: CapacityReservationNameSchema,
    GetCapacityAssignmentConfigurationInput: GetCapacityAssignmentConfigurationInputSchema,
    GetCapacityAssignmentConfigurationOutput: GetCapacityAssignmentConfigurationOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    WorkGroupName: WorkGroupNameSchema,
    WorkGroupNamesList: WorkGroupNamesListSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonAthena.GetCapacityAssignmentConfiguration',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonathenaGetcapacityassignmentconfigurationModel.GetCapacityAssignmentConfigurationHeaders,
      body: 'GetCapacityAssignmentConfigurationInput',
      response: {
        200: 'GetCapacityAssignmentConfigurationOutput',
        480: 'InvalidRequestException',
        481: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Gets the capacity assignment configuration for a capacity reservation, if one exists.',
        operationId: 'GetCapacityAssignmentConfiguration',
      },
    },
  )
