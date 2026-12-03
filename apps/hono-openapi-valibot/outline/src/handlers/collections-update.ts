import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(v.object({ data: CollectionSchema, policies: v.array(PolicySchema) })),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.metadata({ examples: ['Human Resources'] }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100000)),
          v.description(
            'A brief description of the collection, markdown supported. Only one of `description` or `data` may be provided.',
          ),
          v.metadata({
            examples: ['HR documentation is confidential and should be handled with care.'],
          }),
        ),
      ),
      data: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            'The collection description as a rich-text ProseMirror JSON document. Only one of `description` or `data` may be provided.',
          ),
        ),
      ),
      permission: v.optional(PermissionSchema),
      icon: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string that represents an icon in the outline-icons package or an emoji',
          ),
        ),
      ),
      color: v.optional(
        v.pipe(
          v.string(),
          v.description('A hex color code for the collection icon'),
          v.metadata({ examples: ['#123123'] }),
        ),
      ),
      sharing: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether public sharing of documents is allowed'),
          v.metadata({ examples: [false] }),
        ),
      ),
      deprecatedReason: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
          v.description(
            'The reason the collection was archived. Can only be updated on an archived collection.',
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
            'Identifiers of up to 5 users who own the collection. Owners are responsible for the collection and can manage its access, and also own every document in the collection. Replaces the existing set of owners.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
