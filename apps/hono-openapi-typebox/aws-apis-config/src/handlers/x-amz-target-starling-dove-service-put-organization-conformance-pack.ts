import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ValidationExceptionSchema,
  ResourceInUseExceptionSchema,
  OrganizationAccessDeniedExceptionSchema,
  InsufficientPermissionsExceptionSchema,
  NoAvailableOrganizationExceptionSchema,
  OrganizationAllFeaturesNotEnabledExceptionSchema,
  PutOrganizationConformancePackResponseSchema,
  PutOrganizationConformancePackRequestSchema,
  MaxNumberOfOrganizationConformancePacksExceededExceptionSchema,
  OrganizationConformancePackTemplateValidationExceptionSchema,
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

export const xAmzTargetStarlingDoveServicePutOrganizationConformancePackHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutOrganizationConformancePack',
  describeRoute({
    operationId: 'PutOrganizationConformancePack',
    description:
      '<p>Deploys conformance packs across member accounts in an Amazon Web Services Organization. For information on how many organization conformance packs and how many Config rules you can have per account, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/configlimits.html"> <b>Service Limits</b> </a> in the Config Developer Guide.</p> <p>Only a management account and a delegated administrator can call this API. When calling this API with a delegated administrator, you must ensure Organizations <code>ListDelegatedAdministrator</code> permissions are added. An organization can have up to 3 delegated administrators.</p> <p>This API enables organization service access for <code>config-multiaccountsetup.amazonaws.com</code> through the <code>EnableAWSServiceAccess</code> action and creates a service-linked role <code>AWSServiceRoleForConfigMultiAccountSetup</code> in the management or delegated administrator account of your organization. The service-linked role is created only when the role does not exist in the caller account. To use this API with delegated administrator, register a delegated administrator by calling Amazon Web Services Organization <code>register-delegate-admin</code> for <code>config-multiaccountsetup.amazonaws.com</code>.</p> <note> <p>Prerequisite: Ensure you call <code>EnableAllFeatures</code> API to enable all features in an organization.</p> <p>You must specify either the <code>TemplateS3Uri</code> or the <code>TemplateBody</code> parameter, but not both. If you provide both Config uses the <code>TemplateS3Uri</code> parameter and ignores the <code>TemplateBody</code> parameter.</p> <p>Config sets the state of a conformance pack to CREATE_IN_PROGRESS and UPDATE_IN_PROGRESS until the conformance pack is created or updated. You cannot update a conformance pack while it is in this state.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PutOrganizationConformancePackResponseSchema)),
          },
        },
      },
      '480': {
        description: 'MaxNumberOfOrganizationConformancePacksExceededException',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(MaxNumberOfOrganizationConformancePacksExceededExceptionSchema),
            ),
          },
        },
      },
      '481': {
        description: 'ResourceInUseException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceInUseExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ValidationException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
        },
      },
      '483': {
        description: 'OrganizationAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OrganizationAccessDeniedExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InsufficientPermissionsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InsufficientPermissionsExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'OrganizationConformancePackTemplateValidationException',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(OrganizationConformancePackTemplateValidationExceptionSchema),
            ),
          },
        },
      },
      '486': {
        description: 'OrganizationAllFeaturesNotEnabledException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OrganizationAllFeaturesNotEnabledExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'NoAvailableOrganizationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(NoAvailableOrganizationExceptionSchema)),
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
        'x-amz-target': Type.Literal('StarlingDoveService.PutOrganizationConformancePack'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(PutOrganizationConformancePackRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
