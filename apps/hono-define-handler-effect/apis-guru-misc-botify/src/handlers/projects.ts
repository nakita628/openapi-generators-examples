import { Hono } from 'hono'
import {
  getProjectsUsernameHandler,
  postProjectsUsernameProjectSlugFeaturesUrlRewritingRulesValidatorHandler,
  getProjectsUsernameProjectSlugFiltersHandler,
  getProjectsUsernameProjectSlugFiltersIdentifierHandler,
  postProjectsUsernameProjectSlugUrlsAggsHandler,
} from '../routes'

export const projectsHandler = new Hono()
  .get(
    '/projects/:username',
    getProjectsUsernameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:username/:project_slug/features/url_rewriting/rules_validator',
    postProjectsUsernameProjectSlugFeaturesUrlRewritingRulesValidatorHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:username/:project_slug/filters',
    getProjectsUsernameProjectSlugFiltersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:username/:project_slug/filters/:identifier',
    getProjectsUsernameProjectSlugFiltersIdentifierHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:username/:project_slug/urls/aggs',
    postProjectsUsernameProjectSlugUrlsAggsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
