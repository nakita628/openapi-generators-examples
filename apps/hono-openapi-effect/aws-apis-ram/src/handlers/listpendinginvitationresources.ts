import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(ListPendingInvitationResourcesResponseSchema),
            ),
          },
        },
      },
      '480': {
        description: 'MalformedArnException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(MalformedArnExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidNextTokenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ServerInternalException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServerInternalExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'ServiceUnavailableException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'ResourceShareInvitationArnNotFoundException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(ResourceShareInvitationArnNotFoundExceptionSchema),
            ),
          },
        },
      },
      '486': {
        description: 'MissingRequiredParameterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(MissingRequiredParameterExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'ResourceShareInvitationAlreadyRejectedException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(ResourceShareInvitationAlreadyRejectedExceptionSchema),
            ),
          },
        },
      },
      '488': {
        description: 'ResourceShareInvitationExpiredException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(ResourceShareInvitationExpiredExceptionSchema),
            ),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        maxResults: Schema.optionalKey(Schema.String),
        nextToken: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        resourceShareInvitationArn: Schema.String.annotate({
          description:
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the invitation. You can use <a>GetResourceShareInvitations</a> to find the ARN of the invitation.',
        }),
        nextToken: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
          }),
        ),
        maxResults: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).annotate({
            description:
              'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
          }),
        ),
        resourceRegionScope: Schema.optionalKey(
          Schema.Literals(['ALL', 'REGIONAL', 'GLOBAL']).annotate({
            description:
              '<p>Specifies that you want the results to include only resources that have the specified scope.</p> <ul> <li> <p> <code>ALL</code> – the results include both global and regional resources or resource types.</p> </li> <li> <p> <code>GLOBAL</code> – the results include only global resources or resource types.</p> </li> <li> <p> <code>REGIONAL</code> – the results include only regional resources or resource types.</p> </li> </ul> <p>The default value is <code>ALL</code>.</p>',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
