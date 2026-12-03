import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccessDeniedExceptionSchema,
  AWSOrganizationsNotInUseExceptionSchema,
  InvalidInputExceptionSchema,
  ConcurrentModificationExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  ConstraintViolationExceptionSchema,
  UnsupportedAPIEndpointExceptionSchema,
  PolicyChangesInProgressExceptionSchema,
  PolicyTypeNotAvailableForOrganizationExceptionSchema,
  RootNotFoundExceptionSchema,
  EnablePolicyTypeResponseSchema,
  EnablePolicyTypeRequestSchema,
  PolicyTypeAlreadyEnabledExceptionSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const xAmzTargetAwsOrganizationsV20161128EnablePolicyTypeHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.EnablePolicyType',
  describeRoute({
    operationId: 'EnablePolicyType',
    description:
      "<p>Enables a policy type in a root. After you enable a policy type in a root, you can attach policies of that type to the root, any organizational unit (OU), or account in that root. You can undo this by using the <a>DisablePolicyType</a> operation.</p> <p>This is an asynchronous request that Amazon Web Services performs in the background. Amazon Web Services recommends that you first use <a>ListRoots</a> to see the status of policy types for a specified root, and then use this operation.</p> <p>This operation can be called only from the organization's management account.</p> <p>You can enable a policy type in a root only if that policy type is available in the organization. To view the status of available policy types in the organization, use <a>DescribeOrganization</a>.</p>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EnablePolicyTypeResponseSchema)),
          },
        },
      },
      '480': {
        description: 'AccessDeniedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)) },
        },
      },
      '481': {
        description: 'AWSOrganizationsNotInUseException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AWSOrganizationsNotInUseExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ConstraintViolationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ConstraintViolationExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidInputException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidInputExceptionSchema)) },
        },
      },
      '485': {
        description: 'PolicyTypeAlreadyEnabledException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PolicyTypeAlreadyEnabledExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'RootNotFoundException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(RootNotFoundExceptionSchema)) },
        },
      },
      '487': {
        description: 'ServiceException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceExceptionSchema)) },
        },
      },
      '488': {
        description: 'TooManyRequestsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'PolicyTypeNotAvailableForOrganizationException',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(PolicyTypeNotAvailableForOrganizationExceptionSchema),
            ),
          },
        },
      },
      '490': {
        description: 'UnsupportedAPIEndpointException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UnsupportedAPIEndpointExceptionSchema)),
          },
        },
      },
      '491': {
        description: 'PolicyChangesInProgressException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PolicyChangesInProgressExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-target': Type.Literal('AWSOrganizationsV20161128.EnablePolicyType'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(EnablePolicyTypeRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
