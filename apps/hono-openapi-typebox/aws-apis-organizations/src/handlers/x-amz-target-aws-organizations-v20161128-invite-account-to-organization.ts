import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccessDeniedExceptionSchema,
  AWSOrganizationsNotInUseExceptionSchema,
  HandshakeConstraintViolationExceptionSchema,
  InvalidInputExceptionSchema,
  ConcurrentModificationExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  ConstraintViolationExceptionSchema,
  FinalizingOrganizationExceptionSchema,
  InviteAccountToOrganizationResponseSchema,
  InviteAccountToOrganizationRequestSchema,
  AccountOwnerNotVerifiedExceptionSchema,
  DuplicateHandshakeExceptionSchema,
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

export const xAmzTargetAwsOrganizationsV20161128InviteAccountToOrganizationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.InviteAccountToOrganization',
    describeRoute({
      operationId: 'InviteAccountToOrganization',
      description:
        '<p>Sends an invitation to another account to join your organization as a member account. Organizations sends email on your behalf to the email address that is associated with the other account\'s owner. The invitation is implemented as a <a>Handshake</a> whose details are in the response.</p> <important> <ul> <li> <p>You can invite Amazon Web Services accounts only from the same seller as the management account. For example, if your organization\'s management account was created by Amazon Internet Services Pvt. Ltd (AISPL), an Amazon Web Services seller in India, you can invite only other AISPL accounts to your organization. You can\'t combine accounts from AISPL and Amazon Web Services or from any other Amazon Web Services seller. For more information, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/useconsolidatedbilliing-India.html">Consolidated Billing in India</a>.</p> </li> <li> <p>If you receive an exception that indicates that you exceeded your account limits for the organization or that the operation failed because your organization is still initializing, wait one hour and then try again. If the error persists after an hour, contact <a href="https://console.aws.amazon.com/support/home#/">Amazon Web Services Support</a>.</p> </li> </ul> </important> <p>If the request includes tags, then the requester must have the <code>organizations:TagResource</code> permission.</p> <p>This operation can be called only from the organization\'s management account.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InviteAccountToOrganizationResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'AWSOrganizationsNotInUseException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AWSOrganizationsNotInUseExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'AccountOwnerNotVerifiedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccountOwnerNotVerifiedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'HandshakeConstraintViolationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HandshakeConstraintViolationExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'DuplicateHandshakeException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DuplicateHandshakeExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ConstraintViolationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConstraintViolationExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidInputException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidInputExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'FinalizingOrganizationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FinalizingOrganizationExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'ServiceException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceExceptionSchema)) },
          },
        },
        '490': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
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
          'x-amz-target': Type.Literal('AWSOrganizationsV20161128.InviteAccountToOrganization'),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(InviteAccountToOrganizationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
