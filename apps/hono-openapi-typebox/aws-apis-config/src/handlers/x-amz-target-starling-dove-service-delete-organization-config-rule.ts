import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ResourceInUseExceptionSchema,
  DeleteOrganizationConfigRuleRequestSchema,
  NoSuchOrganizationConfigRuleExceptionSchema,
  OrganizationAccessDeniedExceptionSchema,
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

export const xAmzTargetStarlingDoveServiceDeleteOrganizationConfigRuleHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteOrganizationConfigRule',
  describeRoute({
    operationId: 'DeleteOrganizationConfigRule',
    description:
      '<p>Deletes the specified organization Config rule and all of its evaluation results from all member accounts in that organization. </p> <p>Only a management account and a delegated administrator account can delete an organization Config rule. When calling this API with a delegated administrator, you must ensure Organizations <code>ListDelegatedAdministrator</code> permissions are added.</p> <p>Config sets the state of a rule to DELETE_IN_PROGRESS until the deletion is complete. You cannot update a rule while it is in this state.</p>',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'NoSuchOrganizationConfigRuleException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(NoSuchOrganizationConfigRuleExceptionSchema)),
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
        description: 'OrganizationAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OrganizationAccessDeniedExceptionSchema)),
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
        'x-amz-target': Type.Literal('StarlingDoveService.DeleteOrganizationConfigRule'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(DeleteOrganizationConfigRuleRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
