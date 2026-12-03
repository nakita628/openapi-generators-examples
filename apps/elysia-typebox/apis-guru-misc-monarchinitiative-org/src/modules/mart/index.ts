import { Elysia, t } from 'elysia'
import { MartModel } from './model'

export const mart = new Elysia()
  .get('/mart/case/:object_category/:taxon', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MartModel.get_mart_case_associations_resourceParams,
    query: MartModel.get_mart_case_associations_resourceQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['mart'],
      summary: 'Bulk download of case associations',
      description:
        'NOTE: this route has a limiter on it, you may be restricted in the number of downloads per hour. Use carefully.',
      operationId: 'get_mart_case_associations_resource',
    },
  })
  .get('/mart/disease/:object_category/:taxon', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MartModel.get_mart_disease_associations_resourceParams,
    query: MartModel.get_mart_disease_associations_resourceQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['mart'],
      summary: 'Bulk download of disease associations',
      description:
        'NOTE: this route has a limiter on it, you may be restricted in the number of downloads per hour. Use carefully.',
      operationId: 'get_mart_disease_associations_resource',
    },
  })
  .get('/mart/gene/:object_category/:taxon', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MartModel.get_mart_gene_associations_resourceParams,
    query: MartModel.get_mart_gene_associations_resourceQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['mart'],
      summary: 'Bulk download of gene associations',
      description:
        'NOTE: this route has a limiter on it, you may be restricted in the number of downloads per hour. Use carefully.',
      operationId: 'get_mart_gene_associations_resource',
    },
  })
  .get('/mart/ortholog/:taxon1/:taxon2', ({ params }) => { throw new Error('Not implemented') }, {
    params: MartModel.get_mart_ortholog_associations_resourceParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['mart'],
      summary: 'Bulk download of orthologs',
      operationId: 'get_mart_ortholog_associations_resource',
    },
  })
  .get('/mart/paralog/:taxon1/:taxon2', ({ params }) => { throw new Error('Not implemented') }, {
    params: MartModel.get_mart_paralog_associations_resourceParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['mart'],
      summary: 'Bulk download of paralogs',
      operationId: 'get_mart_paralog_associations_resource',
    },
  })
