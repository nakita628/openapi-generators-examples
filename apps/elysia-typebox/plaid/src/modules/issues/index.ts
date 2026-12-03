import { Elysia } from 'elysia'
import {
  APIClientIDSchema,
  APISecretSchema,
  IssueSchema,
  IssuesGetRequestSchema,
  IssuesGetResponseSchema,
  IssuesSearchRequestSchema,
  IssuesSearchResponseSchema,
  IssuesStatusSchema,
  IssuesSubscribeRequestSchema,
  IssuesSubscribeResponseSchema,
  PlaidErrorSchema,
  PlaidErrorTypeSchema,
  RequestIDSchema,
} from '../../components/schemas'
import { IssuesModel } from './model'

export const issues = new Elysia()
  .model({
    APIClientID: APIClientIDSchema,
    APISecret: APISecretSchema,
    Issue: IssueSchema,
    IssuesGetRequest: IssuesGetRequestSchema,
    IssuesGetResponse: IssuesGetResponseSchema,
    IssuesSearchRequest: IssuesSearchRequestSchema,
    IssuesSearchResponse: IssuesSearchResponseSchema,
    IssuesStatus: IssuesStatusSchema,
    IssuesSubscribeRequest: IssuesSubscribeRequestSchema,
    IssuesSubscribeResponse: IssuesSubscribeResponseSchema,
    PlaidError: PlaidErrorSchema,
    PlaidErrorType: PlaidErrorTypeSchema,
    RequestID: RequestIDSchema,
  })
  .post('/issues/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IssuesSearchRequest',
    response: { 200: 'IssuesSearchResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Search for an Issue',
      description:
        'Search for an issue associated with one of the following identifiers:  `item_id`, `link_session_id` or Link session `request_id`. This endpoint returns a list containing at most one issue. If no issues are associated with the provided identifier, `issues` is omitted. At least one of the identifiers must be provided to perform the search.',
      operationId: 'issuesSearch',
    },
  })
  .post('/issues/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IssuesGetRequest',
    response: { 200: 'IssuesGetResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Get an Issue',
      description:
        'Retrieve detailed information about a specific `Issue`. This endpoint returns a single `Issue` object.',
      operationId: 'issuesGet',
    },
  })
  .post('/issues/subscribe', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IssuesSubscribeRequest',
    response: { 200: 'IssuesSubscribeResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Subscribe to an Issue',
      description:
        'Allows a user to subscribe to updates on a specific `Issue` using a POST method. Subscribers will receive webhook notifications when the issue status changes, particularly when resolved.',
      operationId: 'issuesSubscribe',
    },
  })
