import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BadRequestSchema,
  FileSystemNotFoundSchema,
  InternalServerErrorSchema,
  UnsupportedOperationSchema,
  ServiceLimitExceededSchema,
  IncompatibleParameterErrorSchema,
  CreateDataRepositoryTaskResponseSchema,
  CreateDataRepositoryTaskRequestSchema,
  DataRepositoryTaskExecutingSchema,
} from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301CreateDataRepositoryTaskHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.CreateDataRepositoryTask',
  describeRoute({
    operationId: 'CreateDataRepositoryTask',
    description:
      'Creates an Amazon FSx for Lustre data repository task. You use data repository tasks to perform bulk operations between your Amazon FSx file system and its linked data repositories. An example of a data repository task is exporting any data and metadata changes, including POSIX metadata, to files, directories, and symbolic links (symlinks) from your FSx file system to a linked data repository. A <code>CreateDataRepositoryTask</code> operation will fail if a data repository is not linked to the FSx file system. To learn more about data repository tasks, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/data-repository-tasks.html">Data Repository Tasks</a>. To learn more about linking a data repository to your file system, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/create-dra-linked-data-repo.html">Linking your file system to an S3 bucket</a>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CreateDataRepositoryTaskResponseSchema) },
        },
      },
      '480': {
        description: 'BadRequest',
        content: { 'application/json': { schema: resolver(BadRequestSchema) } },
      },
      '481': {
        description: 'UnsupportedOperation',
        content: { 'application/json': { schema: resolver(UnsupportedOperationSchema) } },
      },
      '482': {
        description: 'FileSystemNotFound',
        content: { 'application/json': { schema: resolver(FileSystemNotFoundSchema) } },
      },
      '483': {
        description: 'IncompatibleParameterError',
        content: { 'application/json': { schema: resolver(IncompatibleParameterErrorSchema) } },
      },
      '484': {
        description: 'ServiceLimitExceeded',
        content: { 'application/json': { schema: resolver(ServiceLimitExceededSchema) } },
      },
      '485': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '486': {
        description: 'DataRepositoryTaskExecuting',
        content: { 'application/json': { schema: resolver(DataRepositoryTaskExecutingSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.CreateDataRepositoryTask'),
    }),
  ),
  validator('json', CreateDataRepositoryTaskRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
