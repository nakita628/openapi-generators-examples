import { Hono } from 'hono'
import {
  getStatsCountActiveObjectSpeciesTypeKeyDateYYYYMMDDHandler,
  getStatsCountGeneTypeSpeciesTypeKeyDateYYYYMMDDHandler,
  getStatsCountObjectStatusSpeciesTypeKeyDateYYYYMMDDHandler,
  getStatsCountObjectWithRefSeqSpeciesTypeKeyDateYYYYMMDDHandler,
  getStatsCountObjectWithReferenceSpeciesTypeKeyDateYYYYMMDDHandler,
  getStatsCountObjectWithXdbSpeciesTypeKeyObjectKeyDateYYYYMMDDHandler,
  getStatsCountProteinInteractionSpeciesTypeKeyDateYYYYMMDDHandler,
  getStatsCountQtlInheritanceTypeSpeciesTypeKeyDateYYYYMMDDHandler,
  getStatsCountRetiredObjectSpeciesTypeKeyDateYYYYMMDDHandler,
  getStatsCountStrainTypeSpeciesTypeKeyDateYYYYMMDDHandler,
  getStatsCountWithdrawnObjectSpeciesTypeKeyDateYYYYMMDDHandler,
  getStatsCountXdbSpeciesTypeKeyDateYYYYMMDDHandler,
  getStatsDiffActiveObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler,
  getStatsDiffGeneTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler,
  getStatsDiffObjectStatusSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler,
  getStatsDiffObjectWithRefSeqSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler,
  getStatsDiffObjectWithReferenceSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler,
  getStatsDiffObjectWithXdbSpeciesTypeKeyObjectKeyDateFromYYYYMMDDDateToYYYYMMDDHandler,
  getStatsDiffProteinInteractionSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler,
  getStatsDiffQtlInheritanceTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler,
  getStatsDiffRetiredObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler,
  getStatsDiffStrainTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler,
  getStatsDiffWithdrawnObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler,
  getStatsDiffXdbSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler,
  getStatsTermAccIdFilterAccIdHandler,
} from '../routes'

export const statsHandler = new Hono()
  .get(
    '/stats/count/activeObject/:speciesTypeKey/:dateYYYYMMDD',
    getStatsCountActiveObjectSpeciesTypeKeyDateYYYYMMDDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/count/geneType/:speciesTypeKey/:dateYYYYMMDD',
    getStatsCountGeneTypeSpeciesTypeKeyDateYYYYMMDDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/count/objectStatus/:speciesTypeKey/:dateYYYYMMDD',
    getStatsCountObjectStatusSpeciesTypeKeyDateYYYYMMDDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/count/objectWithRefSeq/:speciesTypeKey/:dateYYYYMMDD',
    getStatsCountObjectWithRefSeqSpeciesTypeKeyDateYYYYMMDDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/count/objectWithReference/:speciesTypeKey/:dateYYYYMMDD',
    getStatsCountObjectWithReferenceSpeciesTypeKeyDateYYYYMMDDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/count/objectWithXdb/:speciesTypeKey/:objectKey/:dateYYYYMMDD',
    getStatsCountObjectWithXdbSpeciesTypeKeyObjectKeyDateYYYYMMDDHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/stats/count/proteinInteraction/:speciesTypeKey/:dateYYYYMMDD',
    getStatsCountProteinInteractionSpeciesTypeKeyDateYYYYMMDDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/count/qtlInheritanceType/:speciesTypeKey/:dateYYYYMMDD',
    getStatsCountQtlInheritanceTypeSpeciesTypeKeyDateYYYYMMDDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/count/retiredObject/:speciesTypeKey/:dateYYYYMMDD',
    getStatsCountRetiredObjectSpeciesTypeKeyDateYYYYMMDDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/count/strainType/:speciesTypeKey/:dateYYYYMMDD',
    getStatsCountStrainTypeSpeciesTypeKeyDateYYYYMMDDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/count/withdrawnObject/:speciesTypeKey/:dateYYYYMMDD',
    getStatsCountWithdrawnObjectSpeciesTypeKeyDateYYYYMMDDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/count/xdb/:speciesTypeKey/:dateYYYYMMDD',
    getStatsCountXdbSpeciesTypeKeyDateYYYYMMDDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/diff/activeObject/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    getStatsDiffActiveObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/stats/diff/geneType/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    getStatsDiffGeneTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/stats/diff/objectStatus/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    getStatsDiffObjectStatusSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/stats/diff/objectWithRefSeq/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    getStatsDiffObjectWithRefSeqSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/stats/diff/objectWithReference/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    getStatsDiffObjectWithReferenceSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/stats/diff/objectWithXdb/:speciesTypeKey/:objectKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    getStatsDiffObjectWithXdbSpeciesTypeKeyObjectKeyDateFromYYYYMMDDDateToYYYYMMDDHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/stats/diff/proteinInteraction/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    getStatsDiffProteinInteractionSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/stats/diff/qtlInheritanceType/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    getStatsDiffQtlInheritanceTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/stats/diff/retiredObject/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    getStatsDiffRetiredObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/stats/diff/strainType/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    getStatsDiffStrainTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/stats/diff/withdrawnObject/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    getStatsDiffWithdrawnObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/stats/diff/xdb/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    getStatsDiffXdbSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/term/:accId/:filterAccId',
    getStatsTermAccIdFilterAccIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
