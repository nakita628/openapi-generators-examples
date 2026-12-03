import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
      '404': {
        description:
          'Returns an error when the file could not be found or the user does not\nhave access.\n\n* `not_found` - The file could not be found, or the user does not have\naccess to the file.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
      default: {
        description: 'An unexpected client error.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
    },
    tags: ['Skills'],
  }),
  validator('param', type({ skill_id: 'string' })),
  validator(
    'json',
    type({
      status: type(
        "'invoked' | 'processing' | 'success' | 'transient_failure' | 'permanent_failure'",
      ).describe(
        'Defines the status of this invocation. Set this to `success` when setting Skill cards.',
      ),
      metadata: type({
        'cards?': type(SkillCardSchema)
          .array()
          .describe('A list of Box Skill cards to apply to this file.'),
      }).describe(
        'The metadata to set for this skill. This is a list of\nBox Skills cards. These cards will overwrite any existing Box\nskill cards on the file.',
      ),
      file: type({
        'type?': type("'file'").describe('The value will always be `file`.'),
        'id?': type('string').describe('The ID of the file.'),
      }).describe('The file to assign the cards to.'),
      'file_version?': type({
        'type?': type("'file_version'").describe('The value will always be `file_version`.'),
        'id?': type('string').describe('The ID of the file version.'),
      }).describe('The optional file version to assign the cards to.'),
      'usage?': type({
        'unit?': type('string').describe('The value will always be `file`.'),
        'value?': type('number').describe('Number of resources affected.'),
      }).describe(
        'A descriptor that defines what items are affected by this call.\n\nSet this to the default values when setting a card to a `success`\nstate, and leave it out in most other situations.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
