import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const phenotypeHandler = new Hono()
  .get(
    '/phenotype/phenominer/chart/:speciesTypeKey/:refRgdId/:termString',
    describeRoute({
      operationId: 'getChartInfoUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.object({}))) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary:
        'Return a list of quantitative phenotypes values based on a combination of Clinical Measurement, Experimental Condition, Rat Strain, and/or Measurement Method ontology terms.  Results will be all records that match all terms submitted.  Ontology ids should be submitted as a comma delimited list (ex. RS:0000029,CMO:0000155,CMO:0000139).  Species type is an integer value (3=rat, 4=chinchilla).  Reference RGD ID for a study works like a filter.',
      tags: ['Quantitative Phenotype'],
    }),
    validator(
      'param',
      z.object({
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        refRgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        termString: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phenotype/phenominer/chart/:speciesTypeKey/:termString',
    describeRoute({
      operationId: 'getChartInfoUsingGET_1',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.object({}))) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary:
        'Return a list of quantitative phenotypes values based on a combination of Clinical Measurement, Experimental Condition, Rat Strain, and/or Measurement Method ontology terms.  Results will be all records that match all terms submitted.  Ontology ids should be submitted as a comma delimited list (ex. RS:0000029,CMO:0000155,CMO:0000139).  Species type is an integer value (3=rat, 4=chinchilla)',
      tags: ['Quantitative Phenotype'],
    }),
    validator(
      'param',
      z.object({
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        termString: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
