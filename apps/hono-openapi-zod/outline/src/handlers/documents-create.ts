import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      '429': RateLimitedResponse,
    },
    operationId: 'documentsCreate',
  }),
  validator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Optional identifier for the document' }).exactOptional(),
      title: z
        .string()
        .max(100)
        .meta({ examples: ['Welcome to Acme Inc'] })
        .exactOptional(),
      text: z
        .string()
        .max(1536000)
        .meta({ description: 'The body of the document in markdown' })
        .exactOptional(),
      icon: z
        .string()
        .meta({ description: 'Icon displayed alongside the document title' })
        .exactOptional(),
      color: z
        .string()
        .nullable()
        .meta({ description: 'Color for the document icon (hex format)' })
        .exactOptional(),
      collectionId: z
        .string()
        .nullable()
        .meta({
          description:
            "Identifier for the collection. Required to publish unless parentDocumentId is provided. Pass the literal string `personal` to create the document in the authenticated user's personal collection.",
        })
        .exactOptional(),
      parentDocumentId: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Identifier for the parent document. Required to publish unless collectionId is provided',
        })
        .exactOptional(),
      templateId: z.uuid().exactOptional(),
      publish: z
        .boolean()
        .meta({
          description:
            'Whether this document should be immediately published and made visible to other workspace members.',
        })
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
      createdAt: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Optionally set the created date in the past' })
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
        .meta({ description: 'Data attributes to be included on the document.' })
        .exactOptional(),
      ownerIds: z
        .array(z.uuid())
        .max(5)
        .meta({
          description:
            'Identifiers of up to 5 users who own the document. Owners are responsible for the document and can manage its access.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
