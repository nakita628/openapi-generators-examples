import { Hono } from 'hono'
import {
  getAiHelpInferenceEngineParametersHandler,
  getAiModelHandler,
  postAiModelHandler,
  postAiDeploymentIdScaleHandler,
  getAiDeploymentHandler,
  postAiDeploymentHandler,
  getAiApiKeyIdHandler,
  deleteAiApiKeyIdHandler,
  patchAiApiKeyIdHandler,
  postAiApiKeyIdRotateHandler,
  getAiDeploymentIdHandler,
  deleteAiDeploymentIdHandler,
  patchAiDeploymentIdHandler,
  getAiInstanceTypeHandler,
  getAiModelIdHandler,
  deleteAiModelIdHandler,
  getAiApiKeyIdRevealHandler,
  getAiApiKeyHandler,
  postAiApiKeyHandler,
  getAiQuotaHandler,
  getAiDeploymentIdApiKeyHandler,
  getAiDeploymentIdLogsHandler,
} from '../routes'

export const aiHandler = new Hono()
  .get(
    '/ai/help/inference-engine-parameters',
    getAiHelpInferenceEngineParametersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ai/model',
    getAiModelHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ai/model',
    postAiModelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ai/deployment/:id/scale',
    postAiDeploymentIdScaleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ai/deployment',
    getAiDeploymentHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ai/deployment',
    postAiDeploymentHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ai/api-key/:id',
    getAiApiKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ai/api-key/:id',
    deleteAiApiKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ai/api-key/:id',
    patchAiApiKeyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ai/api-key/:id/rotate',
    postAiApiKeyIdRotateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ai/deployment/:id',
    getAiDeploymentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ai/deployment/:id',
    deleteAiDeploymentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ai/deployment/:id',
    patchAiDeploymentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ai/instance-type',
    getAiInstanceTypeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ai/model/:id',
    getAiModelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ai/model/:id',
    deleteAiModelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ai/api-key/:id/reveal',
    getAiApiKeyIdRevealHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ai/api-key',
    getAiApiKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ai/api-key',
    postAiApiKeyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ai/quota',
    getAiQuotaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ai/deployment/:id/api-key',
    getAiDeploymentIdApiKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ai/deployment/:id/logs',
    getAiDeploymentIdLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
