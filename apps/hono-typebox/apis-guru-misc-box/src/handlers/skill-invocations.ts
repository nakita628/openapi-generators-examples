import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  KeywordSkillCardSchema,
  SkillCardSchema,
  StatusSkillCardSchema,
  TimelineSkillCardSchema,
  TranscriptSkillCardSchema,
} from '../components'

export const skillInvocationsHandler = new Hono().put(
  '/skill_invocations/:skill_id',
  tbValidator('param', Type.Object({ skill_id: Type.String() })),
  tbValidator(
    'json',
    Type.Object({
      file: Type.Object(
        {
          id: Type.Optional(
            Type.String({ description: 'The ID of the file', examples: ['3243244'] }),
          ),
          type: Type.Optional(Type.Literal('file', { description: '`file`', examples: ['file'] })),
        },
        { description: 'The file to assign the cards to.' },
      ),
      file_version: Type.Optional(
        Type.Object(
          {
            id: Type.Optional(
              Type.String({
                description: 'The ID of the file version',
                examples: ['731381601045'],
              }),
            ),
            type: Type.Optional(
              Type.Literal('file_version', {
                description: '`file_version`',
                examples: ['file_version'],
              }),
            ),
          },
          { description: 'The optional file version to assign the cards to.' },
        ),
      ),
      metadata: Type.Object(
        {
          cards: Type.Optional(
            Type.Array(
              Type.Union([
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
      status: Type.Union(
        [
          Type.Literal('invoked'),
          Type.Literal('processing'),
          Type.Literal('success'),
          Type.Literal('transient_failure'),
          Type.Literal('permanent_failure'),
        ],
        {
          description:
            'Defines the status of this invocation. Set this to `success` when setting Skill cards.',
          examples: ['success'],
        },
      ),
      usage: Type.Optional(
        Type.Object(
          {
            unit: Type.Optional(Type.String({ description: '`file`', examples: ['file'] })),
            value: Type.Optional(Type.Number({ description: '`1`', examples: [1] })),
          },
          {
            description:
              'A descriptor that defines what items are affected by this call.\n\nSet this to the default values when setting a card to a `success`\nstate, and leave it out in most other situations.',
          },
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
