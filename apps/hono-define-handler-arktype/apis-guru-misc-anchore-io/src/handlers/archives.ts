import { Hono } from 'hono'
import {
  getArchivesHandler,
  getArchivesImagesHandler,
  postArchivesImagesHandler,
  getArchivesImagesImageDigestHandler,
  deleteArchivesImagesImageDigestHandler,
  getArchivesRulesHandler,
  postArchivesRulesHandler,
  getArchivesRulesRuleIdHandler,
  deleteArchivesRulesRuleIdHandler,
} from '../routes'

export const archivesHandler = new Hono()
  .get(
    '/archives',
    getArchivesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/archives/images',
    getArchivesImagesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/archives/images',
    postArchivesImagesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/archives/images/:imageDigest',
    getArchivesImagesImageDigestHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/archives/images/:imageDigest',
    deleteArchivesImagesImageDigestHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/archives/rules',
    getArchivesRulesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/archives/rules',
    postArchivesRulesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/archives/rules/:ruleId',
    getArchivesRulesRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/archives/rules/:ruleId',
    deleteArchivesRulesRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
