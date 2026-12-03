import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InstanceNameRequiredExceptionSchema,
  InvalidInstanceNameExceptionSchema,
  RegisterOnPremisesInstanceInputSchema,
  InstanceNameAlreadyRegisteredExceptionSchema,
  IamArnRequiredExceptionSchema,
  IamSessionArnAlreadyRegisteredExceptionSchema,
  IamUserArnAlreadyRegisteredExceptionSchema,
  IamUserArnRequiredExceptionSchema,
  InvalidIamSessionArnExceptionSchema,
  InvalidIamUserArnExceptionSchema,
  MultipleIamArnsProvidedExceptionSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006RegisterOnPremisesInstanceHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.RegisterOnPremisesInstance',
  describeRoute({
    operationId: 'RegisterOnPremisesInstance',
    description:
      '<p>Registers an on-premises instance.</p> <note> <p>Only one IAM ARN (an IAM session ARN or IAM user ARN) is supported in the request. You cannot use both.</p> </note>',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'InstanceNameAlreadyRegisteredException',
        content: {
          'application/json': { schema: resolver(InstanceNameAlreadyRegisteredExceptionSchema) },
        },
      },
      '481': {
        description: 'IamArnRequiredException',
        content: { 'application/json': { schema: resolver(IamArnRequiredExceptionSchema) } },
      },
      '482': {
        description: 'IamSessionArnAlreadyRegisteredException',
        content: {
          'application/json': { schema: resolver(IamSessionArnAlreadyRegisteredExceptionSchema) },
        },
      },
      '483': {
        description: 'IamUserArnAlreadyRegisteredException',
        content: {
          'application/json': { schema: resolver(IamUserArnAlreadyRegisteredExceptionSchema) },
        },
      },
      '484': {
        description: 'InstanceNameRequiredException',
        content: { 'application/json': { schema: resolver(InstanceNameRequiredExceptionSchema) } },
      },
      '485': {
        description: 'IamUserArnRequiredException',
        content: { 'application/json': { schema: resolver(IamUserArnRequiredExceptionSchema) } },
      },
      '486': {
        description: 'InvalidInstanceNameException',
        content: { 'application/json': { schema: resolver(InvalidInstanceNameExceptionSchema) } },
      },
      '487': {
        description: 'InvalidIamSessionArnException',
        content: { 'application/json': { schema: resolver(InvalidIamSessionArnExceptionSchema) } },
      },
      '488': {
        description: 'InvalidIamUserArnException',
        content: { 'application/json': { schema: resolver(InvalidIamUserArnExceptionSchema) } },
      },
      '489': {
        description: 'MultipleIamArnsProvidedException',
        content: {
          'application/json': { schema: resolver(MultipleIamArnsProvidedExceptionSchema) },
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
      'x-amz-target': z.literal('CodeDeploy_20141006.RegisterOnPremisesInstance'),
    }),
  ),
  validator('json', RegisterOnPremisesInstanceInputSchema),
  (c) => { throw new Error('Not implemented') },
)
