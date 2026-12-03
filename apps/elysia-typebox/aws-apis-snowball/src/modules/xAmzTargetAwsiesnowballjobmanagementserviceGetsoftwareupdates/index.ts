import { Elysia } from 'elysia'
import {
  GetSoftwareUpdatesRequestSchema,
  GetSoftwareUpdatesResultSchema,
  InvalidJobStateExceptionSchema,
  InvalidResourceExceptionSchema,
  JobIdSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAwsiesnowballjobmanagementserviceGetsoftwareupdatesModel } from './model'

export const xAmzTargetAwsiesnowballjobmanagementserviceGetsoftwareupdates = new Elysia()
  .model({
    GetSoftwareUpdatesRequest: GetSoftwareUpdatesRequestSchema,
    GetSoftwareUpdatesResult: GetSoftwareUpdatesResultSchema,
    InvalidJobStateException: InvalidJobStateExceptionSchema,
    InvalidResourceException: InvalidResourceExceptionSchema,
    JobId: JobIdSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.GetSoftwareUpdates',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsiesnowballjobmanagementserviceGetsoftwareupdatesModel.GetSoftwareUpdatesHeaders,
      body: 'GetSoftwareUpdatesRequest',
      response: {
        200: 'GetSoftwareUpdatesResult',
        480: 'InvalidResourceException',
        481: 'InvalidJobStateException',
      },
      detail: {
        tags: [],
        description:
          'Returns an Amazon S3 presigned URL for an update file associated with a specified <code>JobId</code>.',
        operationId: 'GetSoftwareUpdates',
      },
    },
  )
