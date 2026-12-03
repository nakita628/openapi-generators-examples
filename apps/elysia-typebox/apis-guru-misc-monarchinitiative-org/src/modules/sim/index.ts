import { Elysia } from 'elysia'
import {
  CompareInputSchema,
  FeatureSchema,
  IcNodeSchema,
  NodeSchema,
  PairwiseMatchSchema,
  SimMatchSchema,
  SimMetadataSchema,
  SimQuerySchema,
  SimResultSchema,
  SufficiencyOutputSchema,
  SufficiencyPostInputSchema,
  TypedNodeSchema,
} from '../../components/schemas'
import { SimModel } from './model'

export const sim = new Elysia()
  .model({
    CompareInput: CompareInputSchema,
    Feature: FeatureSchema,
    IcNode: IcNodeSchema,
    Node: NodeSchema,
    PairwiseMatch: PairwiseMatchSchema,
    SimMatch: SimMatchSchema,
    SimMetadata: SimMetadataSchema,
    SimQuery: SimQuerySchema,
    SimResult: SimResultSchema,
    SufficiencyOutput: SufficiencyOutputSchema,
    SufficiencyPostInput: SufficiencyPostInputSchema,
    TypedNode: TypedNodeSchema,
  })
  .get('/sim/compare', ({ query }) => { throw new Error('Not implemented') }, {
    query: SimModel.get_sim_compareQuery,
    response: { 200: 'SimResult' },
    detail: {
      tags: ['sim'],
      summary: 'Compare a reference profile vs one profiles',
      operationId: 'get_sim_compare',
    },
  })
  .post('/sim/compare', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CompareInput',
    response: { 200: 'SimResult' },
    detail: {
      tags: ['sim'],
      summary: 'Compare a reference profile vs one or more profiles',
      operationId: 'post_sim_compare',
    },
  })
  .get('/sim/score', ({ query }) => { throw new Error('Not implemented') }, {
    query: SimModel.get_annotation_scoreQuery,
    response: { 200: 'SufficiencyOutput' },
    detail: { tags: ['sim'], summary: 'Get annotation score', operationId: 'get_annotation_score' },
  })
  .post('/sim/score', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SufficiencyPostInput',
    response: { 200: 'SufficiencyOutput' },
    detail: {
      tags: ['sim'],
      summary: 'Get annotation score',
      operationId: 'post_annotation_score',
    },
  })
  .get('/sim/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: SimModel.get_sim_searchQuery,
    response: { 200: 'SimResult' },
    detail: {
      tags: ['sim'],
      summary: 'Search for phenotypically similar diseases or model genes',
      operationId: 'get_sim_search',
    },
  })
