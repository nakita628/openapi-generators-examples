import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ClientErrorSchema, HubDocumentBlocksSchema } from '../components'

export const hubDocumentBlocksHandler = new Hono().get(
  '/hub_document_blocks',
  describeRoute({
    operationId: 'get_hub_document_blocks_v2025.0',
    summary: 'List Hub Document blocks for page',
    description:
      'Retrieves a sorted list of all Hub Document Blocks on a specified page in the hub document, excluding items.\nBlocks are hierarchically organized by their `parent_id`.\nBlocks are sorted in order based on user specification in the user interface.\nThe response will only include content blocks that belong to the specified page. This will not include sub pages or sub page content blocks.',
    responses: {
      '200': {
        description:
          'Returns a Hub Document Blocks response whose `entries` array contains all content blocks of the specified page, except for items.\nTo retrieve items, use the `GET /hub_items` endpoint.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(HubDocumentBlocksSchema)),
            examples: {
              blocks: {
                summary: 'Blocks for a page',
                value: {
                  entries: [
                    {
                      id: 'c9588f08-22d7-4d17-8ca9-f1e61c98c0bd',
                      type: 'section_title',
                      parent_id: 'd97f7c26-0d9b-42a1-a00d-6e6db9619e0f',
                      fragment: 'This is the section title',
                    },
                    {
                      id: '721d97d7-ac8a-4e5e-adb6-ef11af4e6d9e',
                      type: 'item_list',
                      parent_id: 'd97f7c26-0d9b-42a1-a00d-6e6db9619e0f',
                    },
                  ],
                  type: 'document_blocks',
                  limit: 1000,
                  next_marker: null,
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
          'Returned if the hub or page is not found, or the user does not\nhave access to the Box Hub.',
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
        page_id: Schema.String,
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
