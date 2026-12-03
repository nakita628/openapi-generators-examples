import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AssetIdsDtoSchema,
  AssetIdsResponseDtoSchema,
  SharedLinkCreateDtoSchema,
  SharedLinkEditDtoSchema,
  SharedLinkLoginDtoSchema,
  SharedLinkResponseDtoSchema,
} from '../components'

export const sharedLinksHandler = new Hono()
  .get(
    '/shared-links',
    describeRoute({
      description: 'Retrieve a list of all shared links.',
      operationId: 'getAllSharedLinks',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(SharedLinkResponseDtoSchema)) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve all shared links',
      tags: ['Shared links'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          albumId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
          id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shared-links',
    describeRoute({
      description: 'Create a new shared link.',
      operationId: 'createSharedLink',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SharedLinkResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Create a shared link',
      tags: ['Shared links'],
    }),
    validator('json', SharedLinkCreateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shared-links/login',
    describeRoute({
      description: 'Login to a password protected shared link',
      operationId: 'sharedLinkLogin',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SharedLinkResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Shared link login',
      tags: ['Shared links'],
    }),
    validator('query', v.partial(v.object({ key: v.string(), slug: v.string() }))),
    validator('json', SharedLinkLoginDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shared-links/me',
    describeRoute({
      description: 'Retrieve the current shared link associated with authentication method.',
      operationId: 'getMySharedLink',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SharedLinkResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve current shared link',
      tags: ['Shared links'],
    }),
    validator('query', v.partial(v.object({ key: v.string(), slug: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shared-links/:id',
    describeRoute({
      description: 'Retrieve a specific shared link by its ID.',
      operationId: 'getSharedLinkById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SharedLinkResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve a shared link',
      tags: ['Shared links'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shared-links/:id',
    describeRoute({
      description: 'Delete a specific shared link by its ID.',
      operationId: 'removeSharedLink',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Delete a shared link',
      tags: ['Shared links'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/shared-links/:id',
    describeRoute({
      description: 'Update an existing shared link by its ID.',
      operationId: 'updateSharedLink',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SharedLinkResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Update a shared link',
      tags: ['Shared links'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    validator('json', SharedLinkEditDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shared-links/:id/assets',
    describeRoute({
      description:
        'Add assets to a specific shared link by its ID. This endpoint is only relevant for shared link of type individual.',
      operationId: 'addSharedLinkAssets',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AssetIdsResponseDtoSchema)) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Add assets to a shared link',
      tags: ['Shared links'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    validator('json', AssetIdsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shared-links/:id/assets',
    describeRoute({
      description:
        'Remove assets from a specific shared link by its ID. This endpoint is only relevant for shared link of type individual.',
      operationId: 'removeSharedLinkAssets',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AssetIdsResponseDtoSchema)) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Remove assets from a shared link',
      tags: ['Shared links'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    validator('json', AssetIdsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
