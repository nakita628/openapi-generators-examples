import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  IntegrationLogsInvalidLogResponseSchema,
  IntegrationLogsRequestCreateSchema,
  IntegrationMetadataSchema,
  IntegrationMetadataCreateSchema,
  IntegrationMetadataUpdateSchema,
  IntegrationRecordSchema,
  MessageResponseSchema,
  PinterestLibErrorSchema,
  PinterestLibIntegerFormatTypeSchema,
} from '../components'

export const integrationsHandler = new Hono()
  .get(
    '/integrations',
    describeRoute({
      operationId: 'integrations/get_list',
      summary: 'Get integration metadata list',
      description:
        "Get integration metadata list.\nNote: If you're interested in joining the beta, please reach out to your Pinterest account manager.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  bookmark: z.string().nullable().exactOptional(),
                  items: z.array(IntegrationRecordSchema),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['integrations'],
    }),
    validator(
      'query',
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integrations/commerce',
    describeRoute({
      operationId: 'integrations_commerce/post',
      summary: 'Create commerce integration',
      description:
        "Create commerce integration metadata to link an external business ID with a Pinterest merchant & ad account. Note: If you're interested in joining the beta, please reach out to your Pinterest account manager.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(IntegrationMetadataSchema) } },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: { 'application/json': { schema: resolver(IntegrationMetadataSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['integrations'],
    }),
    validator('json', IntegrationMetadataCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/commerce/:external_business_id',
    describeRoute({
      operationId: 'integrations_commerce/get',
      summary: 'Get commerce integration',
      description:
        "Get commerce integration metadata associated with the given external business ID. Note: If you're interested in joining the beta, please reach out to your Pinterest account manager.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(IntegrationMetadataSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['integrations'],
    }),
    validator('param', z.object({ external_business_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integrations/commerce/:external_business_id',
    describeRoute({
      operationId: 'integrations_commerce/del',
      summary: 'Delete commerce integration',
      description:
        "Delete commerce integration metadata for the given external business ID. Note: If you're interested in joining the beta, please reach out to your Pinterest account manager.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(IntegrationMetadataSchema) } },
        },
        '204': { description: 'Resource deleted successfully.' },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['integrations'],
    }),
    validator('param', z.object({ external_business_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/integrations/commerce/:external_business_id',
    describeRoute({
      operationId: 'integrations_commerce/patch',
      summary: 'Update commerce integration',
      description:
        "Update commerce integration metadata for the given external business ID. Note: If you're interested in joining the beta, please reach out to your Pinterest account manager.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(IntegrationMetadataSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['integrations'],
    }),
    validator('param', z.object({ external_business_id: z.string() })),
    validator('json', IntegrationMetadataUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integrations/logs',
    describeRoute({
      operationId: 'integrations_logs/post',
      summary: 'Receives batched logs from integration applications.',
      description:
        "This endpoint receives batched logs from integration applications on partner platforms.\nNote: If you're interested in joining the beta, please reach out to your Pinterest account manager.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(MessageResponseSchema) } },
        },
        '400': {
          description: 'The server could not understand the request due to invalid syntax.',
          content: {
            'application/json': { schema: resolver(IntegrationLogsInvalidLogResponseSchema) },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['integrations'],
    }),
    validator('json', IntegrationLogsRequestCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:id',
    describeRoute({
      operationId: 'integrations/get_by_id',
      summary: 'Get integration metadata',
      description:
        "Get integration metadata by ID.\nNote: If you're interested in joining the beta, please reach out to your Pinterest account manager.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(IntegrationRecordSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['integrations'],
    }),
    validator('param', z.object({ id: PinterestLibIntegerFormatTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
