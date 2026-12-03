import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        key: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description(
              'The taxonomy key. If it is not provided in the request body, it will be \ngenerated from the `displayName`. The `displayName` would be converted \nto lower case, and all spaces and non-alphanumeric characters replaced \nwith underscores.',
            ),
            v.metadata({ examples: ['geography'] }),
          ),
        ),
        displayName: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(4096)),
          v.description('The display name of the taxonomy.'),
          v.metadata({ examples: ['Geography'] }),
        ),
        namespace: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(4096)),
          v.description('The namespace of the metadata taxonomy to create.'),
          v.metadata({ examples: ['enterprise_123456'] }),
        ),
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
    validator('param', v.object({ namespace: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          marker: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        }),
      ),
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
    validator('param', v.object({ namespace: v.string(), taxonomy_key: v.string() })),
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
    validator('param', v.object({ namespace: v.string(), taxonomy_key: v.string() })),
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
    validator('param', v.object({ namespace: v.string(), taxonomy_key: v.string() })),
    validator(
      'json',
      v.object({
        displayName: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(4096)),
          v.description('The display name of the taxonomy.'),
          v.metadata({ examples: ['Geography'] }),
        ),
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
    validator('param', v.object({ namespace: v.string(), taxonomy_key: v.string() })),
    validator(
      'json',
      v.pipe(
        v.array(MetadataTaxonomyLevelSchema),
        v.description('An array of metadata taxonomy levels to be created.'),
      ),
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
      v.object({
        namespace: v.string(),
        taxonomy_key: v.string(),
        level_index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        displayName: v.pipe(
          v.string(),
          v.description('The display name of the taxonomy level.'),
          v.metadata({ examples: ['France'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the taxonomy level.'),
            v.metadata({ examples: ['French Republic'] }),
          ),
        ),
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
    validator('param', v.object({ namespace: v.string(), taxonomy_key: v.string() })),
    validator(
      'json',
      v.object({
        displayName: v.pipe(
          v.string(),
          v.description('The display name of the taxonomy level.'),
          v.metadata({ examples: ['France'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the taxonomy level.'),
            v.metadata({ examples: ['French Republic'] }),
          ),
        ),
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
    validator('param', v.object({ namespace: v.string(), taxonomy_key: v.string() })),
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
    validator('param', v.object({ namespace: v.string(), taxonomy_key: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          level: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          parent: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          ancestor: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          query: v.string(),
          'include-total-result-count': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          marker: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        }),
      ),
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
    validator('param', v.object({ namespace: v.string(), taxonomy_key: v.string() })),
    validator(
      'json',
      v.object({
        displayName: v.pipe(
          v.string(),
          v.description('The display name of the taxonomy node.'),
          v.metadata({ examples: ['France'] }),
        ),
        level: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The level of the taxonomy node.'),
          v.metadata({ examples: [1] }),
        ),
        parentId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The identifier of the parent taxonomy node. \nOmit this field for root-level nodes.',
            ),
            v.metadata({ examples: ['99df4513-7102-4896-8228-94635ee9d330'] }),
          ),
        ),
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
      v.object({ namespace: v.string(), taxonomy_key: v.string(), node_id: v.string() }),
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
      v.object({ namespace: v.string(), taxonomy_key: v.string(), node_id: v.string() }),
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
      v.object({ namespace: v.string(), taxonomy_key: v.string(), node_id: v.string() }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          displayName: v.pipe(
            v.string(),
            v.description('The display name of the taxonomy node.'),
            v.metadata({ examples: ['France'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
