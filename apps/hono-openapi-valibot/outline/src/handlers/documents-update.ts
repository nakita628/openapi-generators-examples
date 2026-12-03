import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(v.object({ data: DocumentSchema, policies: v.array(PolicySchema) })),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        v.metadata({ examples: ['hDYep1TPAM'] }),
      ),
      title: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The title of the document.'),
        ),
      ),
      text: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1536000)),
          v.description('The body of the document in markdown.'),
        ),
      ),
      icon: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Icon displayed alongside the document title'),
        ),
      ),
      color: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Color for the document icon (hex format)')),
      ),
      fullWidth: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the document should be displayed in full width'),
        ),
      ),
      preferences: v.optional(
        v.pipe(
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
      ),
      templateId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Identifier for the template this document is based on'),
        ),
      ),
      collectionId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Identifier for the collection to move the document to'),
        ),
      ),
      insightsEnabled: v.optional(
        v.pipe(v.boolean(), v.description('Whether insights should be visible on the document')),
      ),
      editMode: v.optional(TextEditModeSchema),
      findText: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The text to find within the document when using `patch` editMode. This text will be replaced with the value of `text`. Required when `editMode` is `patch`.',
          ),
        ),
      ),
      publish: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether this document should be published and made visible to other workspace members, if a draft',
          ),
        ),
      ),
      lastRevision: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            "If set, the update is rejected with a 409 response when the document's current revision number does not match this value. Use this for optimistic concurrency control to avoid overwriting changes made since the client last loaded the document.",
          ),
        ),
      ),
      dataAttributes: v.optional(
        v.pipe(
          v.nullable(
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
          ),
          v.description(
            'Data attributes to be updated. Attributes not included will be removed from the document.',
          ),
        ),
      ),
      deprecatedReason: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
          v.description(
            'The reason the document was archived or deleted. Can only be updated on an archived or deleted document.',
          ),
        ),
      ),
      ownerIds: v.optional(
        v.pipe(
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
            'Identifiers of up to 5 users who own the document. Owners are responsible for the document and can manage its access. Replaces the existing set of owners.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
