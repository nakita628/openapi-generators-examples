import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AcceptResourceShareInvitationResponseSchema,
  MalformedArnExceptionSchema,
  OperationNotPermittedExceptionSchema,
  ResourceShareInvitationArnNotFoundExceptionSchema,
  ResourceShareInvitationAlreadyAcceptedExceptionSchema,
  ResourceShareInvitationAlreadyRejectedExceptionSchema,
  ResourceShareInvitationExpiredExceptionSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  InvalidClientTokenExceptionSchema,
  IdempotentParameterMismatchExceptionSchema,
} from '../components'

export const acceptresourceshareinvitationHandler = new Hono().post(
  '/acceptresourceshareinvitation',
  describeRoute({
    operationId: 'AcceptResourceShareInvitation',
    description:
      'Accepts an invitation to a resource share from another Amazon Web Services account. After you accept the invitation, the resources included in the resource share are available to interact with in the relevant Amazon Web Services Management Consoles and tools.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(AcceptResourceShareInvitationResponseSchema) },
        },
      },
      '480': {
        description: 'MalformedArnException',
        content: { 'application/json': { schema: resolver(MalformedArnExceptionSchema) } },
      },
      '481': {
        description: 'OperationNotPermittedException',
        content: { 'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) } },
      },
      '482': {
        description: 'ResourceShareInvitationArnNotFoundException',
        content: {
          'application/json': {
            schema: resolver(ResourceShareInvitationArnNotFoundExceptionSchema),
          },
        },
      },
      '483': {
        description: 'ResourceShareInvitationAlreadyAcceptedException',
        content: {
          'application/json': {
            schema: resolver(ResourceShareInvitationAlreadyAcceptedExceptionSchema),
          },
        },
      },
      '484': {
        description: 'ResourceShareInvitationAlreadyRejectedException',
        content: {
          'application/json': {
            schema: resolver(ResourceShareInvitationAlreadyRejectedExceptionSchema),
          },
        },
      },
      '485': {
        description: 'ResourceShareInvitationExpiredException',
        content: {
          'application/json': { schema: resolver(ResourceShareInvitationExpiredExceptionSchema) },
        },
      },
      '486': {
        description: 'ServerInternalException',
        content: { 'application/json': { schema: resolver(ServerInternalExceptionSchema) } },
      },
      '487': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
      },
      '488': {
        description: 'InvalidClientTokenException',
        content: { 'application/json': { schema: resolver(InvalidClientTokenExceptionSchema) } },
      },
      '489': {
        description: 'IdempotentParameterMismatchException',
        content: {
          'application/json': { schema: resolver(IdempotentParameterMismatchExceptionSchema) },
        },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  validator(
    'json',
    type({
      resourceShareInvitationArn: type('string').describe(
        'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the invitation that you want to accept.',
      ),
      'clientToken?': type('string').describe(
        '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
