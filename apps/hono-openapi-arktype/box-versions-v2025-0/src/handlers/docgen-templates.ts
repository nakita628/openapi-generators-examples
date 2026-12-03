import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ClientErrorSchema,
  DocGenTagsSchema,
  DocGenTagsProcessingMessageSchema,
  DocGenTemplateSchema,
  DocGenTemplateBaseSchema,
  DocGenTemplateCreateRequestSchema,
  DocGenTemplatesSchema,
} from '../components'

export const docgenTemplatesHandler = new Hono()
  .get(
    '/docgen_templates',
    describeRoute({
      operationId: 'get_docgen_templates_v2025.0',
      summary: 'List Box Doc Gen templates',
      description: 'Lists Box Doc Gen templates on which the user is a collaborator.',
      responses: {
        '200': {
          description: 'Returns a collection of templates.',
          content: { 'application/json': { schema: resolver(DocGenTemplatesSchema) } },
        },
        '400': {
          description: 'Returned if the user has passed in a malformed marker or limit value.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Box Doc Gen templates'],
    }),
    validator(
      'query',
      type({
        'marker?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    ),
    validator('header', type({ 'box-version': "'2025.0'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/docgen_templates',
    describeRoute({
      operationId: 'post_docgen_templates_v2025.0',
      summary: 'Create Box Doc Gen template',
      description: 'Marks a file as a Box Doc Gen template.',
      responses: {
        '201': {
          description: 'The file which has now been marked as a Box Doc Gen template.',
          content: { 'application/json': { schema: resolver(DocGenTemplateBaseSchema) } },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to an apparent client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '403': {
          description:
            'The client does not have access rights to the content or resource requested.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '429': {
          description: 'The user has sent too many requests in a given amount of time.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected condition was encountered on the server.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Box Doc Gen templates'],
    }),
    validator('header', type({ 'box-version': "'2025.0'" })),
    validator('json', DocGenTemplateCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docgen_templates/:template_id',
    describeRoute({
      operationId: 'get_docgen_templates_id_v2025.0',
      summary: 'Get Box Doc Gen template by ID',
      description: 'Lists details of a specific Box Doc Gen template.',
      responses: {
        '200': {
          description: 'Returns a template.',
          content: { 'application/json': { schema: resolver(DocGenTemplateSchema) } },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description:
            'Returned if the template is not found or the user does not\nhave access to the associated template.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Box Doc Gen templates'],
    }),
    validator('param', type({ template_id: 'string' })),
    validator('header', type({ 'box-version': "'2025.0'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/docgen_templates/:template_id',
    describeRoute({
      operationId: 'delete_docgen_templates_id_v2025.0',
      summary: 'Delete Box Doc Gen template',
      description: 'Unmarks file as Box Doc Gen template.',
      responses: {
        '204': {
          description:
            'Returns an empty response when a file is no longer marked as a Box Doc Gen template.',
        },
        '400': {
          description:
            'The server cannot or will not process the request due to an apparent client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '403': {
          description:
            'The client does not have access rights to the content or resource requested.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description:
            'Returned if the template is not found or the user does not\nhave access to the associated template.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '429': {
          description: 'The user has sent too many requests in a given amount of time.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected condition was encountered on the server.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Box Doc Gen templates'],
    }),
    validator('param', type({ template_id: 'string' })),
    validator('header', type({ 'box-version': "'2025.0'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docgen_templates/:template_id/tags',
    describeRoute({
      operationId: 'get_docgen_templates_id_tags_v2025.0',
      summary: 'List all Box Doc Gen template tags in template',
      description: 'Lists all tags in a Box Doc Gen template.',
      responses: {
        '200': {
          description: 'A list of document generation template tags.',
          content: { 'application/json': { schema: resolver(DocGenTagsSchema) } },
        },
        '202': {
          description: 'Processing tags for the file.',
          content: { 'application/json': { schema: resolver(DocGenTagsProcessingMessageSchema) } },
        },
        '400': {
          description: 'Returned if the user has passed in a malformed marker or limit value.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '403': {
          description:
            'The client does not have access rights to the content or resource requested.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description:
            'The requested resource could not be found but may be available in the future.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '429': {
          description: 'The user has sent too many requests in a given amount of time.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected condition was encountered on the server.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Box Doc Gen templates'],
    }),
    validator('param', type({ template_id: 'string' })),
    validator(
      'query',
      type({
        'template_version_id?': 'string',
        'marker?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    ),
    validator('header', type({ 'box-version': "'2025.0'" })),
    (c) => { throw new Error('Not implemented') },
  )
