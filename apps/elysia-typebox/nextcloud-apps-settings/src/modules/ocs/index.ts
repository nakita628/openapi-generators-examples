import { Elysia, t } from 'elysia'
import {
  DeclarativeFormSchema,
  DeclarativeFormFieldSchema,
  OCSMetaSchema,
} from '../../components/schemas'
import { OcsModel } from './model'

export const ocs = new Elysia()
  .model({
    DeclarativeForm: DeclarativeFormSchema,
    DeclarativeFormField: DeclarativeFormFieldSchema,
    OCSMeta: OCSMetaSchema,
  })
  .post('/ocs/v2.php/settings/api/declarative/value', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.declarativeSettingsSetValueHeaders,
    body: OcsModel.declarativeSettingsSetValueBody,
    response: {
      200: OcsModel.declarativeSettingsSetValueResponse200,
      400: OcsModel.declarativeSettingsSetValueResponse400,
      401: OcsModel.declarativeSettingsSetValueResponse401,
      500: t.Void(),
    },
    detail: {
      tags: ['declarative_settings'],
      summary: 'Sets a declarative settings value',
      operationId: 'declarative_settings-set-value',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/settings/api/declarative/value-sensitive', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.declarativeSettingsSetSensitiveValueHeaders,
    body: OcsModel.declarativeSettingsSetSensitiveValueBody,
    response: {
      200: OcsModel.declarativeSettingsSetSensitiveValueResponse200,
      400: OcsModel.declarativeSettingsSetSensitiveValueResponse400,
      401: OcsModel.declarativeSettingsSetSensitiveValueResponse401,
      500: t.Void(),
    },
    detail: {
      tags: ['declarative_settings'],
      summary:
        'Sets a declarative settings value. Password confirmation is required for sensitive values.',
      description: 'This endpoint requires password confirmation',
      operationId: 'declarative_settings-set-sensitive-value',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/settings/api/declarative/forms', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.declarativeSettingsGetFormsHeaders,
    response: {
      200: OcsModel.declarativeSettingsGetFormsResponse200,
      401: OcsModel.declarativeSettingsGetFormsResponse401,
      500: t.Void(),
    },
    detail: {
      tags: ['declarative_settings'],
      summary: 'Gets all declarative forms with the values prefilled.',
      operationId: 'declarative_settings-get-forms',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
