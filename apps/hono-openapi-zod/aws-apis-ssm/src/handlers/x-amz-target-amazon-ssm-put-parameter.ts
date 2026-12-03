import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  TooManyUpdatesSchema,
  InvalidKeyIdSchema,
  PutParameterResultSchema,
  PutParameterRequestSchema,
  ParameterLimitExceededSchema,
  ParameterAlreadyExistsSchema,
  HierarchyLevelLimitExceededExceptionSchema,
  HierarchyTypeMismatchExceptionSchema,
  InvalidAllowedPatternExceptionSchema,
  ParameterMaxVersionLimitExceededSchema,
  ParameterPatternMismatchExceptionSchema,
  UnsupportedParameterTypeSchema,
  PoliciesLimitExceededExceptionSchema,
  InvalidPolicyTypeExceptionSchema,
  InvalidPolicyAttributeExceptionSchema,
  IncompatiblePolicyExceptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmPutParameterHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.PutParameter',
  describeRoute({
    operationId: 'PutParameter',
    description: 'Add a parameter to the system.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutParameterResultSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'InvalidKeyId',
        content: { 'application/json': { schema: resolver(InvalidKeyIdSchema) } },
      },
      '482': {
        description: 'ParameterLimitExceeded',
        content: { 'application/json': { schema: resolver(ParameterLimitExceededSchema) } },
      },
      '483': {
        description: 'TooManyUpdates',
        content: { 'application/json': { schema: resolver(TooManyUpdatesSchema) } },
      },
      '484': {
        description: 'ParameterAlreadyExists',
        content: { 'application/json': { schema: resolver(ParameterAlreadyExistsSchema) } },
      },
      '485': {
        description: 'HierarchyLevelLimitExceededException',
        content: {
          'application/json': { schema: resolver(HierarchyLevelLimitExceededExceptionSchema) },
        },
      },
      '486': {
        description: 'HierarchyTypeMismatchException',
        content: { 'application/json': { schema: resolver(HierarchyTypeMismatchExceptionSchema) } },
      },
      '487': {
        description: 'InvalidAllowedPatternException',
        content: { 'application/json': { schema: resolver(InvalidAllowedPatternExceptionSchema) } },
      },
      '488': {
        description: 'ParameterMaxVersionLimitExceeded',
        content: {
          'application/json': { schema: resolver(ParameterMaxVersionLimitExceededSchema) },
        },
      },
      '489': {
        description: 'ParameterPatternMismatchException',
        content: {
          'application/json': { schema: resolver(ParameterPatternMismatchExceptionSchema) },
        },
      },
      '490': {
        description: 'UnsupportedParameterType',
        content: { 'application/json': { schema: resolver(UnsupportedParameterTypeSchema) } },
      },
      '491': {
        description: 'PoliciesLimitExceededException',
        content: { 'application/json': { schema: resolver(PoliciesLimitExceededExceptionSchema) } },
      },
      '492': {
        description: 'InvalidPolicyTypeException',
        content: { 'application/json': { schema: resolver(InvalidPolicyTypeExceptionSchema) } },
      },
      '493': {
        description: 'InvalidPolicyAttributeException',
        content: {
          'application/json': { schema: resolver(InvalidPolicyAttributeExceptionSchema) },
        },
      },
      '494': {
        description: 'IncompatiblePolicyException',
        content: { 'application/json': { schema: resolver(IncompatiblePolicyExceptionSchema) } },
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
      'x-amz-target': z.literal('AmazonSSM.PutParameter'),
    }),
  ),
  validator('json', PutParameterRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
