import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.DisassociateSkillFromSkillGroup'",
    }),
  ),
  validator('json', DisassociateSkillFromSkillGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
