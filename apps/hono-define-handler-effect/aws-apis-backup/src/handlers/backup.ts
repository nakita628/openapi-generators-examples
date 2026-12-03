import { Hono } from 'hono'
import {
  getBackupPlansIndexHandler,
  putBackupPlansIndexHandler,
  getBackupPlansBackupPlanIdSelectionsIndexHandler,
  putBackupPlansBackupPlanIdSelectionsIndexHandler,
  postBackupPlansBackupPlanIdHandler,
  deleteBackupPlansBackupPlanIdHandler,
  getBackupPlansBackupPlanIdSelectionsSelectionIdHandler,
  deleteBackupPlansBackupPlanIdSelectionsSelectionIdHandler,
  getBackupPlansBackupPlanIdToTemplateIndexHandler,
  getBackupPlansBackupPlanIdIndexHandler,
  postBackupTemplateJsonToPlanHandler,
  getBackupTemplatePlansTemplateIdToPlanHandler,
  getBackupTemplatePlansHandler,
  getBackupPlansBackupPlanIdVersionsIndexHandler,
} from '../routes'

export const backupHandler = new Hono()
  .get(
    '/backup/plans/',
    getBackupPlansIndexHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/backup/plans/',
    putBackupPlansIndexHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/backup/plans/:backupPlanId/selections/',
    getBackupPlansBackupPlanIdSelectionsIndexHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/backup/plans/:backupPlanId/selections/',
    putBackupPlansBackupPlanIdSelectionsIndexHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/backup/plans/:backupPlanId',
    postBackupPlansBackupPlanIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/backup/plans/:backupPlanId',
    deleteBackupPlansBackupPlanIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/backup/plans/:backupPlanId/selections/:selectionId',
    getBackupPlansBackupPlanIdSelectionsSelectionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/backup/plans/:backupPlanId/selections/:selectionId',
    deleteBackupPlansBackupPlanIdSelectionsSelectionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/backup/plans/:backupPlanId/toTemplate/',
    getBackupPlansBackupPlanIdToTemplateIndexHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/backup/plans/:backupPlanId/',
    getBackupPlansBackupPlanIdIndexHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/backup/template/json/toPlan',
    postBackupTemplateJsonToPlanHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/backup/template/plans/:templateId/toPlan',
    getBackupTemplatePlansTemplateIdToPlanHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/backup/template/plans',
    getBackupTemplatePlansHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/backup/plans/:backupPlanId/versions/',
    getBackupPlansBackupPlanIdVersionsIndexHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
