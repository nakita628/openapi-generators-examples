import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AddShareSchema, ErrorSchema, ValidationErrorSchema } from '../components'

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

export const indexPhpHandler = new Hono()
  .post(
    '/index.php/ocm/shares',
    describeRoute({
      operationId: 'request_handler-add-share',
      summary: 'Add share',
      tags: ['request_handler'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '201': {
          description:
            'The notification was successfully received. The display name of the recipient might be returned in the body',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AddShareSchema)) } },
        },
        '400': {
          description:
            'Bad request due to invalid parameters, e.g. when `shareWith` is not found or required properties are missing',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationErrorSchema)) },
          },
        },
        '501': {
          description: 'Share type or the resource type is not supported',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          shareWith: Type.String({ description: 'The user who the share will be shared with' }),
          name: Type.String({ description: 'The resource name (e.g. document.odt)' }),
          description: Type.Optional(
            Type.Union([Type.String({ description: 'Share description' }), Type.Null()]),
          ),
          providerId: Type.String({ description: 'Resource UID on the provider side' }),
          owner: Type.String({
            description: 'Provider specific UID of the user who owns the resource',
          }),
          ownerDisplayName: Type.Optional(
            Type.Union([
              Type.String({ description: 'Display name of the user who shared the item' }),
              Type.Null(),
            ]),
          ),
          sharedBy: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Provider specific UID of the user who shared the resource',
              }),
              Type.Null(),
            ]),
          ),
          sharedByDisplayName: Type.Optional(
            Type.Union([
              Type.String({ description: 'Display name of the user who shared the resource' }),
              Type.Null(),
            ]),
          ),
          protocol: Type.Object(
            {
              name: Type.String(),
              options: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
              webdav: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
            },
            {
              description:
                "Legacy format: ['name' => 'webdav', 'options' => ['sharedSecret' => '...', 'permissions' => '...']], new single-protocol format: ['name' => 'webdav', 'webdav' => ['uri' => '...', 'sharedSecret' => '...', 'permissions' => [...]]], or multi-protocol envelope per OCM spec: ['name' => 'multi', 'webdav' => ['sharedSecret' => '...', ...], 'webapp' => [...]]",
            },
          ),
          shareType: Type.String({ description: "'group' or 'user' share" }),
          resourceType: Type.String({ description: "'file', 'calendar',..." }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/index.php/ocm/notifications',
    describeRoute({
      operationId: 'request_handler-receive-notification',
      summary: 'Send a notification about a known share or resource',
      tags: ['request_handler'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '201': {
          description: 'The notification was successfully received',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Object({})))),
            },
          },
        },
        '400': {
          description:
            'Bad request due to invalid parameters, e.g. when `type` is invalid or missing',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationErrorSchema)) },
          },
        },
        '403': {
          description: 'Getting resource is not allowed',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '501': {
          description: 'The resource type or the notification type is not supported',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          notificationType: Type.String({ description: 'Notification type, e.g. SHARE_ACCEPTED' }),
          resourceType: Type.Optional(
            Type.Union([Type.String({ description: 'calendar, file, contact,...' }), Type.Null()]),
          ),
          providerId: Type.Optional(
            Type.Union([Type.String({ description: 'ID of the share' }), Type.Null()]),
          ),
          notification: Type.Optional(
            Type.Union([
              Type.Record(Type.String(), Type.Object({}), {
                description: 'The actual payload of the notification',
              }),
              Type.Null(),
            ]),
          ),
          senderDomain: Type.Optional(
            Type.Union([Type.String({ description: 'Domain of the sending server' }), Type.Null()]),
          ),
          shareType: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Type of the recipient the notification is about, e.g. user',
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
