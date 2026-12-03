import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ eventId: type(EventIdSchema).or(UUIDSchema) })),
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
    validator('param', type({ attributeId: type(AttributeIdSchema).or(UUIDSchema) })),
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
    validator('param', type({ attributeId: type(AttributeIdSchema).or(UUIDSchema) })),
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
    validator('param', type({ attributeId: type(AttributeIdSchema).or(UUIDSchema) })),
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
      type({
        attributeId: 'string',
        tagId: 'string',
        local: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1'),
      }),
    ),
    validator(
      'json',
      type({
        'attribute?': type('string').describe('Attribute ID when path param id is not set'),
        'attribute_ids?': type('string').describe(
          "JSON encoded array of attribute IDs when id is 'selected'",
        ),
        'tag?': type('string').describe(
          "Tag ID/name or tag collection ID (format collection_N) when path param 'tagId' is not specified. This can also be a JSON encoded array of IDs/names and tag collection IDs to add multiple tags at once. Required if path param 'tagId' is not set",
        ),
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
      type({ attributeId: type(AttributeIdSchema).or(UUIDSchema), tagId: TagIdSchema }),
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
    validator('param', type({ attributeId: type(AttributeIdSchema).or(UUIDSchema) })),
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
          content: { 'application/json': { schema: resolver(type(AttributeSchema).array()) } },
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
    validator('param', type({ base64Value: 'string' })),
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
      type({
        context: "'type' | 'category'",
        percentage: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    validator('param', type({ attributeId: type(AttributeIdSchema).or(UUIDSchema) })),
    validator('json', EnrichModulesListSchema),
    (c) => { throw new Error('Not implemented') },
  )
