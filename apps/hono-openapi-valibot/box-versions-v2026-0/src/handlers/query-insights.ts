import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ClientErrorSchema,
  QueryInsightsSchema,
  QueryInsightsRequestBodySchema,
} from '../components'

export const queryInsightsHandler = new Hono().post(
  '/query_insights',
  describeRoute({
    operationId: 'post_query_insights_v2026.0',
    summary: 'Create insights for Box items',
    description:
      'Computes aggregated metrics over Box items matching a query predicate.\nFilters are applied first, followed by optional grouping, after which the\nrequested metrics (such as `sum`, `avg`, `min`, `max`, and `count`) are\ncomputed for each resulting group or over the entire filtered dataset.',
    responses: {
      '200': {
        description: 'Returns the computed insight entries.',
        content: { 'application/json': { schema: resolver(QueryInsightsSchema) } },
      },
      '400': {
        description:
          'Returned when the query could not be parsed, the request body fails schema\nvalidation, or an unexpected JSON type was provided.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
      '401': {
        description:
          'Returned when the access token provided in the `Authorization` header is\nmissing, not valid, or expired.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
      '403': {
        description: 'Returned when the query is restricted for this enterprise or scope.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
      '404': {
        description:
          'Returned when a referenced metadata template does not exist, or the user\ndoes not have access to it.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
      '429': {
        description: 'Returned when the enterprise exceeds the allowed request rate.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
      '500': {
        description: 'Returned when an unexpected server error occurs while computing insights.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
      default: {
        description: 'An unexpected client error.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
    },
    tags: ['Query'],
  }),
  validator('header', v.object({ 'box-version': v.literal('2026.0') })),
  validator('json', QueryInsightsRequestBodySchema),
  (c) => { throw new Error('Not implemented') },
)
