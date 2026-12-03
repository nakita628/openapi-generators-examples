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
  CreateDataRepositoryAssociationResponseSchema,
  CreateDataRepositoryAssociationRequestSchema,
} from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301CreateDataRepositoryAssociationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.CreateDataRepositoryAssociation',
    describeRoute({
      operationId: 'CreateDataRepositoryAssociation',
      description:
        '<p>Creates an Amazon FSx for Lustre data repository association (DRA). A data repository association is a link between a directory on the file system and an Amazon S3 bucket or prefix. You can have a maximum of 8 data repository associations on a file system. Data repository associations are supported for all file systems except for <code>Scratch_1</code> deployment type.</p> <p>Each data repository association must have a unique Amazon FSx file system directory and a unique S3 bucket or prefix associated with it. You can configure a data repository association for automatic import only, for automatic export only, or for both. To learn more about linking a data repository to your file system, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/create-dra-linked-data-repo.html">Linking your file system to an S3 bucket</a>.</p> <note> <p> <code>CreateDataRepositoryAssociation</code> isn\'t supported on Amazon File Cache resources. To create a DRA on Amazon File Cache, use the <code>CreateFileCache</code> operation.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateDataRepositoryAssociationResponseSchema) },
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
        'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.CreateDataRepositoryAssociation'),
      }),
    ),
    validator('json', CreateDataRepositoryAssociationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
