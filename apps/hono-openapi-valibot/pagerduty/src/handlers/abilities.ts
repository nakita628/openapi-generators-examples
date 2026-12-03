import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ForbiddenResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
  PaymentRequiredResponse,
  UnauthorizedResponse,
} from '../components'

export const abilitiesHandler = new Hono()
  .get(
    '/abilities',
    describeRoute({
      tags: ['Abilities'],
      operationId: 'listAbilities',
      description:
        'List all of your account\'s abilities, by name.\n\n"Abilities" describes your account\'s capabilities by feature name. For example `"teams"`.\n\nAn ability may be available to your account based on things like your pricing plan or account state.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#abilities)\n\nScoped OAuth requires: `abilities.read`\n',
      summary: 'List abilities',
      responses: {
        '200': {
          description: 'An array of ability names.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  abilities: v.pipe(
                    v.array(
                      v.pipe(
                        v.string(),
                        v.description('A single ability, as a name.'),
                        v.metadata({ readOnly: true }),
                      ),
                    ),
                    v.description('The set of abilities your account has.'),
                  ),
                }),
              ),
              examples: {
                response: {
                  summary: 'Example Response',
                  value: {
                    abilities: ['teams', 'read_only_users', 'service_support_hours', 'urgencies'],
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/abilities/:id',
    describeRoute({
      tags: ['Abilities'],
      operationId: 'getAbility',
      description:
        'Test whether your account has a given ability.\n\n"Abilities" describes your account\'s capabilities by feature name. For example `"teams"`.\n\nAn ability may be available to your account based on things like your pricing plan or account state.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#abilities)\n\nScoped OAuth requires: `abilities.read`\n',
      summary: 'Test an ability',
      responses: {
        '204': { description: 'The account has the requested ability.' },
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
