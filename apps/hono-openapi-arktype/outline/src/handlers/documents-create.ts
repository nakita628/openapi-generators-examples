import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({ 'data?': DocumentSchema, 'policies?': type(PolicySchema).array() }),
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
    type({
      'id?': type('string.uuid').describe('Optional identifier for the document'),
      'title?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'text?': type('string')
        .narrow(
          (data, ctx) => [...data].length <= 1536000 || ctx.mustBe('at most 1536000 characters'),
        )
        .describe('The body of the document in markdown'),
      'icon?': type('string').describe('Icon displayed alongside the document title'),
      'color?': type('string | null').describe('Color for the document icon (hex format)'),
      'collectionId?': type('string | null').describe(
        "Identifier for the collection. Required to publish unless parentDocumentId is provided. Pass the literal string `personal` to create the document in the authenticated user's personal collection.",
      ),
      'parentDocumentId?': type('string.uuid | null').describe(
        'Identifier for the parent document. Required to publish unless collectionId is provided',
      ),
      'templateId?': 'string.uuid',
      'publish?': type('boolean').describe(
        'Whether this document should be immediately published and made visible to other workspace members.',
      ),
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
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Optionally set the created date in the past'),
      'dataAttributes?': type(
        type({
          dataAttributeId: type('string.uuid').describe(
            'Unique identifier for the data attribute.',
          ),
          value: type('string | boolean | number').describe(
            'The value of the data attribute. Can be a string, boolean, or number depending on the data attribute type.',
          ),
        }),
      )
        .array()
        .describe('Data attributes to be included on the document.'),
      'ownerIds?': type('string.uuid[]')
        .and(type('unknown[] <= 5'))
        .describe(
          'Identifiers of up to 5 users who own the document. Owners are responsible for the document and can manage its access.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
