import { Elysia } from 'elysia'
import {
  GetJobUnlockCodeRequestSchema,
  GetJobUnlockCodeResultSchema,
  InvalidJobStateExceptionSchema,
  InvalidResourceExceptionSchema,
  JobIdSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAwsiesnowballjobmanagementserviceGetjobunlockcodeModel } from './model'

export const xAmzTargetAwsiesnowballjobmanagementserviceGetjobunlockcode = new Elysia()
  .model({
    GetJobUnlockCodeRequest: GetJobUnlockCodeRequestSchema,
    GetJobUnlockCodeResult: GetJobUnlockCodeResultSchema,
    InvalidJobStateException: InvalidJobStateExceptionSchema,
    InvalidResourceException: InvalidResourceExceptionSchema,
    JobId: JobIdSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.GetJobUnlockCode',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsiesnowballjobmanagementserviceGetjobunlockcodeModel.GetJobUnlockCodeHeaders,
      body: 'GetJobUnlockCodeRequest',
      response: {
        200: 'GetJobUnlockCodeResult',
        480: 'InvalidResourceException',
        481: 'InvalidJobStateException',
      },
      detail: {
        tags: [],
        description:
          "<p>Returns the <code>UnlockCode</code> code value for the specified job. A particular <code>UnlockCode</code> value can be accessed for up to 360 days after the associated job has been created.</p> <p>The <code>UnlockCode</code> value is a 29-character code with 25 alphanumeric characters and 4 hyphens. This code is used to decrypt the manifest file when it is passed along with the manifest to the Snow device through the Snowball client when the client is started for the first time. The only valid status for calling this API is <code>WithCustomer</code> as the manifest and <code>Unlock</code> code values are used for securing your device and should only be used when you have the device.</p> <p>As a best practice, we recommend that you don't save a copy of the <code>UnlockCode</code> in the same location as the manifest file for that job. Saving these separately helps prevent unauthorized parties from gaining access to the Snow device associated with that job.</p>",
        operationId: 'GetJobUnlockCode',
      },
    },
  )
