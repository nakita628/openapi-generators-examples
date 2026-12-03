import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { TrelloIDSchema, PluginSchema, PluginListingSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PluginSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PluginSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(PluginListingSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ idPlugin: TrelloIDSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(
            Type.String({ description: 'The description to show for the given locale' }),
          ),
          locale: Type.Optional(
            Type.String({ description: 'The locale that this listing should be displayed for.' }),
          ),
          overview: Type.Optional(
            Type.String({ description: 'The overview to show for the given locale.' }),
          ),
          name: Type.Optional(
            Type.String({ description: 'The name to use for the given locale.' }),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(PluginListingSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ idPlugin: TrelloIDSchema, idListing: TrelloIDSchema })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(
            Type.String({ description: 'The description to show for the given locale' }),
          ),
          locale: Type.Optional(
            Type.String({ description: 'The locale that this listing should be displayed for.' }),
          ),
          overview: Type.Optional(
            Type.String({ description: 'The overview to show for the given locale.' }),
          ),
          name: Type.Optional(
            Type.String({ description: 'The name to use for the given locale.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
