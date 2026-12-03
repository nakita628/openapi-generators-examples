import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  SREMemorySchema,
  ArgumentErrorResponse,
  ForbiddenResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
} from '../components'

export const sreAgentHandler = new Hono()
  .get(
    '/sre_agent/memories',
    describeRoute({
      tags: ['SRE Agent'],
      operationId: 'listSreMemories',
      description:
        'Search SRE Agent memories for the account.\n\nMemories are knowledge learned by the SRE Agent, including service runbooks, service profiles,\nincident playbooks, and incident summaries. Filter by service ID, incident ID, or memory type to retrieve\nrelevant memories.\n\nScoped OAuth requires: `incident.read`\n',
      summary: 'List SRE Agent memories',
      responses: {
        '200': {
          description: 'An array of SRE Agent memories.',
          content: {
            'application/json': {
              schema: resolver(v.object({ memories: v.array(SREMemorySchema) })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    memories: [
                      {
                        attributes: {
                          account_id: 'PLHJ8WE',
                          service_id: 'PJYY37U',
                          type: 'service_profile',
                        },
                        content:
                          'The Payment Processing Service handles all transaction processing with a 99.9% SLA target. Primary dependencies include Redis cache and PostgreSQL database.',
                        created_at: '2026-02-23T19:53:19.268Z',
                        id: 'PLHJ8WE',
                        updated_at: '2026-02-23T19:53:19.268Z',
                      },
                      {
                        attributes: {
                          account_id: 'PLHJ8WE',
                          service_id: 'PJYY37U',
                          type: 'runbook',
                        },
                        content:
                          "To restart the Payment Processing Service, first drain traffic from the load balancer, then run 'systemctl restart payment-service', and verify health checks pass before restoring traffic.",
                        created_at: '2026-02-24T17:15:42.123Z',
                        id: 'PM4QR2T',
                        updated_at: '2026-02-24T17:15:42.123Z',
                      },
                      {
                        attributes: {
                          account_id: 'PLHJ8WE',
                          incident_id: 'PX9LMN2',
                          service_id: 'PJYY37U',
                          type: 'incident_playbook',
                        },
                        content:
                          'For payment timeout incidents, check Redis cache connection pool first, then verify database query performance. Restart cache service if connection pool is exhausted.',
                        created_at: '2026-02-25T22:22:10.543Z',
                        id: 'PQRS123',
                        updated_at: '2026-02-25T22:22:10.543Z',
                      },
                      {
                        attributes: {
                          account_id: 'PLHJ8WE',
                          incident_id: 'PX9LMN2',
                          service_id: 'PJYY37U',
                          type: 'incident_summary',
                        },
                        content:
                          'Payment service experienced timeout errors due to exhausted Redis connection pool. Resolved by restarting cache service and increasing pool size from 50 to 100 connections.',
                        created_at: '2026-02-26T00:45:30.123Z',
                        id: 'PXYZ789',
                        updated_at: '2026-02-26T00:45:30.123Z',
                      },
                    ],
                    limit: 20,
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
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          service_id: v.string(),
          incident_id: v.string(),
          type: v.picklist(['runbook', 'service_profile', 'incident_playbook']),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sre_agent/memories/:id',
    describeRoute({
      tags: ['SRE Agent'],
      operationId: 'updateSreMemory',
      description:
        'Update an existing SRE Agent memory. Changes to the runbook may not update in a currently ongoing conversation, but will be available to new conversations. To modify the runbook for an in progress conversation update the runbook via the agent instead.\n\nScoped OAuth requires: `sre_agent.write`\n',
      summary: 'Update an SRE Agent memory',
      responses: {
        '200': {
          description: 'The SRE Agent memory that was updated.',
          content: {
            'application/json': {
              schema: resolver(v.object({ memory: SREMemorySchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    memory: {
                      attributes: {
                        account_id: 'PLHJ8WE',
                        service_id: 'PJYY37U',
                        type: 'service_runbook',
                      },
                      content:
                        'Updated memory content - The database connection pool was increased to 100 connections to resolve performance issues during peak load.',
                      created_at: '2026-02-23T19:53:19.268Z',
                      id: 'PLHJ8WE',
                      type: 'sre_memory',
                      updated_at: '2026-02-25T22:22:10.543Z',
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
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
    validator(
      'json',
      v.object({
        memory: v.object({
          content: v.pipe(v.string(), v.description('The content of the SRE memory.')),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sre_agent/memories/:id',
    describeRoute({
      tags: ['SRE Agent'],
      operationId: 'deleteSreMemory',
      description:
        'Permanently delete an SRE Agent memory. Deleting a runbook may not delete it immediately from a currently running conversation, but will remove it from all future conversations. To modify an in progress conversation ask the agent to delete the runbook instead.\n\nScoped OAuth requires: `sre_agent.write`\n',
      summary: 'Delete an SRE Agent memory',
      responses: {
        '204': { description: 'The SRE Agent memory was deleted successfully.' },
        '401': UnauthorizedResponse,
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
