import { Hono } from 'hono'
import {
  getEvalSimulationPersonalityHandler,
  postEvalSimulationPersonalityHandler,
  getEvalSimulationPersonalityIdHandler,
  deleteEvalSimulationPersonalityIdHandler,
  patchEvalSimulationPersonalityIdHandler,
  getEvalSimulationScenarioHandler,
  postEvalSimulationScenarioHandler,
  getEvalSimulationScenarioIdHandler,
  deleteEvalSimulationScenarioIdHandler,
  patchEvalSimulationScenarioIdHandler,
  getEvalSimulationRunHandler,
  postEvalSimulationRunHandler,
  getEvalSimulationRunIdHandler,
  patchEvalSimulationRunIdHandler,
  getEvalSimulationRunIdItemHandler,
  getEvalSimulationRunIdItemItemIdHandler,
  patchEvalSimulationRunIdItemItemIdHandler,
  postEvalSimulationRunIdItemItemIdGenerateHandler,
  getEvalSimulationSuiteHandler,
  postEvalSimulationSuiteHandler,
  postEvalSimulationSuiteIdDuplicateHandler,
  getEvalSimulationSuiteIdHandler,
  deleteEvalSimulationSuiteIdHandler,
  patchEvalSimulationSuiteIdHandler,
  postEvalSimulationOnboardingRequirementsHandler,
  postEvalSimulationOnboardingSuiteHandler,
  patchEvalSimulationOnboardingSuiteSuiteIdHandler,
  getEvalSimulationHandler,
  postEvalSimulationHandler,
  getEvalSimulationConcurrencyHandler,
  getEvalSimulationIdHandler,
  deleteEvalSimulationIdHandler,
  patchEvalSimulationIdHandler,
  getEvalHandler,
  postEvalHandler,
  getEvalIdHandler,
  deleteEvalIdHandler,
  patchEvalIdHandler,
  getEvalRunIdHandler,
  deleteEvalRunIdHandler,
  getEvalRunHandler,
  postEvalRunHandler,
} from '../routes'

export const evalHandler = new Hono()
  .get(
    '/eval/simulation/personality',
    getEvalSimulationPersonalityHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eval/simulation/personality',
    postEvalSimulationPersonalityHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eval/simulation/personality/:id',
    getEvalSimulationPersonalityIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/eval/simulation/personality/:id',
    deleteEvalSimulationPersonalityIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/eval/simulation/personality/:id',
    patchEvalSimulationPersonalityIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eval/simulation/scenario',
    getEvalSimulationScenarioHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eval/simulation/scenario',
    postEvalSimulationScenarioHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eval/simulation/scenario/:id',
    getEvalSimulationScenarioIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/eval/simulation/scenario/:id',
    deleteEvalSimulationScenarioIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/eval/simulation/scenario/:id',
    patchEvalSimulationScenarioIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eval/simulation/run',
    getEvalSimulationRunHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eval/simulation/run',
    postEvalSimulationRunHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eval/simulation/run/:id',
    getEvalSimulationRunIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/eval/simulation/run/:id',
    patchEvalSimulationRunIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eval/simulation/run/:id/item',
    getEvalSimulationRunIdItemHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eval/simulation/run/:id/item/:itemId',
    getEvalSimulationRunIdItemItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/eval/simulation/run/:id/item/:itemId',
    patchEvalSimulationRunIdItemItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eval/simulation/run/:id/item/:itemId/generate',
    postEvalSimulationRunIdItemItemIdGenerateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eval/simulation/suite',
    getEvalSimulationSuiteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eval/simulation/suite',
    postEvalSimulationSuiteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eval/simulation/suite/:id/duplicate',
    postEvalSimulationSuiteIdDuplicateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eval/simulation/suite/:id',
    getEvalSimulationSuiteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/eval/simulation/suite/:id',
    deleteEvalSimulationSuiteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/eval/simulation/suite/:id',
    patchEvalSimulationSuiteIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eval/simulation/onboarding/requirements',
    postEvalSimulationOnboardingRequirementsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eval/simulation/onboarding/suite',
    postEvalSimulationOnboardingSuiteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/eval/simulation/onboarding/suite/:suiteId',
    patchEvalSimulationOnboardingSuiteSuiteIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eval/simulation',
    getEvalSimulationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eval/simulation',
    postEvalSimulationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eval/simulation/concurrency',
    getEvalSimulationConcurrencyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eval/simulation/:id',
    getEvalSimulationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/eval/simulation/:id',
    deleteEvalSimulationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/eval/simulation/:id',
    patchEvalSimulationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eval',
    getEvalHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eval',
    postEvalHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eval/:id',
    getEvalIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/eval/:id',
    deleteEvalIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/eval/:id',
    patchEvalIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eval/run/:id',
    getEvalRunIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/eval/run/:id',
    deleteEvalRunIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eval/run',
    getEvalRunHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eval/run',
    postEvalRunHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
