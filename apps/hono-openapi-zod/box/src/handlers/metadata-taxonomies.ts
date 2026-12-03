import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ClientErrorSchema,
  MetadataTaxonomiesSchema,
  MetadataTaxonomySchema,
  MetadataTaxonomyLevelSchema,
  MetadataTaxonomyLevelsSchema,
  MetadataTaxonomyNodeSchema,
  MetadataTaxonomyNodesSchema,
} from '../components'

export const metadataTaxonomiesHandler = new Hono()
  .post(
    '/metadata_taxonomies',
    describeRoute({
      operationId: 'post_metadata_taxonomies',
      summary: 'Create metadata taxonomy',
      description: 'Creates a new metadata taxonomy that can be used in\nmetadata templates.',
      responses: {
        '201': {
          description: 'The schema representing the metadata taxonomy created.',
          content: { 'application/json': { schema: resolver(MetadataTaxonomySchema) } },
        },
        '400': {
          description:
            'Returned if the request parameters or body is not valid.\n\n* `bad_request` when the body does not contain a valid request. In many\ncases this response will include extra details on what fields are missing.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '403': {
          description:
            "Returned when the user does not have the permission to create the metadata\ntaxonomy. This can happen for a few reasons, most commonly when the user\ndoes not have (co-)admin permissions, or the user doesn't have access to \nthe provided namespace.",
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Metadata taxonomies'],
    }),
    validator(
      'json',
      z.object({
        key: z
          .string()
          .max(256)
          .meta({
            description:
              'The taxonomy key. If it is not provided in the request body, it will be \ngenerated from the `displayName`. The `displayName` would be converted \nto lower case, and all spaces and non-alphanumeric characters replaced \nwith underscores.',
            examples: ['geography'],
          })
          .exactOptional(),
        displayName: z
          .string()
          .max(4096)
          .meta({ description: 'The display name of the taxonomy.', examples: ['Geography'] }),
        namespace: z
          .string()
          .max(4096)
          .meta({
            description: 'The namespace of the metadata taxonomy to create.',
            examples: ['enterprise_123456'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_taxonomies/:namespace',
    describeRoute({
      operationId: 'get_metadata_taxonomies_id',
      summary: 'Get metadata taxonomies for namespace',
      description: 'Used to retrieve all metadata taxonomies in a namespace.',
      responses: {
        '200': {
          description:
            'Returns all of the metadata taxonomies within a namespace\nand their corresponding schema.',
          content: { 'application/json': { schema: resolver(MetadataTaxonomiesSchema) } },
        },
        '400': {
          description: 'Returned when the request parameters are not valid.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Metadata taxonomies'],
    }),
    validator('param', z.object({ namespace: z.string() })),
    validator(
      'query',
      z.object({
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_taxonomies/:namespace/:taxonomy_key',
    describeRoute({
      operationId: 'get_metadata_taxonomies_id_id',
      summary: 'Get metadata taxonomy by taxonomy key',
      description: 'Used to retrieve a metadata taxonomy by taxonomy key.',
      responses: {
        '200': {
          description: 'Returns the metadata taxonomy identified by the taxonomy key.',
          content: { 'application/json': { schema: resolver(MetadataTaxonomySchema) } },
        },
        '400': {
          description: 'Returned when the request parameters are not valid.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description:
            'Returned when a taxonomy with the given `namespace` and `taxonomy_key` cannot\nbe found.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Metadata taxonomies'],
    }),
    validator('param', z.object({ namespace: z.string(), taxonomy_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metadata_taxonomies/:namespace/:taxonomy_key',
    describeRoute({
      operationId: 'delete_metadata_taxonomies_id_id',
      summary: 'Remove metadata taxonomy',
      description:
        'Delete a metadata taxonomy.\nThis deletion is permanent and cannot be reverted.',
      responses: {
        '204': {
          description:
            'Returns an empty response when the metadata taxonomy is successfully deleted.',
        },
        '400': {
          description:
            'Returned if the request parameters or body is not valid.\n\n* `bad_request` when the body does not contain a valid request. In many\ncases this response will include extra details on what fields are missing.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '403': {
          description:
            "Returned when the user does not have the permission to delete the metadata\ntaxonomy. This can happen for a few reasons, most commonly when the user\ndoes not have (co-)admin permissions, or the user doesn't have access to\nthe provided namespace.",
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description: 'Returned if the metadata taxonomy does not exist.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Metadata taxonomies'],
    }),
    validator('param', z.object({ namespace: z.string(), taxonomy_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/metadata_taxonomies/:namespace/:taxonomy_key',
    describeRoute({
      operationId: 'patch_metadata_taxonomies_id_id',
      summary: 'Update metadata taxonomy',
      description: 'Updates an existing metadata taxonomy.',
      responses: {
        '200': {
          description: 'The schema representing the updated metadata taxonomy.',
          content: { 'application/json': { schema: resolver(MetadataTaxonomySchema) } },
        },
        '400': {
          description:
            'Returned if the request parameters or body is not valid.\n\n* `bad_request` when the body does not contain a valid request. In many\ncases this response will include extra details on what fields are missing.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '403': {
          description:
            "Returned when the user does not have the permission to modify the metadata\ntaxonomy. This can happen for a few reasons, most commonly when the user\ndoes not have (co-)admin permissions, or the user doesn't have access to \nthe provided namespace.",
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Metadata taxonomies'],
    }),
    validator('param', z.object({ namespace: z.string(), taxonomy_key: z.string() })),
    validator(
      'json',
      z.object({
        displayName: z
          .string()
          .max(4096)
          .meta({ description: 'The display name of the taxonomy.', examples: ['Geography'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_taxonomies/:namespace/:taxonomy_key/levels',
    describeRoute({
      operationId: 'post_metadata_taxonomies_id_id_levels',
      summary: 'Create metadata taxonomy levels',
      description: 'Creates new metadata taxonomy levels.',
      responses: {
        '201': {
          description: 'Returns an array of all taxonomy levels.',
          content: { 'application/json': { schema: resolver(MetadataTaxonomyLevelsSchema) } },
        },
        '400': {
          description:
            'Returned if the request parameters or body is not valid.\n\n* `bad_request` when the body does not contain a valid request. In many\ncases this response will include extra details on what fields are missing.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '403': {
          description:
            "Returned when the user does not have the permission to modify the metadata\ntaxonomy. This can happen for a few reasons, most commonly when the user\ndoes not have (co-)admin permissions, or the user doesn't have access to \nthe provided namespace.",
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Metadata taxonomies'],
    }),
    validator('param', z.object({ namespace: z.string(), taxonomy_key: z.string() })),
    validator(
      'json',
      z
        .array(MetadataTaxonomyLevelSchema)
        .meta({ description: 'An array of metadata taxonomy levels to be created.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/metadata_taxonomies/:namespace/:taxonomy_key/levels/:level_index',
    describeRoute({
      operationId: 'patch_metadata_taxonomies_id_id_levels_id',
      summary: 'Update metadata taxonomy level',
      description: 'Updates an existing metadata taxonomy level.',
      responses: {
        '200': {
          description: 'The updated taxonomy level.',
          content: { 'application/json': { schema: resolver(MetadataTaxonomyLevelSchema) } },
        },
        '400': {
          description:
            'Returned if the request parameters or body is not valid.\n\n* `bad_request` when the body does not contain a valid request. In many\ncases this response will include extra details on what fields are missing.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '403': {
          description:
            "Returned when the user does not have the permission to modify the metadata\ntaxonomy. This can happen for a few reasons, most commonly when the user\ndoes not have (co-)admin permissions, or the user doesn't have access to \nthe provided namespace.",
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Metadata taxonomies'],
    }),
    validator(
      'param',
      z.object({
        namespace: z.string(),
        taxonomy_key: z.string(),
        level_index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'json',
      z.object({
        displayName: z
          .string()
          .meta({ description: 'The display name of the taxonomy level.', examples: ['France'] }),
        description: z
          .string()
          .meta({
            description: 'The description of the taxonomy level.',
            examples: ['French Republic'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_taxonomies/:namespace/:taxonomy_key/levels:append',
    describeRoute({
      operationId: 'post_metadata_taxonomies_id_id_levels:append',
      summary: 'Add metadata taxonomy level',
      description:
        'Creates a new metadata taxonomy level and appends it to the existing levels.\nIf there are no levels defined yet, this will create the first level.',
      responses: {
        '201': {
          description: 'Returns an array of all taxonomy levels.',
          content: { 'application/json': { schema: resolver(MetadataTaxonomyLevelsSchema) } },
        },
        '400': {
          description:
            'Returned if the request parameters or body is not valid.\n\n* `bad_request` when the body does not contain a valid request. In many\ncases this response will include extra details on what fields are missing.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '403': {
          description:
            "Returned when the user does not have the permission to modify the metadata\ntaxonomy. This can happen for a few reasons, most commonly when the user\ndoes not have (co-)admin permissions, or the user doesn't have access to \nthe provided namespace.",
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Metadata taxonomies'],
    }),
    validator('param', z.object({ namespace: z.string(), taxonomy_key: z.string() })),
    validator(
      'json',
      z.object({
        displayName: z
          .string()
          .meta({ description: 'The display name of the taxonomy level.', examples: ['France'] }),
        description: z
          .string()
          .meta({
            description: 'The description of the taxonomy level.',
            examples: ['French Republic'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_taxonomies/:namespace/:taxonomy_key/levels:trim',
    describeRoute({
      operationId: 'post_metadata_taxonomies_id_id_levels:trim',
      summary: 'Delete metadata taxonomy level',
      description: 'Deletes the last level of the metadata taxonomy.',
      responses: {
        '200': {
          description: 'Returns an array of all taxonomy levels.',
          content: { 'application/json': { schema: resolver(MetadataTaxonomyLevelsSchema) } },
        },
        '400': {
          description:
            'Returned if the request parameters or body is not valid.\n\n* `bad_request` when the body does not contain a valid request. In many\ncases this response will include extra details on what fields are missing.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '403': {
          description:
            "Returned when the user does not have the permission to modify the metadata\ntaxonomy. This can happen for a few reasons, most commonly when the user\ndoes not have (co-)admin permissions, or the user doesn't have access to \nthe provided namespace.",
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Metadata taxonomies'],
    }),
    validator('param', z.object({ namespace: z.string(), taxonomy_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes',
    describeRoute({
      operationId: 'get_metadata_taxonomies_id_id_nodes',
      summary: 'List metadata taxonomy nodes',
      description:
        'Used to retrieve metadata taxonomy nodes based on the parameters specified. \nResults are sorted in lexicographic order unless a `query` parameter is passed. \nWith a `query` parameter specified, results are sorted in order of relevance.',
      responses: {
        '200': {
          description: 'Returns a list of the taxonomy nodes that match the specified parameters.',
          content: { 'application/json': { schema: resolver(MetadataTaxonomyNodesSchema) } },
        },
        '400': {
          description: 'Returned when the request parameters are not valid.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Metadata taxonomies'],
    }),
    validator('param', z.object({ namespace: z.string(), taxonomy_key: z.string() })),
    validator(
      'query',
      z.object({
        level: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        parent: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ancestor: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        query: z.string().exactOptional(),
        'include-total-result-count': z.stringbool().exactOptional(),
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes',
    describeRoute({
      operationId: 'post_metadata_taxonomies_id_id_nodes',
      summary: 'Create metadata taxonomy node',
      description: 'Creates a new metadata taxonomy node.',
      responses: {
        '201': {
          description: 'The schema representing the taxonomy node created.',
          content: { 'application/json': { schema: resolver(MetadataTaxonomyNodeSchema) } },
        },
        '400': {
          description:
            'Returned if the request parameters or body is not valid.\n\n* `bad_request` when the body does not contain a valid request. In many\ncases this response will include extra details on what fields are missing.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '403': {
          description:
            "Returned when the user does not have the permission to modify the metadata\ntaxonomy. This can happen for a few reasons, most commonly when the user\ndoes not have (co-)admin permissions, or the user doesn't have access to \nthe provided namespace.",
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Metadata taxonomies'],
    }),
    validator('param', z.object({ namespace: z.string(), taxonomy_key: z.string() })),
    validator(
      'json',
      z.object({
        displayName: z
          .string()
          .meta({ description: 'The display name of the taxonomy node.', examples: ['France'] }),
        level: z.int().meta({ description: 'The level of the taxonomy node.', examples: [1] }),
        parentId: z
          .string()
          .meta({
            description:
              'The identifier of the parent taxonomy node. \nOmit this field for root-level nodes.',
            examples: ['99df4513-7102-4896-8228-94635ee9d330'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes/:node_id',
    describeRoute({
      operationId: 'get_metadata_taxonomies_id_id_nodes_id',
      summary: 'Get metadata taxonomy node by ID',
      description: 'Retrieves a metadata taxonomy node by its identifier.',
      responses: {
        '200': {
          description: 'Returns the metadata taxonomy node that matches the identifier.',
          content: { 'application/json': { schema: resolver(MetadataTaxonomyNodeSchema) } },
        },
        '400': {
          description: 'Returned if any of the request parameters are not valid.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description: 'Returned if the taxonomy node with the given `node_id` cannot be found.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Metadata taxonomies'],
    }),
    validator(
      'param',
      z.object({ namespace: z.string(), taxonomy_key: z.string(), node_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes/:node_id',
    describeRoute({
      operationId: 'delete_metadata_taxonomies_id_id_nodes_id',
      summary: 'Remove metadata taxonomy node',
      description:
        'Delete a metadata taxonomy node.\nThis deletion is permanent and cannot be reverted.\nOnly metadata taxonomy nodes without any children can be deleted.',
      responses: {
        '204': {
          description:
            'Returns an empty response when the metadata taxonomy node is successfully deleted.',
        },
        '400': {
          description:
            'Returned if the request parameters or body is not valid.\n\n* `bad_request` when the body does not contain a valid request. In many\ncases this response will include extra details on what fields are missing.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '403': {
          description:
            "Returned when the user does not have the permission to delete the metadata\ntaxonomy node. This can happen for a few reasons, most commonly when the user\ndoes not have (co-)admin permissions, or the user doesn't have access to\nthe provided namespace.",
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description: 'Returned if the metadata taxonomy node does not exist.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Metadata taxonomies'],
    }),
    validator(
      'param',
      z.object({ namespace: z.string(), taxonomy_key: z.string(), node_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes/:node_id',
    describeRoute({
      operationId: 'patch_metadata_taxonomies_id_id_nodes_id',
      summary: 'Update metadata taxonomy node',
      description: 'Updates an existing metadata taxonomy node.',
      responses: {
        '200': {
          description: 'The schema representing the updated taxonomy node.',
          content: { 'application/json': { schema: resolver(MetadataTaxonomyNodeSchema) } },
        },
        '400': {
          description:
            'Returned if the request parameters or body is not valid.\n\n* `bad_request` when the body does not contain a valid request. In many\ncases this response will include extra details on what fields are missing.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '403': {
          description:
            "Returned when the user does not have the permission to modify the metadata\ntaxonomy. This can happen for a few reasons, most commonly when the user\ndoes not have (co-)admin permissions, or the user doesn't have access to \nthe provided namespace.",
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Metadata taxonomies'],
    }),
    validator(
      'param',
      z.object({ namespace: z.string(), taxonomy_key: z.string(), node_id: z.string() }),
    ),
    validator(
      'json',
      z.object({
        displayName: z
          .string()
          .meta({ description: 'The display name of the taxonomy node.', examples: ['France'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
