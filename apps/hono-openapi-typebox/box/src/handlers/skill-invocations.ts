import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ClientErrorSchema, SkillCardSchema } from '../components'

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
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      '404': {
        description:
          'Returns an error when the file could not be found or the user does not\nhave access.\n\n* `not_found` - The file could not be found, or the user does not have\naccess to the file.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      default: {
        description: 'An unexpected client error.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
    },
    tags: ['Skills'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ skill_id: Type.String() }))),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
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
        metadata: Type.Object(
          {
            cards: Type.Optional(
              Type.Array(SkillCardSchema, {
                description: 'A list of Box Skill cards to apply to this file.',
              }),
            ),
          },
          {
            description:
              'The metadata to set for this skill. This is a list of\nBox Skills cards. These cards will overwrite any existing Box\nskill cards on the file.',
          },
        ),
        file: Type.Object(
          {
            type: Type.Optional(
              Type.Literal('file', {
                description: 'The value will always be `file`.',
                examples: ['file'],
              }),
            ),
            id: Type.Optional(
              Type.String({ description: 'The ID of the file.', examples: ['3243244'] }),
            ),
          },
          { description: 'The file to assign the cards to.' },
        ),
        file_version: Type.Optional(
          Type.Object(
            {
              type: Type.Optional(
                Type.Literal('file_version', {
                  description: 'The value will always be `file_version`.',
                  examples: ['file_version'],
                }),
              ),
              id: Type.Optional(
                Type.String({
                  description: 'The ID of the file version.',
                  examples: ['731381601045'],
                }),
              ),
            },
            { description: 'The optional file version to assign the cards to.' },
          ),
        ),
        usage: Type.Optional(
          Type.Object(
            {
              unit: Type.Optional(
                Type.String({
                  description: 'The value will always be `file`.',
                  examples: ['file'],
                }),
              ),
              value: Type.Optional(
                Type.Number({ description: 'Number of resources affected.', examples: [1] }),
              ),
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
