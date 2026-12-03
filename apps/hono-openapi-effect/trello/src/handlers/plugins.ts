import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { TrelloIDSchema, PluginSchema, PluginListingSchema } from '../components'

export const pluginsHandler = new Hono()
  .get(
    '/plugins/:id/',
    describeRoute({
      tags: [],
      summary: 'Get a Plugin',
      description: 'Get plugins',
      operationId: 'get-plugins-id',
      security: [{ OAuth2: ['read:organization:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PluginSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/plugins/:id/',
    describeRoute({
      tags: [],
      summary: 'Update a Plugin',
      description: 'Update a Plugin',
      operationId: 'put-plugins-id',
      security: [{ OAuth2: ['read:organization:trello', 'write:organization:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PluginSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/plugins/:idPlugin/listings',
    describeRoute({
      tags: [],
      summary: 'Create a Listing for Plugin',
      description: 'Create a new listing for a given locale for your Power-Up',
      operationId: 'post-plugins-idplugin-listing',
      security: [{ OAuth2: ['write:organization:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PluginListingSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idPlugin: TrelloIDSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description to show for the given locale' }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The locale that this listing should be displayed for.',
            }),
          ),
          overview: Schema.optionalKey(
            Schema.String.annotate({ description: 'The overview to show for the given locale.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name to use for the given locale.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plugins/:id/compliance/memberPrivacy',
    describeRoute({
      tags: [],
      summary: "Get Plugin's Member privacy compliance",
      description: '',
      operationId: 'get-plugins-id-compliance-memberprivacy',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/plugins/:idPlugin/listings/:idListing',
    describeRoute({
      tags: [],
      summary: "Updating Plugin's Listing",
      description: 'Update an existing listing for your Power-Up',
      operationId: 'put-plugins-idplugin-listings-idlisting',
      security: [{ OAuth2: ['write:organization:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PluginListingSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idPlugin: TrelloIDSchema, idListing: TrelloIDSchema }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description to show for the given locale' }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The locale that this listing should be displayed for.',
            }),
          ),
          overview: Schema.optionalKey(
            Schema.String.annotate({ description: 'The overview to show for the given locale.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name to use for the given locale.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
