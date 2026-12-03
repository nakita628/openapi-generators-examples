import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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
      toStandardSchemaV1(
        Type.Object({
          content_block_id: Type.Optional(Type.String({ examples: ['{{content_block_id}}'] })),
          include_inclusion_data: Type.Optional(Type.String({ examples: ['No'] })),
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
      toStandardSchemaV1(
        Type.Object({
          modified_after: Type.Optional(Type.String({ examples: ['2020-01-01T01:01:01.000000'] })),
          modified_before: Type.Optional(Type.String({ examples: ['2020-02-01T01:01:01.000000'] })),
          limit: Type.Optional(Type.String({ examples: ['100'] })),
          offset: Type.Optional(Type.String({ examples: ['1'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
