import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DocumentSchema,
  PolicySchema,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const documentsCreateHandler = new Hono().post(
  '/documents.create',
  describeRoute({
    tags: ['Documents'],
    summary: 'Create a document',
    description:
      'This method allows you to create or publish a new document. By default a document is set to the collection root. If you want to create a nested/child document, you should pass parentDocumentId to set the parent document.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(DocumentSchema),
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
    operationId: 'documentsCreate',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Optional identifier for the document',
          }),
        ),
        title: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['Welcome to Acme Inc'] }),
        ),
        text: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1536000, {
              expected: 'a string of at most 1536000 characters',
            }),
          ).annotate({ description: 'The body of the document in markdown' }),
        ),
        icon: Schema.optionalKey(
          Schema.String.annotate({ description: 'Icon displayed alongside the document title' }),
        ),
        color: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Color for the document icon (hex format)',
          }),
        ),
        collectionId: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              "Identifier for the collection. Required to publish unless parentDocumentId is provided. Pass the literal string `personal` to create the document in the authenticated user's personal collection.",
          }),
        ),
        parentDocumentId: Schema.optionalKey(
          Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
            description:
              'Identifier for the parent document. Required to publish unless collectionId is provided',
          }),
        ),
        templateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        publish: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Whether this document should be immediately published and made visible to other workspace members.',
          }),
        ),
        fullWidth: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether the document should be displayed in full width',
          }),
        ),
        preferences: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              headingPrefix: Schema.optionalKey(
                Schema.Literals(['none', 'numeric', 'alphanumeric', 'outline']).annotate({
                  description: "Numbering style applied to the document's headings when rendered.",
                }),
              ),
            }),
          ).annotate({
            description:
              'Document-level display preferences. Only the fields supplied are updated; existing values for other preferences are preserved. Pass `null` to clear all preferences.',
          }),
        ),
        createdAt: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Optionally set the created date in the past' }),
        ),
        dataAttributes: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              dataAttributeId: Schema.String.check(Schema.isUUID()).annotate({
                description: 'Unique identifier for the data attribute.',
              }),
              value: Schema.Union([Schema.String, Schema.Boolean, Schema.Number]).annotate({
                description:
                  'The value of the data attribute. Can be a string, boolean, or number depending on the data attribute type.',
                jsonSchemaExamples: ['In Progress'],
              }),
            }),
          ).annotate({ description: 'Data attributes to be included on the document.' }),
        ),
        ownerIds: Schema.optionalKey(
          Schema.Array(Schema.String.check(Schema.isUUID()))
            .check(Schema.isMaxLength(5))
            .annotate({
              description:
                'Identifiers of up to 5 users who own the document. Owners are responsible for the document and can manage its access.',
            }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
