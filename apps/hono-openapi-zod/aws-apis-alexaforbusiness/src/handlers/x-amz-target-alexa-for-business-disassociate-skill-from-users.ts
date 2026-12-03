import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  DisassociateSkillFromUsersResponseSchema,
  DisassociateSkillFromUsersRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessDisassociateSkillFromUsersHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromUsers',
  describeRoute({
    operationId: 'DisassociateSkillFromUsers',
    description:
      'Makes a private skill unavailable for enrolled users and prevents them from enabling it on their devices.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DisassociateSkillFromUsersResponseSchema) },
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AlexaForBusiness.DisassociateSkillFromUsers'),
    }),
  ),
  validator('json', DisassociateSkillFromUsersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
