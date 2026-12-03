import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({ 'data?': DocumentSchema, 'policies?': type(PolicySchema).array() }),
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
    type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      'title?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The title of the document.'),
      'text?': type('string')
        .narrow(
          (data, ctx) => [...data].length <= 1536000 || ctx.mustBe('at most 1536000 characters'),
        )
        .describe('The body of the document in markdown.'),
      'icon?': type('string | null').describe('Icon displayed alongside the document title'),
      'color?': type('string | null').describe('Color for the document icon (hex format)'),
      'fullWidth?': type('boolean').describe(
        'Whether the document should be displayed in full width',
      ),
      'preferences?': type(
        type({
          'headingPrefix?': type("'none' | 'numeric' | 'alphanumeric' | 'outline'").describe(
            "Numbering style applied to the document's headings when rendered.",
          ),
        }),
      )
        .or('null')
        .describe(
          'Document-level display preferences. Only the fields supplied are updated; existing values for other preferences are preserved. Pass `null` to clear all preferences.',
        ),
      'templateId?': type('string.uuid | null').describe(
        'Identifier for the template this document is based on',
      ),
      'collectionId?': type('string.uuid | null').describe(
        'Identifier for the collection to move the document to',
      ),
      'insightsEnabled?': type('boolean').describe(
        'Whether insights should be visible on the document',
      ),
      'editMode?': TextEditModeSchema,
      'findText?': type('string').describe(
        'The text to find within the document when using `patch` editMode. This text will be replaced with the value of `text`. Required when `editMode` is `patch`.',
      ),
      'publish?': type('boolean').describe(
        'Whether this document should be published and made visible to other workspace members, if a draft',
      ),
      'lastRevision?': type('number.integer >= 0').describe(
        "If set, the update is rejected with a 409 response when the document's current revision number does not match this value. Use this for optimistic concurrency control to avoid overwriting changes made since the client last loaded the document.",
      ),
      'dataAttributes?': type(
        type(
          type({
            dataAttributeId: type('string.uuid').describe(
              'Unique identifier for the data attribute.',
            ),
            value: type('string | boolean | number').describe(
              'The value of the data attribute. Can be a string, boolean, or number depending on the data attribute type.',
            ),
          }),
        ).array(),
      )
        .or('null')
        .describe(
          'Data attributes to be updated. Attributes not included will be removed from the document.',
        ),
      'deprecatedReason?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
      )
        .or('null')
        .describe(
          'The reason the document was archived or deleted. Can only be updated on an archived or deleted document.',
        ),
      'ownerIds?': type('string.uuid[]')
        .and(type('unknown[] <= 5'))
        .describe(
          'Identifiers of up to 5 users who own the document. Owners are responsible for the document and can manage its access. Replaces the existing set of owners.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
