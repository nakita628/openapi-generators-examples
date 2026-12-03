import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  NotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  DisassociateSkillFromSkillGroupResponseSchema,
  DisassociateSkillFromSkillGroupRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessDisassociateSkillFromSkillGroupHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromSkillGroup',
  describeRoute({
    operationId: 'DisassociateSkillFromSkillGroup',
    description: 'Disassociates a skill from a skill group.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DisassociateSkillFromSkillGroupResponseSchema) },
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
      'x-amz-target': v.literal('AlexaForBusiness.DisassociateSkillFromSkillGroup'),
    }),
  ),
  validator('json', DisassociateSkillFromSkillGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
