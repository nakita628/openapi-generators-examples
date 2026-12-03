import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MetadataTaxonomiesSchema,
  MetadataTaxonomyLevelSchema,
  MetadataTaxonomyLevelsSchema,
  MetadataTaxonomyNodeSchema,
  MetadataTaxonomyNodesSchema,
  MetadataTaxonomySchema,
} from '../components'

const t = initTRPC.create()

export const metadataTaxonomiesRouter = t.router({
  postMetadataTaxonomies: t.procedure
    .input(
      type({
        'key?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'The taxonomy key. If it is not provided in the request body, it will be \ngenerated from the `displayName`. The `displayName` would be converted \nto lower case, and all spaces and non-alphanumeric characters replaced \nwith underscores.',
          ),
        displayName: type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('The display name of the taxonomy.'),
        namespace: type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('The namespace of the metadata taxonomy to create.'),
      }),
    )
    .output(MetadataTaxonomySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTaxonomiesNamespace: t.procedure
    .input(
      type({
        namespace: 'string',
        'marker?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    )
    .output(MetadataTaxonomiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTaxonomiesNamespaceTaxonomyKey: t.procedure
    .input(type({ namespace: 'string', taxonomy_key: 'string' }))
    .output(MetadataTaxonomySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetadataTaxonomiesNamespaceTaxonomyKey: t.procedure
    .input(type({ namespace: 'string', taxonomy_key: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMetadataTaxonomiesNamespaceTaxonomyKey: t.procedure
    .input(
      type({
        namespace: 'string',
        taxonomy_key: 'string',
        displayName: type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('The display name of the taxonomy.'),
      }),
    )
    .output(MetadataTaxonomySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataTaxonomiesNamespaceTaxonomyKeyLevels: t.procedure
    .input(
      type({
        namespace: 'string',
        taxonomy_key: 'string',
        body: type(MetadataTaxonomyLevelSchema)
          .array()
          .describe('An array of metadata taxonomy levels to be created.'),
      }),
    )
    .output(MetadataTaxonomyLevelsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMetadataTaxonomiesNamespaceTaxonomyKeyLevelsLevelIndex: t.procedure
    .input(
      type({
        namespace: 'string',
        taxonomy_key: 'string',
        level_index: 'number.integer',
        displayName: type('string').describe('The display name of the taxonomy level.'),
        'description?': type('string').describe('The description of the taxonomy level.'),
      }),
    )
    .output(MetadataTaxonomyLevelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsAppend: t.procedure
    .input(
      type({
        namespace: 'string',
        taxonomy_key: 'string',
        displayName: type('string').describe('The display name of the taxonomy level.'),
        'description?': type('string').describe('The description of the taxonomy level.'),
      }),
    )
    .output(MetadataTaxonomyLevelsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsTrim: t.procedure
    .input(type({ namespace: 'string', taxonomy_key: 'string' }))
    .output(MetadataTaxonomyLevelsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTaxonomiesNamespaceTaxonomyKeyNodes: t.procedure
    .input(
      type({
        namespace: 'string',
        taxonomy_key: 'string',
        'level?': 'number.integer[]',
        'parent?': 'string[]',
        'ancestor?': 'string[]',
        'query?': 'string',
        'include-total-result-count?': 'boolean',
        'marker?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    )
    .output(MetadataTaxonomyNodesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataTaxonomiesNamespaceTaxonomyKeyNodes: t.procedure
    .input(
      type({
        namespace: 'string',
        taxonomy_key: 'string',
        displayName: type('string').describe('The display name of the taxonomy node.'),
        level: type('number.integer').describe('The level of the taxonomy node.'),
        'parentId?': type('string').describe(
          'The identifier of the parent taxonomy node. \nOmit this field for root-level nodes.',
        ),
      }),
    )
    .output(MetadataTaxonomyNodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeId: t.procedure
    .input(type({ namespace: 'string', taxonomy_key: 'string', node_id: 'string' }))
    .output(MetadataTaxonomyNodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeId: t.procedure
    .input(type({ namespace: 'string', taxonomy_key: 'string', node_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeId: t.procedure
    .input(
      type({
        namespace: 'string',
        taxonomy_key: 'string',
        node_id: 'string',
        'displayName?': type('string').describe('The display name of the taxonomy node.'),
      }),
    )
    .output(MetadataTaxonomyNodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
