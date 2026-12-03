import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClientErrorSchema,
  HubCollaborationSchema,
  HubCollaborationCreateRequestSchema,
  HubCollaborationsSchema,
  HubCollaborationUpdateRequestSchema,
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

export const hubCollaborationsHandler = new Hono()
  .get(
    '/hub_collaborations',
    describeRoute({
      operationId: 'get_hub_collaborations_v2025.0',
      summary: 'Get Box Hub collaborations',
      description: 'Retrieves all collaborations for a Box Hub.',
      responses: {
        '200': {
          description: 'Retrieves the collaborations associated with the specified Box Hub.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HubCollaborationsSchema)) },
          },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returned if the Box Hub is not found, or the user does not\nhave access to the Box Hub.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Box Hub Collaborations'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          hub_id: Type.String(),
          marker: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'box-version': Type.Literal('2025.0') }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hub_collaborations',
    describeRoute({
      operationId: 'post_hub_collaborations_v2025.0',
      summary: 'Create Box Hub collaboration',
      description:
        'Adds a collaboration for a single user or a single group to a Box Hub.\n\nCollaborations can be created using email address, user IDs, or group IDs.',
      responses: {
        '201': {
          description: 'Returns a new Box Hub collaboration object.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HubCollaborationSchema)) },
          },
        },
        '403': {
          description:
            'Returns an error when the user does not have the\nright permissions to create the collaboration.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Box Hub Collaborations'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ 'box-version': Type.Literal('2025.0') }))),
    validator('json', toStandardSchemaV1(HubCollaborationCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hub_collaborations/:hub_collaboration_id',
    describeRoute({
      operationId: 'get_hub_collaborations_id_v2025.0',
      summary: 'Get Box Hub collaboration by collaboration ID',
      description: 'Retrieves details for a Box Hub collaboration by collaboration ID.',
      responses: {
        '200': {
          description: 'Returns a Box Hub collaboration object.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HubCollaborationSchema)) },
          },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returned if the Box Hub is not found, or the user does not\nhave access to the Box Hub.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Box Hub Collaborations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ hub_collaboration_id: Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'box-version': Type.Literal('2025.0') }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/hub_collaborations/:hub_collaboration_id',
    describeRoute({
      operationId: 'put_hub_collaborations_id_v2025.0',
      summary: 'Update Box Hub collaboration',
      description: 'Updates a Box Hub collaboration.\nCan be used to change the Box Hub role.',
      responses: {
        '200': {
          description: 'Returns an updated Box Hub collaboration object.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HubCollaborationSchema)) },
          },
        },
        '403': {
          description:
            'Returns an error if the authenticated user does not have the right\npermissions to update the collaboration.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Box Hub Collaborations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ hub_collaboration_id: Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'box-version': Type.Literal('2025.0') }))),
    validator('json', toStandardSchemaV1(HubCollaborationUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/hub_collaborations/:hub_collaboration_id',
    describeRoute({
      operationId: 'delete_hub_collaborations_id_v2025.0',
      summary: 'Remove Box Hub collaboration',
      description: 'Deletes a single Box Hub collaboration.',
      responses: {
        '204': {
          description:
            'A blank response is returned if the Box Hub collaboration was\nsuccessfully deleted.',
        },
        '404': {
          description:
            'Returns an error if the Box Hub collaboration could not be found,\nor the authenticated user does not have access to the Box Hub collaboration.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Box Hub Collaborations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ hub_collaboration_id: Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'box-version': Type.Literal('2025.0') }))),
    (c) => { throw new Error('Not implemented') },
  )
