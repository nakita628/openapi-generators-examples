import { Hono } from 'hono'
import {
  getDetectorDetectorIdAdministratorHandler,
  postDetectorDetectorIdAdministratorHandler,
  getDetectorDetectorIdMasterHandler,
  postDetectorDetectorIdMasterHandler,
  postDetectorDetectorIdFindingsArchiveHandler,
  getDetectorHandler,
  postDetectorHandler,
  getDetectorDetectorIdFilterHandler,
  postDetectorDetectorIdFilterHandler,
  getDetectorDetectorIdIpsetHandler,
  postDetectorDetectorIdIpsetHandler,
  getDetectorDetectorIdMemberHandler,
  postDetectorDetectorIdMemberHandler,
  getDetectorDetectorIdPublishingDestinationHandler,
  postDetectorDetectorIdPublishingDestinationHandler,
  postDetectorDetectorIdFindingsCreateHandler,
  getDetectorDetectorIdThreatintelsetHandler,
  postDetectorDetectorIdThreatintelsetHandler,
  getDetectorDetectorIdHandler,
  postDetectorDetectorIdHandler,
  deleteDetectorDetectorIdHandler,
  getDetectorDetectorIdFilterFilterNameHandler,
  postDetectorDetectorIdFilterFilterNameHandler,
  deleteDetectorDetectorIdFilterFilterNameHandler,
  getDetectorDetectorIdIpsetIpSetIdHandler,
  postDetectorDetectorIdIpsetIpSetIdHandler,
  deleteDetectorDetectorIdIpsetIpSetIdHandler,
  postDetectorDetectorIdMemberDeleteHandler,
  getDetectorDetectorIdPublishingDestinationDestinationIdHandler,
  postDetectorDetectorIdPublishingDestinationDestinationIdHandler,
  deleteDetectorDetectorIdPublishingDestinationDestinationIdHandler,
  getDetectorDetectorIdThreatintelsetThreatIntelSetIdHandler,
  postDetectorDetectorIdThreatintelsetThreatIntelSetIdHandler,
  deleteDetectorDetectorIdThreatintelsetThreatIntelSetIdHandler,
  postDetectorDetectorIdMalwareScansHandler,
  getDetectorDetectorIdAdminHandler,
  postDetectorDetectorIdAdminHandler,
  postDetectorDetectorIdAdministratorDisassociateHandler,
  postDetectorDetectorIdMasterDisassociateHandler,
  postDetectorDetectorIdMemberDisassociateHandler,
  postDetectorDetectorIdCoverageStatisticsHandler,
  postDetectorDetectorIdFindingsGetHandler,
  postDetectorDetectorIdFindingsStatisticsHandler,
  getDetectorDetectorIdMalwareScanSettingsHandler,
  postDetectorDetectorIdMalwareScanSettingsHandler,
  postDetectorDetectorIdMemberDetectorGetHandler,
  postDetectorDetectorIdMemberGetHandler,
  postDetectorDetectorIdFreeTrialDaysRemainingHandler,
  postDetectorDetectorIdUsageStatisticsHandler,
  postDetectorDetectorIdMemberInviteHandler,
  postDetectorDetectorIdCoverageHandler,
  postDetectorDetectorIdFindingsHandler,
  postDetectorDetectorIdMemberStartHandler,
  postDetectorDetectorIdMemberStopHandler,
  postDetectorDetectorIdFindingsUnarchiveHandler,
  postDetectorDetectorIdFindingsFeedbackHandler,
  postDetectorDetectorIdMemberDetectorUpdateHandler,
} from '../routes'

