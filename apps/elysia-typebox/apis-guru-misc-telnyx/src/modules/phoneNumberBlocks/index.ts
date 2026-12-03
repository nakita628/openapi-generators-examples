import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorsSchema,
  PaginationMetaSchema,
  PhoneNumberBlocksJobSchema,
  PhoneNumberBlocksJobDeletePhoneNumberBlockRequestSchema,
  PhoneNumberBlocksJobFailedOperationSchema,
  PhoneNumberBlocksJobSuccessfulOperationSchema,
} from '../../components/schemas'
import { PhoneNumberBlocksModel } from './model'

export const phoneNumberBlocks = new Elysia()
  .model({
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    PaginationMeta: PaginationMetaSchema,
    PhoneNumberBlocksJob: PhoneNumberBlocksJobSchema,
    PhoneNumberBlocksJobDeletePhoneNumberBlockRequest:
      PhoneNumberBlocksJobDeletePhoneNumberBlockRequestSchema,
    PhoneNumberBlocksJobFailedOperation: PhoneNumberBlocksJobFailedOperationSchema,
    PhoneNumberBlocksJobSuccessfulOperation: PhoneNumberBlocksJobSuccessfulOperationSchema,
  })
  .get('/phone_number_blocks/jobs', ({ query }) => { throw new Error('Not implemented') }, {
    query: PhoneNumberBlocksModel.listPhoneNumberBlocksJobsQuery,
    response: {
      200: PhoneNumberBlocksModel.listPhoneNumberBlocksJobsResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Number Blocks Background Jobs'],
      summary: 'Lists the phone number blocks jobs',
      operationId: 'listPhoneNumberBlocksJobs',
    },
  })
  .post('/phone_number_blocks/jobs/delete_phone_number_block', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PhoneNumberBlocksJobDeletePhoneNumberBlockRequest',
    response: {
      202: PhoneNumberBlocksModel.createPhoneNumberBlocksJobDeletePhoneNumberBlockResponse202,
      default: 'Errors',
    },
    detail: {
      tags: ['Number Blocks Background Jobs'],
      summary: 'Deletes all numbers associated with a phone number block',
      description:
        'Creates a new background job to delete all the phone numbers associated with the given block. We will only consider the phone number block as deleted after all phone numbers associated with it are removed, so multiple executions of this job may be necessary in case some of the phone numbers present errors during the deletion process.',
      operationId: 'createPhoneNumberBlocksJobDeletePhoneNumberBlock',
    },
  })
  .get('/phone_number_blocks/jobs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneNumberBlocksModel.retrievePhoneNumberBlocksJobParams,
    response: {
      200: PhoneNumberBlocksModel.retrievePhoneNumberBlocksJobResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Number Blocks Background Jobs'],
      summary: 'Retrieves a phone number blocks job',
      operationId: 'retrievePhoneNumberBlocksJob',
    },
  })
