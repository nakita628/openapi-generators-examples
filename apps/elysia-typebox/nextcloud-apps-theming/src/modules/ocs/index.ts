import { Elysia, t } from 'elysia'
import { OCSMetaSchema } from '../../components/schemas'
import { OcsModel } from './model'

export const ocs = new Elysia()
  .model({ OCSMeta: OCSMetaSchema })
  .put('/ocs/v2.php/apps/theming/api/v1/theme/:themeId/enable', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.userThemeEnableThemeParams,
    headers: OcsModel.userThemeEnableThemeHeaders,
    response: {
      200: OcsModel.userThemeEnableThemeResponse200,
      400: OcsModel.userThemeEnableThemeResponse400,
      401: OcsModel.userThemeEnableThemeResponse401,
      500: t.Void(),
    },
    detail: {
      tags: ['user_theme'],
      summary: 'Enable theme',
      operationId: 'user_theme-enable-theme',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/apps/theming/api/v1/theme/:themeId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.userThemeDisableThemeParams,
    headers: OcsModel.userThemeDisableThemeHeaders,
    response: {
      200: OcsModel.userThemeDisableThemeResponse200,
      400: OcsModel.userThemeDisableThemeResponse400,
      401: OcsModel.userThemeDisableThemeResponse401,
      500: t.Void(),
    },
    detail: {
      tags: ['user_theme'],
      summary: 'Disable theme',
      operationId: 'user_theme-disable-theme',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
