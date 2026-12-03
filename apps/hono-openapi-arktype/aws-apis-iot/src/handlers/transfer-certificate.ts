import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  InvalidRequestExceptionSchema,
  ThrottlingExceptionSchema,
  UnauthorizedExceptionSchema,
  ServiceUnavailableExceptionSchema,
  InternalFailureExceptionSchema,
  CertificateStateExceptionSchema,
  TransferCertificateResponseSchema,
  TransferConflictExceptionSchema,
} from '../components'

export const transferCertificateHandler = new Hono().patch(
  '/transfer-certificate/:certificateId#targetAwsAccount',
  describeRoute({
    operationId: 'TransferCertificate',
    description:
      '<p>Transfers the specified certificate to the specified Amazon Web Services account.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">TransferCertificate</a> action.</p> <p>You can cancel the transfer until it is acknowledged by the recipient.</p> <p>No notification is sent to the transfer destination\'s account. It is up to the caller to notify the transfer target.</p> <p>The certificate being transferred must not be in the ACTIVE state. You can use the <a>UpdateCertificate</a> action to deactivate it.</p> <p>The certificate must not have any policies attached to it. You can use the <a>DetachPolicy</a> action to detach them.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(TransferCertificateResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'CertificateStateException',
        content: { 'application/json': { schema: resolver(CertificateStateExceptionSchema) } },
      },
      '483': {
        description: 'TransferConflictException',
        content: { 'application/json': { schema: resolver(TransferConflictExceptionSchema) } },
      },
      '484': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '485': {
        description: 'UnauthorizedException',
        content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
      },
      '486': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
      },
      '487': {
        description: 'InternalFailureException',
        content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
      },
    },
  }),
  validator(
    'param',
    type({
      certificateId: type('string')
        .and(/(0x)?[a-fA-F0-9]+/)
        .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters')),
    }),
  ),
  validator(
    'query',
    type({
      targetAwsAccount: type('string')
        .and(/[0-9]+/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
    }),
  ),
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
      'transferMessage?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The transfer message.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
