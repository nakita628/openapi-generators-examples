import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  KeywordSkillCardSchema,
  SkillCardSchema,
  StatusSkillCardSchema,
  TimelineSkillCardSchema,
  TranscriptSkillCardSchema,
} from '../components'

const t = initTRPC.create()

export const skillInvocationsRouter = t.router({
  putSkillInvocationsSkillId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skill_id: Schema.String,
          file: Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The ID of the file',
                jsonSchemaExamples: ['3243244'],
              }),
            ),
            type: Schema.optionalKey(
              Schema.Literal('file').annotate({
                description: '`file`',
                jsonSchemaExamples: ['file'],
              }),
            ),
          }).annotate({ description: 'The file to assign the cards to.' }),
          file_version: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The ID of the file version',
                  jsonSchemaExamples: ['731381601045'],
                }),
              ),
              type: Schema.optionalKey(
                Schema.Literal('file_version').annotate({
                  description: '`file_version`',
                  jsonSchemaExamples: ['file_version'],
                }),
              ),
            }).annotate({ description: 'The optional file version to assign the cards to.' }),
          ),
          metadata: Schema.Struct({
            cards: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  SkillCardSchema,
                  KeywordSkillCardSchema,
                  TimelineSkillCardSchema,
                  TranscriptSkillCardSchema,
                  StatusSkillCardSchema,
                ]),
              ).annotate({ description: 'A list of Box Skill cards to apply to this file.' }),
            ),
          }).annotate({
            description:
              'The metadata to set for this skill. This is a list of\nBox Skills cards. These cards will overwrite any existing Box\nskill cards on the file.',
          }),
          status: Schema.Literals([
            'invoked',
            'processing',
            'success',
            'transient_failure',
            'permanent_failure',
          ]).annotate({
            description:
              'Defines the status of this invocation. Set this to `success` when setting Skill cards.',
            jsonSchemaExamples: ['success'],
          }),
          usage: Schema.optionalKey(
            Schema.Struct({
              unit: Schema.optionalKey(
                Schema.String.annotate({ description: '`file`', jsonSchemaExamples: ['file'] }),
              ),
              value: Schema.optionalKey(
                Schema.Number.annotate({ description: '`1`', jsonSchemaExamples: [1] }),
              ),
            }).annotate({
              description:
                'A descriptor that defines what items are affected by this call.\n\nSet this to the default values when setting a card to a `success`\nstate, and leave it out in most other situations.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
