import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                data: DocumentSchema.exactOptional(),
                policies: z.array(PolicySchema).exactOptional(),
              }),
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
    z.object({
      id: z
        .string()
        .meta({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          examples: ['hDYep1TPAM'],
        }),
      title: z
        .string()
        .max(100)
        .meta({ description: 'The title of the document.' })
        .exactOptional(),
      text: z
        .string()
        .max(1536000)
        .meta({ description: 'The body of the document in markdown.' })
        .exactOptional(),
      icon: z
        .string()
        .nullable()
        .meta({ description: 'Icon displayed alongside the document title' })
        .exactOptional(),
      color: z
        .string()
        .nullable()
        .meta({ description: 'Color for the document icon (hex format)' })
        .exactOptional(),
      fullWidth: z
        .boolean()
        .meta({ description: 'Whether the document should be displayed in full width' })
        .exactOptional(),
      preferences: z
        .object({
          headingPrefix: z
            .enum(['none', 'numeric', 'alphanumeric', 'outline'])
            .meta({
              description: "Numbering style applied to the document's headings when rendered.",
            })
            .exactOptional(),
        })
        .nullable()
        .meta({
          description:
            'Document-level display preferences. Only the fields supplied are updated; existing values for other preferences are preserved. Pass `null` to clear all preferences.',
        })
        .exactOptional(),
      templateId: z
        .uuid()
        .nullable()
        .meta({ description: 'Identifier for the template this document is based on' })
        .exactOptional(),
      collectionId: z
        .uuid()
        .nullable()
        .meta({ description: 'Identifier for the collection to move the document to' })
        .exactOptional(),
      insightsEnabled: z
        .boolean()
        .meta({ description: 'Whether insights should be visible on the document' })
        .exactOptional(),
      editMode: TextEditModeSchema.exactOptional(),
      findText: z
        .string()
        .meta({
          description:
            'The text to find within the document when using `patch` editMode. This text will be replaced with the value of `text`. Required when `editMode` is `patch`.',
        })
        .exactOptional(),
      publish: z
        .boolean()
        .meta({
          description:
            'Whether this document should be published and made visible to other workspace members, if a draft',
        })
        .exactOptional(),
      lastRevision: z
        .int()
        .min(0)
        .meta({
          description:
            "If set, the update is rejected with a 409 response when the document's current revision number does not match this value. Use this for optimistic concurrency control to avoid overwriting changes made since the client last loaded the document.",
        })
        .exactOptional(),
      dataAttributes: z
        .array(
          z.object({
            dataAttributeId: z
              .uuid()
              .meta({ description: 'Unique identifier for the data attribute.' }),
            value: z
              .xor([z.string(), z.boolean(), z.number()])
              .meta({
                description:
                  'The value of the data attribute. Can be a string, boolean, or number depending on the data attribute type.',
                examples: ['In Progress'],
              }),
          }),
        )
        .nullable()
        .meta({
          description:
            'Data attributes to be updated. Attributes not included will be removed from the document.',
        })
        .exactOptional(),
      deprecatedReason: z
        .string()
        .max(2000)
        .nullable()
        .meta({
          description:
            'The reason the document was archived or deleted. Can only be updated on an archived or deleted document.',
        })
        .exactOptional(),
      ownerIds: z
        .array(z.uuid())
        .max(5)
        .meta({
          description:
            'Identifiers of up to 5 users who own the document. Owners are responsible for the document and can manage its access. Replaces the existing set of owners.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
