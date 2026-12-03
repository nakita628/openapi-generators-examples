import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidJobIdExceptionSchema,
  ExpiredJobIdExceptionSchema,
  CanceledJobIdExceptionSchema,
  InvalidAccessKeyIdExceptionSchema,
  InvalidVersionExceptionSchema,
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
  UpdateJobOutputSchema,
  UnableToUpdateJobIdExceptionSchema,
} from '../components'

export const operationUpdateJobActionUpdateJobHandler = new Hono()
  .get(
    '/#Operation=UpdateJob&Action=UpdateJob',
    describeRoute({
      operationId: 'GET_UpdateJob',
      description:
        'You use this operation to change the parameters specified in the original manifest file by supplying a new manifest file. The manifest file attached to this request replaces the original manifest file. You can only use the operation after a CreateJob request but before the data transfer starts and you can only use it on jobs you own.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UpdateJobOutputSchema) } },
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
          description: 'InvalidJobIdException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidJobIdExceptionSchema) } },
        },
        '486': {
          description: 'MissingManifestFieldException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(MissingManifestFieldExceptionSchema) } },
        },
        '487': {
          description: 'NoSuchBucketException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(NoSuchBucketExceptionSchema) } },
        },
        '488': {
          description: 'ExpiredJobIdException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(ExpiredJobIdExceptionSchema) } },
        },
        '489': {
          description: 'CanceledJobIdException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(CanceledJobIdExceptionSchema) } },
        },
        '490': {
          description: 'MissingCustomsException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(MissingCustomsExceptionSchema) } },
        },
        '491': {
          description: 'InvalidCustomsException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidCustomsExceptionSchema) } },
        },
        '492': {
          description: 'InvalidFileSystemException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidFileSystemExceptionSchema) } },
        },
        '493': {
          description: 'MultipleRegionsException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(MultipleRegionsExceptionSchema) } },
        },
        '494': {
          description: 'BucketPermissionException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(BucketPermissionExceptionSchema) } },
        },
        '495': {
          description: 'MalformedManifestException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(MalformedManifestExceptionSchema) } },
        },
        '496': {
          description: 'UnableToUpdateJobIdException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(UnableToUpdateJobIdExceptionSchema) } },
        },
        '497': {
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
        Action: v.literal('UpdateJob'),
        SignatureMethod: v.string(),
        SignatureVersion: v.string(),
        Timestamp: v.string(),
        Version: v.literal('2010-06-01'),
        Signature: v.string(),
        JobId: v.pipe(
          v.string(),
          v.description('A unique identifier which refers to a particular job.'),
        ),
        Manifest: v.pipe(v.string(), v.description('The UTF-8 encoded text of the manifest file.')),
        JobType: v.pipe(
          v.picklist(['Import', 'Export']),
          v.description('Specifies whether the job to initiate is an import or export job.'),
        ),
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
        Operation: v.literal('UpdateJob'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Operation=UpdateJob&Action=UpdateJob',
    describeRoute({
      operationId: 'POST_UpdateJob',
      description:
        'You use this operation to change the parameters specified in the original manifest file by supplying a new manifest file. The manifest file attached to this request replaces the original manifest file. You can only use the operation after a CreateJob request but before the data transfer starts and you can only use it on jobs you own.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UpdateJobOutputSchema) } },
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
          description: 'InvalidJobIdException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidJobIdExceptionSchema) } },
        },
        '486': {
          description: 'MissingManifestFieldException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(MissingManifestFieldExceptionSchema) } },
        },
        '487': {
          description: 'NoSuchBucketException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(NoSuchBucketExceptionSchema) } },
        },
        '488': {
          description: 'ExpiredJobIdException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(ExpiredJobIdExceptionSchema) } },
        },
        '489': {
          description: 'CanceledJobIdException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(CanceledJobIdExceptionSchema) } },
        },
        '490': {
          description: 'MissingCustomsException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(MissingCustomsExceptionSchema) } },
        },
        '491': {
          description: 'InvalidCustomsException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidCustomsExceptionSchema) } },
        },
        '492': {
          description: 'InvalidFileSystemException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidFileSystemExceptionSchema) } },
        },
        '493': {
          description: 'MultipleRegionsException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(MultipleRegionsExceptionSchema) } },
        },
        '494': {
          description: 'BucketPermissionException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(BucketPermissionExceptionSchema) } },
        },
        '495': {
          description: 'MalformedManifestException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(MalformedManifestExceptionSchema) } },
        },
        '496': {
          description: 'UnableToUpdateJobIdException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(UnableToUpdateJobIdExceptionSchema) } },
        },
        '497': {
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
        Action: v.literal('UpdateJob'),
        SignatureMethod: v.string(),
        SignatureVersion: v.string(),
        Timestamp: v.string(),
        Version: v.literal('2010-06-01'),
        Signature: v.string(),
        Operation: v.literal('UpdateJob'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