export const detectorHandler = new Hono()
  .get(
    '/detector/:detectorId/administrator',
    getDetectorDetectorIdAdministratorHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector/:detectorId/administrator',
    postDetectorDetectorIdAdministratorHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/detector/:detectorId/master',
    getDetectorDetectorIdMasterHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector/:detectorId/master',
    postDetectorDetectorIdMasterHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector/:detectorId/findings/archive',
    postDetectorDetectorIdFindingsArchiveHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/detector',
    getDetectorHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector',
    postDetectorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/detector/:detectorId/filter',
    getDetectorDetectorIdFilterHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector/:detectorId/filter',
    postDetectorDetectorIdFilterHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/detector/:detectorId/ipset',
    getDetectorDetectorIdIpsetHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector/:detectorId/ipset',
    postDetectorDetectorIdIpsetHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/detector/:detectorId/member',
    getDetectorDetectorIdMemberHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector/:detectorId/member',
    postDetectorDetectorIdMemberHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/detector/:detectorId/publishingDestination',
    getDetectorDetectorIdPublishingDestinationHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector/:detectorId/publishingDestination',
    postDetectorDetectorIdPublishingDestinationHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector/:detectorId/findings/create',
    postDetectorDetectorIdFindingsCreateHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/detector/:detectorId/threatintelset',
    getDetectorDetectorIdThreatintelsetHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector/:detectorId/threatintelset',
    postDetectorDetectorIdThreatintelsetHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/detector/:detectorId',
    getDetectorDetectorIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector/:detectorId',
    postDetectorDetectorIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/detector/:detectorId',
    deleteDetectorDetectorIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/detector/:detectorId/filter/:filterName',
    getDetectorDetectorIdFilterFilterNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector/:detectorId/filter/:filterName',
    postDetectorDetectorIdFilterFilterNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/detector/:detectorId/filter/:filterName',
    deleteDetectorDetectorIdFilterFilterNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/detector/:detectorId/ipset/:ipSetId',
    getDetectorDetectorIdIpsetIpSetIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector/:detectorId/ipset/:ipSetId',
    postDetectorDetectorIdIpsetIpSetIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/detector/:detectorId/ipset/:ipSetId',
    deleteDetectorDetectorIdIpsetIpSetIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector/:detectorId/member/delete',
    postDetectorDetectorIdMemberDeleteHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/detector/:detectorId/publishingDestination/:destinationId',
    getDetectorDetectorIdPublishingDestinationDestinationIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/detector/:detectorId/publishingDestination/:destinationId',
    postDetectorDetectorIdPublishingDestinationDestinationIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/detector/:detectorId/publishingDestination/:destinationId',
    deleteDetectorDetectorIdPublishingDestinationDestinationIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/detector/:detectorId/threatintelset/:threatIntelSetId',
    getDetectorDetectorIdThreatintelsetThreatIntelSetIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector/:detectorId/threatintelset/:threatIntelSetId',
    postDetectorDetectorIdThreatintelsetThreatIntelSetIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/detector/:detectorId/threatintelset/:threatIntelSetId',
    deleteDetectorDetectorIdThreatintelsetThreatIntelSetIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/detector/:detectorId/malware-scans',
    postDetectorDetectorIdMalwareScansHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/detector/:detectorId/admin',
    getDetectorDetectorIdAdminHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector/:detectorId/admin',
    postDetectorDetectorIdAdminHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector/:detectorId/administrator/disassociate',
    postDetectorDetectorIdAdministratorDisassociateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector/:detectorId/master/disassociate',
    postDetectorDetectorIdMasterDisassociateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector/:detectorId/member/disassociate',
    postDetectorDetectorIdMemberDisassociateHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector/:detectorId/coverage/statistics',
    postDetectorDetectorIdCoverageStatisticsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector/:detectorId/findings/get',
    postDetectorDetectorIdFindingsGetHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector/:detectorId/findings/statistics',
    postDetectorDetectorIdFindingsStatisticsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/detector/:detectorId/malware-scan-settings',
    getDetectorDetectorIdMalwareScanSettingsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector/:detectorId/malware-scan-settings',
    postDetectorDetectorIdMalwareScanSettingsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector/:detectorId/member/detector/get',
    postDetectorDetectorIdMemberDetectorGetHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector/:detectorId/member/get',
    postDetectorDetectorIdMemberGetHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector/:detectorId/freeTrial/daysRemaining',
    postDetectorDetectorIdFreeTrialDaysRemainingHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector/:detectorId/usage/statistics',
    postDetectorDetectorIdUsageStatisticsHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector/:detectorId/member/invite',
    postDetectorDetectorIdMemberInviteHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector/:detectorId/coverage',
    postDetectorDetectorIdCoverageHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector/:detectorId/findings',
    postDetectorDetectorIdFindingsHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector/:detectorId/member/start',
    postDetectorDetectorIdMemberStartHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector/:detectorId/member/stop',
    postDetectorDetectorIdMemberStopHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector/:detectorId/findings/unarchive',
    postDetectorDetectorIdFindingsUnarchiveHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector/:detectorId/findings/feedback',
    postDetectorDetectorIdFindingsFeedbackHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector/:detectorId/member/detector/update',
    postDetectorDetectorIdMemberDetectorUpdateHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
