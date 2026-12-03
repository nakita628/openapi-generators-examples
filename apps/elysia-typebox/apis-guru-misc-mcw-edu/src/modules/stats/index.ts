import { Elysia, t } from 'elysia'
import { StatsModel } from './model'

export const stats = new Elysia()
  .get('/stats/count/activeObject/:speciesTypeKey/:dateYYYYMMDD', ({ params }) => { throw new Error('Not implemented') }, {
    params: StatsModel.getActiveObjectCountUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Statistics'],
      summary: 'Count of active objects by type, for specified species and date',
      operationId: 'getActiveObjectCountUsingGET',
    },
  })
  .get('/stats/count/geneType/:speciesTypeKey/:dateYYYYMMDD', ({ params }) => { throw new Error('Not implemented') }, {
    params: StatsModel.getGeneTypeCountUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Statistics'],
      summary: 'Count of gene types, for specified species and date',
      operationId: 'getGeneTypeCountUsingGET',
    },
  })
  .get('/stats/count/objectStatus/:speciesTypeKey/:dateYYYYMMDD', ({ params }) => { throw new Error('Not implemented') }, {
    params: StatsModel.getObjectStatusCountUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Statistics'],
      summary: 'Count of objects with given status, for specified species and date',
      operationId: 'getObjectStatusCountUsingGET',
    },
  })
  .get('/stats/count/objectWithRefSeq/:speciesTypeKey/:dateYYYYMMDD', ({ params }) => { throw new Error('Not implemented') }, {
    params: StatsModel.getObjectsWithRefSeqCountUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Statistics'],
      summary:
        'Count of objects with reference sequence(s), by object type, for specified species and date',
      operationId: 'getObjectsWithRefSeqCountUsingGET',
    },
  })
  .get('/stats/count/objectWithReference/:speciesTypeKey/:dateYYYYMMDD', ({ params }) => { throw new Error('Not implemented') }, {
    params: StatsModel.getObjectsWithReferenceCountUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Statistics'],
      summary: 'Count of objects with reference, by object type, for specified species and date',
      operationId: 'getObjectsWithReferenceCountUsingGET',
    },
  })
  .get('/stats/count/objectWithXdb/:speciesTypeKey/:objectKey/:dateYYYYMMDD', ({ params }) => { throw new Error('Not implemented') }, {
    params: StatsModel.getObjectsWithXDBsCountUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Statistics'],
      summary:
        'Count of objects with external database ids, by database id, for specified species, object type and date',
      operationId: 'getObjectsWithXDBsCountUsingGET',
    },
  })
  .get('/stats/count/proteinInteraction/:speciesTypeKey/:dateYYYYMMDD', ({ params }) => { throw new Error('Not implemented') }, {
    params: StatsModel.getProteinInteractionCountUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Statistics'],
      summary: 'Count of protein interactions, for specified species and date',
      operationId: 'getProteinInteractionCountUsingGET',
    },
  })
  .get('/stats/count/qtlInheritanceType/:speciesTypeKey/:dateYYYYMMDD', ({ params }) => { throw new Error('Not implemented') }, {
    params: StatsModel.getQtlInheritanceTypeCountUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Statistics'],
      summary: 'Count of strains, by qtl inheritance type, for specified species and date',
      operationId: 'getQtlInheritanceTypeCountUsingGET',
    },
  })
  .get('/stats/count/retiredObject/:speciesTypeKey/:dateYYYYMMDD', ({ params }) => { throw new Error('Not implemented') }, {
    params: StatsModel.getRetiredObjectCountUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Statistics'],
      summary: 'Count of retired objects by type, for specified species and date',
      operationId: 'getRetiredObjectCountUsingGET',
    },
  })
  .get('/stats/count/strainType/:speciesTypeKey/:dateYYYYMMDD', ({ params }) => { throw new Error('Not implemented') }, {
    params: StatsModel.getStrainTypeCountUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Statistics'],
      summary: 'Count of strain types, for specified species and date',
      operationId: 'getStrainTypeCountUsingGET',
    },
  })
  .get('/stats/count/withdrawnObject/:speciesTypeKey/:dateYYYYMMDD', ({ params }) => { throw new Error('Not implemented') }, {
    params: StatsModel.getWithdrawnObjectCountUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Statistics'],
      summary: 'Count of withdrawn objects by type, for specified species and date',
      operationId: 'getWithdrawnObjectCountUsingGET',
    },
  })
  .get('/stats/count/xdb/:speciesTypeKey/:dateYYYYMMDD', ({ params }) => { throw new Error('Not implemented') }, {
    params: StatsModel.getXdbsCountUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Statistics'],
      summary: 'Count of external database ids, for specied species and date',
      operationId: 'getXdbsCountUsingGET',
    },
  })
  .get(
    '/stats/diff/activeObject/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: StatsModel.getActiveObjectDiffUsingGETParams,
      response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Statistics'],
        summary:
          'Count difference of active objects, by type, for specified species and date range',
        operationId: 'getActiveObjectDiffUsingGET',
      },
    },
  )
  .get(
    '/stats/diff/geneType/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: StatsModel.getGeneTypeDiffUsingGETParams,
      response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Statistics'],
        summary: 'Count difference of gene types, for specified species and date range',
        operationId: 'getGeneTypeDiffUsingGET',
      },
    },
  )
  .get(
    '/stats/diff/objectStatus/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: StatsModel.getObjectStatusDiffUsingGETParams,
      response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Statistics'],
        summary:
          'Count difference of objects with given status, for specified species and date range',
        operationId: 'getObjectStatusDiffUsingGET',
      },
    },
  )
  .get(
    '/stats/diff/objectWithRefSeq/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: StatsModel.getObjectsWithRefSeqDiffUsingGETParams,
      response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Statistics'],
        summary:
          'Count difference of objects with reference sequence(s), by object type, for specified species and date range',
        operationId: 'getObjectsWithRefSeqDiffUsingGET',
      },
    },
  )
  .get(
    '/stats/diff/objectWithReference/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: StatsModel.getObjectsWithReferenceDiffUsingGETParams,
      response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Statistics'],
        summary:
          'Count difference of objects with reference, by object type, for specified species and date range',
        operationId: 'getObjectsWithReferenceDiffUsingGET',
      },
    },
  )
  .get(
    '/stats/diff/objectWithXdb/:speciesTypeKey/:objectKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: StatsModel.getObjectsWithXDBsDiffUsingGETParams,
      response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Statistics'],
        summary:
          'Count difference of objects with external database ids, by database id, for specified species, object type and date range',
        operationId: 'getObjectsWithXDBsDiffUsingGET',
      },
    },
  )
  .get(
    '/stats/diff/proteinInteraction/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: StatsModel.getProteinInteractionDiffUsingGETParams,
      response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Statistics'],
        summary: 'Count difference of protein interactions, for specified species and date range',
        operationId: 'getProteinInteractionDiffUsingGET',
      },
    },
  )
  .get(
    '/stats/diff/qtlInheritanceType/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: StatsModel.getQtlInheritanceTypeDiffUsingGETParams,
      response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Statistics'],
        summary:
          'Count difference of strains, by qtl inheritance type, for specified species and date range',
        operationId: 'getQtlInheritanceTypeDiffUsingGET',
      },
    },
  )
  .get(
    '/stats/diff/retiredObject/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: StatsModel.getRetiredObjectDiffUsingGETParams,
      response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Statistics'],
        summary:
          'Count difference of retired objects, by type, for specified species and date range',
        operationId: 'getRetiredObjectDiffUsingGET',
      },
    },
  )
  .get(
    '/stats/diff/strainType/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: StatsModel.getStrainTypeDiffUsingGETParams,
      response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Statistics'],
        summary: 'Count difference of strain types, for specified species and date range',
        operationId: 'getStrainTypeDiffUsingGET',
      },
    },
  )
  .get(
    '/stats/diff/withdrawnObject/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: StatsModel.getWithdrawnObjectDiffUsingGETParams,
      response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Statistics'],
        summary:
          'Count difference of withdrawn objects, by type, for specified species and date range',
        operationId: 'getWithdrawnObjectDiffUsingGET',
      },
    },
  )
  .get('/stats/diff/xdb/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD', ({ params }) => { throw new Error('Not implemented') }, {
    params: StatsModel.getXdbsDiffUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Statistics'],
      summary: 'Count difference of external database ids, for specified species and date range',
      operationId: 'getXdbsDiffUsingGET',
    },
  })
  .get('/stats/term/:accId/:filterAccId', ({ params }) => { throw new Error('Not implemented') }, {
    params: StatsModel.getTermStatsUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: { tags: ['Statistics'], summary: 'getTermStats', operationId: 'getTermStatsUsingGET' },
  })
