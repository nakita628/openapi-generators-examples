import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  TextEditModeSchema,
  DocumentSchema,
  PolicySchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const documentsUpdateHandler = new Hono().post(
  '/documents.update',
  describeRoute({
    tags: ['Documents'],
    summary: 'Update a document',
    description: 'This method allows you to modify an already created document',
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
      '404': NotFoundResponse,
      '409': {
        description:
          "The provided `lastRevision` did not match the document's current revision, indicating a conflicting update.",
      },
      '429': RateLimitedResponse,
    },
    operationId: 'documentsUpdate',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.annotate({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          jsonSchemaExamples: ['hDYep1TPAM'],
        }),
        title: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: 'The title of the document.' }),
        ),
        text: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1536000, {
              expected: 'a string of at most 1536000 characters',
            }),
          ).annotate({ description: 'The body of the document in markdown.' }),
        ),
        icon: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Icon displayed alongside the document title',
          }),
        ),
        color: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Color for the document icon (hex format)',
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
        templateId: Schema.optionalKey(
          Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
            description: 'Identifier for the template this document is based on',
          }),
        ),
        collectionId: Schema.optionalKey(
          Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
            description: 'Identifier for the collection to move the document to',
          }),
        ),
        insightsEnabled: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether insights should be visible on the document',
          }),
        ),
        editMode: Schema.optionalKey(TextEditModeSchema),
        findText: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The text to find within the document when using `patch` editMode. This text will be replaced with the value of `text`. Required when `editMode` is `patch`.',
          }),
        ),
        publish: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Whether this document should be published and made visible to other workspace members, if a draft',
          }),
        ),
        lastRevision: Schema.optionalKey(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description:
              "If set, the update is rejected with a 409 response when the document's current revision number does not match this value. Use this for optimistic concurrency control to avoid overwriting changes made since the client last loaded the document.",
          }),
        ),
        dataAttributes: Schema.optionalKey(
          Schema.NullOr(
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
            ),
          ).annotate({
            description:
              'Data attributes to be updated. Attributes not included will be removed from the document.',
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
              'The reason the document was archived or deleted. Can only be updated on an archived or deleted document.',
          }),
        ),
        ownerIds: Schema.optionalKey(
          Schema.Array(Schema.String.check(Schema.isUUID()))
            .check(Schema.isMaxLength(5))
            .annotate({
              description:
                'Identifiers of up to 5 users who own the document. Owners are responsible for the document and can manage its access. Replaces the existing set of owners.',
            }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
