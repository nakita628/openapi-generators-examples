import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  OverlaySchema,
  OverlayCreateSchema,
  OverlayUpdateSchema,
  PinterestLibErrorSchema,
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

export const overlaysHandler = new Hono()
  .get(
    '/overlays',
    describeRoute({
      operationId: 'overlays/list',
      summary: 'Get overlays',
      description:
        'Get a list of overlays. Overlays are transparent PNG images that Pinterest draws on product images in shopping ads during specific time periods.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    bookmark: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    items: Type.Array(OverlaySchema),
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
      tags: ['overlays'],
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
    '/overlays',
    describeRoute({
      operationId: 'overlays/create',
      summary: 'Create overlay',
      description:
        "Create a new overlay. Overlays are transparent PNG images that Pinterest draws on product images in shopping ads during specific time periods. To use an overlay in an ad account's ad groups, create it with the ad account owner's access token.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(OverlaySchema)) } },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(OverlaySchema)) } },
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
      tags: ['overlays'],
    }),
    validator('json', toStandardSchemaV1(OverlayCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/overlays/:id',
    describeRoute({
      operationId: 'overlays/read',
      summary: 'Get overlay',
      description:
        'Get an overlay by ID. Overlays are transparent PNG images that Pinterest draws on product images in shopping ads during specific time periods.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(OverlaySchema)) } },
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
      tags: ['overlays'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^\\d+$' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/overlays/:id',
    describeRoute({
      operationId: 'overlays/delete',
      summary: 'Delete overlay',
      description:
        'Delete an overlay by ID. Overlays are transparent PNG images that Pinterest draws on product images in shopping ads during specific time periods.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(OverlaySchema)) } },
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
      tags: ['overlays'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^\\d+$' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/overlays/:id',
    describeRoute({
      operationId: 'overlays/update',
      summary: 'Update overlay',
      description:
        'Update an overlay by ID. Overlays are transparent PNG images that Pinterest draws on product images in shopping ads during specific time periods.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(OverlaySchema)) } },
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
      tags: ['overlays'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^\\d+$' }) }))),
    validator('json', toStandardSchemaV1(OverlayUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
