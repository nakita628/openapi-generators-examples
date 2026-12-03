import { Elysia, t } from 'elysia'
import { PretargetingConfigSchema, PretargetingConfigListSchema } from '../../components/schemas'
import { PretargetingconfigsModel } from './model'

export const pretargetingconfigs = new Elysia()
  .model({
    PretargetingConfig: PretargetingConfigSchema,
    PretargetingConfigList: PretargetingConfigListSchema,
  })
  .get('/pretargetingconfigs/:accountId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PretargetingconfigsModel.adexchangebuyerPretargetingConfigListParams,
    query: PretargetingconfigsModel.adexchangebuyerPretargetingConfigListQuery,
    response: { 200: 'PretargetingConfigList' },
    detail: {
      tags: ['pretargetingConfig'],
      description: "Retrieves a list of the authenticated user's pretargeting configurations.",
      operationId: 'adexchangebuyer.pretargetingConfig.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .post('/pretargetingconfigs/:accountId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: PretargetingconfigsModel.adexchangebuyerPretargetingConfigInsertParams,
    query: PretargetingconfigsModel.adexchangebuyerPretargetingConfigInsertQuery,
    body: 'PretargetingConfig',
    response: { 200: 'PretargetingConfig' },
    detail: {
      tags: ['pretargetingConfig'],
      description: 'Inserts a new pretargeting configuration.',
      operationId: 'adexchangebuyer.pretargetingConfig.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .get('/pretargetingconfigs/:accountId/:configId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PretargetingconfigsModel.adexchangebuyerPretargetingConfigGetParams,
    query: PretargetingconfigsModel.adexchangebuyerPretargetingConfigGetQuery,
    response: { 200: 'PretargetingConfig' },
    detail: {
      tags: ['pretargetingConfig'],
      description: 'Gets a specific pretargeting configuration',
      operationId: 'adexchangebuyer.pretargetingConfig.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .put('/pretargetingconfigs/:accountId/:configId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: PretargetingconfigsModel.adexchangebuyerPretargetingConfigUpdateParams,
    query: PretargetingconfigsModel.adexchangebuyerPretargetingConfigUpdateQuery,
    body: 'PretargetingConfig',
    response: { 200: 'PretargetingConfig' },
    detail: {
      tags: ['pretargetingConfig'],
      description: 'Updates an existing pretargeting config.',
      operationId: 'adexchangebuyer.pretargetingConfig.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .delete('/pretargetingconfigs/:accountId/:configId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PretargetingconfigsModel.adexchangebuyerPretargetingConfigDeleteParams,
    query: PretargetingconfigsModel.adexchangebuyerPretargetingConfigDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['pretargetingConfig'],
      description: 'Deletes an existing pretargeting config.',
      operationId: 'adexchangebuyer.pretargetingConfig.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .patch('/pretargetingconfigs/:accountId/:configId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: PretargetingconfigsModel.adexchangebuyerPretargetingConfigPatchParams,
    query: PretargetingconfigsModel.adexchangebuyerPretargetingConfigPatchQuery,
    body: 'PretargetingConfig',
    response: { 200: 'PretargetingConfig' },
    detail: {
      tags: ['pretargetingConfig'],
      description: 'Updates an existing pretargeting config. This method supports patch semantics.',
      operationId: 'adexchangebuyer.pretargetingConfig.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
