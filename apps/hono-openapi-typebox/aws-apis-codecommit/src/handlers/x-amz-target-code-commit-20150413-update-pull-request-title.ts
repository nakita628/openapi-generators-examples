import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TitleRequiredExceptionSchema,
  InvalidTitleExceptionSchema,
  PullRequestDoesNotExistExceptionSchema,
  InvalidPullRequestIdExceptionSchema,
  PullRequestIdRequiredExceptionSchema,
  PullRequestAlreadyClosedExceptionSchema,
  UpdatePullRequestTitleOutputSchema,
  UpdatePullRequestTitleInputSchema,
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

export const xAmzTargetCodeCommit20150413UpdatePullRequestTitleHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestTitle',
  describeRoute({
    operationId: 'UpdatePullRequestTitle',
    description: 'Replaces the title of a pull request.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UpdatePullRequestTitleOutputSchema)),
          },
        },
      },
      '480': {
        description: 'PullRequestDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PullRequestDoesNotExistExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidPullRequestIdException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidPullRequestIdExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'PullRequestIdRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PullRequestIdRequiredExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'TitleRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TitleRequiredExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidTitleException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidTitleExceptionSchema)) },
        },
      },
      '485': {
        description: 'PullRequestAlreadyClosedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PullRequestAlreadyClosedExceptionSchema)),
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
        'x-amz-target': Type.Literal('CodeCommit_20150413.UpdatePullRequestTitle'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(UpdatePullRequestTitleInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
