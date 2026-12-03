import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PermissionSchema,
  CollectionSchema,
  PolicySchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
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

export const collectionsUpdateHandler = new Hono().post(
  '/collections.update',
  describeRoute({
    tags: ['Collections'],
    summary: 'Update a collection',
    description:
      "Update an existing collection's properties such as name, description, icon, color, sharing settings, or permission level.",
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  data: Type.Optional(CollectionSchema),
                  policies: Type.Optional(Type.Array(PolicySchema)),
                }),
              ),
            ),
          },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'collectionsUpdate',
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        id: Type.String({ format: 'uuid' }),
        name: Type.Optional(Type.String({ maxLength: 100, examples: ['Human Resources'] })),
        description: Type.Optional(
          Type.String({
            maxLength: 100000,
            description:
              'A brief description of the collection, markdown supported. Only one of `description` or `data` may be provided.',
            examples: ['HR documentation is confidential and should be handled with care.'],
          }),
        ),
        data: Type.Optional(
          Type.Object(
            {},
            {
              description:
                'The collection description as a rich-text ProseMirror JSON document. Only one of `description` or `data` may be provided.',
            },
          ),
        ),
        permission: Type.Optional(PermissionSchema),
        icon: Type.Optional(
          Type.String({
            description:
              'A string that represents an icon in the outline-icons package or an emoji',
          }),
        ),
        color: Type.Optional(
          Type.String({
            description: 'A hex color code for the collection icon',
            examples: ['#123123'],
          }),
        ),
        sharing: Type.Optional(
          Type.Boolean({
            description: 'Whether public sharing of documents is allowed',
            examples: [false],
          }),
        ),
        deprecatedReason: Type.Optional(
          Type.Union([
            Type.String({
              maxLength: 2000,
              description:
                'The reason the collection was archived. Can only be updated on an archived collection.',
            }),
            Type.Null(),
          ]),
        ),
        ownerIds: Type.Optional(
          Type.Array(Type.String({ format: 'uuid' }), {
            maxItems: 5,
            description:
              'Identifiers of up to 5 users who own the collection. Owners are responsible for the collection and can manage its access, and also own every document in the collection. Replaces the existing set of owners.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
