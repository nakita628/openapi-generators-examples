import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NotFoundExceptionSchema,
  OperationFailureExceptionSchema,
  AccessDeniedExceptionSchema,
  UnauthenticatedExceptionSchema,
  SendContactMethodVerificationResultSchema,
  SendContactMethodVerificationRequestSchema,
} from '../components'

export const xAmzTargetLightsail20161128SendContactMethodVerificationHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.SendContactMethodVerification',
  describeRoute({
    operationId: 'SendContactMethodVerification',
    description:
      '<p>Sends a verification request to an email contact method to ensure it\'s owned by the requester. SMS contact methods don\'t need to be verified.</p> <p>A contact method is used to send you notifications about your Amazon Lightsail resources. You can add one email address and one mobile phone number contact method in each Amazon Web Services Region. However, SMS text messaging is not supported in some Amazon Web Services Regions, and SMS text messages cannot be sent to some countries/regions. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-notifications">Notifications in Amazon Lightsail</a>.</p> <p>A verification request is sent to the contact method when you initially create it. Use this action to send another verification request if a previous verification request was deleted, or has expired.</p> <important> <p>Notifications are not sent to an email contact method until after it is verified, and confirmed as valid.</p> </important>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(SendContactMethodVerificationResultSchema) },
        },
      },
      '480': {
        description: 'ServiceException',
        content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '482': {
        description: 'OperationFailureException',
        content: { 'application/json': { schema: resolver(OperationFailureExceptionSchema) } },
      },
      '483': {
        description: 'UnauthenticatedException',
        content: { 'application/json': { schema: resolver(UnauthenticatedExceptionSchema) } },
      },
      '484': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '485': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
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
      'x-amz-target': z.literal('Lightsail_20161128.SendContactMethodVerification'),
    }),
  ),
  validator('json', SendContactMethodVerificationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
