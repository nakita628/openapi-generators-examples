import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
                toStandardSchemaV1(
                  Type.Object({
                    bookmark: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    items: Type.Array(IntegrationRecordSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['integrations'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          bookmark: Type.Optional(Type.String()),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IntegrationMetadataSchema)) },
          },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IntegrationMetadataSchema)) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['integrations'],
    }),
    validator('json', toStandardSchemaV1(IntegrationMetadataCreateSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IntegrationMetadataSchema)) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['integrations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ external_business_id: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IntegrationMetadataSchema)) },
          },
        },
        '204': { description: 'Resource deleted successfully.' },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['integrations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ external_business_id: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IntegrationMetadataSchema)) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['integrations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ external_business_id: Type.String() }))),
    validator('json', toStandardSchemaV1(IntegrationMetadataUpdateSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageResponseSchema)) },
          },
        },
        '400': {
          description: 'The server could not understand the request due to invalid syntax.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IntegrationLogsInvalidLogResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['integrations'],
    }),
    validator('json', toStandardSchemaV1(IntegrationLogsRequestCreateSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IntegrationRecordSchema)) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['integrations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: PinterestLibIntegerFormatTypeSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
