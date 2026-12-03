import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { TypesAcknowledgedResponseBaseSchema, TypesDurationSchema } from '../components'

export const encryptionHandler = new Hono().post(
  '/_encryption/_reset',
  describeRoute({
    tags: ['security'],
    summary: 'Reset the project encryption key',
    description:
      'Destroy the current project encryption key (PEK) and generate a new one.\nThis is the recovery path for when the on-disk encrypted PEK becomes permanently\ninaccessible, for example because the key encryption material protecting it was lost.\n\nAll data that was encrypted under the destroyed key becomes permanently unrecoverable.\nEach feature that stores encrypted data decides how to handle its own data during the\nreset: some features drop the encrypted values entirely, while others preserve the rest\nof the affected data and only clear the values that can no longer be decrypted.\n\nBecause this operation causes permanent data loss, it requires the `accept_data_loss`\nquery parameter to be set to `true`.',
    operationId: 'encryption-reset',
    responses: {
      '200': {
        description: '',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
            examples: {
              EncryptionResetResponseExample1: {
                summary: 'Reset the project encryption key',
                description:
                  'A successful response from `POST /_encryption/_reset?accept_data_loss=true`.\n',
                value: '{\n  "acknowledged": true\n}',
              },
            },
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        accept_data_loss: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
        master_timeout: TypesDurationSchema.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('30s')),
        ),
        timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
