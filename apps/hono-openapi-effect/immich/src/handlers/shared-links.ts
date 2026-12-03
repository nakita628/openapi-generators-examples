import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(SharedLinkResponseDtoSchema)),
              ),
            },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          albumId: Schema.optionalKey(
            Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
          id: Schema.optionalKey(
            Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SharedLinkResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Create a shared link',
      tags: ['Shared links'],
    }),
    validator('json', Schema.toStandardSchemaV1(SharedLinkCreateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shared-links/login',
    describeRoute({
      description: 'Login to a password protected shared link',
      operationId: 'sharedLinkLogin',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SharedLinkResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Shared link login',
      tags: ['Shared links'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SharedLinkLoginDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shared-links/me',
    describeRoute({
      description: 'Retrieve the current shared link associated with authentication method.',
      operationId: 'getMySharedLink',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SharedLinkResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve current shared link',
      tags: ['Shared links'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shared-links/:id',
    describeRoute({
      description: 'Retrieve a specific shared link by its ID.',
      operationId: 'getSharedLinkById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SharedLinkResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve a shared link',
      tags: ['Shared links'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SharedLinkResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Update a shared link',
      tags: ['Shared links'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SharedLinkEditDtoSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AssetIdsResponseDtoSchema))),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Add assets to a shared link',
      tags: ['Shared links'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AssetIdsDtoSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AssetIdsResponseDtoSchema))),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Remove assets from a shared link',
      tags: ['Shared links'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AssetIdsDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
