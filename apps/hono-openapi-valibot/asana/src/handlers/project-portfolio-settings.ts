import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ProjectPortfolioSettingResponseSchema,
  ProjectPortfolioSettingUpdateRequestSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const projectPortfolioSettingsHandler = new Hono()
  .get(
    '/project_portfolio_settings/:project_portfolio_setting_gid',
    describeRoute({
      summary: 'Get a project portfolio setting',
      description:
        '<b>Required scope: </b><code>project_portfolio_settings:read</code>\n\nReturns the complete project portfolio setting record for a single project portfolio setting.',
      tags: ['Project portfolio settings'],
      operationId: 'getProjectPortfolioSetting',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested project portfolio setting.',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(v.object({ data: ProjectPortfolioSettingResponseSchema })),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['project_portfolio_settings:read'] }],
    }),
    validator('param', v.object({ project_portfolio_setting_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['created_at', 'is_access_control_inherited', 'portfolio', 'project']),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project_portfolio_settings/:project_portfolio_setting_gid',
    describeRoute({
      summary: 'Update a project portfolio setting',
      description:
        '<b>Required scope: </b><code>project_portfolio_settings:write</code>\n\nAn existing project portfolio setting can be updated by making a PUT\nrequest on the URL for that setting. Only the fields provided in the\n`data` block will be updated; any unspecified fields will remain\nunchanged.\n\nReturns the complete updated project portfolio setting record.',
      tags: ['Project portfolio settings'],
      operationId: 'updateProjectPortfolioSetting',
      responses: {
        '200': {
          description: 'Successfully updated the project portfolio setting.',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(v.object({ data: ProjectPortfolioSettingResponseSchema })),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['project_portfolio_settings:write'] }],
    }),
    validator('param', v.object({ project_portfolio_setting_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['created_at', 'is_access_control_inherited', 'portfolio', 'project']),
            ),
          ),
        }),
      ),
    ),
    validator('json', v.partial(v.object({ data: ProjectPortfolioSettingUpdateRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
