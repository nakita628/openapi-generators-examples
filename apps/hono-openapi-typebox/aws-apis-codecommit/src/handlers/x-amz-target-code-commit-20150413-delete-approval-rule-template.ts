import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApprovalRuleTemplateNameRequiredExceptionSchema,
  InvalidApprovalRuleTemplateNameExceptionSchema,
  DeleteApprovalRuleTemplateOutputSchema,
  DeleteApprovalRuleTemplateInputSchema,
  ApprovalRuleTemplateInUseExceptionSchema,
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

export const xAmzTargetCodeCommit20150413DeleteApprovalRuleTemplateHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.DeleteApprovalRuleTemplate',
  describeRoute({
    operationId: 'DeleteApprovalRuleTemplate',
    description:
      'Deletes a specified approval rule template. Deleting a template does not remove approval rules on pull requests already created with the template.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeleteApprovalRuleTemplateOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ApprovalRuleTemplateNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ApprovalRuleTemplateNameRequiredExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidApprovalRuleTemplateNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidApprovalRuleTemplateNameExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ApprovalRuleTemplateInUseException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ApprovalRuleTemplateInUseExceptionSchema)),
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
        'x-amz-target': Type.Literal('CodeCommit_20150413.DeleteApprovalRuleTemplate'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(DeleteApprovalRuleTemplateInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
