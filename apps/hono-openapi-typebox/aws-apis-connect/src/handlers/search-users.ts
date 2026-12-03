import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ResourceNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
  ControlPlaneTagFilterSchema,
  StringConditionSchema,
  SearchUsersResponseSchema,
  UserSearchConditionListSchema,
  HierarchyGroupConditionSchema,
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

export const searchUsersHandler = new Hono().post(
  '/search-users',
  describeRoute({
    operationId: 'SearchUsers',
    description:
      '<p>Searches users in an Amazon Connect instance, with optional filtering.</p> <note> <p> <code>AfterContactWorkTimeLimit</code> is returned in milliseconds. </p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(SearchUsersResponseSchema)) },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ThrottlingException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
        },
      },
      '484': {
        description: 'InternalServiceException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
  ),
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
      }),
    ),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        InstanceId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 100,
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
        ),
        NextToken: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 2500,
            description:
              'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
          }),
        ),
        MaxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 100,
            description: 'The maximum number of results to return per page.',
          }),
        ),
        SearchFilter: Type.Optional(
          Type.Object(
            { TagFilter: Type.Optional(ControlPlaneTagFilterSchema) },
            { description: 'Filters to be applied to search results.' },
          ),
        ),
        SearchCriteria: Type.Optional(
          Type.Object(
            {
              OrConditions: Type.Optional(
                Type.Intersect([
                  UserSearchConditionListSchema,
                  Type.Any({
                    description:
                      'A list of conditions which would be applied together with an <code>OR</code> condition.',
                  }),
                ]),
              ),
              AndConditions: Type.Optional(
                Type.Intersect([
                  UserSearchConditionListSchema,
                  Type.Any({
                    description:
                      'A list of conditions which would be applied together with an <code>AND</code> condition. ',
                  }),
                ]),
              ),
              StringCondition: Type.Optional(
                Type.Intersect([
                  StringConditionSchema,
                  Type.Any({
                    description:
                      'A leaf node condition which can be used to specify a string condition.',
                  }),
                ]),
              ),
              HierarchyGroupCondition: Type.Optional(
                Type.Intersect([
                  HierarchyGroupConditionSchema,
                  Type.Any({
                    description:
                      'A leaf node condition which can be used to specify a hierarchy group condition.',
                  }),
                ]),
              ),
            },
            {
              description:
                '<p>The search criteria to be used to return users.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
            },
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
