import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BadRequestExceptionSchema,
  ForbiddenExceptionSchema,
  MethodNotAllowedExceptionSchema,
  TooManyRequestsExceptionSchema,
  InternalServerErrorExceptionSchema,
  NotFoundExceptionSchema,
  ListGroupResourcesOutputSchema,
  ResourceFilterSchema,
  UnauthorizedExceptionSchema,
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

export const listGroupResourcesHandler = new Hono().post(
  '/list-group-resources',
  describeRoute({
    operationId: 'ListGroupResources',
    description:
      '<p>Returns a list of ARNs of the resources that are members of a specified resource group.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:ListGroupResources</code> </p> </li> <li> <p> <code>cloudformation:DescribeStacks</code> </p> </li> <li> <p> <code>cloudformation:ListStackResources</code> </p> </li> <li> <p> <code>tag:GetResources</code> </p> </li> </ul>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ListGroupResourcesOutputSchema)),
          },
        },
      },
      '480': {
        description: 'UnauthorizedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)) },
        },
      },
      '481': {
        description: 'BadRequestException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
        },
      },
      '482': {
        description: 'ForbiddenException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
        },
      },
      '483': {
        description: 'NotFoundException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
        },
      },
      '484': {
        description: 'MethodNotAllowedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(MethodNotAllowedExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'TooManyRequestsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InternalServerErrorException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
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
        GroupName: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z0-9_\\.-]+',
            minLength: 1,
            maxLength: 300,
            description:
              "<important> <p> <i> <b>Deprecated - don't use this parameter. Use the <code>Group</code> request field instead.</b> </i> </p> </important>",
          }),
        ),
        Group: Type.Optional(
          Type.String({
            pattern:
              '(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\\d{1}:[0-9]{12}:group/)?[a-zA-Z0-9_\\.-]{1,300}',
            minLength: 1,
            maxLength: 1600,
            description: 'The name or the ARN of the resource group',
          }),
        ),
        Filters: Type.Optional(
          Type.Array(ResourceFilterSchema, {
            description:
              "<p>Filters, formatted as <a>ResourceFilter</a> objects, that you want to apply to a <code>ListGroupResources</code> operation. Filters the results to include only those of the specified resource types.</p> <ul> <li> <p> <code>resource-type</code> - Filter resources by their type. Specify up to five resource types in the format <code>AWS::ServiceCode::ResourceType</code>. For example, <code>AWS::EC2::Instance</code>, or <code>AWS::S3::Bucket</code>. </p> </li> </ul> <p>When you specify a <code>resource-type</code> filter for <code>ListGroupResources</code>, Resource Groups validates your filter resource types against the types that are defined in the query associated with the group. For example, if a group contains only S3 buckets because its query specifies only that resource type, but your <code>resource-type</code> filter includes EC2 instances, AWS Resource Groups does not filter for EC2 instances. In this case, a <code>ListGroupResources</code> request returns a <code>BadRequestException</code> error with a message similar to the following:</p> <p> <code>The resource types specified as filters in the request are not valid.</code> </p> <p>The error includes a list of resource types that failed the validation because they are not part of the query associated with the group. This validation doesn't occur when the group query specifies <code>AWS::AllSupported</code>, because a group based on such a query can contain any of the allowed resource types for the query type (tag-based or Amazon CloudFront stack-based queries).</p>",
          }),
        ),
        MaxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 50,
            description:
              'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
          }),
        ),
        NextToken: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z0-9+/]*={0,2}$',
            minLength: 0,
            maxLength: 8192,
            description:
              "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value provided by a previous call's <code>NextToken</code> response to indicate where the output should continue from.",
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
