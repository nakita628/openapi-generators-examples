import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DependencyExceptionSchema,
  EphemeridesListSchema,
  EphemerisItemSchema,
  EphemerisPrioritySchema,
  EphemerisStatusSchema,
  InvalidParameterExceptionSchema,
  ListEphemeridesResponseSchema,
  PaginationTokenSchema,
  ResourceNotFoundExceptionSchema,
  S3BucketNameSchema,
  S3ObjectSchema,
  S3ObjectKeySchema,
  S3VersionIdSchema,
  SafeNameSchema,
  TimestampSchema,
  UuidSchema,
} from '../../components/schemas'
import { EphemeridesModel } from './model'

export const ephemerides = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DependencyException: DependencyExceptionSchema,
    EphemeridesList: EphemeridesListSchema,
    EphemerisItem: EphemerisItemSchema,
    EphemerisPriority: EphemerisPrioritySchema,
    EphemerisStatus: EphemerisStatusSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListEphemeridesResponse: ListEphemeridesResponseSchema,
    PaginationToken: PaginationTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3BucketName: S3BucketNameSchema,
    S3Object: S3ObjectSchema,
    S3ObjectKey: S3ObjectKeySchema,
    S3VersionId: S3VersionIdSchema,
    SafeName: SafeNameSchema,
    Timestamp: TimestampSchema,
    Uuid: UuidSchema,
  })
  .post('/ephemerides', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: EphemeridesModel.ListEphemeridesQuery,
    headers: EphemeridesModel.ListEphemeridesHeaders,
    body: EphemeridesModel.ListEphemeridesBody,
    response: {
      200: 'ListEphemeridesResponse',
      480: 'InvalidParameterException',
      481: 'DependencyException',
      482: 'ResourceNotFoundException',
    },
    detail: { tags: [], description: 'List existing ephemerides.', operationId: 'ListEphemerides' },
  })
