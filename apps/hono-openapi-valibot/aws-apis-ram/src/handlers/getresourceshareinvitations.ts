import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  MalformedArnExceptionSchema,
  ResourceShareInvitationArnNotFoundExceptionSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
  UnknownResourceExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidNextTokenExceptionSchema,
  GetResourceShareInvitationsResponseSchema,
  InvalidMaxResultsExceptionSchema,
} from '../components'

export const getresourceshareinvitationsHandler = new Hono().post(
  '/getresourceshareinvitations',
  describeRoute({
    operationId: 'GetResourceShareInvitations',
    description: 'Retrieves details about invitations that you have received for resource shares.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetResourceShareInvitationsResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceShareInvitationArnNotFoundException',
        content: {
          'application/json': {
            schema: resolver(ResourceShareInvitationArnNotFoundExceptionSchema),
          },
        },
      },
      '481': {
        description: 'InvalidMaxResultsException',
        content: { 'application/json': { schema: resolver(InvalidMaxResultsExceptionSchema) } },
      },
      '482': {
        description: 'MalformedArnException',
        content: { 'application/json': { schema: resolver(MalformedArnExceptionSchema) } },
      },
      '483': {
        description: 'UnknownResourceException',
        content: { 'application/json': { schema: resolver(UnknownResourceExceptionSchema) } },
      },
      '484': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
      '485': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '486': {
        description: 'ServerInternalException',
        content: { 'application/json': { schema: resolver(ServerInternalExceptionSchema) } },
      },
      '487': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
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
    v.partial(
      v.object({
        resourceShareInvitationArns: v.pipe(
          v.array(StringSchema),
          v.description(
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resource share invitations you want information about.',
          ),
        ),
        resourceShareArns: v.pipe(
          v.array(StringSchema),
          v.description(
            'Specifies that you want details about invitations only for the resource shares described by this list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> ',
          ),
        ),
        nextToken: v.pipe(
          v.string(),
          v.description(
            "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
          ),
        ),
        maxResults: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          v.description(
            'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
