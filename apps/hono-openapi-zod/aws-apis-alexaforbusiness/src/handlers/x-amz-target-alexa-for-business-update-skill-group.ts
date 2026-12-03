import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  NameInUseExceptionSchema,
  UpdateSkillGroupResponseSchema,
  UpdateSkillGroupRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessUpdateSkillGroupHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.UpdateSkillGroup',
  describeRoute({
    operationId: 'UpdateSkillGroup',
    description: 'Updates skill group details by skill group ARN.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateSkillGroupResponseSchema) } },
      },
      '480': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '481': {
        description: 'NameInUseException',
        content: { 'application/json': { schema: resolver(NameInUseExceptionSchema) } },
      },
      '482': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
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
      'x-amz-target': z.literal('AlexaForBusiness.UpdateSkillGroup'),
    }),
  ),
  validator('json', UpdateSkillGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
