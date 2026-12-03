import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  AssociateSkillWithSkillGroupResponseSchema,
  AssociateSkillWithSkillGroupRequestSchema,
  SkillNotLinkedExceptionSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessAssociateSkillWithSkillGroupHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.AssociateSkillWithSkillGroup',
  describeRoute({
    operationId: 'AssociateSkillWithSkillGroup',
    description: 'Associates a skill with a skill group.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(AssociateSkillWithSkillGroupResponseSchema) },
        },
      },
      '480': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
      '481': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '482': {
        description: 'SkillNotLinkedException',
        content: { 'application/json': { schema: resolver(SkillNotLinkedExceptionSchema) } },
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
      'x-amz-target': z.literal('AlexaForBusiness.AssociateSkillWithSkillGroup'),
    }),
  ),
  validator('json', AssociateSkillWithSkillGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
