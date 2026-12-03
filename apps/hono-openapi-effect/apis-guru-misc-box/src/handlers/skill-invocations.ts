import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
        },
        description:
          'Returns an error when the request body is not valid.\n\n* `schema_validation_failed` - The request body contains a value for a for\na field that either does not exist, or for which the value or type does\nnot match the expected field type. An example might be an unknown option\nfor an `enum` or `multiSelect` field.',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
        },
        description:
          'Returns an error when the file could not be found or the user does not\nhave access.\n\n* `not_found` - The file could not be found, or the user does not have\naccess to the file.',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
        },
        description: 'An unexpected client error.',
      },
    },
    summary: 'Update all Box Skill cards on file',
    tags: ['Skills'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ skill_id: Schema.String }))),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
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
  ),
  (c) => { throw new Error('Not implemented') },
)
