import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApprovalRuleTemplateNameRequiredExceptionSchema,
  InvalidApprovalRuleTemplateNameExceptionSchema,
  CreateApprovalRuleTemplateOutputSchema,
  CreateApprovalRuleTemplateInputSchema,
  ApprovalRuleTemplateNameAlreadyExistsExceptionSchema,
  ApprovalRuleTemplateContentRequiredExceptionSchema,
  InvalidApprovalRuleTemplateContentExceptionSchema,
  InvalidApprovalRuleTemplateDescriptionExceptionSchema,
  NumberOfRuleTemplatesExceededExceptionSchema,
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

export const xAmzTargetCodeCommit20150413CreateApprovalRuleTemplateHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.CreateApprovalRuleTemplate',
  describeRoute({
    operationId: 'CreateApprovalRuleTemplate',
    description:
      'Creates a template for approval rules that can then be associated with one or more repositories in your AWS account. When you associate a template with a repository, AWS CodeCommit creates an approval rule that matches the conditions of the template for all pull requests that meet the conditions of the template. For more information, see <a>AssociateApprovalRuleTemplateWithRepository</a>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CreateApprovalRuleTemplateOutputSchema)),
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
        description: 'ApprovalRuleTemplateNameAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(ApprovalRuleTemplateNameAlreadyExistsExceptionSchema),
            ),
          },
        },
      },
      '483': {
        description: 'ApprovalRuleTemplateContentRequiredException',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(ApprovalRuleTemplateContentRequiredExceptionSchema),
            ),
          },
        },
      },
      '484': {
        description: 'InvalidApprovalRuleTemplateContentException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidApprovalRuleTemplateContentExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidApprovalRuleTemplateDescriptionException',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(InvalidApprovalRuleTemplateDescriptionExceptionSchema),
            ),
          },
        },
      },
      '486': {
        description: 'NumberOfRuleTemplatesExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(NumberOfRuleTemplatesExceededExceptionSchema)),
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
        'x-amz-target': Type.Literal('CodeCommit_20150413.CreateApprovalRuleTemplate'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CreateApprovalRuleTemplateInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
