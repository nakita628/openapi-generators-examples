import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ClientErrorSchema, SkillCardSchema } from '../components'

export const skillInvocationsHandler = new Hono().put(
  '/skill_invocations/:skill_id',
  describeRoute({
    operationId: 'put_skill_invocations_id',
    summary: 'Update all Box Skill cards on file',
    description:
      'An alternative method that can be used to overwrite and update all Box Skill\nmetadata cards on a file.',
    responses: {
      '200': {
        description: 'Returns an empty response when the card has been successfully updated.',
      },
      '400': {
        description:
          'Returns an error when the request body is not valid.\n\n* `schema_validation_failed` - The request body contains a value for\na field that either does not exist, or for which the value or type does\nnot match the expected field type. An example might be an unknown option\nfor an `enum` or `multiSelect` field.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      '404': {
        description:
          'Returns an error when the file could not be found or the user does not\nhave access.\n\n* `not_found` - The file could not be found, or the user does not have\naccess to the file.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      default: {
        description: 'An unexpected client error.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
    },
    tags: ['Skills'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ skill_id: Schema.String }))),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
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
        metadata: Schema.Struct({
          cards: Schema.optionalKey(
            Schema.Array(SkillCardSchema).annotate({
              description: 'A list of Box Skill cards to apply to this file.',
            }),
          ),
        }).annotate({
          description:
            'The metadata to set for this skill. This is a list of\nBox Skills cards. These cards will overwrite any existing Box\nskill cards on the file.',
        }),
        file: Schema.Struct({
          type: Schema.optionalKey(
            Schema.Literal('file').annotate({
              description: 'The value will always be `file`.',
              jsonSchemaExamples: ['file'],
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the file.',
              jsonSchemaExamples: ['3243244'],
            }),
          ),
        }).annotate({ description: 'The file to assign the cards to.' }),
        file_version: Schema.optionalKey(
          Schema.Struct({
            type: Schema.optionalKey(
              Schema.Literal('file_version').annotate({
                description: 'The value will always be `file_version`.',
                jsonSchemaExamples: ['file_version'],
              }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The ID of the file version.',
                jsonSchemaExamples: ['731381601045'],
              }),
            ),
          }).annotate({ description: 'The optional file version to assign the cards to.' }),
        ),
        usage: Schema.optionalKey(
          Schema.Struct({
            unit: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The value will always be `file`.',
                jsonSchemaExamples: ['file'],
              }),
            ),
            value: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Number of resources affected.',
                jsonSchemaExamples: [1],
              }),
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
