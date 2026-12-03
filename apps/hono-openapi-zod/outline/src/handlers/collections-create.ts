import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                data: CollectionSchema.exactOptional(),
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
    operationId: 'collectionsCreate',
  }),
  validator(
    'json',
    z.object({
      name: z
        .string()
        .max(100)
        .meta({ examples: ['Human Resources'] }),
      description: z
        .string()
        .max(100000)
        .meta({
          description:
            'A brief description of the collection, markdown supported. Only one of `description` or `data` may be provided.',
          examples: ['HR documentation is confidential and should be handled with care.'],
        })
        .exactOptional(),
      data: z
        .object({})
        .meta({
          description:
            'The collection description as a rich-text ProseMirror JSON document. Only one of `description` or `data` may be provided.',
        })
        .exactOptional(),
      permission: PermissionSchema.exactOptional(),
      icon: z
        .string()
        .meta({
          description: 'A string that represents an icon in the outline-icons package or an emoji',
        })
        .exactOptional(),
      color: z
        .string()
        .meta({ description: 'A hex color code for the collection icon', examples: ['#123123'] })
        .exactOptional(),
      sharing: z
        .boolean()
        .meta({ description: 'Whether public sharing of documents is allowed', examples: [false] })
        .exactOptional(),
      ownerIds: z
        .array(z.uuid())
        .max(5)
        .meta({
          description:
            'Identifiers of up to 5 users who own the collection. Owners are responsible for the collection and can manage its access, and also own every document in the collection.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
