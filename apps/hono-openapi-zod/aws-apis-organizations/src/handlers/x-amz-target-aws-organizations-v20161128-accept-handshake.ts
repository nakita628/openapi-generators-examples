import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AcceptHandshakeResponseSchema,
  AcceptHandshakeRequestSchema,
  AccessDeniedExceptionSchema,
  AWSOrganizationsNotInUseExceptionSchema,
  HandshakeConstraintViolationExceptionSchema,
  HandshakeNotFoundExceptionSchema,
  InvalidHandshakeTransitionExceptionSchema,
  HandshakeAlreadyInStateExceptionSchema,
  InvalidInputExceptionSchema,
  ConcurrentModificationExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  AccessDeniedForDependencyExceptionSchema,
} from '../components'

export const xAmzTargetAwsOrganizationsV20161128AcceptHandshakeHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.AcceptHandshake',
  describeRoute({
    operationId: 'AcceptHandshake',
    description:
      '<p>Sends a response to the originator of a handshake agreeing to the action proposed by the handshake request.</p> <p>You can only call this operation by the following principals when they also have the relevant IAM permissions:</p> <ul> <li> <p> <b>Invitation to join</b> or <b>Approve all features request</b> handshakes: only a principal from the member account.</p> <p>The user who calls the API for an invitation to join must have the <code>organizations:AcceptHandshake</code> permission. If you enabled all features in the organization, the user must also have the <code>iam:CreateServiceLinkedRole</code> permission so that Organizations can create the required service-linked role named <code>AWSServiceRoleForOrganizations</code>. For more information, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_integration_services.html#orgs_integration_service-linked-roles">Organizations and Service-Linked Roles</a> in the <i>Organizations User Guide</i>.</p> </li> <li> <p> <b>Enable all features final confirmation</b> handshake: only a principal from the management account.</p> <p>For more information about invitations, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_accounts_invites.html">Inviting an Amazon Web Services account to join your organization</a> in the <i>Organizations User Guide.</i> For more information about requests to enable all features in the organization, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_org_support-all-features.html">Enabling all features in your organization</a> in the <i>Organizations User Guide.</i> </p> </li> </ul> <p>After you accept a handshake, it continues to appear in the results of relevant APIs for only 30 days. After that, it\'s deleted.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(AcceptHandshakeResponseSchema) } },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'AWSOrganizationsNotInUseException',
        content: {
          'application/json': { schema: resolver(AWSOrganizationsNotInUseExceptionSchema) },
        },
      },
      '482': {
        description: 'HandshakeConstraintViolationException',
        content: {
          'application/json': { schema: resolver(HandshakeConstraintViolationExceptionSchema) },
        },
      },
      '483': {
        description: 'HandshakeNotFoundException',
        content: { 'application/json': { schema: resolver(HandshakeNotFoundExceptionSchema) } },
      },
      '484': {
        description: 'InvalidHandshakeTransitionException',
        content: {
          'application/json': { schema: resolver(InvalidHandshakeTransitionExceptionSchema) },
        },
      },
      '485': {
        description: 'HandshakeAlreadyInStateException',
        content: {
          'application/json': { schema: resolver(HandshakeAlreadyInStateExceptionSchema) },
        },
      },
      '486': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '487': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
      '488': {
        description: 'ServiceException',
        content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
      },
      '489': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
      '490': {
        description: 'AccessDeniedForDependencyException',
        content: {
          'application/json': { schema: resolver(AccessDeniedForDependencyExceptionSchema) },
        },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSOrganizationsV20161128.AcceptHandshake'),
    }),
  ),
  validator('json', AcceptHandshakeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
