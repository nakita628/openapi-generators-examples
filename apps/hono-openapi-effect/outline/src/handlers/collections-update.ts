import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'collectionsUpdate',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()),
        name: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['Human Resources'] }),
        ),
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
        deprecatedReason: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ).annotate({
            description:
              'The reason the collection was archived. Can only be updated on an archived collection.',
          }),
        ),
        ownerIds: Schema.optionalKey(
          Schema.Array(Schema.String.check(Schema.isUUID()))
            .check(Schema.isMaxLength(5))
            .annotate({
              description:
                'Identifiers of up to 5 users who own the collection. Owners are responsible for the collection and can manage its access, and also own every document in the collection. Replaces the existing set of owners.',
            }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
