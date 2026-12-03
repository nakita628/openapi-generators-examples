import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ClientErrorSchema, HubDocumentPagesSchema } from '../components'

export const hubDocumentPagesHandler = new Hono().get(
  '/hub_document_pages',
  describeRoute({
    operationId: 'get_hub_document_pages_v2025.0',
    summary: 'List Hub Document Pages',
    description:
      'Retrieves a list of Hub Document Pages for the specified hub.\nIncludes both root-level pages and sub pages.',
    responses: {
      '200': {
        description:
          'Returns a Hub Document Pages response whose `entries` array contains root-level pages and sub pages. Includes pagination when more results are available.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(HubDocumentPagesSchema)),
            examples: {
              pages: {
                summary: 'Pages (root and sub pages)',
                value: {
                  entries: [
                    {
                      id: 'd97f7c26-0d9b-42a1-a00d-6e6db9619e0f',
                      type: 'page',
                      title_fragment: 'This is the home page title !!',
                    },
                    {
                      id: 'df6be226-6a40-429e-afd3-0e9ea73f1990',
                      type: 'page',
                      parent_id: 'd97f7c26-0d9b-42a1-a00d-6e6db9619e0f',
                      title_fragment: 'This is the second page title !!',
                    },
                  ],
                  type: 'document_pages',
                  limit: 1000,
                  next_marker: null,
                },
              },
              with_pagination: {
                summary: 'With next page marker',
                value: {
                  entries: [
                    {
                      id: 'd97f7c26-0d9b-42a1-a00d-6e6db9619e0f',
                      type: 'page',
                      title_fragment: 'This is the home page title !!',
                    },
                  ],
                  type: 'document_pages',
                  limit: 1,
                  next_marker: 'df6be226-6a40-429e-afd3-0e9ea73f1990',
                },
              },
            },
          },
        },
      },
      '401': {
        description:
          'Returned when the access token provided in the Authorization header\nis not recognized or not provided.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      '404': {
        description:
          'Returned if the Box Hub is not found, or the user does not\nhave access to the Box Hub.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      default: {
        description: 'An unexpected client error.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
    },
    tags: ['Box Hub Document'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        hub_id: Schema.String,
        marker: Schema.optionalKey(Schema.String),
        limit: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isLessThanOrEqualToBigInt(1000n),
          ),
        ),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  ),
  (c) => { throw new Error('Not implemented') },
)
