import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ClientErrorSchema,
  KeywordSkillCardSchema,
  SkillCardSchema,
  StatusSkillCardSchema,
  TimelineSkillCardSchema,
  TranscriptSkillCardSchema,
} from '../components'

export const skillInvocationsHandler = new Hono().put(
  '/skill_invocations/:skill_id',
  describeRoute({
    description:
      'An alternative method that can be used to overwrite and update all Box Skill\nmetadata cards on a file.',
    operationId: 'put_skill_invocations_id',
    responses: {
      '200': {
        description: 'Returns an empty response when the card has been successfully updated.',
      },
      '400': {
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        description:
          'Returns an error when the request body is not valid.\n\n* `schema_validation_failed` - The request body contains a value for a for\na field that either does not exist, or for which the value or type does\nnot match the expected field type. An example might be an unknown option\nfor an `enum` or `multiSelect` field.',
      },
      '404': {
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        description:
          'Returns an error when the file could not be found or the user does not\nhave access.\n\n* `not_found` - The file could not be found, or the user does not have\naccess to the file.',
      },
      default: {
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        description: 'An unexpected client error.',
      },
    },
    summary: 'Update all Box Skill cards on file',
    tags: ['Skills'],
  }),
  validator('param', z.object({ skill_id: z.string() })),
  validator(
    'json',
    z.object({
      file: z
        .object({
          id: z
            .string()
            .meta({ description: 'The ID of the file', examples: ['3243244'] })
            .exactOptional(),
          type: z
            .literal('file')
            .meta({ description: '`file`', examples: ['file'] })
            .exactOptional(),
        })
        .meta({ description: 'The file to assign the cards to.' }),
      file_version: z
        .object({
          id: z
            .string()
            .meta({ description: 'The ID of the file version', examples: ['731381601045'] })
            .exactOptional(),
          type: z
            .literal('file_version')
            .meta({ description: '`file_version`', examples: ['file_version'] })
            .exactOptional(),
        })
        .meta({ description: 'The optional file version to assign the cards to.' })
        .exactOptional(),
      metadata: z
        .object({
          cards: z
            .array(
              z.xor([
                SkillCardSchema,
                KeywordSkillCardSchema,
                TimelineSkillCardSchema,
                TranscriptSkillCardSchema,
                StatusSkillCardSchema,
              ]),
            )
            .meta({ description: 'A list of Box Skill cards to apply to this file.' })
            .exactOptional(),
        })
        .meta({
          description:
            'The metadata to set for this skill. This is a list of\nBox Skills cards. These cards will overwrite any existing Box\nskill cards on the file.',
        }),
      status: z
        .enum(['invoked', 'processing', 'success', 'transient_failure', 'permanent_failure'])
        .meta({
          description:
            'Defines the status of this invocation. Set this to `success` when setting Skill cards.',
          examples: ['success'],
        }),
      usage: z
        .object({
          unit: z
            .string()
            .meta({ description: '`file`', examples: ['file'] })
            .exactOptional(),
          value: z
            .number()
            .meta({ description: '`1`', examples: [1] })
            .exactOptional(),
        })
        .meta({
          description:
            'A descriptor that defines what items are affected by this call.\n\nSet this to the default values when setting a card to a `success`\nstate, and leave it out in most other situations.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
