import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AgentResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const agentsHandler = new Hono().get(
  '/agents/:agent_gid',
  describeRoute({
    summary: 'Get an agent',
    description: 'Returns the complete record for a single agent (AI Teammate).',
    tags: ['Agents'],
    operationId: 'getAgent',
    responses: {
      '200': {
        description: 'Successfully retrieved the requested agent.',
        content: {
          'application/json': { schema: resolver(type({ 'data?': AgentResponseSchema })) },
        },
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '404': NotFoundResponse,
      '500': InternalServerErrorResponse,
    },
    security: [{ personalAccessToken: [] }, { oauth2: [] }],
  }),
  validator('param', type({ agent_gid: 'string' })),
  validator(
    'query',
    type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'behavior_guidance' | 'description' | 'name' | 'photo' | 'photo.image_1024x1024' | 'photo.image_128x128' | 'photo.image_21x21' | 'photo.image_27x27' | 'photo.image_36x36' | 'photo.image_60x60' | 'resource_subtype' | 'workspace'",
        ).array(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
