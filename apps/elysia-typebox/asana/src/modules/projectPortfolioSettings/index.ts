import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorResponseSchema,
  PortfolioCompactSchema,
  ProjectCompactSchema,
  ProjectPortfolioSettingCompactSchema,
  ProjectPortfolioSettingResponseSchema,
  ProjectPortfolioSettingUpdateRequestSchema,
} from '../../components/schemas'
import { ProjectPortfolioSettingsModel } from './model'

export const projectPortfolioSettings = new Elysia()
  .model({
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    PortfolioCompact: PortfolioCompactSchema,
    ProjectCompact: ProjectCompactSchema,
    ProjectPortfolioSettingCompact: ProjectPortfolioSettingCompactSchema,
    ProjectPortfolioSettingResponse: ProjectPortfolioSettingResponseSchema,
    ProjectPortfolioSettingUpdateRequest: ProjectPortfolioSettingUpdateRequestSchema,
  })
  .get('/project_portfolio_settings/:project_portfolio_setting_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectPortfolioSettingsModel.getProjectPortfolioSettingParams,
    query: ProjectPortfolioSettingsModel.getProjectPortfolioSettingQuery,
    response: {
      200: ProjectPortfolioSettingsModel.getProjectPortfolioSettingResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Project portfolio settings'],
      summary: 'Get a project portfolio setting',
      description:
        '<b>Required scope: </b><code>project_portfolio_settings:read</code>\n\nReturns the complete project portfolio setting record for a single project portfolio setting.',
      operationId: 'getProjectPortfolioSetting',
      security: [{ personalAccessToken: [] }, { oauth2: ['project_portfolio_settings:read'] }],
    },
  })
  .put(
    '/project_portfolio_settings/:project_portfolio_setting_gid',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectPortfolioSettingsModel.updateProjectPortfolioSettingParams,
      query: ProjectPortfolioSettingsModel.updateProjectPortfolioSettingQuery,
      body: ProjectPortfolioSettingsModel.updateProjectPortfolioSettingBody,
      response: {
        200: ProjectPortfolioSettingsModel.updateProjectPortfolioSettingResponse200,
        400: 'ErrorResponse',
        401: 'ErrorResponse',
        403: 'ErrorResponse',
        404: 'ErrorResponse',
        500: 'ErrorResponse',
      },
      detail: {
        tags: ['Project portfolio settings'],
        summary: 'Update a project portfolio setting',
        description:
          '<b>Required scope: </b><code>project_portfolio_settings:write</code>\n\nAn existing project portfolio setting can be updated by making a PUT\nrequest on the URL for that setting. Only the fields provided in the\n`data` block will be updated; any unspecified fields will remain\nunchanged.\n\nReturns the complete updated project portfolio setting record.',
        operationId: 'updateProjectPortfolioSetting',
        security: [{ personalAccessToken: [] }, { oauth2: ['project_portfolio_settings:write'] }],
      },
    },
  )
