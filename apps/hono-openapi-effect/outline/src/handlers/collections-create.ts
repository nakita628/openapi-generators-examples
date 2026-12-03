import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  PermissionSchema,
  CollectionSchema,
  PolicySchema,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const collectionsCreateHandler = new Hono().post(
  '/collections.create',
  describeRoute({
    tags: ['Collections'],
    summary: 'Create a collection',
    description:
      'Create a new collection with the specified name, description, icon, color, and permission settings. Collections are used to organize documents.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(CollectionSchema),
                  policies: Schema.optionalKey(Schema.Array(PolicySchema)),
                }),
              ),
            ),
          },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'collectionsCreate',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['Human Resources'] }),
        description: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100000, {
              expected: 'a string of at most 100000 characters',
            }),
          ).annotate({
            description:
              'A brief description of the collection, markdown supported. Only one of `description` or `data` may be provided.',
            jsonSchemaExamples: [
              'HR documentation is confidential and should be handled with care.',
            ],
          }),
        ),
        data: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description:
              'The collection description as a rich-text ProseMirror JSON document. Only one of `description` or `data` may be provided.',
          }),
        ),
        permission: Schema.optionalKey(PermissionSchema),
        icon: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A string that represents an icon in the outline-icons package or an emoji',
          }),
        ),
        color: Schema.optionalKey(
          Schema.String.annotate({
            description: 'A hex color code for the collection icon',
            jsonSchemaExamples: ['#123123'],
          }),
        ),
        sharing: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether public sharing of documents is allowed',
            jsonSchemaExamples: [false],
          }),
        ),
        ownerIds: Schema.optionalKey(
          Schema.Array(Schema.String.check(Schema.isUUID()))
            .check(Schema.isMaxLength(5))
            .annotate({
              description:
                'Identifiers of up to 5 users who own the collection. Owners are responsible for the collection and can manage its access, and also own every document in the collection.',
            }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
