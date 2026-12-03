import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
    validator('param', v.object({ taxon: v.string(), object_category: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          slim: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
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
    validator('param', v.object({ taxon: v.string(), object_category: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          slim: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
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
    validator('param', v.object({ taxon: v.string(), object_category: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          slim: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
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
    validator('param', v.object({ taxon2: v.string(), taxon1: v.string() })),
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
    validator('param', v.object({ taxon2: v.string(), taxon1: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
