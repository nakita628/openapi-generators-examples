import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApprovalRuleTemplateNameRequiredExceptionSchema,
  InvalidApprovalRuleTemplateNameExceptionSchema,
  ApprovalRuleTemplateDoesNotExistExceptionSchema,
  ApprovalRuleTemplateContentRequiredExceptionSchema,
  InvalidApprovalRuleTemplateContentExceptionSchema,
  UpdateApprovalRuleTemplateContentOutputSchema,
  UpdateApprovalRuleTemplateContentInputSchema,
  InvalidRuleContentSha256ExceptionSchema,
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

export const xAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateContentHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateContent',
  describeRoute({
    operationId: 'UpdateApprovalRuleTemplateContent',
    description:
      'Updates the content of an approval rule template. You can change the number of required approvals, the membership of the approval rule, and whether an approval pool is defined.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UpdateApprovalRuleTemplateContentOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidApprovalRuleTemplateNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidApprovalRuleTemplateNameExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ApprovalRuleTemplateNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ApprovalRuleTemplateNameRequiredExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ApprovalRuleTemplateDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ApprovalRuleTemplateDoesNotExistExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidApprovalRuleTemplateContentException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidApprovalRuleTemplateContentExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidRuleContentSha256Exception',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidRuleContentSha256ExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'ApprovalRuleTemplateContentRequiredException',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(ApprovalRuleTemplateContentRequiredExceptionSchema),
            ),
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
        'x-amz-target': Type.Literal('CodeCommit_20150413.UpdateApprovalRuleTemplateContent'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(UpdateApprovalRuleTemplateContentInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
