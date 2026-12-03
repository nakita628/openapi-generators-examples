import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const contentBlocksHandler = new Hono()
  .get(
    '/content_blocks/info',
    describeRoute({
      description:
        'This endpoint will call information for an existing Content Block.\n\n### Successful Response Properties\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR_REST_API_KEY\n{\n  "content_block_id": "string",\n  "name": "string",\n  "content": "string",\n  "description": "string",\n  "content_type": "html or text",\n  "tags":  "array of strings",\n  "created_at": "time-in-iso",\n  "last_edited": "time-in-iso",\n  "inclusion_count" : "integer",\n  "message": "success"\n}\n```\n\n### Possible Errors\n- `Content Block ID cannot be blank.` - A Content Block has not been listed or is not encapsulated in quotes.\n\n- `Content Block ID is invalid for this App Group.` - This Content Block does not exist or is in a different company account or app group.\n\n- `Content Block has been deleted - content not available.` - This Content Block, though it may have existed earlier, has been deleted.\n\n- `Include Inclusion Data - error` - One of true or false is not provided.',
      operationId: 'seeContentBlockInformation',
      responses: { '200': { description: '' } },
      summary: 'See Content Block Information',
      tags: ['Templates', 'Content Blocks'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          content_block_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{content_block_id}}'] }),
          ),
          include_inclusion_data: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['No'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/content_blocks/list',
    describeRoute({
      description:
        'This endpoint will list existing Content Block information.\n\n### Successful Response Properties\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR_REST_API_KEY\n{\n  "count": "integer",\n  "content_blocks": [\n    {\n      "content_block_id": "string",\n      "name": "string",\n      "content_type": "html or text",\n      "liquid_tag": "string",\n      "inclusion_count" : "integer",\n      "created_at": "time-in-iso",\n      "last_edited": "time-in-iso",\n      "tags" : "array of strings"\n    }\n  ]\n}\n```\n\n### Possible Errors\n- `Modified after time is invalid.`\nThe date you have provided is not a valid or parsable date. Please reformat this value as a string in ISO 8601 format (`yyyy-mm-ddThh:mm:ss.ffffff`).\n\n- `Modified before time is invalid.`\nThe date you have provided is not a valid or parsable date. Please reformat this value as a string in ISO 8601 format (`yyyy-mm-ddThh:mm:ss.ffffff`).\n\n- `Modified after time must be earlier than or the same as modified before time.`\n\n- `Content Block number limit is invalid.`\nThe `limit` parameter must be an integer (positive number) greater than 0.\n\n- `Content Block number limit must be greater than 0.`\nThe `limit` parameter must be an integer (positive number) greater than 0.\n\n- `Content Block number limit exceeds maximum of 1000.`\nThe `limit` parameter must be an integer (positive number) greater than 0.\n\n- `Offset is invalid.`\nThe `offset` parameter must be an integer (positive number) greater than 0.\n\n- `Offset must be greater than 0.`\nThe `offset` parameter must be an integer (positive number) greater than 0.',
      operationId: 'listAvailableContentBlocks',
      responses: { '200': { description: '' } },
      summary: 'List Available Content Blocks',
      tags: ['Templates', 'Content Blocks'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modified_after: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2020-01-01T01:01:01.000000'] }),
          ),
          modified_before: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2020-02-01T01:01:01.000000'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['100'] })),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
