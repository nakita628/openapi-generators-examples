import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidJobIdExceptionSchema,
  InvalidAccessKeyIdExceptionSchema,
  InvalidVersionExceptionSchema,
  CreateJobOutputSchema,
  MissingParameterExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidAddressExceptionSchema,
  InvalidManifestFieldExceptionSchema,
  MissingManifestFieldExceptionSchema,
  NoSuchBucketExceptionSchema,
  MissingCustomsExceptionSchema,
  InvalidCustomsExceptionSchema,
  InvalidFileSystemExceptionSchema,
  MultipleRegionsExceptionSchema,
  BucketPermissionExceptionSchema,
  MalformedManifestExceptionSchema,
  CreateJobQuotaExceededExceptionSchema,
} from '../components'

export const operationCreateJobActionCreateJobHandler = new Hono()
  .get(
    '/#Operation=CreateJob&Action=CreateJob',
    describeRoute({
      operationId: 'GET_CreateJob',
      description:
        'This operation initiates the process of scheduling an upload or download of your data. You include in the request a manifest that describes the data transfer specifics. The response to the request includes a job ID, which you can use in other operations, a signature that you use to identify your storage device, and the address where you should ship your storage device.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateJobOutputSchema) } },
        },
        '480': {
          description: 'MissingParameterException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(MissingParameterExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'InvalidAccessKeyIdException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidAccessKeyIdExceptionSchema) } },
        },
        '483': {
          description: 'InvalidAddressException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidAddressExceptionSchema) } },
        },
        '484': {
          description: 'InvalidManifestFieldException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidManifestFieldExceptionSchema) } },
        },
        '485': {
          description: 'MissingManifestFieldException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(MissingManifestFieldExceptionSchema) } },
        },
        '486': {
          description: 'NoSuchBucketException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(NoSuchBucketExceptionSchema) } },
        },
        '487': {
          description: 'MissingCustomsException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(MissingCustomsExceptionSchema) } },
        },
        '488': {
          description: 'InvalidCustomsException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidCustomsExceptionSchema) } },
        },
        '489': {
          description: 'InvalidFileSystemException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidFileSystemExceptionSchema) } },
        },
        '490': {
          description: 'MultipleRegionsException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(MultipleRegionsExceptionSchema) } },
        },
        '491': {
          description: 'BucketPermissionException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(BucketPermissionExceptionSchema) } },
        },
        '492': {
          description: 'MalformedManifestException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(MalformedManifestExceptionSchema) } },
        },
        '493': {
          description: 'CreateJobQuotaExceededException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(CreateJobQuotaExceededExceptionSchema) } },
        },
        '494': {
          description: 'InvalidJobIdException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidJobIdExceptionSchema) } },
        },
        '495': {
          description: 'InvalidVersionException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidVersionExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        AWSAccessKeyId: v.string(),
        Action: v.literal('CreateJob'),
        SignatureMethod: v.string(),
        SignatureVersion: v.string(),
        Timestamp: v.string(),
        Version: v.literal('2010-06-01'),
        Signature: v.string(),
        JobType: v.pipe(
          v.picklist(['Import', 'Export']),
          v.description('Specifies whether the job to initiate is an import or export job.'),
        ),
        Manifest: v.pipe(v.string(), v.description('The UTF-8 encoded text of the manifest file.')),
        ManifestAddendum: v.optional(v.pipe(v.string(), v.description('For internal use only.'))),
        ValidateOnly: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'Validate the manifest and parameter values in the request but do not actually create a job.',
          ),
        ),
        APIVersion: v.optional(
          v.pipe(v.string(), v.description('Specifies the version of the client tool.')),
        ),
        Operation: v.literal('CreateJob'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Operation=CreateJob&Action=CreateJob',
    describeRoute({
      operationId: 'POST_CreateJob',
      description:
        'This operation initiates the process of scheduling an upload or download of your data. You include in the request a manifest that describes the data transfer specifics. The response to the request includes a job ID, which you can use in other operations, a signature that you use to identify your storage device, and the address where you should ship your storage device.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateJobOutputSchema) } },
        },
        '480': {
          description: 'MissingParameterException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(MissingParameterExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'InvalidAccessKeyIdException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidAccessKeyIdExceptionSchema) } },
        },
        '483': {
          description: 'InvalidAddressException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidAddressExceptionSchema) } },
        },
        '484': {
          description: 'InvalidManifestFieldException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidManifestFieldExceptionSchema) } },
        },
        '485': {
          description: 'MissingManifestFieldException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(MissingManifestFieldExceptionSchema) } },
        },
        '486': {
          description: 'NoSuchBucketException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(NoSuchBucketExceptionSchema) } },
        },
        '487': {
          description: 'MissingCustomsException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(MissingCustomsExceptionSchema) } },
        },
        '488': {
          description: 'InvalidCustomsException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidCustomsExceptionSchema) } },
        },
        '489': {
          description: 'InvalidFileSystemException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidFileSystemExceptionSchema) } },
        },
        '490': {
          description: 'MultipleRegionsException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(MultipleRegionsExceptionSchema) } },
        },
        '491': {
          description: 'BucketPermissionException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(BucketPermissionExceptionSchema) } },
        },
        '492': {
          description: 'MalformedManifestException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(MalformedManifestExceptionSchema) } },
        },
        '493': {
          description: 'CreateJobQuotaExceededException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(CreateJobQuotaExceededExceptionSchema) } },
        },
        '494': {
          description: 'InvalidJobIdException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidJobIdExceptionSchema) } },
        },
        '495': {
          description: 'InvalidVersionException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidVersionExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        AWSAccessKeyId: v.string(),
        Action: v.literal('CreateJob'),
        SignatureMethod: v.string(),
        SignatureVersion: v.string(),
        Timestamp: v.string(),
        Version: v.literal('2010-06-01'),
        Signature: v.string(),
        Operation: v.literal('CreateJob'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
