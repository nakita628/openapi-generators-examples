import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const statsHandler = new Hono()
  .get(
    '/stats/count/activeObject/:speciesTypeKey/:dateYYYYMMDD',
    describeRoute({
      operationId: 'getActiveObjectCountUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Count of active objects by type, for specified species and date',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      z.object({
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        dateYYYYMMDD: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/count/geneType/:speciesTypeKey/:dateYYYYMMDD',
    describeRoute({
      operationId: 'getGeneTypeCountUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Count of gene types, for specified species and date',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      z.object({
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        dateYYYYMMDD: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/count/objectStatus/:speciesTypeKey/:dateYYYYMMDD',
    describeRoute({
      operationId: 'getObjectStatusCountUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Count of objects with given status, for specified species and date',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      z.object({
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        dateYYYYMMDD: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/count/objectWithRefSeq/:speciesTypeKey/:dateYYYYMMDD',
    describeRoute({
      operationId: 'getObjectsWithRefSeqCountUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary:
        'Count of objects with reference sequence(s), by object type, for specified species and date',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      z.object({
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        dateYYYYMMDD: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/count/objectWithReference/:speciesTypeKey/:dateYYYYMMDD',
    describeRoute({
      operationId: 'getObjectsWithReferenceCountUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Count of objects with reference, by object type, for specified species and date',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      z.object({
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        dateYYYYMMDD: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/count/objectWithXdb/:speciesTypeKey/:objectKey/:dateYYYYMMDD',
    describeRoute({
      operationId: 'getObjectsWithXDBsCountUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary:
        'Count of objects with external database ids, by database id, for specified species, object type and date',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      z.object({
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        objectKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        dateYYYYMMDD: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/count/proteinInteraction/:speciesTypeKey/:dateYYYYMMDD',
    describeRoute({
      operationId: 'getProteinInteractionCountUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Count of protein interactions, for specified species and date',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      z.object({
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        dateYYYYMMDD: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/count/qtlInheritanceType/:speciesTypeKey/:dateYYYYMMDD',
    describeRoute({
      operationId: 'getQtlInheritanceTypeCountUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Count of strains, by qtl inheritance type, for specified species and date',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      z.object({
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        dateYYYYMMDD: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/count/retiredObject/:speciesTypeKey/:dateYYYYMMDD',
    describeRoute({
      operationId: 'getRetiredObjectCountUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Count of retired objects by type, for specified species and date',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      z.object({
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        dateYYYYMMDD: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/count/strainType/:speciesTypeKey/:dateYYYYMMDD',
    describeRoute({
      operationId: 'getStrainTypeCountUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Count of strain types, for specified species and date',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      z.object({
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        dateYYYYMMDD: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/count/withdrawnObject/:speciesTypeKey/:dateYYYYMMDD',
    describeRoute({
      operationId: 'getWithdrawnObjectCountUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Count of withdrawn objects by type, for specified species and date',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      z.object({
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        dateYYYYMMDD: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/count/xdb/:speciesTypeKey/:dateYYYYMMDD',
    describeRoute({
      operationId: 'getXdbsCountUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Count of external database ids, for specied species and date',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      z.object({
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        dateYYYYMMDD: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/diff/activeObject/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    describeRoute({
      operationId: 'getActiveObjectDiffUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Count difference of active objects, by type, for specified species and date range',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      z.object({
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        dateFromYYYYMMDD: z.string(),
        dateToYYYYMMDD: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/diff/geneType/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    describeRoute({
      operationId: 'getGeneTypeDiffUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Count difference of gene types, for specified species and date range',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      z.object({
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        dateFromYYYYMMDD: z.string(),
        dateToYYYYMMDD: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/diff/objectStatus/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    describeRoute({
      operationId: 'getObjectStatusDiffUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary:
        'Count difference of objects with given status, for specified species and date range',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      z.object({
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        dateFromYYYYMMDD: z.string(),
        dateToYYYYMMDD: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/diff/objectWithRefSeq/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    describeRoute({
      operationId: 'getObjectsWithRefSeqDiffUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary:
        'Count difference of objects with reference sequence(s), by object type, for specified species and date range',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      z.object({
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        dateFromYYYYMMDD: z.string(),
        dateToYYYYMMDD: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/diff/objectWithReference/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    describeRoute({
      operationId: 'getObjectsWithReferenceDiffUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary:
        'Count difference of objects with reference, by object type, for specified species and date range',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      z.object({
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        dateFromYYYYMMDD: z.string(),
        dateToYYYYMMDD: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/diff/objectWithXdb/:speciesTypeKey/:objectKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    describeRoute({
      operationId: 'getObjectsWithXDBsDiffUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary:
        'Count difference of objects with external database ids, by database id, for specified species, object type and date range',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      z.object({
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        objectKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        dateFromYYYYMMDD: z.string(),
        dateToYYYYMMDD: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/diff/proteinInteraction/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    describeRoute({
      operationId: 'getProteinInteractionDiffUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Count difference of protein interactions, for specified species and date range',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      z.object({
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        dateFromYYYYMMDD: z.string(),
        dateToYYYYMMDD: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/diff/qtlInheritanceType/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    describeRoute({
      operationId: 'getQtlInheritanceTypeDiffUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary:
        'Count difference of strains, by qtl inheritance type, for specified species and date range',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      z.object({
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        dateFromYYYYMMDD: z.string(),
        dateToYYYYMMDD: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/diff/retiredObject/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    describeRoute({
      operationId: 'getRetiredObjectDiffUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Count difference of retired objects, by type, for specified species and date range',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      z.object({
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        dateFromYYYYMMDD: z.string(),
        dateToYYYYMMDD: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/diff/strainType/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    describeRoute({
      operationId: 'getStrainTypeDiffUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Count difference of strain types, for specified species and date range',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      z.object({
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        dateFromYYYYMMDD: z.string(),
        dateToYYYYMMDD: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/diff/withdrawnObject/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    describeRoute({
      operationId: 'getWithdrawnObjectDiffUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary:
        'Count difference of withdrawn objects, by type, for specified species and date range',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      z.object({
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        dateFromYYYYMMDD: z.string(),
        dateToYYYYMMDD: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/diff/xdb/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    describeRoute({
      operationId: 'getXdbsDiffUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Count difference of external database ids, for specified species and date range',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      z.object({
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        dateFromYYYYMMDD: z.string(),
        dateToYYYYMMDD: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/term/:accId/:filterAccId',
    describeRoute({
      operationId: 'getTermStatsUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.int32())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'getTermStats',
      tags: ['Statistics'],
    }),
    validator('param', z.object({ accId: z.string(), filterAccId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
