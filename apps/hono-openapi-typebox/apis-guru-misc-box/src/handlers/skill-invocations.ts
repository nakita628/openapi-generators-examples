import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClientErrorSchema,
  KeywordSkillCardSchema,
  SkillCardSchema,
  StatusSkillCardSchema,
  TimelineSkillCardSchema,
  TranscriptSkillCardSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
        description:
          'Returns an error when the request body is not valid.\n\n* `schema_validation_failed` - The request body contains a value for a for\na field that either does not exist, or for which the value or type does\nnot match the expected field type. An example might be an unknown option\nfor an `enum` or `multiSelect` field.',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
        description:
          'Returns an error when the file could not be found or the user does not\nhave access.\n\n* `not_found` - The file could not be found, or the user does not have\naccess to the file.',
      },
      default: {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
        description: 'An unexpected client error.',
      },
    },
    summary: 'Update all Box Skill cards on file',
    tags: ['Skills'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ skill_id: Type.String() }))),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        file: Type.Object(
          {
            id: Type.Optional(
              Type.String({ description: 'The ID of the file', examples: ['3243244'] }),
            ),
            type: Type.Optional(
              Type.Literal('file', { description: '`file`', examples: ['file'] }),
            ),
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
  ),
  (c) => { throw new Error('Not implemented') },
)
