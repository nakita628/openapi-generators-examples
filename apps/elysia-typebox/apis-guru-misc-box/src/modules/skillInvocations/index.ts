import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  KeywordSkillCardSchema,
  SkillCardSchema,
  StatusSkillCardSchema,
  TimelineSkillCardSchema,
  TranscriptSkillCardSchema,
} from '../../components/schemas'
import { SkillInvocationsModel } from './model'

export const skillInvocations = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    KeywordSkillCard: KeywordSkillCardSchema,
    SkillCard: SkillCardSchema,
    StatusSkillCard: StatusSkillCardSchema,
    TimelineSkillCard: TimelineSkillCardSchema,
    TranscriptSkillCard: TranscriptSkillCardSchema,
  })
  .put('/skill_invocations/:skill_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SkillInvocationsModel.put_skill_invocations_idParams,
    body: SkillInvocationsModel.put_skill_invocations_idBody,
    response: { 200: t.Void(), 400: 'ClientError', 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Skills'],
      summary: 'Update all Box Skill cards on file',
      description:
        'An alternative method that can be used to overwrite and update all Box Skill\nmetadata cards on a file.',
      operationId: 'put_skill_invocations_id',
    },
  })
