import { Hono } from 'hono'
import {
  getV2PromptsHandler,
  postV2PromptsHandler,
  getV2PromptsPromptIdHandler,
  deleteV2PromptsPromptIdHandler,
  patchV2PromptsPromptIdHandler,
  getV2PromptsPromptIdVersionsHandler,
  postV2PromptsPromptIdVersionsHandler,
  getV2PromptsPromptIdVersionsVersionHandler,
  patchV2PromptsPromptIdVersionsVersionHandler,
  getV2SkillsHandler,
  postV2SkillsHandler,
  getV2SkillsSkillIdHandler,
  deleteV2SkillsSkillIdHandler,
  patchV2SkillsSkillIdHandler,
  getV2SkillsSkillIdVersionsHandler,
  postV2SkillsSkillIdVersionsHandler,
  getV2SkillsSkillIdVersionsVersionHandler,
  patchV2SkillsSkillIdVersionsVersionHandler,
  getV2AudioVoicesHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/prompts',
    getV2PromptsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/prompts',
    postV2PromptsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/prompts/:prompt_id',
    getV2PromptsPromptIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/prompts/:prompt_id',
    deleteV2PromptsPromptIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/prompts/:prompt_id',
    patchV2PromptsPromptIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/prompts/:prompt_id/versions',
    getV2PromptsPromptIdVersionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/prompts/:prompt_id/versions',
    postV2PromptsPromptIdVersionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/prompts/:prompt_id/versions/:version',
    getV2PromptsPromptIdVersionsVersionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/prompts/:prompt_id/versions/:version',
    patchV2PromptsPromptIdVersionsVersionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/skills',
    getV2SkillsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/skills',
    postV2SkillsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/skills/:skill_id',
    getV2SkillsSkillIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/skills/:skill_id',
    deleteV2SkillsSkillIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/skills/:skill_id',
    patchV2SkillsSkillIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/skills/:skill_id/versions',
    getV2SkillsSkillIdVersionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/skills/:skill_id/versions',
    postV2SkillsSkillIdVersionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/skills/:skill_id/versions/:version',
    getV2SkillsSkillIdVersionsVersionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/skills/:skill_id/versions/:version',
    patchV2SkillsSkillIdVersionsVersionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/audio/voices',
    getV2AudioVoicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
