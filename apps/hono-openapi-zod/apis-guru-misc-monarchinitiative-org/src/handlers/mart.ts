import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const martHandler = new Hono()
  .get(
    '/mart/case/:object_category/:taxon',
    describeRoute({
      description:
        'NOTE: this route has a limiter on it, you may be restricted in the number of downloads per hour. Use carefully.',
      operationId: 'get_mart_case_associations_resource',
      responses: { '200': { description: 'Success' } },
      summary: 'Bulk download of case associations',
      tags: ['mart'],
    }),
    validator('param', z.object({ taxon: z.string(), object_category: z.string() })),
    validator(
      'query',
      z.object({
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mart/disease/:object_category/:taxon',
    describeRoute({
      description:
        'NOTE: this route has a limiter on it, you may be restricted in the number of downloads per hour. Use carefully.',
      operationId: 'get_mart_disease_associations_resource',
      responses: { '200': { description: 'Success' } },
      summary: 'Bulk download of disease associations',
      tags: ['mart'],
    }),
    validator('param', z.object({ taxon: z.string(), object_category: z.string() })),
    validator(
      'query',
      z.object({
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mart/gene/:object_category/:taxon',
    describeRoute({
      description:
        'NOTE: this route has a limiter on it, you may be restricted in the number of downloads per hour. Use carefully.',
      operationId: 'get_mart_gene_associations_resource',
      responses: { '200': { description: 'Success' } },
      summary: 'Bulk download of gene associations',
      tags: ['mart'],
    }),
    validator('param', z.object({ taxon: z.string(), object_category: z.string() })),
    validator(
      'query',
      z.object({
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mart/ortholog/:taxon1/:taxon2',
    describeRoute({
      operationId: 'get_mart_ortholog_associations_resource',
      responses: { '200': { description: 'Success' } },
      summary: 'Bulk download of orthologs',
      tags: ['mart'],
    }),
    validator('param', z.object({ taxon2: z.string(), taxon1: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mart/paralog/:taxon1/:taxon2',
    describeRoute({
      operationId: 'get_mart_paralog_associations_resource',
      responses: { '200': { description: 'Success' } },
      summary: 'Bulk download of paralogs',
      tags: ['mart'],
    }),
    validator('param', z.object({ taxon2: z.string(), taxon1: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
