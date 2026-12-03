import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const teamsHandler = new Hono().post(
  '/teams/activities',
  describeRoute({
    summary: 'send update to Microsoft Teams activity',
    description: 'Respond to a Microsoft Teams activity after a workspace command is run',
    operationId: 'sendMessageToConversation',
    tags: ['teams'],
    responses: { '200': { description: 'Activity processed successfully' } },
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        conversation_id: Type.String({ description: 'The ID of the Teams conversation/activity' }),
        success: Type.Optional(
          Type.Boolean({ description: 'Used for styling the card conditionally', default: true }),
        ),
        text: Type.String({ description: 'The message text to be sent in the Teams card' }),
        card_block: Type.Optional(
          Type.Object({}, { description: 'The card block to be sent in the Teams card' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
