import { t, type UnwrapSchema } from 'elysia'
import {
  KeywordSkillCardSchema,
  SkillCardSchema,
  StatusSkillCardSchema,
  TimelineSkillCardSchema,
  TranscriptSkillCardSchema,
} from '../../components/schemas'

export const SkillInvocationsModel = {
  put_skill_invocations_idParams: t.Object({ skill_id: t.String() }),
  put_skill_invocations_idBody: t.Object({
    file: t.Object(
      {
        id: t.Optional(t.String({ example: '3243244', description: 'The ID of the file' })),
        type: t.Optional(t.Literal('file', { example: 'file', description: '`file`' })),
      },
      { description: 'The file to assign the cards to.' },
    ),
    file_version: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({ example: '731381601045', description: 'The ID of the file version' }),
          ),
          type: t.Optional(
            t.Literal('file_version', { example: 'file_version', description: '`file_version`' }),
          ),
        },
        { description: 'The optional file version to assign the cards to.' },
      ),
    ),
    metadata: t.Object(
      {
        cards: t.Optional(
          t.Array(
            t.Union([
              SkillCardSchema,
              KeywordSkillCardSchema,
              TimelineSkillCardSchema,
              TranscriptSkillCardSchema,
              StatusSkillCardSchema,
            ]),
            { description: 'A list of Box Skill cards to apply to this file.' },
          ),
        ),
      },
      {
        description:
          'The metadata to set for this skill. This is a list of\nBox Skills cards. These cards will overwrite any existing Box\nskill cards on the file.',
      },
    ),
    status: t.UnionEnum(
      ['invoked', 'processing', 'success', 'transient_failure', 'permanent_failure'],
      {
        example: 'success',
        description:
          'Defines the status of this invocation. Set this to `success` when setting Skill cards.',
        default: undefined,
      },
    ),
    usage: t.Optional(
      t.Object(
        {
          unit: t.Optional(t.String({ example: 'file', description: '`file`' })),
          value: t.Optional(t.Number({ example: 1, description: '`1`' })),
        },
        {
          description:
            'A descriptor that defines what items are affected by this call.\n\nSet this to the default values when setting a card to a `success`\nstate, and leave it out in most other situations.',
        },
      ),
    ),
  }),
} as const

export type SkillInvocationsModel = {
  [k in keyof typeof SkillInvocationsModel]: UnwrapSchema<(typeof SkillInvocationsModel)[k]>
}
