import { Hono } from 'hono'
import {
  putAssessmentsAssessmentIdAssociateToAssessmentReportHandler,
  putAssessmentsAssessmentIdBatchAssociateToAssessmentReportHandler,
  putAssessmentsAssessmentIdDelegationsHandler,
  postAssessmentsAssessmentIdDelegationsHandler,
  putAssessmentsAssessmentIdBatchDisassociateFromAssessmentReportHandler,
  postAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdEvidenceHandler,
  getAssessmentsHandler,
  postAssessmentsHandler,
  postAssessmentsAssessmentIdReportsHandler,
  getAssessmentsAssessmentIdHandler,
  putAssessmentsAssessmentIdHandler,
  deleteAssessmentsAssessmentIdHandler,
  deleteAssessmentsAssessmentIdReportsAssessmentReportIdHandler,
  putAssessmentsAssessmentIdDisassociateFromAssessmentReportHandler,
  getAssessmentsAssessmentIdReportsAssessmentReportIdUrlHandler,
  getAssessmentsAssessmentIdChangelogsHandler,
  getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceEvidenceIdHandler,
  getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceHandler,
  getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdHandler,
  getAssessmentsAssessmentIdEvidenceFoldersHandler,
  getAssessmentsAssessmentIdEvidenceFoldersByAssessmentControlControlSetIdControlIdHandler,
  putAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdHandler,
  putAssessmentsAssessmentIdControlSetsControlSetIdStatusHandler,
  putAssessmentsAssessmentIdStatusHandler,
} from '../routes'

export const assessmentsHandler = new Hono()
  .put(
    '/assessments/:assessmentId/associateToAssessmentReport',
    putAssessmentsAssessmentIdAssociateToAssessmentReportHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/assessments/:assessmentId/batchAssociateToAssessmentReport',
    putAssessmentsAssessmentIdBatchAssociateToAssessmentReportHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/assessments/:assessmentId/delegations',
    putAssessmentsAssessmentIdDelegationsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assessments/:assessmentId/delegations',
    postAssessmentsAssessmentIdDelegationsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/assessments/:assessmentId/batchDisassociateFromAssessmentReport',
    putAssessmentsAssessmentIdBatchDisassociateFromAssessmentReportHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/assessments/:assessmentId/controlSets/:controlSetId/controls/:controlId/evidence',
    postAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdEvidenceHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/assessments',
    getAssessmentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assessments',
    postAssessmentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assessments/:assessmentId/reports',
    postAssessmentsAssessmentIdReportsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/assessments/:assessmentId',
    getAssessmentsAssessmentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/assessments/:assessmentId',
    putAssessmentsAssessmentIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/assessments/:assessmentId',
    deleteAssessmentsAssessmentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/assessments/:assessmentId/reports/:assessmentReportId',
    deleteAssessmentsAssessmentIdReportsAssessmentReportIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/assessments/:assessmentId/disassociateFromAssessmentReport',
    putAssessmentsAssessmentIdDisassociateFromAssessmentReportHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/assessments/:assessmentId/reports/:assessmentReportId/url',
    getAssessmentsAssessmentIdReportsAssessmentReportIdUrlHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/assessments/:assessmentId/changelogs',
    getAssessmentsAssessmentIdChangelogsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/assessments/:assessmentId/controlSets/:controlSetId/evidenceFolders/:evidenceFolderId/evidence/:evidenceId',
    getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceEvidenceIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/assessments/:assessmentId/controlSets/:controlSetId/evidenceFolders/:evidenceFolderId/evidence',
    getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/assessments/:assessmentId/controlSets/:controlSetId/evidenceFolders/:evidenceFolderId',
    getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/assessments/:assessmentId/evidenceFolders',
    getAssessmentsAssessmentIdEvidenceFoldersHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/assessments/:assessmentId/evidenceFolders-by-assessment-control/:controlSetId/:controlId',
    getAssessmentsAssessmentIdEvidenceFoldersByAssessmentControlControlSetIdControlIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/assessments/:assessmentId/controlSets/:controlSetId/controls/:controlId',
    putAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/assessments/:assessmentId/controlSets/:controlSetId/status',
    putAssessmentsAssessmentIdControlSetsControlSetIdStatusHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/assessments/:assessmentId/status',
    putAssessmentsAssessmentIdStatusHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
