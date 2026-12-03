import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NotFoundExceptionSchema,
  AccessDeniedExceptionSchema,
  UnauthenticatedExceptionSchema,
  StartGUISessionResultSchema,
  StartGUISessionRequestSchema,
} from '../components'

export const xAmzTargetLightsail20161128StartGuiSessionHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.StartGUISession',
  describeRoute({
    operationId: 'StartGUISession',
    description:
      'Initiates a graphical user interface (GUI) session that’s used to access a virtual computer’s operating system and application. The session will be active for 1 hour. Use this action to resume the session after it expires. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StartGUISessionResultSchema) } },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '482': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '483': {
        description: 'ServiceException',
        content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
      },
      '484': {
        description: 'UnauthenticatedException',
        content: { 'application/json': { schema: resolver(UnauthenticatedExceptionSchema) } },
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
      'x-amz-target': z.literal('Lightsail_20161128.StartGUISession'),
    }),
  ),
  validator('json', StartGUISessionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
