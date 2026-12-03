import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PlaidErrorSchema,
  IssuesSearchRequestSchema,
  IssuesSearchResponseSchema,
  IssuesSubscribeRequestSchema,
  IssuesSubscribeResponseSchema,
  IssuesGetRequestSchema,
  IssuesGetResponseSchema,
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

export const issuesHandler = new Hono()
  .post(
    '/issues/search',
    describeRoute({
      tags: ['plaid'],
      summary: 'Search for an Issue',
      externalDocs: { url: '/none/' },
      operationId: 'issuesSearch',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IssuesSearchResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    issues: [
                      {
                        issue_id: '1',
                        institution_ids: ['ins_1', 'ins_2'],
                        created_at: '2023-09-01T14:35:00Z',
                        summary: 'Link session failed to complete',
                        detailed_description:
                          'The Link session was unable to retrieve account information due to a network timeout.',
                        status: 'FIX_IN_PROGRESS',
                      },
                    ],
                    request_id: '123456',
                  },
                },
              },
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      description:
        'Search for an issue associated with one of the following identifiers:  `item_id`, `link_session_id` or Link session `request_id`. This endpoint returns a list containing at most one issue. If no issues are associated with the provided identifier, `issues` is omitted. At least one of the identifiers must be provided to perform the search.',
    }),
    validator('json', toStandardSchemaV1(IssuesSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/issues/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Get an Issue',
      externalDocs: { url: '/none/' },
      operationId: 'issuesGet',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IssuesGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    issue: {
                      issue_id: '1',
                      institution_ids: ['ins_1', 'ins_2'],
                      created_at: '2023-09-01T14:35:00Z',
                      summary: 'Link session failed to complete',
                      detailed_description:
                        'The Link session was unable to retrieve account information due to a network timeout.',
                      status: 'FIX_IN_PROGRESS',
                    },
                    request_id: '123456',
                  },
                },
              },
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      description:
        'Retrieve detailed information about a specific `Issue`. This endpoint returns a single `Issue` object.',
    }),
    validator('json', toStandardSchemaV1(IssuesGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/issues/subscribe',
    describeRoute({
      tags: ['plaid'],
      summary: 'Subscribe to an Issue',
      externalDocs: { url: '/none/' },
      operationId: 'issuesSubscribe',
      responses: {
        '200': {
          description: 'Subscription was successful',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IssuesSubscribeResponseSchema)),
              examples: { 'example-1': { value: { request_id: '123456' } } },
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      description:
        'Allows a user to subscribe to updates on a specific `Issue` using a POST method. Subscribers will receive webhook notifications when the issue status changes, particularly when resolved.',
    }),
    validator('json', toStandardSchemaV1(IssuesSubscribeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
