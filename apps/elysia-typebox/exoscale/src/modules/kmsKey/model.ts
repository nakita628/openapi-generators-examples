import { t, type UnwrapSchema } from 'elysia'

export const KmsKeyModel = {
  disableKmsKeyRotationParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getKmsKeyParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  enableKmsKeyParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  listKmsKeyRotationsParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  enableKmsKeyRotationParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  rotateKmsKeyParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  decryptParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  disableKmsKeyParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  encryptParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  scheduleKmsKeyDeletionParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  reEncryptParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  replicateKmsKeyParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  cancelKmsKeyDeletionParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  generateDataKeyParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type KmsKeyModel = { [k in keyof typeof KmsKeyModel]: UnwrapSchema<(typeof KmsKeyModel)[k]> }
