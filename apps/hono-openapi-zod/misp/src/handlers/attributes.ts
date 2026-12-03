import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AttributeIdSchema,
  AttributeNoIdSchema,
  AttributeSchema,
  AttributeRestSearchFilterSchema,
  EventIdSchema,
  TagIdSchema,
  EnrichModulesListSchema,
  UUIDSchema,
  ApiErrorSchema,
  AttributeResponseResponse,
  AttributeListResponseResponse,
  DeleteAttributeResponseResponse,
  AddAttributeTagResponseResponse,
  RemoveAttributeTagResponseResponse,
  AttributesRestSearchResponseResponse,
  AttributeStatisticsResponseResponse,
  DescribeAttributeTypesResponseResponse,
  EnrichAttributeResponseResponse,
  ApiErrorResponseResponse,
  NotFoundApiErrorResponseResponse,
  UnauthorizedApiErrorResponseResponse,
} from '../components'

export const attributesHandler = new Hono()
  .post(
    '/attributes/restSearch',
    describeRoute({
      summary: '[restSearch] Get a filtered and paginated list of attributes',
      description: '**This is the recommended endpoint for searching attributes.**\n',
      operationId: 'restSearchAttributes',
      tags: ['Attributes'],
      responses: {
        '200': AttributesRestSearchResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('json', AttributeRestSearchFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/attributes/add/:eventId',
    describeRoute({
      summary: 'Add an attribute',
      operationId: 'addAttribute',
      tags: ['Attributes'],
      responses: {
        '200': AttributeResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', z.object({ eventId: z.union([EventIdSchema, UUIDSchema]) })),
    validator('json', AttributeNoIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/attributes/edit/:attributeId',
    describeRoute({
      summary: 'Edit an attribute',
      operationId: 'editAttribute',
      tags: ['Attributes'],
      responses: {
        '200': AttributeResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', z.object({ attributeId: z.union([AttributeIdSchema, UUIDSchema]) })),
    validator('json', AttributeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/attributes/delete/:attributeId',
    describeRoute({
      summary: 'Delete an attribute',
      operationId: 'deleteAttribute',
      tags: ['Attributes'],
      responses: {
        '200': DeleteAttributeResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', z.object({ attributeId: z.union([AttributeIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/attributes/restore/:attributeId',
    describeRoute({
      summary: 'Restore an attribute',
      operationId: 'restoreAttribute',
      tags: ['Attributes'],
      responses: {
        '200': AttributeResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', z.object({ attributeId: z.union([AttributeIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/attributes/addTag/:attributeId/:tagId/local::local',
    describeRoute({
      summary: 'Add tag(s) to attribute(s)',
      description: 'Add one or multiple tags to one or multiple attributes',
      operationId: 'tagAttribute',
      tags: ['Attributes'],
      responses: {
        '200': AddAttributeTagResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        attributeId: z.string(),
        tagId: z.string(),
        local: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .default(0),
      }),
    ),
    validator(
      'json',
      z.object({
        attribute: z
          .string()
          .meta({ description: 'Attribute ID when path param id is not set', examples: ['12'] })
          .exactOptional(),
        attribute_ids: z
          .string()
          .meta({
            description: "JSON encoded array of attribute IDs when id is 'selected'",
            examples: ['["1","2"]'],
          })
          .exactOptional(),
        tag: z
          .string()
          .meta({
            description:
              "Tag ID/name or tag collection ID (format collection_N) when path param 'tagId' is not specified. This can also be a JSON encoded array of IDs/names and tag collection IDs to add multiple tags at once. Required if path param 'tagId' is not set",
            examples: ['["tag","1","collection_1"]'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/attributes/removeTag/:attributeId/:tagId',
    describeRoute({
      summary: 'Remove a tag from an attribute',
      operationId: 'untagAttribute',
      tags: ['Attributes'],
      responses: {
        '200': RemoveAttributeTagResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({ attributeId: z.union([AttributeIdSchema, UUIDSchema]), tagId: TagIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/attributes',
    describeRoute({
      summary: 'Get a list of attributes',
      operationId: 'getAttributes',
      tags: ['Attributes'],
      responses: {
        '200': AttributeListResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/attributes/view/:attributeId',
    describeRoute({
      summary: 'Get an attribute by ID',
      operationId: 'getAttributeById',
      tags: ['Attributes'],
      responses: {
        '200': AttributeResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', z.object({ attributeId: z.union([AttributeIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/attributes/getAttributeByB64Value/:base64Value',
    describeRoute({
      summary: 'Get attribute(s) by value',
      description:
        'Search for attributes by their value and return full attribute details including ID.\nThis endpoint allows efficient lookup of attributes directly in the database using indexed columns.\nThe attribute value must be base64 encoded in the URL path.\n\n**Example usage:**\n```bash\n# Encode the attribute value to base64\nVALUE="192.168.1.1"\nBASE64=$(echo -n "$VALUE" | base64 -w0)\n\n# Query the API\ncurl -H "Authorization: YOUR_API_KEY" \\\n     -H "Accept: application/json" \\\n     "https://misp.local/attributes/getid/${BASE64}"\n```\n',
      operationId: 'getAttributeByB64Value',
      tags: ['Attributes'],
      responses: {
        '200': {
          description: 'List of matching attributes',
          content: { 'application/json': { schema: resolver(z.array(AttributeSchema)) } },
        },
        '403': UnauthorizedApiErrorResponseResponse,
        '404': {
          description: 'Attribute not found or invalid base64 encoding',
          content: { 'application/json': { schema: resolver(ApiErrorSchema) } },
        },
        '405': {
          description: 'Method not allowed - this endpoint is API only',
          content: { 'application/json': { schema: resolver(ApiErrorSchema) } },
        },
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({ base64Value: z.string().meta({ examples: ['MTkyLjE2OC4xLjE='] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/attributes/attributeStatistics/:context/:percentage',
    describeRoute({
      summary: 'Get the count of attributes per category',
      operationId: 'getAttributeStatistics',
      tags: ['Attributes'],
      responses: {
        '200': AttributeStatisticsResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        context: z.enum(['type', 'category']).default('type'),
        percentage: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/attributes/describeTypes',
    describeRoute({
      summary: 'Get a list of the available attribute types',
      operationId: 'describeAttributeTypes',
      tags: ['Attributes'],
      responses: {
        '200': DescribeAttributeTypesResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/attributes/enrich/:attributeId',
    describeRoute({
      summary: 'Enrich an attribute with the given modules',
      operationId: 'enrichAttribute',
      tags: ['Attributes'],
      responses: {
        '200': EnrichAttributeResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', z.object({ attributeId: z.union([AttributeIdSchema, UUIDSchema]) })),
    validator('json', EnrichModulesListSchema),
    (c) => { throw new Error('Not implemented') },
  )
