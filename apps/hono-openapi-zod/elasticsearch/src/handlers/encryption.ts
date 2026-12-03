import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { TypesAcknowledgedResponseBaseSchema } from '../components'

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
            schema: resolver(TypesAcknowledgedResponseBaseSchema),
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
    z.object({
      accept_data_loss: z.stringbool(),
      master_timeout: z
        .union([z.string(), z.literal('-1'), z.literal('0')])
        .meta({
          description:
            'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
          },
        })
        .default('30s')
        .exactOptional(),
      timeout: z
        .union([z.string(), z.literal('-1'), z.literal('0')])
        .meta({
          description:
            'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
          },
        })
        .default('30s')
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
