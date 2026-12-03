import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  LimitExceededExceptionSchema,
  NotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  RegisterAVSDeviceResponseSchema,
  RegisterAVSDeviceRequestSchema,
  InvalidDeviceExceptionSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessRegisterAvsDeviceHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.RegisterAVSDevice',
  describeRoute({
    operationId: 'RegisterAVSDevice',
    description:
      'Registers an Alexa-enabled device built by an Original Equipment Manufacturer (OEM) using Alexa Voice Service (AVS).',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(RegisterAVSDeviceResponseSchema) } },
      },
      '480': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '481': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
      '482': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '483': {
        description: 'InvalidDeviceException',
        content: { 'application/json': { schema: resolver(InvalidDeviceExceptionSchema) } },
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
      'x-amz-target': z.literal('AlexaForBusiness.RegisterAVSDevice'),
    }),
  ),
  validator('json', RegisterAVSDeviceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
