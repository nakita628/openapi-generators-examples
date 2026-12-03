import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(v.object({ data: DocumentSchema, policies: v.array(PolicySchema) })),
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
    v.partial(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Optional identifier for the document'),
        ),
        title: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.metadata({ examples: ['Welcome to Acme Inc'] }),
        ),
        text: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1536000)),
          v.description('The body of the document in markdown'),
        ),
        icon: v.pipe(v.string(), v.description('Icon displayed alongside the document title')),
        color: v.pipe(
          v.nullable(v.string()),
          v.description('Color for the document icon (hex format)'),
        ),
        collectionId: v.pipe(
          v.nullable(v.string()),
          v.description(
            "Identifier for the collection. Required to publish unless parentDocumentId is provided. Pass the literal string `personal` to create the document in the authenticated user's personal collection.",
          ),
        ),
        parentDocumentId: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Identifier for the parent document. Required to publish unless collectionId is provided',
          ),
        ),
        templateId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        publish: v.pipe(
          v.boolean(),
          v.description(
            'Whether this document should be immediately published and made visible to other workspace members.',
          ),
        ),
        fullWidth: v.pipe(
          v.boolean(),
          v.description('Whether the document should be displayed in full width'),
        ),
        preferences: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                headingPrefix: v.pipe(
                  v.picklist(['none', 'numeric', 'alphanumeric', 'outline']),
                  v.description(
                    "Numbering style applied to the document's headings when rendered.",
                  ),
                ),
              }),
            ),
          ),
          v.description(
            'Document-level display preferences. Only the fields supplied are updated; existing values for other preferences are preserved. Pass `null` to clear all preferences.',
          ),
        ),
        createdAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Optionally set the created date in the past'),
        ),
        dataAttributes: v.pipe(
          v.array(
            v.object({
              dataAttributeId: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Unique identifier for the data attribute.'),
              ),
              value: v.pipe(
                v.union([v.string(), v.boolean(), v.number()]),
                v.description(
                  'The value of the data attribute. Can be a string, boolean, or number depending on the data attribute type.',
                ),
                v.metadata({ examples: ['In Progress'] }),
              ),
            }),
          ),
          v.description('Data attributes to be included on the document.'),
        ),
        ownerIds: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.maxLength(5),
          ),
          v.description(
            'Identifiers of up to 5 users who own the document. Owners are responsible for the document and can manage its access.',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
