import { Elysia } from 'elysia'
import { TypesAcknowledgedResponseBaseSchema } from '../../components/schemas'
import { EncryptionModel } from './model'

export const encryption = new Elysia()
  .model({ TypesAcknowledgedResponseBase: TypesAcknowledgedResponseBaseSchema })
  .post('/_encryption/_reset', ({ query }) => { throw new Error('Not implemented') }, {
    query: EncryptionModel.encryptionResetQuery,
    response: { 200: 'TypesAcknowledgedResponseBase' },
    detail: {
      tags: ['security'],
      summary: 'Reset the project encryption key',
      description:
        'Destroy the current project encryption key (PEK) and generate a new one.\nThis is the recovery path for when the on-disk encrypted PEK becomes permanently\ninaccessible, for example because the key encryption material protecting it was lost.\n\nAll data that was encrypted under the destroyed key becomes permanently unrecoverable.\nEach feature that stores encrypted data decides how to handle its own data during the\nreset: some features drop the encrypted values entirely, while others preserve the rest\nof the affected data and only clear the values that can no longer be decrypted.\n\nBecause this operation causes permanent data loss, it requires the `accept_data_loss`\nquery parameter to be set to `true`.',
      operationId: 'encryption-reset',
    },
  })
