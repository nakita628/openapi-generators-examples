import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  MalformedArnExceptionSchema,
  OperationNotPermittedExceptionSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  UnknownResourceExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListPermissionVersionsResponseSchema,
} from '../components'

export const listpermissionversionsHandler = new Hono().post(
  '/listpermissionversions',
  describeRoute({
    operationId: 'ListPermissionVersions',
    description: 'Lists the available versions of the specified RAM permission.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListPermissionVersionsResponseSchema) } },
      },
      '480': {
        description: 'MalformedArnException',
        content: { 'application/json': { schema: resolver(MalformedArnExceptionSchema) } },
      },
      '481': {
        description: 'UnknownResourceException',
        content: { 'application/json': { schema: resolver(UnknownResourceExceptionSchema) } },
      },
      '482': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
      '483': {
        description: 'ServerInternalException',
        content: { 'application/json': { schema: resolver(ServerInternalExceptionSchema) } },
      },
      '484': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
      },
      '485': {
        description: 'OperationNotPermittedException',
        content: { 'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) } },
      },
      '486': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      permissionArn: v.pipe(
        v.string(),
        v.description(
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the RAM permission whose versions you want to list. You can use the <code>permissionVersion</code> parameter on the <a>AssociateResourceSharePermission</a> operation to specify a non-default version to attach.',
        ),
      ),
      nextToken: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
          ),
        ),
      ),
      maxResults: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          v.description(
            'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
