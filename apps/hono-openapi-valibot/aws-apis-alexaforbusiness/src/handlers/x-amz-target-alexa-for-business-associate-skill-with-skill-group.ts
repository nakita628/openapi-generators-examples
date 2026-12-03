import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AlexaForBusiness.AssociateSkillWithSkillGroup'),
    }),
  ),
  validator('json', AssociateSkillWithSkillGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
