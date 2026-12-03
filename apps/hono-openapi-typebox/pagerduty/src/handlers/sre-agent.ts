import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SREMemorySchema,
  ArgumentErrorResponse,
  ForbiddenResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ memories: Type.Array(SREMemorySchema) })),
              ),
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
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          service_id: Type.Optional(Type.String()),
          incident_id: Type.Optional(Type.String()),
          type: Type.Optional(
            Type.Union([
              Type.Literal('runbook'),
              Type.Literal('service_profile'),
              Type.Literal('incident_playbook'),
            ]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(Type.Object({ memory: SREMemorySchema }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          memory: Type.Object({
            content: Type.String({ description: 'The content of the SRE memory.' }),
          }),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
