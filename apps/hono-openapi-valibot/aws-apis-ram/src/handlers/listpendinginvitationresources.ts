import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  MalformedArnExceptionSchema,
  ResourceShareInvitationArnNotFoundExceptionSchema,
  ResourceShareInvitationAlreadyRejectedExceptionSchema,
  ResourceShareInvitationExpiredExceptionSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListPendingInvitationResourcesResponseSchema,
  MissingRequiredParameterExceptionSchema,
} from '../components'

export const listpendinginvitationresourcesHandler = new Hono().post(
  '/listpendinginvitationresources',
  describeRoute({
    operationId: 'ListPendingInvitationResources',
    description:
      "Lists the resources in a resource share that is shared with you but for which the invitation is still <code>PENDING</code>. That means that you haven't accepted or rejected the invitation and the invitation hasn't expired.",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListPendingInvitationResourcesResponseSchema) },
        },
      },
      '480': {
        description: 'MalformedArnException',
        content: { 'application/json': { schema: resolver(MalformedArnExceptionSchema) } },
      },
      '481': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
      '482': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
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
        description: 'ResourceShareInvitationArnNotFoundException',
        content: {
          'application/json': {
            schema: resolver(ResourceShareInvitationArnNotFoundExceptionSchema),
          },
        },
      },
      '486': {
        description: 'MissingRequiredParameterException',
        content: {
          'application/json': { schema: resolver(MissingRequiredParameterExceptionSchema) },
        },
      },
      '487': {
        description: 'ResourceShareInvitationAlreadyRejectedException',
        content: {
          'application/json': {
            schema: resolver(ResourceShareInvitationAlreadyRejectedExceptionSchema),
          },
        },
      },
      '488': {
        description: 'ResourceShareInvitationExpiredException',
        content: {
          'application/json': { schema: resolver(ResourceShareInvitationExpiredExceptionSchema) },
        },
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
      resourceShareInvitationArn: v.pipe(
        v.string(),
        v.description(
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the invitation. You can use <a>GetResourceShareInvitations</a> to find the ARN of the invitation.',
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
      resourceRegionScope: v.optional(
        v.pipe(
          v.picklist(['ALL', 'REGIONAL', 'GLOBAL']),
          v.description(
            '<p>Specifies that you want the results to include only resources that have the specified scope.</p> <ul> <li> <p> <code>ALL</code> – the results include both global and regional resources or resource types.</p> </li> <li> <p> <code>GLOBAL</code> – the results include only global resources or resource types.</p> </li> <li> <p> <code>REGIONAL</code> – the results include only regional resources or resource types.</p> </li> </ul> <p>The default value is <code>ALL</code>.</p>',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
